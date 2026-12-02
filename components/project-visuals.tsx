import type { ProjectVisual } from "@/lib/data";

function OptimizerChart() {
  const bars = [
    { label: "Bayesian optimizer", value: 87.8, color: "var(--ink)", strong: true },
    { label: "Rule-based windows", value: 68.6, color: "var(--stone)", strong: false },
  ];
  const lift = bars[0].value - bars[1].value;
  const relative = Math.round((bars[0].value / bars[1].value - 1) * 100);

  return (
    <figure className="jp-case-figure">
      <div className="rs-card" style={{ gap: 22 }}>
        <p style={{ margin: 0, fontSize: 12, lineHeight: 1.5, color: "var(--mute)" }}>
          Profit captured · oracle (hindsight) = 100%
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "var(--charcoal)" }}>
            <span>Oracle</span>
            <span style={{ fontVariantNumeric: "tabular-nums" }}>100%</span>
          </div>
          <div style={{ height: 12, borderRadius: 4, border: "1px dashed var(--hairline-strong)", boxSizing: "border-box" }} />
        </div>
        {bars.map((b) => (
          <div key={b.label} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 14,
                fontWeight: b.strong ? 500 : 400,
                color: b.strong ? "var(--ink)" : "var(--charcoal)",
              }}
            >
              <span>{b.label}</span>
              <span style={{ fontVariantNumeric: "tabular-nums" }}>{b.value}%</span>
            </div>
            <div style={{ height: 12, borderRadius: 4, background: "var(--hairline)" }}>
              <div style={{ width: `${b.value}%`, height: "100%", borderRadius: 4, background: b.color }} />
            </div>
          </div>
        ))}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "4px 16px",
            alignItems: "baseline",
            paddingTop: 18,
            borderTop: "1px solid var(--hairline)",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-favorit)",
              fontSize: "clamp(40px, 4vw, 56px)",
              lineHeight: 1.2,
              letterSpacing: "-0.05em",
              color: "var(--ink)",
            }}
          >
            +{lift.toFixed(1)} pts
          </span>
          <span style={{ fontSize: 14, lineHeight: 1.43, color: "var(--charcoal)" }}>
            about {relative}% more profit than rule-based windows
          </span>
        </div>
      </div>
      <figcaption className="sr-only-figcaption">
        Bar chart: the Bayesian optimizer captures 87.8% of oracle profit; rule-based windows capture 68.6%.
      </figcaption>
    </figure>
  );
}

const CIRC = 2 * Math.PI * 19;
const knobs = (
  [
    ["Cutoff", 0.62],
    ["Res", 0.35],
    ["Attack", 0.18],
    ["Release", 0.74],
  ] as const
).map(([label, v]) => ({
  label,
  dash: `${(0.75 * CIRC * v).toFixed(1)} ${CIRC.toFixed(1)}`,
  rot: `rotate(${(-135 + 270 * v).toFixed(0)} 24 24)`,
}));
const heldKeys = new Set([2, 4, 6]);
const blackKeys = [0, 1, 3, 4, 5, 7, 8, 10, 11, 12];

