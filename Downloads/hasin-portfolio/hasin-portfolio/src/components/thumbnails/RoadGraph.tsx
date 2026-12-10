/**
 * Illustrative road-network graph: ring roads, radial arterials and a
 * predicted route, inspired by the Hyderabad traffic project.
 * Deterministic (seeded) so server and client render identically.
 * It is an illustration, not real project output.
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

const C = 300;
const RINGS = [72, 140, 208, 268];
const SPOKES = 12;

type Pt = { x: number; y: number };
type Edge = { d: string; kind: "free" | "slow" | "jam"; major: boolean };

function build(seed: number) {
  const r = rng(seed);
  const angles = Array.from({ length: SPOKES }, (_, j) => (j / SPOKES) * Math.PI * 2 + (r() - 0.5) * 0.18);
  const nodes: Pt[][] = RINGS.map((rad, i) =>
    angles.map((a) => {
      const jitter = i === RINGS.length - 1 ? 3 : 9;
      return {
        x: C + Math.cos(a) * rad + (r() - 0.5) * jitter,
        y: C + Math.sin(a) * rad * 0.94 + (r() - 0.5) * jitter,
      };
    }),
  );

  const kindOf = (): Edge["kind"] => {
    const v = r();
    return v < 0.13 ? "jam" : v < 0.38 ? "slow" : "free";
  };
  const line = (p: Pt, q: Pt) => `M${p.x.toFixed(1)} ${p.y.toFixed(1)}L${q.x.toFixed(1)} ${q.y.toFixed(1)}`;
  const arc = (p: Pt, q: Pt, rad: number) =>
    `M${p.x.toFixed(1)} ${p.y.toFixed(1)}A${rad} ${rad * 0.94} 0 0 1 ${q.x.toFixed(1)} ${q.y.toFixed(1)}`;

  const edges: Edge[] = [];
  const center = { x: C, y: C };
  nodes.forEach((ring, i) =>
    ring.forEach((p, j) => {
      edges.push({ d: arc(p, ring[(j + 1) % SPOKES], RINGS[i]), kind: kindOf(), major: i === RINGS.length - 1 });
      const inner = i === 0 ? center : nodes[i - 1][j];
      edges.push({ d: line(inner, p), kind: kindOf(), major: j % 3 === 0 });
      if (i > 0 && r() < 0.28) edges.push({ d: line(nodes[i - 1][j], nodes[i][(j + 1) % SPOKES]), kind: kindOf(), major: false });
    }),
  );

  // Predicted route: in along an arterial, around a ring, out to the core.
  const n = (i: number, j: number) => nodes[i][j];
  const routeD = [
    `M${n(3, 8).x.toFixed(1)} ${n(3, 8).y.toFixed(1)}`,
    `L${n(2, 8).x.toFixed(1)} ${n(2, 8).y.toFixed(1)}`,
    `A${RINGS[2]} ${RINGS[2] * 0.94} 0 0 1 ${n(2, 9).x.toFixed(1)} ${n(2, 9).y.toFixed(1)}`,
    `A${RINGS[2]} ${RINGS[2] * 0.94} 0 0 1 ${n(2, 10).x.toFixed(1)} ${n(2, 10).y.toFixed(1)}`,
    `L${n(1, 10).x.toFixed(1)} ${n(1, 10).y.toFixed(1)}`,
    `A${RINGS[1]} ${RINGS[1] * 0.94} 0 0 1 ${n(1, 11).x.toFixed(1)} ${n(1, 11).y.toFixed(1)}`,
    `L${n(0, 11).x.toFixed(1)} ${n(0, 11).y.toFixed(1)}`,
  ].join("");

  return { nodes, edges, routeD, start: n(3, 8), end: n(0, 11) };
}

const stroke = { free: "rgb(143 211 255 / 0.28)", slow: "rgb(143 211 255 / 0.55)", jam: "#ff5c8a" };

export function RoadGraph({
  id,
  animated = true,
  seed = 7,
  className = "",
}: {
  id: string;
  animated?: boolean;
  seed?: number;
  className?: string;
}) {
  const { nodes, edges, routeD, start, end } = build(seed);
  const fade = `${id}-fade`;
  const mask = `${id}-mask`;

  return (
    <svg viewBox="0 0 600 600" className={className} role="img" aria-label="Illustration of a city road network with a predicted route">
      <defs>
        <radialGradient id={fade} cx="50%" cy="50%" r="50%">
          <stop offset="62%" stopColor="#fff" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id={mask}>
          <rect width="600" height="600" fill={`url(#${fade})`} />
        </mask>
      </defs>
      <g mask={`url(#${mask})`} fill="none" strokeLinecap="round">
        {edges.map((e, i) => (
          <path
            key={i}
            d={e.d}
            stroke={stroke[e.kind]}
            strokeWidth={e.major ? 2.4 : e.kind === "jam" ? 1.8 : 1.1}
          />
        ))}
        {animated &&
          edges
            .filter((e) => e.major)
            .map((e, i) => (
              <path
                key={`p${i}`}
                d={e.d}
                stroke="#cfeeff"
                strokeWidth={2.2}
                strokeDasharray="1.5 22"
                className="animate-dash"
                style={{ animationDuration: `${4 + (i % 5)}s`, opacity: 0.8 }}
              />
            ))}
        {nodes.flat().map((p, i) => (
          <circle key={`n${i}`} cx={p.x} cy={p.y} r={2.1} fill="#8fd3ff" fillOpacity={0.55} stroke="none" />
        ))}
        <path d={routeD} stroke="#04111f" strokeWidth={7} />
        <path
          d={routeD}
          stroke="#ffffff"
          strokeWidth={3}
          strokeDasharray={animated ? "10 7" : undefined}
          className={animated ? "animate-dash" : undefined}
          style={animated ? { animationDuration: "3.5s" } : undefined}
        />
        <circle cx={start.x} cy={start.y} r={9} fill="#04111f" stroke="#fff" strokeWidth={2.5} />
        <circle cx={end.x} cy={end.y} r={13} fill="#ff5c8a" fillOpacity={0.18} stroke="none" />
        <circle cx={end.x} cy={end.y} r={6} fill="#ff5c8a" stroke="none" />
      </g>
    </svg>
  );
}
