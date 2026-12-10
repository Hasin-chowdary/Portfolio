/**
 * Hero background: a layered neural network with signals flowing forward.
 * Deterministic (seeded) so server and client render identically.
 */
function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const LAYERS = [5, 8, 10, 8, 6, 3];
const W = 720;
const H = 600;

export function NeuralField({ className = "" }: { className?: string }) {
  const r = rng(23);
  const nodes = LAYERS.map((n, li) => {
    const x = 60 + (li * (W - 120)) / (LAYERS.length - 1);
    return Array.from({ length: n }, (_, i) => ({ x, y: H / 2 + (i - (n - 1) / 2) * (H / 11) }));
  });

  const edges: { d: string; w: number; hot: boolean; dur: number }[] = [];
  for (let li = 0; li < nodes.length - 1; li++) {
    for (const a of nodes[li]) {
      for (const b of nodes[li + 1]) {
        if (r() > 0.55) continue;
        const mx = (a.x + b.x) / 2;
        edges.push({
          d: `M${a.x} ${a.y.toFixed(1)}C${mx} ${a.y.toFixed(1)} ${mx} ${b.y.toFixed(1)} ${b.x} ${b.y.toFixed(1)}`,
          w: 0.6 + r() * 1.2,
          hot: r() < 0.16,
          dur: 2.5 + r() * 3,
        });
      }
    }
  }
  const active = new Set(Array.from({ length: 14 }, () => Math.floor(r() * 39)));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} role="img" aria-label="Illustration of a neural network with signals flowing between layers">
      <defs>
        <radialGradient id="nf-fade" cx="50%" cy="50%" r="55%">
          <stop offset="55%" stopColor="#fff" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="nf-mask">
          <rect width={W} height={H} fill="url(#nf-fade)" />
        </mask>
      </defs>
      <g mask="url(#nf-mask)" fill="none" strokeLinecap="round">
        {edges.map((e, i) => (
          <path key={i} d={e.d} stroke="rgb(143 211 255 / 0.16)" strokeWidth={e.w} />
        ))}
        {edges
          .filter((e) => e.hot)
          .map((e, i) => (
            <path
              key={`h${i}`}
              d={e.d}
              stroke={i % 4 === 0 ? "#ff5c8a" : "#cfeeff"}
              strokeWidth={1.8}
              strokeDasharray="3 40"
              className="animate-dash"
              style={{ animationDuration: `${e.dur}s`, opacity: 0.9 }}
            />
          ))}
        {nodes.flat().map((p, i) => (
          <g key={`n${i}`}>
            {active.has(i) && <circle cx={p.x} cy={p.y} r={13} fill="#8fd3ff" fillOpacity={0.1} stroke="none" />}
            <circle
              cx={p.x}
              cy={p.y}
              r={active.has(i) ? 5.5 : 4}
              fill={active.has(i) ? "#8fd3ff" : "#071a2d"}
              stroke="#8fd3ff"
              strokeOpacity={0.6}
              strokeWidth={1.4}
            />
          </g>
        ))}
      </g>
    </svg>
  );
}
