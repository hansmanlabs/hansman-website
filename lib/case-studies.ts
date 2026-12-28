export type Capture = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

/**
 * One point in the customer journey. `friction` is the problem the change was designed to address, not observed
 * customer behavior. `intent` is the goal of the change, never a measured result.
 */
export type JourneyStep = { stage: string; friction: string; change: string; intent: string };

export type CaseStudy = {
  slug: string;
  name: string;
  title: string;
  summary: string;
  role: string;
  platform: string;
  disciplines: string[];
  website: string;
  journey: string;
  steps: JourneyStep[];
  /** Continuing work that isn't tied to one step. */
  ongoing?: string[];
  /** Order protections. Keep checks that act at checkout separate from monitoring after purchase. */
  safeguards?: { label: string; body: string }[];
  /** Confirmed by testing or by checking the public site. */
  verified: string[];
  intended: string;
  /** Metrics the work is meant to influence. */
  kpis: string[];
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
    title: "Removing friction from customization to checkout.",
    summary: "Conversion-focused Shopify Plus development for a running-accessories brand: clearer custom ordering, dependable cart rules, and shipping options that fit the order.",
    role: "Shopify developer & technical project lead",
    platform: "Shopify Plus",
    disciplines: ["Conversion optimization", "Shopify Functions", "Liquid", "TypeScript", "E-commerce QA"],
    website: "https://bibboards.com/",
    journey: "A runner buying one set, a race ordering hundreds, and a wholesale buyer all use the same store. Each one chooses or customizes a product, sets a quantity, reviews the cart, and picks shipping, and each step has its own chance to lose them.",
    steps: [
      {
        stage: "Start a custom order",
        friction: "Event and brand buyers may have finished artwork or only an idea. A single starting point could leave one group unsure what to do next.",
        change: "Developed the custom bibSNAPS page around two paths: upload artwork and preview it, or request a design. Volume pricing, proof details, and FAQs sit on the same page.",
        intent: "Give every buyer a clear next step, and answer price and proof questions before they leave the page.",
      },
      {
        stage: "Customize the product",
        friction: "An unsuitable file or an unclear upload step could end a custom order halfway through.",
        change: "Improved upload instructions and preview behavior, and added file-size checks with visible error messages and a way to reset the design.",
        intent: "Help more shoppers who start a design finish it and add it to the cart.",
      },
      {
        stage: "Review the cart",
        friction: "Bulk tiers and bundles have their own quantity rules. If the cart enforced them without explaining why, an order could stall.",
        change: "Added minimum-quantity checks, locked quantities for specific price tiers, and clear cart messages. Automated tests cover totals, quantity changes, and the checkout button.",
        intent: "Keep the price a shopper agreed to intact, and avoid cart errors on the way to checkout.",
      },
      {
        stage: "Choose shipping",
        friction: "Bulk orders and small orders need different rates. Options that don’t fit the order could create doubt at the last step.",
        change: "Built a Shopify Function that shows the matching flat rate for qualifying bulk orders and leaves standard shipping in place for everything else.",
        intent: "Make the shipping cost clear at a point where surprises could lead to abandoned checkouts.",
      },
    ],
    ongoing: [
      "Homepage hero testing",
      "Quick add and mobile product-card improvements",
      "Product ratings on product cards",
      "Conversion tracking on the B2B lead form",
    ],
    safeguards: [
      { label: "Discount prevention", body: "Built a Shopify Function that automatically rejects discount codes when the cart contains protected bulk products." },
      { label: "Order monitoring", body: "Built a separate post-purchase check that flags possible shipping and discount errors for manual review. It doesn’t block orders or discounts." },
    ],
    verified: [
      "The bulk shipping function is live in production, was tested there, and passes all 51 of its automated tests.",
      "The public custom bibSNAPS page offers both ordering paths and shows volume pricing before checkout.",
    ],
    intended: "More completed custom and bulk orders, with fewer shoppers lost to upload problems, cart errors, or unclear shipping.",
    kpis: ["Conversion rate", "Add-to-cart rate", "Cart abandonment", "Checkout completion", "Average order value"],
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
    title: "Making a complex purchase easier to price and buy.",
    summary: "Conversion-focused Shopify development for a flooring, cabinet, and countertop retailer: area calculators, upfront pricing, and a cart that keeps measured orders accurate.",
    role: "Shopify developer & technical project lead",
    platform: "Shopify",
    disciplines: ["Conversion optimization", "Liquid", "JavaScript", "Product data", "E-commerce QA"],
    website: "https://www.pro-cfc.com/",
    journey: "Buying a countertop isn’t like buying a fixed-size product. Shoppers choose a material, measure their space, decide on sink cut-outs, and then need to trust that the total in the cart matches their project.",
    steps: [
      {
        stage: "Work out the cost",
        friction: "A price per square foot doesn’t tell shoppers what their own project will cost.",
        change: "Configured and integrated area calculators across 113 countertop products, so entering square footage updates the quantity and material price on the product page.",
        intent: "Let shoppers see a price for their own project before they commit to the cart.",
      },
      {
        stage: "Understand the extras",
        friction: "Cut-outs and small-order fees could feel like surprises if they first appeared in the cart.",
        change: "Added separate kitchen and vanity cut-out quantities. The product page states the price per cut-out and when a small-order fee may apply.",
        intent: "Set expectations early, so the cart total is easier to trust.",
      },
      {
        stage: "Review the cart",
        friction: "A standard cart would let shoppers change measured quantities by accident, or leave related services behind after removing a countertop.",
        change: "Kept separately measured areas on their own lines, locked calculated quantities, and showed countertop area in square feet. The small-order fee and cut-outs update with the countertops in the cart.",
        intent: "Keep complex orders accurate, and reduce the corrections that interrupt checkout.",
      },
      {
        stage: "Complete the project",
        friction: "A flooring project may also need matching trims, and finding them separately would add work.",
        change: "Built a compatible trims and accessories block with quantities and quick add, plus product-type filters and breadcrumbs.",
        intent: "Make it easier to buy everything for the project in one order.",
      },
    ],
    verified: [
      "In the captured example, 10 ft² shows $804 in material cost and 30 ft² shows $2,412, before cut-outs and fees.",
      "The live storefront lists 113 countertop products.",
      "The public product page shows the cut-out price and the small-order fee notice before the cart.",
    ],
    intended: "More shoppers moving from browsing to a priced, accurate cart, and larger orders where trims and accessories fit the project. Catalog work is ongoing.",
    kpis: ["Conversion rate", "Add-to-cart rate", "Average order value", "Cart abandonment"],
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
    summary: "Shopify storefront and technical SEO support for a Filipino bakery, including a café menu that helps customers decide before they visit or order.",
    role: "Web developer & SEO support",
    platform: "Shopify",
    disciplines: ["Liquid", "Responsive UX", "Technical SEO", "Content"],
    website: "https://valeriosusa.com/pages/cafe-menu",
    journey: "A café customer may decide before the visit: find the menu, compare drinks and prices, then stop by or order. The menu page was designed to support that path, including on a phone.",
    steps: [
      {
        stage: "Find the menu",
        friction: "Customers may want to see café drinks and prices before visiting or ordering, so the menu needed its own findable page.",
        change: "Added a dedicated café menu page, linked from the main navigation, and supported search discoverability.",
        intent: "Bring customers who are already interested to the information they need.",
      },
      {
        stage: "Compare drinks and prices",
        friction: "Detailed menu images could be hard to read on a small screen.",
        change: "Organized the menus into clear categories, with descriptive image alternatives and links to view each menu at full size.",
        intent: "Make it easy to choose a drink and check the price from a phone.",
      },
    ],
    verified: [
      "The public café menu is linked from the main navigation and opens at full size on mobile.",
    ],
    intended: "More menu visits that lead to a pickup order or a trip to the café.",
    kpis: ["Menu page visits", "Clicks to order pickup", "Organic search traffic"],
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
