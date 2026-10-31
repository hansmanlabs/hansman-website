import type { CSSProperties } from "react";
import { GitHubIcon, MailIcon } from "@/components/icons";
import { Photo } from "@/components/photo";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { focusAreas, mailto, mailtoAudit, photos, services, site } from "@/lib/site";

const tones = {
  charcoal: "bg-charcoal text-white on-dark",
  sage: "bg-sage text-ink",
  clay: "bg-clay text-white on-dark",
  lavender: "bg-lavender",
} as const;

const audits = services.filter((card) => card.id !== "implementation");
const followUp = services.find((card) => card.id === "implementation")!;

// Resting angle and drop for each fanned audit card (desktop only).
const fan = [
  { "--tilt": "-4deg", "--lift": "0px" },
  { "--tilt": "1.5deg", "--lift": "28px" },
  { "--tilt": "-1.5deg", "--lift": "6px" },
] as unknown as CSSProperties[];

/** Decorative emoji: shown, but not read aloud. */
function E({ children }: { children: string }) {
  return <span aria-hidden="true">{children}</span>;
}

const eyebrow = "text-[0.9375rem] font-medium text-muted";
const iconLink =
  "inline-flex size-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-black/5";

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
                className="font-serif text-[clamp(2.375rem,1.7rem+2.9vw,4rem)] leading-[1.08] tracking-[-0.02em] text-balance"
              >
                <E>👋</E> Hi there! <span className="font-semibold">We’re {site.name}.</span>
              </h1>
              <p className="mt-6 max-w-[34ch] text-[clamp(1.1875rem,1.05rem+0.6vw,1.5rem)] leading-snug text-pretty">
                We’re a small <E>✨</E> software lab, <E>🔍</E> website and app auditors, and <E>🛠️</E> builders of
                practical tools.
              </p>
              <p className="mt-5 max-w-[50ch] text-pretty text-muted">
                Good tools should make life simpler, not more complicated. We help businesses make their websites and
                apps safer, easier to use, and better at converting.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-4">
                <a href={mailtoAudit} className="btn btn-solid btn-dot">
                  request an audit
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
                  <span className="whitespace-nowrap">Independent software lab</span> ·{" "}
                  <span className="whitespace-nowrap">Currently building</span> ·{" "}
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
              <p className={eyebrow}>
                <E>💡</E> about
              </p>
              <h2 id="about-heading" className="mt-4 max-w-[16ch] text-headline font-semibold text-balance">
                Small ideas. Real problems. Useful solutions.
              </h2>
              <div className="mt-8 max-w-[50ch] space-y-5">
                <p>We believe the best products often begin with a simple question:</p>
                <p className="font-serif text-[1.625rem] leading-snug italic">“There has to be a better way to do this.”</p>
                <p>
                  That’s where we start. From repetitive workflows to everyday frustrations, we explore ways to make
                  technology work better for the people using it.
                </p>
              </div>
              <p className="mt-10 max-w-[24ch] font-serif text-title text-pretty">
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
            <p className={eyebrow}>
              <E>🧪</E> services
            </p>
            <h2 id="services-heading" className="mx-auto mt-4 max-w-[17ch] text-headline font-semibold text-balance">
              Make what you already have work better.
            </h2>
            <p className="mt-6 text-lede text-pretty text-muted">
              We work where web development, marketing technology, and product building meet. Whether your site or app
              was built by an agency, an in-house team, or an AI tool, we can review it, tell you plainly what matters
              most, and help you fix it.
            </p>
            <p className="mt-5 text-pretty text-muted">
              Our <strong className="font-semibold text-ink">website and app audits</strong> cover the three areas
              below, including AI-generated projects. You get a prioritized list of findings with clear, practical
              fixes, starting with what will make the biggest difference.
            </p>
          </div>

          <ul className="fan mx-auto mt-14 grid max-w-[72rem] gap-5 md:mt-20 lg:grid-cols-3 lg:gap-7 lg:px-6">
            {audits.map((card, i) => (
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
                    <span className="grid size-8 place-items-center rounded-lg bg-white text-base text-ink" aria-hidden="true">
                      {card.emoji}
                    </span>
                    {card.tag}
                  </p>
                  <h3 className="mt-5 font-serif text-[1.75rem] leading-tight">{card.title}</h3>
                  <p className="mt-3 font-semibold">{card.subtitle}</p>
                  <p className="mt-2 max-w-[48ch] text-[0.9375rem] leading-relaxed">{card.body}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-col items-center gap-5 text-center lg:mt-20">
            <a href={mailtoAudit} className="btn btn-solid btn-dot">
              request an audit
            </a>
            <p className="max-w-[60ch] text-sm text-muted">
              <strong className="font-semibold text-ink">Security fundamentals review.</strong> Penetration testing and
              compliance certification are outside the scope.
            </p>
          </div>

          <article
            id={followUp.id}
            aria-labelledby={`${followUp.id}-title`}
            className={`mx-auto mt-16 grid max-w-[72rem] scroll-mt-4 items-center gap-8 rounded-[2rem] p-7 sm:p-10 md:mt-24 md:grid-cols-[3fr_2fr] lg:grid-cols-2 lg:gap-12 lg:p-14 ${tones[followUp.tone]}`}
          >
            <div>
              <p className="flex items-center gap-3 font-semibold">
                <span
                  className="grid size-10 place-items-center rounded-xl bg-white text-xl shadow-[0_1px_2px_rgb(0_0_0/0.06)]"
                  aria-hidden="true"
                >
                  {followUp.emoji}
                </span>
                {followUp.badge}
              </p>
              <p className="mt-8 text-xs font-semibold tracking-[0.14em] uppercase">{followUp.tag}</p>
              <h3
                id={`${followUp.id}-title`}
                className="mt-2 text-[clamp(1.75rem,1.4rem+1.4vw,2.5rem)] leading-[1.08] font-semibold tracking-[-0.03em] text-balance"
              >
                {followUp.title}
              </h3>
              <p className="mt-6 text-lg font-semibold">{followUp.subtitle}</p>
              <p className="mt-2 max-w-[46ch] text-pretty">{followUp.body}</p>
              <a href={followUp.cta.href} className="btn btn-solid btn-dot mt-8">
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

        {/* Focus areas */}
        <section aria-labelledby="focus-heading" className="page py-20 md:py-28">
          <div className="max-w-[40rem]">
            <p className={eyebrow}>
              <E>🌱</E> what we’re building
            </p>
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
              className="font-serif text-[clamp(2.5rem,1.8rem+3vw,4.25rem)] leading-[1.02] tracking-[-0.02em]"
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
              <p className="pt-4 font-serif text-[1.5rem] italic">There’s more to come.</p>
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
