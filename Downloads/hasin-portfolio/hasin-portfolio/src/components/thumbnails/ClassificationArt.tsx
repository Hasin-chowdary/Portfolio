/** Illustrative ROC-style chart for the disease prediction project. Not real results. */
export function ClassificationArt({ className = "" }: { className?: string }) {
  // Three stylised curves, one per prediction task.
  const curves = [
    { d: "M40 260 C 52 120, 110 70, 340 40", color: "#8fd3ff", o: 1 },
    { d: "M40 260 C 64 150, 140 92, 340 40", color: "#8fd3ff", o: 0.55 },
    { d: "M40 260 C 80 176, 170 110, 340 40", color: "#ff5c8a", o: 0.9 },
  ];
  return (
    <svg viewBox="0 0 380 300" className={className} role="img" aria-label="Illustration of ROC curves comparing classifiers">
      <g stroke="rgb(143 211 255 / 0.08)">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={`h${i}`} x1="40" x2="340" y1={40 + i * 44} y2={40 + i * 44} />
        ))}
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={`v${i}`} y1="40" y2="260" x1={40 + i * 50} x2={40 + i * 50} />
        ))}
      </g>
      <path d="M40 260 L340 40" stroke="rgb(196 213 230 / 0.35)" strokeDasharray="4 6" fill="none" />
      <path d="M40 260 C 52 120, 110 70, 340 40 L340 260 Z" fill="rgb(143 211 255 / 0.07)" />
      {curves.map((c, i) => (
        <path key={i} d={c.d} fill="none" stroke={c.color} strokeOpacity={c.o} strokeWidth={2.6} strokeLinecap="round" />
      ))}
      <path d="M40 40 V260 H340" fill="none" stroke="rgb(143 211 255 / 0.35)" strokeWidth={1.5} />
    </svg>
  );
}
