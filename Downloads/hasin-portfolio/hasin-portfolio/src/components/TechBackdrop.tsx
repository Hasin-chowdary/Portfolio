/**
 * Site-wide background: a faint dot matrix plus circuit traces that live only
 * in the page margins (≥1280px), with small signal pulses travelling along them.
 * Pure SVG + CSS, no JS. Fixed behind all content; motion stops under
 * prefers-reduced-motion (see globals.css).
 */

// Hand-placed PCB-style traces (45° chamfers) in a 160 × 900 margin strip.
const TRACES = [
  { d: "M0 110H48L72 134V300L96 324H126", pad: [126, 324], dur: 9 },
  { d: "M18 0V54L42 78H118", pad: [118, 78], dur: 7 },
  { d: "M0 236H28L52 260V470", pad: [52, 470], dur: 11 },
  { d: "M0 400H10L30 420V540", pad: [30, 540], dur: 8 },
  { d: "M0 612H82L106 588V452", pad: [106, 452], dur: 10 },
  { d: "M0 708H40L64 732V838L88 862H132", pad: [132, 862], dur: 12 },
] as const;

function Traces({ flip }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 160 900"
      preserveAspectRatio="xMinYMin slice"
      className="h-full w-[160px]"
      style={flip ? { transform: "scale(-1,-1)" } : undefined}
      aria-hidden="true"
    >
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {TRACES.map((t, i) => (
          <g key={i}>
            <path d={t.d} stroke="rgb(143 211 255 / 0.13)" strokeWidth={1.2} />
            <path
              d={t.d}
              pathLength={100}
              stroke="#8fd3ff"
              strokeWidth={1.6}
              strokeDasharray="7 93"
              className="animate-trace"
              style={{
                animationDuration: `${t.dur}s`,
                animationDelay: `${-(i * 1.7 + (flip ? 3.1 : 0))}s`,
                opacity: 0.55,
              }}
            />
            <circle
              cx={t.pad[0]}
              cy={t.pad[1]}
              r={3}
              fill="#071a2d"
              stroke="rgb(143 211 255 / 0.45)"
              strokeWidth={1.2}
              className={i % 2 === (flip ? 1 : 0) ? "animate-pad" : undefined}
              style={{ animationDelay: `${-i * 1.3}s` }}
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function TechBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
      <div className="dot-matrix absolute inset-0" />
      <div className="absolute inset-y-0 left-0 hidden xl:block">
        <Traces />
      </div>
      <div className="absolute inset-y-0 right-0 hidden xl:block">
        <Traces flip />
      </div>
    </div>
  );
}
