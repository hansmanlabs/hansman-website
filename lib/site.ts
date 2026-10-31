/**
 * Site-wide settings and copy. Edit here to update the page without touching layout code.
 */

export const site = {
  name: "Hansman Labs",
  url: "https://hansmanlabs.com",
  title: "Hansman Labs · Practical software, thoughtfully built",
  description:
    "Hansman Labs builds practical software and helps businesses make their websites and apps safer, easier to use, and better at converting.",
  tagline: "Thoughtfully built. Purposefully useful.",
  signoff: "built with care, one small tool at a time",
  established: 2026,
  email: "hello@hansmanlabs.com",
  // Set to null to hide the GitHub link in the footer.
  github: "https://github.com/hansmanlabs" as string | null,
} as const;

const mailtoWith = (subject: string) => `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

export const mailto = mailtoWith("Hello, Hansman Labs");
export const mailtoAudit = mailtoWith("Audit request");
export const mailtoProject = mailtoWith("Project inquiry");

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
  security: {
    src: "/photos/security.jpg",
    alt: "Hands typing on a laptop showing code, beside a short paper checklist and a set of keys.",
    note: "Security card, 4:3. A close detail: a lock, keys, or a code review on screen.",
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
  cta: { label: string; href: string };
};

/** The services, one card each. The first three make up an audit; the last is the follow-on work. */
export const services = [
  {
    id: "security",
    photo: "security",
    tone: "charcoal",
    emoji: "🔒",
    badge: "Security",
    tag: "Audit | Security",
    title: "Security fundamentals",
    subtitle: "Catch the common risks early.",
    body: "Exposed secrets, authentication, authorization, input validation, dependencies, and how personal and business data is handled.",
    cta: { label: "request an audit", href: mailtoAudit },
  },
  {
    id: "design",
    photo: "design",
    tone: "sage",
    emoji: "🎨",
    badge: "Design",
    tag: "Audit | UI/UX",
    title: "UI/UX and web design",
    subtitle: "Make it easy to use.",
    body: "Navigation, typography, spacing, responsive layouts, accessibility, and whether people can find their way to what they came for.",
    cta: { label: "request an audit", href: mailtoAudit },
  },
  {
    id: "conversion",
    photo: "conversion",
    tone: "clay",
    emoji: "📈",
    badge: "Conversion",
    tag: "Audit | CRO",
    title: "Conversion rate optimization",
    subtitle: "Help visitors take the next step.",
    body: "Messaging, calls to action, forms, trust signals, and the points of friction that stop people from getting in touch or buying.",
    cta: { label: "request an audit", href: mailtoAudit },
  },
  {
    id: "implementation",
    photo: "implementation",
    tone: "lavender",
    emoji: "🛠️",
    badge: "Implementation",
    tag: "After the audit",
    title: "Implementation and improvements",
    subtitle: "We help you fix what we find.",
    body: "Fixing issues, improving your interface and conversion flows, and connecting the tools your business depends on, such as forms, analytics, and email tools.",
    cta: { label: "discuss your project", href: mailtoProject },
  },
] as const satisfies ReadonlyArray<ServiceCard>;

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
