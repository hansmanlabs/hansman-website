import { cacheLife } from "next/cache";
import Link from "next/link";
import { LogoMark } from "@/components/logo-mark";
import { mailto, services, site } from "@/lib/site";

// Cached so the page stays fully static; refreshed daily so the year rolls over on its own.
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const heading = "text-lg font-semibold tracking-[-0.01em]";
const link = "inline-flex min-h-10 items-center text-canvas/75 transition-colors hover:text-canvas";

export function SiteFooter() {
  return (
    <footer className="dots on-dark bg-night text-canvas">
      <div className="page pt-16 pb-10 md:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="flex items-center gap-3 font-semibold tracking-[-0.02em]">
              <LogoMark className="size-9 shrink-0 [--canvas:#1d2420] [--ink:#faf8f4]" />
              {site.name}
            </p>
            <p className="mt-4 max-w-[26ch] text-canvas/75">{site.tagline}</p>
          </div>

          <nav aria-labelledby="footer-nav">
            <h2 id="footer-nav" className={heading}>
              <span aria-hidden="true">✨</span> navigation
            </h2>
            <ul className="mt-4">
              <li>
                <Link href="/#about" className={link}>
                  About
                </Link>
              </li>
              <li>
                <Link href="/#experience" className={link}>
                  Selected work
                </Link>
              </li>
              <li>
                <Link href="/#services" className={link}>
                  Services
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-services">
            <h2 id="footer-services" className={heading}>
              <span aria-hidden="true">🛠️</span> services
            </h2>
            <ul className="mt-4">
              {services.map((card) => (
                <li key={card.id}>
                  <Link href={`/#${card.id}`} className={link}>
                    {card.badge}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-contact">
            <h2 id="footer-contact" className={heading}>
              <span aria-hidden="true">📩</span> contact
            </h2>
            <ul className="mt-4">
              <li>
                <a href={mailto} className={link}>
                  {site.email}
                </a>
              </li>
              {site.github && (
                <li>
                  <a href={site.github} className={link} rel="me noopener">
                    GitHub
                  </a>
                </li>
              )}
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-canvas/75 sm:flex-row sm:justify-between">
          <p>
            © <CurrentYear /> {site.name} · Work in progress · Est. {site.established}
          </p>
          <p>
            {site.signoff} <span aria-hidden="true">🛠️</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
