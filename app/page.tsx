import type { CSSProperties } from "react";
import { GitHubIcon, MailIcon } from "@/components/icons";
import { Photo } from "@/components/photo";
import { ServiceCapabilities } from "@/components/service-capabilities";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  focusAreas,
  mailto,
  mailtoPartnership,
  partnershipBenefits,
  photos,
  services,
  site,
} from "@/lib/site";

const tones = {
  charcoal: "bg-charcoal text-white on-dark",
  sage: "bg-sage text-ink",
  clay: "bg-clay text-white on-dark",
  lavender: "bg-lavender",
  butter: "bg-butter text-ink",
} as const;

const serviceCards = services.filter((card) =>
  ["ai-automation", "digital-experience", "geo-audits"].includes(card.id),
);
const followUp = services.find((card) => card.id === "technology-consulting")!;
const featuredService = services.find((card) => card.id === "software-engineering")!;

// Resting angle and drop for each fanned service card (desktop only).
const fan = [
  { "--tilt": "-4deg", "--lift": "0px" },
  { "--tilt": "1.5deg", "--lift": "28px" },
  { "--tilt": "-1.5deg", "--lift": "6px" },
] as unknown as CSSProperties[];

const eyebrow = "inline-flex rounded-full bg-sage px-3 py-1 text-[0.875rem] font-semibold text-ink";
const iconLink =
  "inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-sage/30";

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="main" className="flex-1">
        {/* Hero */}
        <section aria-labelledby="hero-heading" className="relative isolate">
          <div className="glow absolute inset-x-0 -top-24 -z-10 h-[46rem]" aria-hidden="true" />
          <div className="page grid items-center gap-12 pt-12 pb-20 sm:pt-16 md:pb-28 lg:grid-cols-12 lg:gap-10 lg:pt-20">
            <div className="lg:col-span-7">
              <h1
                id="hero-heading"
                className="text-[clamp(2.375rem,1.7rem+2.9vw,4rem)] leading-[1.05] tracking-[-0.04em] text-balance"
              >
                <span className="font-semibold">
                  Technology Consulting. {" "}
                  <span className="underline decoration-sage decoration-[0.14em] underline-offset-[0.08em]">
                    Intelligent Automation.
                  </span>{" "}
                  Digital Innovation.
                </span>
              </h1>
              <p className="mt-6 max-w-[42ch] text-[clamp(1.1875rem,1.05rem+0.6vw,1.5rem)] leading-snug text-pretty">
                We help businesses solve technical challenges, streamline operations, and improve their digital
                presence through custom software, intelligent automation, and data-driven consulting.
              </p>
              <p className="mt-5 max-w-[50ch] text-pretty text-muted">
                From discovery and strategy through design and implementation, we turn complex needs into useful,
                maintainable digital solutions.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-4">
                <a href={mailtoPartnership} className="btn btn-accent btn-dot">
                  discuss a technical challenge
                </a>
                <div className="flex items-center">
                  <a href={mailto} className={iconLink} aria-label={`Email ${site.name}`}>
                    <MailIcon className="size-6" />
                  </a>
                  {site.github && (
                    <a href={site.github} className={iconLink} aria-label={`${site.name} on GitHub`} rel="me noopener">
                      <GitHubIcon className="size-[1.375rem]" />
                    </a>
                  )}
                </div>
              </div>

              <p className="mt-8 flex items-baseline gap-2.5 text-sm text-muted">
                <span className="status-dot shrink-0 -translate-y-px" aria-hidden="true" />
                <span>
                  <span className="whitespace-nowrap">Software engineering</span> ·{" "}
                  <span className="whitespace-nowrap">AI & automation</span> ·{" "}
                  <span className="whitespace-nowrap">Est. {site.established}</span>
                </span>
              </p>
            </div>

            <Photo
              slot={photos.hero}
              priority
              sizes="(min-width: 64rem) 30rem, calc(100vw - 2.5rem)"
              className="aspect-4/3 rounded-[2rem] bg-white/60 ring-1 ring-black/5 sm:aspect-16/9 lg:col-span-5 lg:aspect-8/7"
            />
          </div>
        </section>

        {/* About */}
        <section id="about" aria-labelledby="about-heading" className="page scroll-mt-4 pt-4 pb-20 md:pt-8 md:pb-28">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6 lg:col-start-7">

              <h2 id="about-heading" className="mt-4 max-w-[16ch] text-headline font-semibold text-balance">
                Small ideas. Real problems. Useful solutions.
              </h2>
              <div className="mt-8 max-w-[50ch] space-y-5">
                <p>We believe the best products often begin with a simple question:</p>
                <p className="text-[1.5rem] leading-snug font-medium tracking-[-0.02em]">“There has to be a better way to do this.”</p>
                <p>
                  That’s where we start. From repetitive workflows to everyday frustrations, we explore ways to make
                  technology work better for the people using it.
                </p>
              </div>
              <p className="mt-10 max-w-[24ch] text-title font-semibold tracking-[-0.025em] text-pretty">
                Less busywork. Less friction. More room for what matters.
              </p>
            </div>
            <Photo
              slot={photos.about}
              sizes="(min-width: 64rem) 34rem, calc(100vw - 2.5rem)"
              className="aspect-4/3 rounded-[2rem] bg-paper sm:aspect-16/9 lg:order-first lg:col-span-5 lg:row-start-1 lg:aspect-4/5"
            />
          </div>
        </section>

        {/* Services */}
        <section id="services" aria-labelledby="services-heading" className="page scroll-mt-4 py-20 md:py-28">
          <div className="mx-auto max-w-[44rem] text-center">
            
            <h2 id="services-heading" className="mx-auto mt-4 max-w-[17ch] text-headline font-semibold text-balance">
              Make what you already have work better.
            </h2>
            <p className="mt-6 text-lede text-pretty text-muted">
              We work across software engineering, intelligent automation, digital experience, discoverability, and
              technology strategy—connecting recommendations to hands-on technical implementation.
            </p>
            <p className="mt-5 text-pretty text-muted">
              Whether you need to build a product, improve an existing experience, automate a workflow, or make a
              better technology decision, we focus on practical solutions that fit the business.
            </p>
          </div>

          <article
            id={featuredService.id}
            aria-labelledby={`${featuredService.id}-title`}
            className={`mx-auto mt-14 grid max-w-[72rem] scroll-mt-4 gap-10 rounded-[2rem] p-7 sm:p-10 md:mt-20 md:grid-cols-[4fr_5fr] lg:gap-14 lg:p-14 ${tones[featuredService.tone]}`}
          >
            <div>
              <p className="flex items-center gap-3 font-semibold">
                <span className="grid size-10 place-items-center rounded-xl bg-sage text-xl text-ink" aria-hidden="true">
                  {featuredService.emoji}
                </span>
                {featuredService.badge}
              </p>
              <p className="mt-8 inline-flex rounded-full bg-sage px-3 py-1 text-xs font-semibold tracking-[0.12em] text-ink uppercase">
                {featuredService.tag}
              </p>
              <h3
                id={`${featuredService.id}-title`}
                className="mt-2 text-[clamp(1.75rem,1.4rem+1.4vw,2.5rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance"
              >
                {featuredService.title}
              </h3>
              <p className="mt-6 text-lg font-semibold">{featuredService.subtitle}</p>
              <p className="mt-2 max-w-[46ch] text-pretty">{featuredService.body}</p>
              <a href={featuredService.cta.href} className="btn btn-accent btn-dot mt-8">
                {featuredService.cta.label}
              </a>
            </div>

            {"capabilities" in featuredService && (
              <div className="rounded-[1.5rem] bg-white/10 p-6 ring-1 ring-white/20 sm:p-8">
                <h4 className="text-lg font-semibold">Core capabilities</h4>
                <ul className="mt-6 grid gap-x-6 gap-y-3 text-[0.9375rem] sm:grid-cols-2">
                  {featuredService.capabilities.map((capability) => (
                    <li key={capability} className="flex gap-2.5">
                      <span aria-hidden="true">✓</span>
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </article>

          <ul className="fan mx-auto mt-14 grid max-w-[72rem] gap-5 md:mt-20 lg:grid-cols-3 lg:gap-7 lg:px-6">
            {serviceCards.map((card, i) => (
              <li
                key={card.id}
                id={card.id}
                style={fan[i]}
                className={`scroll-mt-4 rounded-card p-3 pb-8 md:max-lg:grid md:max-lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:max-lg:items-center md:max-lg:gap-x-4 md:max-lg:pb-3 ${tones[card.tone]}`}
              >
                <Photo
                  slot={photos[card.photo]}
                  sizes="(min-width: 64rem) 24rem, (min-width: 48rem) 18rem, calc(100vw - 4rem)"
                  className="aspect-16/10 rounded-[0.875rem] bg-current/10 md:aspect-4/3"
                />
                <div className="mt-6 px-3 md:max-lg:mt-0 md:max-lg:py-4">
                  <p className="flex items-center gap-2.5 text-sm font-semibold">
                    <span className="grid size-8 place-items-center rounded-lg bg-sage text-base text-ink" aria-hidden="true">
                      {card.emoji}
                    </span>
                    <span className="rounded-full bg-sage px-2.5 py-1 text-xs text-ink">{card.tag}</span>
                  </p>
                  <h3 className="mt-5 text-[1.625rem] leading-tight font-semibold tracking-[-0.025em]">{card.title}</h3>
                  <p className="mt-3 font-semibold">{card.subtitle}</p>
                  <p className="mt-2 max-w-[48ch] text-[0.9375rem] leading-relaxed">{card.body}</p>
                  {"capabilities" in card && (
                    <ServiceCapabilities
                      serviceId={card.id}
                      serviceTitle={card.title}
                      capabilities={card.capabilities}
                    />
                  )}
                </div>
              </li>
            ))}
          </ul>

          <article
            id={followUp.id}
            aria-labelledby={`${followUp.id}-title`}
            className={`mx-auto mt-16 grid max-w-[72rem] scroll-mt-4 items-center gap-8 rounded-[2rem] p-7 sm:p-10 md:mt-24 md:grid-cols-[3fr_2fr] lg:grid-cols-2 lg:gap-12 lg:p-14 ${tones[followUp.tone]}`}
          >
            <div>
              <p className="flex items-center gap-3 font-semibold">
                <span
                  className="grid size-10 place-items-center rounded-xl bg-sage text-xl text-ink shadow-[0_1px_2px_rgb(0_0_0/0.06)]"
                  aria-hidden="true"
                >
                  {followUp.emoji}
                </span>
                {followUp.badge}
              </p>
              <p className="mt-8 inline-flex rounded-full bg-sage px-3 py-1 text-xs font-semibold tracking-[0.12em] text-ink uppercase">
                {followUp.tag}
              </p>
              <h3
                id={`${followUp.id}-title`}
                className="mt-2 text-[clamp(1.75rem,1.4rem+1.4vw,2.5rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance"
              >
                {followUp.title}
              </h3>
              <p className="mt-6 text-lg font-semibold">{followUp.subtitle}</p>
              <p className="mt-2 max-w-[46ch] text-pretty">{followUp.body}</p>
              {"capabilities" in followUp && (
                <ul className="mt-6 grid gap-x-5 gap-y-2 text-sm sm:grid-cols-2">
                  {followUp.capabilities.map((capability) => (
                    <li key={capability} className="flex gap-2.5">
                      <span aria-hidden="true">✓</span>
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>
              )}
              <a href={followUp.cta.href} className="btn btn-accent btn-dot mt-8">
                {followUp.cta.label}
              </a>
            </div>
            <Photo
              slot={photos[followUp.photo]}
              sizes="(min-width: 64rem) 30rem, (min-width: 48rem) 16rem, calc(100vw - 5rem)"
              className="aspect-16/10 rounded-[1.25rem] bg-white/55 md:aspect-4/3"
            />
          </article>
        </section>

        {/* Ongoing partnership */}
        <section id="partnership" aria-labelledby="partnership-heading" className="page scroll-mt-4 py-20 md:py-28">
          <div className="dots rounded-[2rem] bg-paper px-7 py-14 sm:px-10 md:px-14 md:py-20 lg:px-16">
            <div className="grid gap-8 lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-16">
              <div>
                <p className={eyebrow}>How we work</p>
                <h2 id="partnership-heading" className="mt-4 max-w-[17ch] text-headline font-semibold text-balance">
                  Ongoing support, built around your needs.
                </h2>
              </div>
              <div>
                <p className="text-lede text-pretty text-muted">
                  Engage {site.name} as an ongoing technical partner across software engineering, automation, digital
                  experience, assessments, and technology strategy—without building an entire in-house team.
                </p>
                <a href={mailtoPartnership} className="btn btn-accent btn-dot mt-7">
                  discuss a partnership
                </a>
              </div>
            </div>

            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {partnershipBenefits.map((benefit) => (
                <li key={benefit.title} className="rounded-[1.5rem] bg-white/75 p-7 ring-1 ring-black/[0.06]">
                  <span className="text-2xl" aria-hidden="true">
                    {benefit.emoji}
                  </span>
                  <h3 className="mt-5 text-[1.25rem] font-semibold tracking-[-0.02em]">{benefit.title}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{benefit.body}</p>
                </li>
              ))}
            </ul>

            <div className="mt-10 border-t border-black/10 pt-8 md:grid md:grid-cols-[2fr_3fr] md:gap-10">
              <p className="font-semibold">Built to work alongside your people.</p>
              <div className="mt-3 space-y-3 text-[0.9375rem] text-muted md:mt-0">
                <p>
                  We collaborate with existing marketing, design, operations, and development teams—coordinating the
                  work and handling the technical implementation when it is time to build.
                </p>
                <p>
                  Our perspective includes prior professional experience delivered within a broader agency team across
                  e-commerce platforms, custom applications, conversion optimization, SEO, analytics, and technical
                  delivery. These were not direct {site.name} client engagements.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Focus areas */}
        <section aria-labelledby="focus-heading" className="page py-20 md:py-28">
          <div className="max-w-[40rem]">
            <h2 id="focus-heading" className="mt-4 text-headline font-semibold text-balance">
              Tools of our own.
            </h2>
            <p className="mt-6 text-lede text-pretty text-muted">
              Alongside client work, we’re building software around three ideas.
            </p>
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {focusAreas.map((area) => (
              <li key={area.title} className="rounded-[1.75rem] bg-white/70 p-7 ring-1 ring-black/[0.06] md:p-8">
                <span className="text-3xl" aria-hidden="true">
                  {area.emoji}
                </span>
                <h3 className="mt-6 max-w-[14ch] text-[1.375rem] leading-tight font-semibold tracking-[-0.02em]">
                  {area.title}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{area.body}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Closing */}
        <section aria-labelledby="closing-heading" className="page pb-20 md:pb-28">
          <div className="dots grid gap-10 rounded-[2rem] bg-paper px-7 py-14 sm:px-12 md:grid-cols-2 md:gap-16 md:py-20 lg:px-16">
            <h2
              id="closing-heading"
              className="text-[clamp(2.5rem,1.8rem+3vw,4.25rem)] leading-[1.02] font-semibold tracking-[-0.045em]"
            >
              Built with purpose.
            </h2>
            <div className="space-y-5 md:pt-3">
              <p className="max-w-[46ch]">
                {site.name} started with a simple desire: to build tools that make everyday life and work a little
                easier.
              </p>
              <p className="max-w-[46ch]">
                We’re starting small, solving problems we encounter ourselves, and building with care.
              </p>
              <p className="pt-4 text-[1.375rem] font-semibold tracking-[-0.02em]">There’s more to come.</p>
              <p className="flex items-center gap-3 text-sm text-muted">
                <span className="status-dot shrink-0" aria-hidden="true" />
                Currently building. Check back soon.
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
