import Image from "next/image";
import Link from "next/link";
import { caseStudies, experienceCredit, type CaseStudy } from "@/lib/case-studies";

function WorkCard({ project, featured = false }: { project: CaseStudy; featured?: boolean }) {
  return (
    <article className={featured ? "lg:col-span-2" : undefined}>
      <Link
        href={`/work/${project.slug}`}
        className={`group block overflow-hidden rounded-panel border border-line bg-white/70 transition-colors hover:border-muted/50 focus-visible:rounded-panel ${featured ? "lg:grid lg:grid-cols-[3fr_2fr] lg:items-center" : ""}`}
      >
        <div className={`relative overflow-hidden bg-paper ${featured ? "lg:h-full" : ""}`}>
          <Image
            src={project.desktop.src}
            alt={project.desktop.alt}
            width={project.desktop.width}
            height={project.desktop.height}
            sizes={featured ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 768px) 48vw, 100vw"}
            className="block h-auto w-full transition-transform duration-500 motion-safe:group-hover:scale-[1.025]"
          />
        </div>
        <div className="p-6 sm:p-8">
          <p className="text-sm font-medium text-muted">{project.platform} · {project.name}</p>
          <h3 className="mt-3 text-title font-semibold tracking-[-0.025em] text-pretty">{project.title}</h3>
          <p className="mt-4 max-w-[48ch] text-[0.9375rem] leading-relaxed text-muted">{project.summary}</p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
            View case study <span aria-hidden="true" className="transition-transform motion-safe:group-hover:translate-x-1">↗</span>
          </span>
        </div>
      </Link>
    </article>
  );
}

export function SelectedWork() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="page scroll-mt-4 py-20 md:py-28">
      <div className="grid items-end gap-5 lg:grid-cols-[3fr_2fr] lg:gap-12">
        <div>
          <p className="text-[0.9375rem] font-medium text-muted">Professional experience</p>
          <h2 id="experience-heading" className="mt-4 text-headline font-semibold text-balance">Selected work.</h2>
        </div>
        <div className="max-w-[49ch] space-y-3">
          <p>Shopify development shaped by how people browse, decide, and check out.</p>
          <p className="text-[0.9375rem] text-muted">{experienceCredit}</p>
        </div>
      </div>
      <div className="mt-10 grid gap-5 md:mt-14 lg:grid-cols-2 lg:gap-7">
        {caseStudies.map((project, index) => <WorkCard key={project.slug} project={project} featured={index === 0} />)}
      </div>
    </section>
  );
}
