import ContactForm from "@/components/contact-form";
import HeroWave from "@/components/hero-wave";
import ProjectVisualFor from "@/components/project-visuals";
import SkillsMarquee from "@/components/skills-marquee";
import { experience, profile, projects } from "@/lib/data";

const socialLinks = [
  { label: "GitHub", href: profile.links.github },
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "Email", href: `mailto:${profile.email}` },
];

export default function Home() {
  return (
    <main id="top">
      {/* HERO */}
      <section
        aria-labelledby="hero-title"
        className="rs-glow rs-glow-blue"
        style={{ padding: "clamp(64px, 9vw, 128px) clamp(20px, 4vw, 32px) clamp(64px, 8vw, 96px)" }}
      >
        <HeroWave />
        <div className="jp-container" style={{ zIndex: 1 }}>
          <div style={{ minWidth: 0, display: "flex", flexDirection: "column", gap: 24 }}>
            <h1 id="hero-title" className="rs-display" style={{ fontSize: "clamp(72px, 12vw, 176px)", letterSpacing: "-0.01em" }}>
              {profile.name}
            </h1>
            <p
              style={{
                margin: "8px 0 0",
                maxWidth: 820,
                fontFamily: "var(--font-favorit)",
                fontSize: "clamp(24px, 2.6vw, 36px)",
                lineHeight: 1.25,
                letterSpacing: "-0.02em",
                color: "var(--ink)",
              }}
            >
              {profile.headline}
            </p>
            <p className="rs-subtitle" style={{ maxWidth: 640 }}>
              {profile.subtitle}
            </p>
            <ul aria-label="Links" style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: "0 28px" }}>
              {socialLinks.map((l) => (
                <li key={l.label}>
                  <a className="jp-link" href={l.href} style={{ fontSize: 16 }}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" aria-labelledby="work-title" className="jp-section">
        <div className="jp-container" style={{ display: "flex", flexDirection: "column", gap: "clamp(48px, 6vw, 80px)" }}>
          <h2 id="work-title" className="rs-display rs-display-xl">Projects</h2>
          {projects.map((p) => (
            <article key={p.id} id={p.id} aria-labelledby={`${p.id}-title`} className="jp-case">
              <div className="jp-case-text">
                <p className="jp-kicker">{p.kicker}</p>
                <h3 id={`${p.id}-title`} className="jp-case-title">{p.title}</h3>
                <dl className="jp-case-dl">
                  <div><dt>Problem</dt><dd>{p.problem}</dd></div>
                  <div><dt>Built</dt><dd>{p.built}</dd></div>
                  <div><dt>Results</dt><dd>{p.results}</dd></div>
                </dl>
                <a className="jp-link" href={p.link.href} style={{ alignSelf: "flex-start" }}>
                  {p.link.label}
                </a>
              </div>
              <ProjectVisualFor visual={p.visual} />
            </article>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" aria-labelledby="exp-title" className="jp-section" style={{ paddingBottom: 0 }}>
        <div className="jp-container" style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          <h2 id="exp-title" className="rs-display rs-display-xl">Experience</h2>
          <ol className="jp-roles">
            {experience.map((r) => (
              <li key={r.company} className="jp-role">
                <span className="jp-role-dates">{r.dates}</span>
                <span className="jp-role-title">
                  {r.title} <span>· {r.company}</span>
                </span>
                <span className="jp-role-summary">{r.summary}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" aria-labelledby="skills-title" style={{ padding: "clamp(64px, 8vw, 96px) 0" }}>
        <div className="jp-container" style={{ padding: "0 clamp(20px, 4vw, 32px)" }}>
          <h2 id="skills-title" className="rs-display rs-display-xl">Skills</h2>
        </div>
        <SkillsMarquee />
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        aria-labelledby="contact-title"
        className="rs-glow rs-glow-green"
        style={{ padding: "clamp(64px, 8vw, 96px) clamp(20px, 4vw, 32px) 0" }}
      >
        <div className="jp-container" style={{ display: "flex", flexWrap: "wrap", gap: "48px 64px", alignItems: "flex-start" }}>
          <div style={{ flex: "1 1 400px", minWidth: 0, display: "flex", flexDirection: "column", gap: 24 }}>
            <h2 id="contact-title" className="rs-display rs-display-xl">Contact</h2>
            <p className="rs-subtitle" style={{ maxWidth: 460 }}>{profile.contactNote}</p>
            <a className="jp-link" href={`mailto:${profile.email}`} style={{ alignSelf: "flex-start", fontSize: 16 }}>
              {profile.email}
            </a>
          </div>
          <ContactForm />
        </div>
        <footer className="jp-container jp-footer">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <ul aria-label="Elsewhere" style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", gap: "0 20px" }}>
            {socialLinks.map((l) => (
              <li key={l.label}>
                <a className="jp-link" href={l.href} style={{ fontSize: 12, fontFamily: "var(--font-ui)", fontWeight: 400, letterSpacing: 0, textUnderlineOffset: 4 }}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </section>
    </main>
  );
}
