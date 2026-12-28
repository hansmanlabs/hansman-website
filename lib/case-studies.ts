export type Capture = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type CaseStudy = {
  slug: string;
  name: string;
  title: string;
  summary: string;
  role: string;
  platform: string;
  disciplines: string[];
  website: string;
  challenge: string;
  contributions: { title: string; body: string }[];
  outcome: string;
  desktop: Capture;
  mobile: Capture;
  details: Capture[];
  walkthrough: { src: string; poster: string; description: string; steps: string[] };
};

const capture = (file: string, width: number, height: number, alt: string, caption: string): Capture => ({
  src: `/work/${file}.webp`, width, height, alt, caption,
});

export const caseStudies: CaseStudy[] = [
  {
    slug: "bibboards",
    name: "BibBoards",
    title: "Making complex commerce work behind the scenes.",
    summary: "Shopify Plus development for a running-accessories brand, with a focus on shipping logic, custom bibSNAPS pages, and storefront reliability.",
    role: "Shopify developer & technical project lead",
    platform: "Shopify Plus",
    disciplines: ["Shopify Functions", "Liquid", "TypeScript", "E-commerce QA"],
    website: "https://bibboards.com/",
    challenge: "BibBoards serves everyday shoppers, event organizers, and wholesale buyers. Each purchasing flow has different shipping and product requirements, but the storefront needs to feel straightforward to all of them.",
    contributions: [
      { title: "Bulk shipping automation", body: "Built and tested a Shopify delivery-customization function to present the appropriate shipping option for qualifying carts, while preserving standard delivery for other purchases." },
      { title: "bibSNAPS pages", body: "Worked on the bibSNAPS collection and the custom bibSNAPS page, where events, teams, and brands can upload artwork or request a design and compare volume pricing." },
      { title: "Operational reliability", body: "Supported storefront updates, discount protection, cart and checkout testing, and coordination of production changes." },
    ],
    outcome: "Conversion doubled on the custom bibSNAPS page. Shoppers can see shipping options suited to their order, and the team has a more maintainable way to manage complex commerce rules. The delivery function was verified against 31 automated test scenarios during development.",
    desktop: capture("bibshot", 1440, 811, "BibBoards desktop storefront with race bib clips and a product navigation header", "Live desktop storefront"),
    mobile: capture("bibmobile", 390, 844, "BibBoards mobile homepage showing the main product message and product cards", "Mobile storefront"),
    details: [
      capture("bibsnapscustom", 1440, 811, "Custom bibSNAPS page for events, teams, and brands, with a headline, sample logo snaps, and free proof details", "Custom bibSNAPS page"),
      capture("bibsnaps", 1440, 811, "bibSNAPS collection page with category filters and a grid of bib fastener designs", "bibSNAPS collection"),
      capture("bibcustom", 1440, 811, "Public BibBoards create-your-own product flow with image upload and quantity pricing", "Public create-your-own page"),
    ],
    walkthrough: {
      src: "/work/bibboards-walkthrough.mp4",
      poster: "/work/bibshot.webp",
      description: "A silent, screenshot-based walkthrough of the public storefront, create-your-own page, and bibSNAPS pages.",
      steps: ["Desktop storefront and product navigation", "Create-your-own upload entry point", "bibSNAPS collection with category filters", "Custom bibSNAPS page for events, teams, and brands"],
    },
  },
  {
    slug: "pro-cfc",
    name: "Pro-CFC",
    title: "Turning material measurements into a shoppable experience.",
    summary: "Custom e-commerce functionality for a flooring, cabinet and countertop retailer, including product calculators and cart pricing workflows.",
    role: "Shopify developer & technical project lead",
    platform: "Shopify",
    disciplines: ["Liquid", "JavaScript", "Product data", "E-commerce QA"],
    website: "https://www.pro-cfc.com/",
    challenge: "Buying countertops or flooring is different from buying a fixed-size item. Customers need to choose a material, enter measurements, account for optional services, and understand what will be added to the cart.",
    contributions: [
      { title: "Area-based pricing", body: "Configured and integrated countertop calculators across a catalog of 113 products, connecting square footage to product quantity and pricing." },
      { title: "Cart and cut-out logic", body: "Implemented separate sink and cooktop cut-out quantities, small-order fee behavior, and distinct calculated cart lines so independently measured areas remain separate." },
      { title: "Catalog and quality assurance", body: "Supported flooring and cabinet catalog setup, responsive testing, and edge-case tests for calculator, accessory and mixed-cart workflows." },
    ],
    outcome: "The live product page supports area inputs and cut-out choices. In the captured example, entering 10 ft² shows $804 in material cost; changing it to 30 ft² shows $2,412 before separate cut-out and order fees. The broader catalog work remains ongoing.",
    desktop: capture("prohome", 1440, 762, "Pro-CFC desktop storefront with a renovated kitchen hero and cabinet collections", "Live desktop storefront"),
    mobile: capture("promobile", 390, 844, "Pro-CFC mobile product page for Cambria Axbridge quartz countertop", "Mobile product page"),
    details: [
      capture("procalc", 1440, 731, "Live countertop product page with area calculator entry point and separate cut-out inputs", "Countertop product configuration"),
      capture("prodetail", 490, 438, "Calculator showing ten square feet, $804 material total, and selected cut-out quantities", "10 ft² — calculated material price"),
      capture("prodetail30", 490, 438, "Calculator showing thirty square feet, $2,412 material total, and selected cut-out quantities", "30 ft² — updated material price"),
    ],
    walkthrough: {
      src: "/work/procfc-walkthrough.mp4",
      poster: "/work/procalc.webp",
      description: "A silent, screenshot-based demo of the live calculator changing from 10 to 30 square feet.",
      steps: ["Open a countertop product and locate the calculator", "Enter 10 ft² and choose two kitchen and one vanity cut-outs", "Change the area to 30 ft²; the displayed material price updates without changing the cut-out quantities"],
    },
  },
  {
    slug: "valerios-bakeshop",
    name: "Valerio’s Bakeshop",
    title: "Making a local café menu easier to find and browse.",
    summary: "Shopify storefront and technical SEO support for a Filipino bakery, including a mobile-friendly café menu experience.",
    role: "Web developer & SEO support",
    platform: "Shopify",
    disciplines: ["Liquid", "Responsive UX", "Technical SEO", "Content"],
    website: "https://valeriosusa.com/pages/cafe-menu",
    challenge: "Customers want to see café drinks and prices before visiting or ordering. The menu needs a dedicated, discoverable destination that also works on a phone.",
    contributions: [
      { title: "Café menu page", body: "Added a dedicated menu page with the current coffee, specialty drink, tea and customization menus." },
      { title: "Responsive browsing", body: "Organized menus into clear categories with descriptive image alternatives and full-size viewing links so visitors can read the details on smaller screens." },
      { title: "Ongoing website support", body: "Supported content updates and search discoverability as part of the bakery’s broader storefront work." },
    ],
    outcome: "The public café menu can now be found through the main navigation and opened in full size on mobile.",
    desktop: capture("valdesktop", 1440, 762, "Valerio’s desktop café page with coffee menu and matcha and tea menu side by side", "Live café menu on desktop"),
    mobile: capture("valmobilemenu", 387, 838, "Valerio’s mobile café page with menu categories stacked and full-size viewing links", "Mobile menu browsing"),
    details: [],
    walkthrough: {
      src: "/work/valerios-walkthrough.mp4",
      poster: "/work/valdesktop.webp",
      description: "A silent, screenshot-based comparison of the café menu on desktop and mobile.",
      steps: ["Desktop menu with two categories side by side", "Mobile menu with stacked categories and full-size links"],
    },
  },
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return caseStudies.find((project) => project.slug === slug);
}

export const experienceCredit = "Selected professional work by Ivan Francisco, delivered as part of the Claymind team. These projects were not direct Hansman Labs client engagements.";
