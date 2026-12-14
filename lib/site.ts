/**
 * Site-wide settings and copy. Edit here to update the page without touching layout code.
 */

export const site = {
  name: "Hansman Labs",
  url: "https://hansmanlabs.com",
  title: "Hansman Labs · Shopify Development & Marketing Operations",
  description:
    "Hansman Labs provides Shopify and Shopify Plus development, marketing operations, SEO, conversion optimization, custom software, and automation.",
  tagline: "Shopify development and marketing operations—thoughtfully connected.",
  signoff: "built with care, one small tool at a time",
  established: 2026,
  email: "hello@hansmanlabs.com",
  // Set to null to hide the GitHub link in the footer.
  github: "https://github.com/hansmanlabs" as string | null,
} as const;

const mailtoWith = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

export const mailto = mailtoWith("Hello, Hansman Labs");
export const mailtoProject = mailtoWith("Project inquiry");
export const mailtoPartnership = mailtoWith("Shopify development and operations inquiry");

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
    id: "shopify-development",
    photo: "implementation",
    tone: "charcoal",
    emoji: "🛍️",
    badge: "Shopify development",
    tag: "Pillar 1 | Shopify",
    title: "Shopify & Shopify Plus Development",
    subtitle: "Build and extend the storefront your business depends on.",
    body: "Hands-on Shopify development for growing brands—from storefront experiences and custom functionality to the integrations that keep commerce moving.",
    capabilities: [
      "Custom storefront development",
      "Liquid and theme customization",
      "Custom Shopify applications",
      "Shopify Functions",
      "API and third-party integrations",
      "Store migrations",
    ],
    cta: { label: "discuss your Shopify project", href: mailtoPartnership },
  },
  {
    id: "marketing-operations",
    photo: "implementation",
    tone: "sage",
    emoji: "🧭",
    badge: "Marketing operations",
    tag: "Pillar 2 | Operations",
    title: "Marketing & E-Commerce Operations",
    subtitle: "Move initiatives from plan to launch.",
    body: "Hands-on coordination and storefront support alongside your marketing, creative, and operations teams.",
    capabilities: [
      "Marketing project coordination",
      "Product and campaign launches",
      "Product catalog and merchandising management",
      "Promotional setup",
      "Cross-functional coordination",
      "Technical QA and launch readiness",
      "Ongoing storefront management",
    ],
    cta: { label: "discuss your operations", href: mailtoPartnership },
  },
  {
    id: "conversion",
    photo: "conversion",
    tone: "clay",
    emoji: "📈",
    badge: "SEO & conversion",
    tag: "Pillar 3 | Growth",
    title: "SEO & Conversion Optimization",
    subtitle: "Turn more discovery into meaningful action.",
    body: "Use technical insight, testing, and customer experience improvements to strengthen search visibility and conversion performance.",
    capabilities: [
      "Technical SEO",
      "Conversion rate optimization",
      "A/B testing and experimentation",
      "Website audits",
      "Analytics and tracking",
      "UI/UX and performance improvements",
    ],
    cta: { label: "discuss your project", href: mailtoProject },
  },
  {
    id: "software-development",
    photo: "design",
    tone: "lavender",
    emoji: "⚙️",
    badge: "Software & automation",
    tag: "Pillar 4 | Software",
    title: "Software Development & Automation",
    subtitle: "Build practical systems around the way your business works.",
    body: "We create custom software and automations for Shopify brands and for businesses outside Shopify that need thoughtful, hands-on technical execution.",
    capabilities: [
      "Custom web applications",
      "API integrations",
      "AI-powered solutions",
      "Business workflow automation",
      "Internal tools",
    ],
    cta: { label: "discuss your project", href: mailtoProject },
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
