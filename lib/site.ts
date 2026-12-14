/**
 * Site-wide settings and copy. Edit here to update the page without touching layout code.
 */

export const site = {
  name: "Hansman Labs",
  url: "https://hansmanlabs.com",
  title: "Hansman Labs · Technology, E-Commerce & Marketing Operations",
  description:
    "Hansman Labs helps growing businesses with software development, Shopify and e-commerce operations, marketing technology, technical project management, and automation.",
  tagline: "Technology, e-commerce, and marketing operations—thoughtfully connected.",
  signoff: "built with care, one small tool at a time",
  established: 2026,
  email: "hello@hansmanlabs.com",
  // Set to null to hide the GitHub link in the footer.
  github: "https://github.com/hansmanlabs" as string | null,
} as const;

const mailtoWith = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

export const mailto = mailtoWith("Hello, Hansman Labs");
export const mailtoReview = mailtoWith("Website and app review");
export const mailtoProject = mailtoWith("Project inquiry");
export const mailtoPartnership = mailtoWith("Partnership inquiry");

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
  technical: {
    src: "/photos/security.jpg",
    alt: "A developer reviewing website code on a laptop beside a short technical checklist.",
    note: "Technical review card, 4:3. A close detail of a code or configuration review.",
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

/** The services, one card each. The first three make up a website and app review. */
export const services = [
  {
    id: "technical-review",
    photo: "technical",
    tone: "charcoal",
    emoji: "⚙️",
    badge: "Technical review",
    tag: "Review | Technical",
    title: "Technical website review",
    subtitle: "Strengthen the foundation.",
    body: "Performance, code and configuration fundamentals, integrations, analytics setup, and basic security hygiene—prioritized within the broader health of your website or app.",
    cta: { label: "request a review", href: mailtoReview },
  },
  {
    id: "design",
    photo: "design",
    tone: "sage",
    emoji: "🎨",
    badge: "Design",
    tag: "Review | UI/UX",
    title: "UI/UX and web design",
    subtitle: "Make it easy to use.",
    body: "Navigation, typography, spacing, responsive layouts, accessibility, and whether people can find their way to what they came for.",
    cta: { label: "request a review", href: mailtoReview },
  },
  {
    id: "conversion",
    photo: "conversion",
    tone: "clay",
    emoji: "📈",
    badge: "Conversion",
    tag: "Review | CRO",
    title: "Conversion rate optimization",
    subtitle: "Help visitors take the next step.",
    body: "Messaging, calls to action, forms, trust signals, and the points of friction that stop people from getting in touch or buying.",
    cta: { label: "request a review", href: mailtoReview },
  },
  {
    id: "implementation",
    photo: "implementation",
    tone: "lavender",
    emoji: "🛠️",
    badge: "Implementation",
    tag: "After the review",
    title: "Implementation and improvements",
    subtitle: "We help you fix what we find.",
    body: "From a clear implementation roadmap through release and post-launch support, we coordinate the work and build the solution—improving interfaces, conversion flows, integrations, and the tools your business depends on.",
    capabilities: [
      "Project scoping and planning",
      "Implementation roadmaps",
      "Stakeholder coordination",
      "Cross-functional collaboration",
      "Technical requirements",
      "Quality assurance",
      "Deployment and release management",
      "Post-launch support",
    ],
    cta: { label: "discuss your project", href: mailtoProject },
  },
  {
    id: "marketing-operations",
    photo: "implementation",
    tone: "clay",
    emoji: "🧭",
    badge: "Marketing & e-commerce",
    tag: "Ongoing operations",
    title: "Marketing & e-commerce operations",
    subtitle: "Bridge strategy and technical execution.",
    body: "We help businesses coordinate initiatives, launch campaigns, manage e-commerce operations, and improve the systems that support their growth.",
    capabilities: [
      "Marketing project coordination",
      "Product and campaign launches",
      "Shopify and Shopify Plus storefront management",
      "Landing page implementation",
      "Promotional campaign implementation",
      "Conversion rate optimization",
      "Marketing integrations and analytics",
      "Workflow automation",
      "Technical QA and launch readiness",
      "Ongoing technical support",
    ],
    cta: { label: "discuss your operations", href: mailtoPartnership },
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
