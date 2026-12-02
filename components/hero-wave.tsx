// Decorative dot field from the design: fades in toward the right, ripples left to right.
const COLS = 28;
const ROWS = 14;

const dots = Array.from({ length: ROWS * COLS }, (_, i) => {
  const r = Math.floor(i / COLS);
  const c = i % COLS;
  const x = c / (COLS - 1);
  const y = r / (ROWS - 1);
  const edge = Math.sin(Math.PI * y);
  const opacity = (0.08 + 0.62 * x * x) * (0.35 + 0.65 * edge);
  const delay = -(c * 0.14 + r * 0.07);
  return { opacity: opacity.toFixed(2), delay: `${delay.toFixed(2)}s` };
});

export default function HeroWave() {
  return (
    <div className="jp-wave" aria-hidden="true">
      {dots.map((d, i) => (
        <span key={i} className="jp-wave-dot" style={{ opacity: Number(d.opacity), animationDelay: d.delay }} />
      ))}
    </div>
  );
}
