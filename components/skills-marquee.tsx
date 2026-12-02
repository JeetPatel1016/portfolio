import { skillRows, type SkillIcon } from "@/lib/data";

const icons: Record<SkillIcon, string> = {
  front: "M4.5 3.5h11a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2zM2.5 7.5h15",
  back: "M4.5 3h11A1.5 1.5 0 0 1 17 4.5v3A1.5 1.5 0 0 1 15.5 9h-11A1.5 1.5 0 0 1 3 7.5v-3A1.5 1.5 0 0 1 4.5 3zM4.5 11h11a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 3 15.5v-3A1.5 1.5 0 0 1 4.5 11zM6 6h.01M6 14h.01",
  data: "M3 17h14M5.5 14V9M10 14V4.5M14.5 14v-7",
  sys: "M6.5 5h7A1.5 1.5 0 0 1 15 6.5v7a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 5 13.5v-7A1.5 1.5 0 0 1 6.5 5zM8 2.5V5M12 2.5V5M8 15v2.5M12 15v2.5M2.5 8H5M2.5 12H5M15 8h2.5M15 12h2.5",
  ui: "M10 3a7 7 0 1 0 0 14a7 7 0 1 0 0-14zM10 3v14",
  infra: "M6 15.5h8.5a3.5 3.5 0 0 0 .4-7A5 5 0 0 0 5.2 8 3.75 3.75 0 0 0 6 15.5z",
};

function Icon({ kind }: { kind: SkillIcon }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="#a1a4a5" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
      <path d={icons[kind]} />
    </svg>
  );
}

// Copies of each row in the track. The animation moves the track by -50%, so
// half of it (COPIES / 2 sets) must be at least as wide as the container (max 1440px).
// Each row is about 1,000–1,200px wide, so 4 copies leave no gap at any width.
const COPIES = 4;

export default function SkillsMarquee() {
  return (
    <div style={{ marginTop: 48, display: "flex", flexDirection: "column", gap: 20 }}>
      {skillRows.map((row) => (
        <div key={row.label} className="jp-marquee">
          <div className={row.reverse ? "jp-marquee-track jp-marquee-reverse" : "jp-marquee-track"}>
            <ul className="jp-marquee-set" aria-label={row.label}>
              {row.items.map((it) => (
                <li key={it.name} className="jp-marquee-item">
                  <Icon kind={it.icon} />
                  {it.name}
                </li>
              ))}
            </ul>
            {/* Visual repeats for a seamless loop; hidden from assistive tech. */}
            {Array.from({ length: COPIES - 1 }, (_, copy) => (
              <div key={copy} className="jp-marquee-set" aria-hidden="true">
                {row.items.map((it) => (
                  <span key={it.name} className="jp-marquee-item">
                    <Icon kind={it.icon} />
                    {it.name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
