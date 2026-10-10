// Page-wide premium backdrop: slow aurora glow, a faded dot grid and fine film
// grain. Colors come from CSS variables (see globals.css)
// so dark and light themes each get their own look.
const AURORA = [
  { size: 760, top: "-14%", left: "-12%", color: "var(--aurora-violet)", anim: "aurora-a", dur: 48 },
  { size: 700, top: "6%", left: "62%", color: "var(--aurora-cyan)", anim: "aurora-b", dur: 56 },
  { size: 820, top: "46%", left: "-16%", color: "var(--aurora-pink)", anim: "aurora-b", dur: 62 },
  { size: 740, top: "60%", left: "64%", color: "var(--aurora-violet)", anim: "aurora-a", dur: 52 },
  { size: 640, top: "88%", left: "22%", color: "var(--aurora-cyan)", anim: "aurora-c", dur: 58 },
];

export default function FloatingBubbles() {
  return (
    <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {AURORA.map((a, i) => (
        <div
          key={`aurora-${i}`}
          className={`bg-aurora absolute rounded-full blur-[70px] sm:blur-[140px] ${i >= 3 ? "max-sm:hidden" : ""}`}
          style={{
            width: a.size,
            height: a.size,
            top: a.top,
            left: a.left,
            background: a.color,
            animation: `${a.anim} ${a.dur}s ease-in-out infinite`,
          }}
        />
      ))}

      <div className="bg-dots absolute inset-0" />

      <div className="bg-vignette absolute inset-0" />
      <div className="bg-grain absolute inset-0 max-sm:hidden" />
    </div>
  );
}
