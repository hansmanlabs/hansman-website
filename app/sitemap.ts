import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { caseStudies } from "@/lib/case-studies";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: "monthly", priority: 1 },
    ...caseStudies.map((project): MetadataRoute.Sitemap[number] => ({
      url: `${site.url}/work/${project.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
  ];
}
