"use client";

import Link from "next/link";
import { useState } from "react";
import Figure from "./Figure";
import type { Area, FigureName } from "@/lib/schema";

type Item = { slug: string; title: string; summary: string; figure: FigureName; areas: Area[] };

export default function ProjectIndex({ items, areas }: { items: Item[]; areas: [Area, string][] }) {
  const [area, setArea] = useState<Area | null>(null);
  const shown = area ? items.filter((p) => p.areas.includes(area)) : items;
  return (
    <>
      <div className="filters" role="group" aria-label="Filter by area">
        <button className="chip" aria-pressed={area === null} onClick={() => setArea(null)}>All</button>
        {areas.map(([key, label]) => {
          const n = items.filter((p) => p.areas.includes(key)).length;
          return (
            <button key={key} className="chip" aria-pressed={area === key} disabled={n === 0} onClick={() => setArea(key)}>
              {label}
            </button>
          );
        })}
      </div>
      <p className="visually-hidden" role="status">{shown.length} projects shown</p>
      <div className="index">
        {shown.map((p) => (
          <Link className="card" href={`/projects/${p.slug}`} key={p.slug}>
            <div className="card__fig ticks"><Figure name={p.figure} label={`Line figure for ${p.title}`} /></div>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
