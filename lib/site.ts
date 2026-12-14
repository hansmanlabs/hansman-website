/**
 * Site-wide settings and copy. Edit here to update the page without touching layout code.
 */

export const site = {
  name: "Hansman Labs",
  url: "https://hansmanlabs.com",
  title: "Hansman Labs · Technology Consulting & Software Engineering",
  description:
    "Hansman Labs helps businesses with technology consulting, custom software development, AI automation, digital experience, GEO audits, technical SEO, and conversion optimization.",
  tagline: "Software engineering, intelligent automation, and digital innovation—thoughtfully connected.",
  signoff: "built with care, one small tool at a time",
  established: 2026,
  email: "hello@hansmanlabs.com",
  // Set to null to hide the GitHub link in the footer.
  github: "https://github.com/hansmanlabs" as string | null,
} as const;

const mailtoWith = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

export const mailto = mailtoWith("Hello, Hansman Labs");
export const mailtoProject = mailtoWith("Project inquiry");
export const mailtoPartnership = mailtoWith("Technology consulting inquiry");

/**
 * Photo slots. Drop a file in /public/photos and set `src` (e.g. "/photos/hero.jpg") to show it.
 * Until then each slot renders as a tinted panel; in `pnpm dev` it also shows `note` as a reminder.
 */
export type PhotoSlot = { src: string | null; alt: string; note: string };

// Current photos were generated with Figma AI (file: "Hansman Labs website photos"). Swap in real photography any time.

export const photos = {
  hero: {
    src: "/photos/hero.jpg",
    alt: "A bakery owner at the shop counter reviewing their website on a laptop, with handwritten notes beside it.",
    note: "Hero, roughly square (4:3.5), about 1200 x 1050. The studio: a desk, laptop, notebook, natural light.",
  },
  about: {
    src: "/photos/about.jpg",
    alt: "A hand sketching web page layouts in a notebook on a wooden desk, next to a laptop and a cup of coffee.",
    note: "About, portrait 4:5, about 1200 x 1500. A candid working detail: hands on a keyboard, sketches, coffee.",
  },
  design: {
    src: "/photos/design.jpg",
    alt: "Printed phone screen wireframes on a table, with a red pen circling a button.",
    note: "Design card, 4:3. Sketches, wireframes on paper, or type samples.",
  },
  conversion: {
    src: "/photos/conversion.jpg",
    alt: "A shopper tapping the checkout button on a phone inside a small shop.",
    note: "Conversion card, 4:3. A storefront, a checkout counter, or a handshake.",
  },
  implementation: {
    src: "/photos/implementation.jpg",
    alt: "Two people at a table going through a laptop and a printed report with highlighted notes.",
    note: "Implementation card, 4:3. Work in progress: a laptop with code, sticky notes, a whiteboard.",
  },
} satisfies Record<string, PhotoSlot>;

type ServiceCard = {
  id: string;
  photo: keyof typeof photos;
  tone: "charcoal" | "sage" | "clay" | "lavender";
  emoji: string;
  badge: string;
  tag: string;
  title: string;
  subtitle: string;
  body: string;
  capabilities?: readonly string[];
  cta: { label: string; href: string };
};