function SynthMock() {
  return (
    <figure className="jp-case-figure">
      <div
        role="img"
        aria-label="Illustration of the P5X synth plugin: waveform display, four knobs and a keyboard with a chord held"
        style={{
          background: "var(--surface-deep)",
          border: "1px solid var(--hairline-strong)",
          borderRadius: 12,
          padding: "clamp(18px, 3vw, 24px)",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 18, fontWeight: 500, letterSpacing: "-0.3px", color: "var(--ink)" }}>P5X</span>
          <span style={{ fontSize: 12, lineHeight: 1.5, color: "var(--mute)" }}>Poly · 5 voices</span>
        </div>
        <div style={{ border: "1px solid var(--hairline)", borderRadius: 8, padding: 10, background: "var(--surface-card)" }}>
          <svg aria-hidden="true" viewBox="0 0 400 100" preserveAspectRatio="none" style={{ display: "block", width: "100%", height: 90 }}>
            <path d="M0 50 C25 12 50 12 75 50 S125 88 150 50 S200 12 225 50 S275 88 300 50 S350 12 375 50 L400 68" fill="none" stroke="#464a4d" strokeWidth="2" />
            <path d="M0 72 L66 22 L66 78 L133 22 L133 78 L200 22 L200 78 L266 22 L266 78 L333 22 L333 78 L400 30" fill="none" stroke="#fcfdff" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: 8 }}>
          {knobs.map((k) => (
            <div key={k.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <svg aria-hidden="true" width="48" height="48" viewBox="0 0 48 48">
                <circle cx="24" cy="24" r="19" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="3" />
                <circle cx="24" cy="24" r="19" fill="none" stroke="#fcfdff" strokeWidth="3" strokeLinecap="round" strokeDasharray={k.dash} transform="rotate(135 24 24)" />
                <line x1="24" y1="24" x2="24" y2="10" stroke="#fcfdff" strokeWidth="2" strokeLinecap="round" transform={k.rot} />
              </svg>
              <span style={{ fontSize: 12, lineHeight: 1.5, color: "var(--mute)" }}>{k.label}</span>
            </div>
          ))}
        </div>
        <div style={{ position: "relative", height: 60, display: "flex", borderRadius: 4, overflow: "hidden" }}>
          {Array.from({ length: 14 }, (_, i) => (
            <div key={i} style={{ flex: "1 1 0", height: "100%", background: heldKeys.has(i) ? "#a1a4a5" : "#fcfdff", borderRight: "1px solid #06060a" }} />
          ))}
          {blackKeys.map((i) => (
            <div
              key={`b${i}`}
              style={{ position: "absolute", top: 0, left: `${((i + 1) / 14) * 100 - 2.2}%`, width: "4.4%", height: 36, background: "#06060a", borderRadius: "0 0 3px 3px" }}
            />
          ))}
        </div>
      </div>
    </figure>
  );
}

const rowWidths = ["74%", "58%", "66%", "48%"];

function ThemePanel({ dark }: { dark: boolean }) {
  return (
    <div
      style={{
        flex: "1 1 0",
        minWidth: 0,
        background: dark ? "var(--surface-card)" : "var(--paper)",
        color: dark ? "var(--ink)" : "var(--on-light)",
        padding: 16,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", minHeight: 22 }}>
        <span style={{ fontSize: 13, fontWeight: 500 }}>Up For Grabs</span>
        {dark && (
          <span
            style={{
              width: 34,
              height: 18,
              borderRadius: 9999,
              background: "var(--surface-elevated)",
              border: "1px solid var(--hairline-strong)",
              boxSizing: "border-box",
              position: "relative",
            }}
          >
            <span style={{ position: "absolute", right: 2, top: 2, width: 12, height: 12, borderRadius: 9999, background: "var(--ink)" }} />
          </span>
        )}
      </div>
      {rowWidths.map((w) => {
        const chip = dark
          ? { background: "var(--surface-elevated)", border: "1px solid var(--hairline-strong)", boxSizing: "border-box" as const }
          : { background: "#f1f7fe" };
        return (
          <div key={w} style={{ display: "flex", flexDirection: "column", gap: 6, padding: "10px 0", borderTop: `1px solid ${dark ? "var(--hairline)" : "#f1f7fe"}` }}>
            <div style={{ width: w, height: 8, borderRadius: 4, background: dark ? "#464a4d" : "#a1a4a5" }} />
            <div style={{ display: "flex", gap: 6 }}>
              <span style={{ width: 48, height: 12, borderRadius: 9999, ...chip }} />
              <span style={{ width: 32, height: 12, borderRadius: 9999, ...chip }} />
            </div>
          </div>
        );
      })}
      <span style={{ fontSize: 12, lineHeight: 1.5, color: dark ? "var(--mute)" : "var(--on-light-mute)" }}>{dark ? "After" : "Before"}</span>
    </div>
  );
}

function ThemeCompare() {
  return (
    <figure className="jp-case-figure">
      <div
        role="img"
        aria-label="Illustration of the Up For Grabs project list: the light original beside the new dark theme"
        style={{ border: "1px solid var(--hairline-strong)", borderRadius: 12, overflow: "hidden", display: "flex" }}
      >
        <ThemePanel dark={false} />
        <ThemePanel dark />
      </div>
    </figure>
  );
}

export default function ProjectVisualFor({ visual }: { visual: ProjectVisual }) {
  switch (visual) {
    case "optimizer-chart":
      return <OptimizerChart />;
    case "synth":
      return <SynthMock />;
    case "theme-compare":
      return <ThemeCompare />;
  }
}
