/** Illustrative weekly slot-booking grid for the gym portal. Not a screenshot. */
export function ScheduleArt({ className = "" }: { className?: string }) {
  const days = 6;
  const slots = 5;
  // 0 free, 1 booked, 2 full (capacity reached), 3 your booking
  const pattern = [
    [1, 2, 0, 1, 0],
    [0, 1, 1, 3, 0],
    [2, 1, 0, 0, 1],
    [1, 0, 3, 1, 2],
    [0, 1, 1, 0, 0],
    [1, 2, 0, 1, 0],
  ];
  const fill = ["rgb(143 211 255 / 0.06)", "rgb(143 211 255 / 0.32)", "rgb(255 92 138 / 0.75)", "#ffffff"];
  const cw = 46;
  const ch = 34;
  const gap = 8;
  const ox = (380 - (days * cw + (days - 1) * gap)) / 2;
  const oy = 64;
  return (
    <svg viewBox="0 0 380 300" className={className} role="img" aria-label="Illustration of a weekly gym slot-booking grid">
      {Array.from({ length: days }).map((_, d) => (
        <rect key={`d${d}`} x={ox + d * (cw + gap) + 12} y={36} width={cw - 24} height={6} rx={3} fill="rgb(143 211 255 / 0.3)" />
      ))}
      {pattern.map((col, d) =>
        col.slice(0, slots).map((v, s) => (
          <rect
            key={`${d}-${s}`}
            x={ox + d * (cw + gap)}
            y={oy + s * (ch + gap)}
            width={cw}
            height={ch}
            rx={8}
            fill={fill[v]}
            stroke="rgb(143 211 255 / 0.14)"
          />
        )),
      )}
    </svg>
  );
}