/** Core service areas and hands-on implementation support. */
export const services = [
  {
    id: "software-engineering",
    photo: "implementation",
    tone: "charcoal",
    emoji: "🛠️",
    badge: "Software engineering",
    tag: "Pillar 1 | Build",
    title: "Software Engineering",
    subtitle: "Practical, scalable software tailored to your business.",
    body: "We design and build dependable software around real business needs—from early product ideas to modern applications and connected systems.",
    capabilities: [
      "Custom web applications",
      "SaaS development",
      "Internal business tools",
      "API development and integrations",
      "Database design",
      "Cloud-based applications",
      "MVP development",
      "Software modernization",
    ],
    cta: { label: "discuss your software project", href: mailtoProject },
  },
  {
    id: "ai-automation",
    photo: "implementation",
    tone: "charcoal",
    emoji: "⚙️",
    badge: "AI & automation",
    tag: "Pillar 2 | Automate",
    title: "AI & Business Automation",
    subtitle: "Reduce manual work with practical, intelligent systems.",
    body: "We combine automation, integrations, and focused AI capabilities to improve efficiency while keeping people in control of important decisions.",
    capabilities: [
      "AI-powered applications",
      "Business workflow automation",
      "AI integrations",
      "Reporting and data automation",
      "System integrations",
      "Internal productivity tools",
      "Process optimization",
    ],
    cta: { label: "discuss an automation", href: mailtoProject },
  },
  {
    id: "digital-experience",
    photo: "design",
    tone: "sage",
    emoji: "🎨",
    badge: "UI/UX & digital experience",
    tag: "Pillar 3 | Experience",
    title: "UI/UX & Digital Experience",
    subtitle: "Make complex digital experiences feel clear and intuitive.",
    body: "We balance business objectives with user needs to improve how people understand, navigate, and use digital products.",
    capabilities: [
      "User interface design",
      "User experience evaluations",
      "Wireframes and interactive prototypes",
      "Customer journey analysis",
      "Responsive design",
      "Usability improvements",
      "Conversion-focused design recommendations",
    ],
    cta: { label: "discuss your project", href: mailtoProject },
  },
  {
    id: "geo-audits",
    photo: "conversion",
    tone: "clay",
    emoji: "📈",
    badge: "Digital growth & GEO",
    tag: "Pillar 4 | Discoverability",
    title: "Digital Growth & GEO Audits",
    subtitle: "Understand how search, AI discovery, and conversion journeys connect.",
    body: "Generative Engine Optimization (GEO) helps make your digital content clear, useful, and discoverable to AI-powered search tools. We assess traditional search, generative discovery, and conversion paths, then provide prioritized recommendations and technical improvements.",
    capabilities: [
      "GEO readiness assessments",
      "AI search visibility analysis",
      "Generative search discoverability",
      "Technical SEO audits",
      "Structured data and schema analysis",
      "Content discoverability assessments",
      "Conversion rate optimization audits",
      "Customer journey and conversion friction analysis",
      "Website performance assessments",
      "Analytics and tracking reviews",
      "Prioritized improvement roadmaps",
    ],
    cta: { label: "discuss an assessment", href: mailtoProject },
  },
  {
    id: "technology-consulting",
    photo: "implementation",
    tone: "lavender",
    emoji: "🧭",
    badge: "Technology consulting",
    tag: "Pillar 5 | Plan",
    title: "Technology Consulting",
    subtitle: "Make informed technology decisions with a practical path forward.",
    body: "We help businesses clarify technical challenges, evaluate options, and identify solutions that fit their goals, operations, and resources.",
    capabilities: [
      "Technical discovery",
      "Software architecture recommendations",
      "Technology and platform selection",
      "Technical feasibility assessments",
      "Business process analysis",
      "Integration planning",
      "Implementation roadmaps",
      "Technical project planning",
      "Software and automation strategy",
    ],
    cta: { label: "discuss your challenge", href: mailtoPartnership },
  },
] as const satisfies ReadonlyArray<ServiceCard>;

export const partnershipBenefits = [
  {
    emoji: "🛠️",
    title: "Technical execution",
    body: "Turn business and marketing initiatives into reliable, production-ready solutions.",
  },
  {
    emoji: "🧩",
    title: "Operational support",
    body: "Coordinate launches, resolve bottlenecks, and improve the workflows that keep work moving.",
  },
  {
    emoji: "📈",
    title: "Continuous improvement",
    body: "Find and implement opportunities across conversion, performance, analytics, and automation.",
  },
] as const;

export const focusAreas = [
  {
    emoji: "⚙️",
    title: "Automation that makes sense.",
    body: "Reducing repetitive tasks so people can spend less time managing work and more time doing meaningful things.",
  },
  {
    emoji: "🧰",
    title: "Tools for everyday work.",
    body: "Practical software shaped by real needs, not unnecessary features.",
  },
  {
    emoji: "✨",
    title: "Thoughtful digital experiences.",
    body: "Clean, intuitive interfaces that make complicated things feel simple.",
  },
] as const;
