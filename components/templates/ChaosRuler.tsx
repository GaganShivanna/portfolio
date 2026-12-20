/** The P2P chaos test as a ruler: a peer killed at 0 s, three replicas back at 19 s (real result). */
export default function ChaosRuler({ seconds = 19 }: { seconds?: number }) {
  const W = 380, pad = 4, y = 64;
  const x = (s: number) => pad + (s / 20) * (W - pad * 2);
  return (
    <div className="ruler">
      <svg viewBox={`0 0 ${W} 96`} role="img" aria-label={`Timeline: a peer is killed at 0 seconds, and the cluster is back to three replicas at ${seconds} seconds.`}>
        <line className="axis" x1={x(0)} y1={y} x2={x(20)} y2={y} />
        {Array.from({ length: 21 }, (_, s) => (
          <line key={s} className={s % 5 === 0 ? "tick tick--major" : "tick"} x1={x(s)} y1={y} x2={x(s)} y2={y + (s % 5 === 0 ? 10 : 5)} />
        ))}
        {[0, 5, 10, 15, 20].map((s) => (
          <text key={s} x={x(s)} y={y + 24} textAnchor={s === 0 ? "start" : s === 20 ? "end" : "middle"}>{s}s</text>
        ))}
        <line className="kill" x1={x(0)} y1={y} x2={x(0)} y2={14} />
        <text className="lbl-kill" x={x(0) + 6} y={20}>peer killed, rf=2</text>
        <line className="done" x1={x(seconds)} y1={y} x2={x(seconds)} y2={14} />
        <text className="lbl-done" x={x(seconds) - 6} y={20} textAnchor="end">rf=3</text>
        <line className="dim draw" x1={x(0) + 2} y1={40} x2={x(seconds) - 2} y2={40} />
        <text x={(x(0) + x(seconds)) / 2} y={34} textAnchor="middle">re-replicating</text>
      </svg>
    </div>
  );
}
