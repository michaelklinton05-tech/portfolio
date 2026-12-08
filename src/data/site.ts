// ─────────────────────────────────────────────────────────────
//  Edit everything about the site from this one file.
// ─────────────────────────────────────────────────────────────

export const site = {
  // Shown in this order everywhere ("Okpor Clinton"); callName is used in first-person copy.
  firstName: "Okpor",
  lastName: "Clinton",
  callName: "Clinton",
  role: "Frontend Developer",
  tagline: "I build digital experiences that feel alive — where engineering meets art direction.",
  email: "okporclinton33@gmail.com",
  phone: { display: "+234 808 625 1353", tel: "+2348086251353" },
  whatsapp: { display: "+234 904 099 0548", href: "https://wa.me/2349040990548" },
  location: "Remote · Working worldwide",
  timezone: "UTC",
  url: "https://portfolio-ten-henna-67.vercel.app",
  available: true,
  year: 2026,
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/clinton-o-75a9762ba" },
    { label: "Instagram", href: "https://www.instagram.com/klint__25" },
    { label: "GitHub", href: "https://github.com/michaelklinton05-tech" },
  ],
};

export const nav = [
  { label: "About", href: "#about", n: "01" },
  { label: "Skills", href: "#skills", n: "02" },
  { label: "Work", href: "#work", n: "03" },
  { label: "Journey", href: "#experience", n: "04" },
  { label: "Services", href: "#services", n: "05" },
  { label: "Contact", href: "#contact", n: "06" },
];

export const stats = [
  { value: 3, suffix: "+", label: "Years crafting for the web" },
];

export const journey = [
  { year: "2023", title: "First line of code", text: "Started rebuilding favourite websites from scratch to understand how they move." },
  { year: "2023", title: "First clients", text: "Took on freelance work building marketing sites for small businesses and artists." },
  { year: "2024", title: "Levelling up", text: "Moved from static pages to React, Next.js and scroll-driven motion with GSAP." },
  { year: "2025", title: "WebGL & AI", text: "Went deep on shaders, real-time 3D and AI-driven interfaces." },
  { year: "Now", title: "Independent", text: "Partnering with ambitious brands on experiences people remember." },
];

export type Skill = { name: string; level: number; note: string };
export type SkillGroup = { title: string; blurb: string; accent: string; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Front-end Engineering",
    blurb: "Fast, accessible, component-driven interfaces.",
    accent: "#4d6bff",
    skills: [
      { name: "React", level: 96, note: "Hooks, Server Components, Suspense and design-system architecture." },
      { name: "Next.js", level: 94, note: "App Router, streaming, caching and edge-ready rendering." },
      { name: "TypeScript", level: 92, note: "Strict, type-safe codebases that scale with teams." },
      { name: "Tailwind CSS", level: 95, note: "Token-based design systems with zero dead CSS." },
    ],
  },
  {
    title: "Motion & 3D",
    blurb: "Choreography that guides the eye and tells a story.",
    accent: "#9b5cff",
    skills: [
      { name: "GSAP", level: 93, note: "ScrollTrigger timelines, SplitText reveals, pinned storytelling." },
      { name: "Framer Motion", level: 90, note: "Layout animations, gestures and shared-element transitions." },
      { name: "Three.js / R3F", level: 84, note: "Custom GLSL shaders, particles and interactive scenes." },
      { name: "WebGL / GLSL", level: 78, note: "Noise fields, post-processing and GPU-friendly effects." },
    ],
  },
  {
    title: "Design",
    blurb: "From moodboard to pixel-perfect systems.",
    accent: "#ff6a2b",
    skills: [
      { name: "Figma", level: 92, note: "Auto-layout systems, variables and interactive prototypes." },
      { name: "Art Direction", level: 86, note: "Typography-led concepts with bold, distinctive identities." },
      { name: "UX Research", level: 80, note: "Interviews, journey maps and usability testing." },
      { name: "Blender", level: 70, note: "Modelling and lighting assets for real-time scenes." },
    ],
  },
  {
    title: "Backend & Tooling",
    blurb: "The plumbing that keeps it all fast.",
    accent: "#d4ff3a",
    skills: [
      { name: "Node.js", level: 85, note: "APIs, route handlers and serverless functions." },
      { name: "PostgreSQL", level: 76, note: "Schema design, Prisma/Drizzle and query tuning." },
      { name: "Vercel", level: 90, note: "Preview deployments, edge caching and observability." },
      { name: "AI SDKs", level: 82, note: "Streaming LLM interfaces, tools and structured output." },
    ],
  },
];

