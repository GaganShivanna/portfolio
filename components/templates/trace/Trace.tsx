"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Area } from "@/lib/schema";
import type { Span, TraceData } from "@/lib/trace";

import { toX } from "@/lib/trace-scale";

const pct = (v: number, d: TraceData) => toX(v, d.stops);

function SpanButton({ s, d, selected, dim, onPick }: { s: Span; d: TraceData; selected: boolean; dim: boolean; onPick: (id: string) => void }) {
  const left = pct(s.start, d);
  const instant = s.start === s.end;
  const width = instant ? undefined : Math.max(pct(s.end, d) - left, 0.9);
  const cls = ["sp", `sp--${s.kind}`, instant && "sp--instant", s.open && "sp--open", s.approx && "sp--approx", selected && "is-sel", dim && "is-dim"].filter(Boolean).join(" ");
  const style = { left: `${left}%`, width: width !== undefined ? `${width}%` : undefined, ...(s.area ? { ["--c" as string]: `var(--area-${s.area})` } : {}) };
  return (
    <button type="button" className={cls} style={style} aria-pressed={selected} onClick={() => onPick(s.id)} title={`${s.title}, ${s.when}`}>
      <span className="sp__label">{s.label}</span>
      {s.sub && <span className="sp__sub">{s.sub}</span>}
    </button>
  );
}

function Pane({ s }: { s: Span }) {
  return (
    <div className={`pane pane--${s.kind}`} style={s.area ? ({ ["--c" as string]: `var(--area-${s.area})` }) : undefined}>
      <div className="pane__head">
        <span className="pane__swatch" aria-hidden="true" />
        <h2 className="pane__title">{s.title}</h2>
        <p className="pane__when">{s.approx && s.kind !== "win" ? "about " : ""}{s.when}</p>
      </div>
      <div className="pane__body">
        <div className="pane__main">
          {s.summary && <p className="pane__summary">{s.summary}</p>}
          {s.links.length > 0 && (
            <div className="pane__links">
              {s.links.map((l, i) =>
                l.href.startsWith("/") && !l.href.endsWith(".pdf") ? (
                  <Link key={l.href} className={i === 0 ? "btn" : "btn btn--line"} href={l.href}>{l.label}</Link>
                ) : (
                  <a key={l.href} className={i === 0 ? "btn" : "btn btn--line"} href={l.href}>{l.label}</a>
                ),
              )}
            </div>
          )}
        </div>
        {s.args.length > 0 && (
          <table className="args">
            <caption className="visually-hidden">Details of {s.title}</caption>
            <tbody>
              {s.args.map((a) => (
                <tr key={a.k}>
                  <th scope="row">{a.k}</th>
                  <td>{a.v}{a.u ? <span className="u"> {a.u}</span> : null}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default function Trace({ data, initial }: { data: TraceData; initial: string }) {
  const all = useMemo(() => data.groups.flatMap((g) => g.lanes.flat()), [data]);
  const [sel, setSel] = useState(initial);
  const [q, setQ] = useState("");
  const [area, setArea] = useState<Area | null>(null);
  const search = useRef<HTMLInputElement>(null);
  const pane = useRef<HTMLElement>(null);
  const scroller = useRef<HTMLDivElement>(null);

  const pick = useCallback((id: string) => {
    setSel(id);
    try { history.replaceState(null, "", `#span=${id}`); } catch {}
    if (window.innerHeight < 900 || window.matchMedia("(max-width: 60rem)").matches) {
      pane.current?.scrollIntoView({ block: "nearest", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  }, []);

  useEffect(() => {
    // on narrow screens the trace scrolls sideways: start at now, where the recent work is
    const sc = scroller.current;
    if (sc && sc.scrollWidth > sc.clientWidth) sc.scrollLeft = sc.scrollWidth;
    const m = location.hash.match(/span=([\w-]+)/);
    if (m && all.some((s) => s.id === m[1])) setSel(m[1]);
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === "/" && !/input|textarea/i.test(t.tagName)) { e.preventDefault(); search.current?.focus(); }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [all]);

  const needle = q.trim().toLowerCase();
  const matches = (s: Span) =>
    (!area || s.area === area) &&
    (!needle || [s.label, s.title, s.sub, s.summary, ...s.args.map((a) => a.v)].join(" ").toLowerCase().includes(needle));
  const hits = all.filter(matches);
  const selected = all.find((s) => s.id === sel) ?? all[0];
  const nowLeft = pct(data.now, data);

  return (
    <div className="tr">
      <div className="tr__bar">
        <label className="tr__search">
          <span className="visually-hidden">Find a span</span>
          <input
            ref={search}
            type="search"
            placeholder="Find a span: go, latency, 2024"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter" && hits[0]) pick(hits[0].id); }}
          />
          <kbd aria-hidden="true">/</kbd>
        </label>
        <div className="tr__legend" role="group" aria-label="Show one area">
          {data.areas.map(([k, label]) => (
            <button key={k} type="button" className="lg" aria-pressed={area === k} onClick={() => setArea(area === k ? null : k)} style={{ ["--c" as string]: `var(--area-${k})` }}>
              <span className="lg__sw" aria-hidden="true" />{label}
            </button>
          ))}
        </div>
        <p className="tr__count" role="status">{hits.length} of {all.length} spans</p>
      </div>

      <div className="tr__scroll" ref={scroller} tabIndex={0} aria-label="Trace timeline, scrolls sideways on small screens">
        <div className="tr__canvas">
          <div className="tr__axis" aria-hidden="true">
            {data.years.map((y) => (
              <span key={y.y} className="tick" style={{ left: `${pct(y.at, data)}%` }}>{y.y}</span>
            ))}
            <span className="tick tick--now" style={{ left: `${nowLeft}%` }}>now</span>
          </div>
          <div className="tr__grid" aria-hidden="true">
            {data.years.map((y) => <span key={y.y} style={{ left: `${pct(y.at, data)}%` }} />)}
            <span className="nowline" style={{ left: `${nowLeft}%` }} />
            <span className="future" style={{ left: `${nowLeft}%` }} />
          </div>
          {data.groups.map((g) => (
            <div className="tr__group" key={g.id} role="group" aria-label={g.name}>
              <div className="tr__gname">{g.name}</div>
              <div className="tr__lanes">
                {g.lanes.map((lane, i) => (
                  <div className="tr__lane" key={i}>
                    {lane.map((s) => (
                      <SpanButton key={s.id} s={s} d={data} selected={s.id === selected.id} dim={!matches(s)} onPick={pick} />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <section className="tr__pane" ref={pane} aria-live="polite" aria-label="Selected span">
        <Pane s={selected} />
      </section>
    </div>
  );
}
