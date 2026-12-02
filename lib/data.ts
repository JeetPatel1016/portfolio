// All site content lives here. Components only render it.
// Sources: Notion "Job Search HQ" (employment, skills, P5X) and
// campaign-optimizer/notes/resume-and-linkedin.md (Campaign Optimizer numbers, measured 2026-12-02).
// Layout and copy structure follow the "Portfolio Overhaul" Claude Design artifact.

export const profile = {
  name: "Jeet Patel",
  headline: "Full-stack engineer for data-heavy products.",
  subtitle: "I build front ends in React and TypeScript and back ends in Python and Node.",
  contactNote: "I'm open to full-time full-stack roles. Send me a message and I'll get back to you.",
  email: "jeetpatel1011@gmail.com",
  links: {
    github: "https://github.com/JeetPatel1016",
    linkedin: "https://www.linkedin.com/in/jeet-patel-ba0468214/",
  },
} as const;

export type ProjectMedia =
  | {
      kind: "video";
      // "autoplay": muted loop while on screen. "click": poster + play button, plays with sound.
      playback: "autoplay" | "click";
      src: string;
      poster: string;
      alt: string;
      width: number;
      height: number;
    }
  | { kind: "image"; src: string; alt: string; width: number; height: number };

export type Project = {
  id: string;
  kicker: string;
  title: string;
  problem: string;
  built: string;
  results: string;
  link: { label: string; href: string };
  media: ProjectMedia;
};

export const projects: Project[] = [
  {
    id: "campaign-optimizer",
    kicker: "01 · Data and optimization",
    title: "Campaign Optimizer",
    problem:
      "Ad revenue keeps arriving for days after a click, so 7-day ROAS rules read recent results about 18% low and pause campaigns that are actually profitable.",
    built:
      "A Bayesian optimizer that corrects ROAS for late revenue and decides on posterior probabilities, with a FastAPI and DuckDB backend, a React dashboard and a simulator that knows the true outcome.",
    results:
      "87.8% of oracle profit on held-out simulations, compared with 68.6% for rule-based windows, and 2 profitable campaigns wrongly paused per run instead of 32.",
    link: { label: "View the source →", href: "https://github.com/JeetPatel1016/campaign-optimizer" },
    media: {
      kind: "video",
      playback: "autoplay",
      src: "/projects/campaign-optimizer.mp4",
      poster: "/projects/campaign-optimizer-poster.webp",
      alt: "Demo of the Campaign Optimizer dashboard: daily recommendations, a campaign's ROAS corrected for late revenue, and backtest results against an oracle",
      width: 1280,
      height: 720,
    },
  },
  {
    id: "p5x",
    kicker: "02 · Audio and systems",
    title: "P5X",
    problem:
      "Modelling a classic 5-voice analog poly synth in software, on an audio thread that must never block or allocate memory.",
    built:
      "A polyphonic synthesizer plugin in C++20 and JUCE 8: 5, 8 or 10 voices, anti-aliased oscillators and a self-oscillating ladder filter, all DSP written from scratch, shipped as a VST3 and a standalone app.",
    results:
      "167 automated tests, saw aliasing below −54 dB up to C8, and about 6% of one CPU core with 5 voices held.",
    link: { label: "View the source →", href: "https://github.com/JeetPatel1016/p5x" },
    media: {
      kind: "video",
      playback: "click",
      src: "/projects/p5x-demo.mp4",
      poster: "/projects/p5x.webp",
      alt: "P5X demo with sound: a chord progression and melody played on the Demo Square Pad patch while the filter cutoff opens",
      width: 1920,
      height: 1080,
    },
  },
  {
    id: "up-for-grabs",
    kicker: "03 · Open source and UI",
    title: "Up For Grabs",
    problem:
      "Up For Grabs lists open-source projects with tasks for new contributors. Its dark mode was hard to read and had accessibility gaps.",
    built: "An open-source dark-mode redesign of the project listing, with accessibility improvements across the site.",
    // TODO(Jeet): replace with a measured result (PR merged, contrast ratios met) and link the PR.
    results: "Merged into the live site at up-for-grabs.net.",
    link: { label: "Visit the site →", href: "https://up-for-grabs.net/" },
    media: {
      kind: "image",
      src: "/projects/up-for-grabs.webp",
      alt: "The Up For Grabs home page in the redesigned dark theme",
      width: 2400,
      height: 1350,
    },
  },
];

export type Role = {
  dates: string;
  title: string;
  company: string;
  summary: string;
};

export const experience: Role[] = [
  {
    dates: "Nov 2025 – Sep 2026",
    title: "Software Developer",
    company: "Adknown",
    summary:
      "Worked on the AI campaign pipeline that took weekly launches from about 400 to 1,300 campaigns, and cut Athena query costs in the revenue ETL by 28%.",
  },
  {
    dates: "Oct 2024 – Oct 2025",
    title: "Full Stack Developer",
    company: "Netizens Technologies",
    summary:
      "Led 5 engineers on a NestJS, PostgreSQL and React community platform, and cut client AWS spend by about 20%.",
  },
  {
    dates: "Jan 2022 – Apr 2023",
    title: "Web Developer",
    company: "Jemistry Info Solutions",
    // TODO(Jeet): confirm. Taken from the previous portfolio; Notion has only draft bullets for this role.
    summary: "Updated a PHP ERP web app for a prawn-farming client to match new processes and improve report accuracy.",
  },
];

export type SkillIcon = "front" | "back" | "data" | "sys" | "ui" | "infra";

export const skillRows: { label: string; reverse?: boolean; items: { name: string; icon: SkillIcon }[] }[] = [
  {
    label: "Engineering skills",
    items: [
      { name: "React", icon: "front" },
      { name: "TypeScript", icon: "front" },
      { name: "Next.js", icon: "front" },
      { name: "Python", icon: "back" },
      { name: "FastAPI", icon: "back" },
      { name: "Node", icon: "back" },
      { name: "NestJS", icon: "back" },
      { name: "PostgreSQL", icon: "back" },
      { name: "MySQL", icon: "back" },
      { name: "Redis", icon: "back" },
      { name: "AWS", icon: "infra" },
      { name: "Docker", icon: "infra" },
      { name: "GitHub Actions", icon: "infra" },
    ],
  },
  {
    label: "Data, systems and UI skills",
    reverse: true,
    items: [
      { name: "Bayesian modelling", icon: "data" },
      { name: "DuckDB", icon: "data" },
      { name: "Airflow ETL", icon: "data" },
      { name: "AWS Athena", icon: "data" },
      { name: "LLM integration", icon: "data" },
      { name: "C++", icon: "sys" },
      { name: "Real-time audio", icon: "sys" },
      { name: "Theming and dark mode", icon: "ui" },
      { name: "Accessible contrast", icon: "ui" },
    ],
  },
];