export const techCloud = [
  "React", "Next.js", "TypeScript", "GSAP", "Three.js", "WebGL", "Framer Motion", "Tailwind",
  "Node.js", "PostgreSQL", "Figma", "Blender", "Vercel", "GraphQL", "Prisma", "Lenis",
];

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  year: string;
  role: string;
  client: string;
  summary: string;
  description: string;
  challenge: string;
  solution: string;
  /** Optional measurable outcomes; the section is hidden when empty. */
  results?: { value: string; label: string }[];
  stack: string[];
  colors: [string, string];
  preview: "math" | "realty";
  /** Leave empty to hide the button. */
  live?: string;
  source?: string;
};

export const projects: Project[] = [
  {
    slug: "mathmate",
    title: "MathMate",
    kicker: "AI Maths Tutor",
    year: "2026",
    role: "Design & Frontend Development",
    client: "Personal product",
    summary: "An AI maths tutor that doesn't just give the answer: it teaches every step, at your level.",
    description:
      "Snap, speak or type a maths question and MathMate solves it, then walks you through the reasoning: what's given, what's required, the formula, every step and why it works. It covers everything from arithmetic to engineering maths.",
    challenge:
      "Answer apps hand students a result and nothing else, so the concept never sticks. And maths is awkward to enter on a phone or laptop in the first place.",
    solution:
      "Three ways in (photo with an editable transcription, natural speech turned into proper notation, and a typed editor with a maths keyboard and live preview), properly typeset step-by-step solutions, a tutor chat that remembers the problem in front of you, and fresh practice quizzes with hints.",
    stack: ["Next.js", "React", "Tailwind CSS", "KaTeX", "AI"],
    colors: ["#2563eb", "#8b5cf6"],
    preview: "math",
    live: "https://mathmate-lime.vercel.app",
  },
  {
    slug: "luxury-realtor",
    title: "Luxury Realtor",
    kicker: "Real Estate Personal Brand",
    year: "2026",
    role: "Design & Frontend Development",
    client: "Concept build (sample brand)",
    summary: "A quietly luxurious personal brand site for a private property consultant, from curated listings to booking a consultation.",
    description:
      "A complete personal brand website for a private real estate consultant serving Nigeria and international clients. It has an editorial hero, a filterable property collection, services, an interactive market-presence map, a property journal and a detailed enquiry form.",
    challenge:
      "In luxury property the consultant is the brand. The site had to feel calm, premium and trustworthy, and still make it effortless to browse listings and get in touch.",
    solution:
      "A restrained deep-green, cream and gold palette with Cormorant Garamond headlines, GSAP scroll-driven reveals, listings you can filter by type, WhatsApp, email and booking shortcuts, and an enquiry form that captures the location, enquiry type and international phone code.",
    stack: ["React", "Vite", "Tailwind CSS", "GSAP", "React Router"],
    colors: ["#c9a96a", "#2f4a3f"],
    preview: "realty",
    live: "https://luxury-realtor-website.vercel.app",
  },
];

export const experience = [
  {
    period: "2024 — Now",
    role: "Independent Frontend Developer",
    company: "Self-employed",
    points: ["Built MathMate, an AI maths tutor, with Next.js and Tailwind CSS", "Designed and built a luxury real-estate personal brand site with React and GSAP"],
    tag: "Current",
  },
  {
    period: "2023 — 2024",
    role: "Freelance Web Designer",
    company: "Independent",
    points: ["Designed and built sites for small businesses", "Discovered a love for motion and interaction"],
    tag: "Origin",
  },
];


export const services = [
  {
    title: "Creative Development",
    text: "Standout marketing sites and launches with scroll-driven storytelling, WebGL and buttery motion.",
    points: ["GSAP & ScrollTrigger", "Three.js / WebGL", "Headless CMS"],
    icon: "orbit",
    color: "#4d6bff",
  },
  {
    title: "Product Engineering",
    text: "Fast, accessible React and Next.js apps built on maintainable design systems that teams love.",
    points: ["Next.js App Router", "Design systems", "Performance audits"],
    icon: "stack",
    color: "#9b5cff",
  },
  {
    title: "UI / UX & Art Direction",
    text: "Distinctive visual identities and interfaces — from first moodboard to high-fidelity prototype.",
    points: ["Brand-led UI", "Prototyping", "Motion language"],
    icon: "eye",
    color: "#ff6a2b",
  },
  {
    title: "AI Experiences",
    text: "Conversational and generative interfaces that make AI feel useful, fast and human.",
    points: ["Streaming UIs", "Agents & tools", "Generative visuals"],
    icon: "spark",
    color: "#d4ff3a",
  },
];
