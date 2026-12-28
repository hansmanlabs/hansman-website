import type { Metadata, ResolvingMetadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { caseStudies, experienceCredit, getCaseStudy, type Capture } from "@/lib/case-studies";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) return {};
  const title = `${project.name} · Case Study | Hansman Labs`;
  const path = `/work/${project.slug}`;
  // Setting openGraph replaces the root object, so carry over the shared share image.
  const images = (await parent).openGraph?.images ?? [];
  return {
    title,
    description: project.summary,
    alternates: { canonical: path },
    openGraph: { title, description: project.summary, url: path, siteName: site.name, locale: "en_US", type: "website", images },
    twitter: { card: "summary_large_image", title, description: project.summary, images },
  };
}

function CaptureFigure({ capture, mobile = false }: { capture: Capture; mobile?: boolean }) {
  return (
    <figure className={mobile ? "mx-auto w-full max-w-[18rem]" : "min-w-0 w-full"}>
      <div className="overflow-hidden rounded-card border border-line bg-paper">
        <Image src={capture.src} alt={capture.alt} width={capture.width} height={capture.height}
          sizes={mobile ? "288px" : "(min-width: 1024px) 75vw, 100vw"} className="block h-auto w-full" />
      </div>
      <figcaption className="mt-3 text-sm text-muted">
        {capture.caption} · <a href={capture.src} className="link" target="_blank" rel="noopener">Full size<span className="sr-only"> (opens in a new tab)</span></a>
      </figcaption>
    </figure>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getCaseStudy(slug);
  if (!project) notFound();
  const otherProjects = caseStudies.filter((item) => item.slug !== slug);

  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <article className="page pt-10 pb-20 sm:pt-16 md:pb-28">
          <Link href="/#experience" className="link-quiet inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted">
            <span aria-hidden="true">←</span> All selected work
          </Link>
          <header className="mt-8 max-w-[56rem]">
            <p className="text-sm font-medium text-muted">{project.name} · {project.platform}</p>
            <h1 className="mt-4 text-[clamp(2.375rem,1.7rem+2.9vw,4rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-balance">{project.title}</h1>
            <p className="mt-6 max-w-[60ch] text-lede text-muted text-pretty">{project.summary}</p>
            <a href={project.website} target="_blank" rel="noopener noreferrer" className="btn btn-solid mt-8">Visit live website <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
          </header>
          <dl className="mt-12 grid gap-6 border-y border-line py-7 sm:grid-cols-2 lg:grid-cols-[1.15fr_.7fr_1.5fr]">
            <div><dt className="text-sm text-muted">My role</dt><dd className="mt-1 font-semibold">{project.role}</dd></div>
            <div><dt className="text-sm text-muted">Platform</dt><dd className="mt-1 font-semibold">{project.platform}</dd></div>
            <div><dt className="text-sm text-muted">Disciplines</dt><dd className="mt-1 font-medium">{project.disciplines.join(" · ")}</dd></div>
          </dl>
          <p className="mt-6 max-w-[65ch] text-sm text-muted">{experienceCredit}</p>
          <div className="mt-10 rounded-panel bg-paper p-4 sm:p-6 md:p-8">
            <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.36fr)]">
              <CaptureFigure capture={project.desktop} />
              <CaptureFigure capture={project.mobile} mobile />
            </div>
            <p className="mt-6 text-sm text-muted">Public storefront captures · December 2026</p>
          </div>

          <section aria-labelledby="journey" className="mt-16 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12 md:mt-24">
            <h2 id="journey" className="text-headline font-semibold text-balance">The customer journey.</h2>
            <p className="max-w-[65ch] text-lede text-muted">{project.journey}</p>
          </section>

          <section aria-labelledby="steps" className="mt-16 md:mt-24">
            <h2 id="steps" className="text-headline font-semibold text-balance">Friction points, and what I changed.</h2>
            <p className="mt-4 max-w-[65ch] text-muted">Each friction point is a problem the work was designed to address, not a finding from customer research.</p>
            <ol className="mt-8 grid gap-5">
              {project.steps.map((step) => (
                <li key={step.stage} className="rounded-card border border-line bg-white/65 p-6 sm:p-7">
                  <h3 className="text-lg font-semibold tracking-[-0.015em]">{step.stage}</h3>
                  <dl className="mt-4 grid gap-5 text-[0.9375rem] leading-relaxed md:grid-cols-3 md:gap-8">
                    <div><dt className="font-medium">Designed to address</dt><dd className="mt-1 text-muted">{step.friction}</dd></div>
                    <div><dt className="font-medium">What I changed</dt><dd className="mt-1 text-muted">{step.change}</dd></div>
                    <div><dt className="font-medium">Intended effect</dt><dd className="mt-1 text-muted">{step.intent}</dd></div>
                  </dl>
                </li>
              ))}
            </ol>
            {project.ongoing && (
              <p className="mt-6 max-w-[75ch] text-muted">
                <span className="font-medium text-ink">Ongoing optimization:</span> {project.ongoing.join(" · ")}
              </p>
            )}
            {project.safeguards?.map((item) => (
              <p key={item.label} className="mt-3 max-w-[75ch] text-muted">
                <span className="font-medium text-ink">{item.label}:</span> {item.body}
              </p>
            ))}
          </section>

          {project.details.length > 0 && (
            <section aria-labelledby="details" className="mt-16 md:mt-24">
              <h2 id="details" className="text-headline font-semibold">A closer look.</h2>
              <div className="mt-8 grid gap-8 md:grid-cols-2">
                {project.details.map((capture, index) => (
                  <div key={capture.src} className={index === 0 && project.details.length % 2 === 1 ? "md:col-span-2" : undefined}>
                    <CaptureFigure capture={capture} />
                  </div>
                ))}
              </div>
            </section>
          )}

          <section aria-labelledby="walkthrough" className="mt-16 md:mt-24">
            <h2 id="walkthrough" className="text-headline font-semibold">Walkthrough.</h2>
            <p className="mt-4 max-w-[60ch] text-muted">{project.walkthrough.description}</p>
            <video
              controls
              playsInline
              muted
              preload="none"
              poster={project.walkthrough.poster}
              aria-label={`${project.name} screenshot walkthrough`}
              className="mt-8 aspect-video w-full rounded-card border border-line bg-paper focus-visible:rounded-card"
              width={960}
              height={540}
            >
              <source src={project.walkthrough.src} type="video/mp4" />
              Your browser does not support video playback. <a href={project.walkthrough.src}>Download the walkthrough.</a>
            </video>
            <details className="mt-3 rounded-card border border-line bg-white/70 p-5">
              <summary className="min-h-6 cursor-pointer font-medium">Walkthrough description</summary>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-muted">
                {project.walkthrough.steps.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </details>
          </section>

          <section aria-labelledby="results" className="mt-16 rounded-panel bg-mint p-7 sm:p-10 md:mt-24 lg:p-12">
            <h2 id="results" className="text-headline font-semibold">Results and intent.</h2>
            <div className="mt-7 grid gap-8 md:grid-cols-2 md:gap-12">
              <div>
                <h3 className="text-lg font-semibold tracking-[-0.015em]">Verified</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  {project.verified.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-semibold tracking-[-0.015em]">Intended business impact</h3>
                <p className="mt-3">{project.intended}</p>
                <h3 className="mt-7 text-lg font-semibold tracking-[-0.015em]">Metrics to track</h3>
                <p className="mt-3">{project.kpis.join(" · ")}</p>
                <p className="mt-3 text-sm text-muted">These are the measures this work is meant to influence, not reported results.</p>
              </div>
            </div>
          </section>

          <nav aria-label="More case studies" className="mt-16 border-t border-line pt-9">
            <h2 className="text-title font-semibold">More selected work</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {otherProjects.map((item) => (
                <li key={item.slug}>
                  <Link href={`/work/${item.slug}`} className="flex min-h-14 items-center justify-between gap-3 rounded-card border border-line px-5 py-3 font-medium hover:bg-paper focus-visible:rounded-card">
                    {item.name}<span aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
