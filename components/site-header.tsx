import Link from "next/link";
import { LogoMark } from "@/components/logo-mark";
import { mailto, site } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="page relative z-10">
      <div className="flex min-h-20 items-center justify-between gap-2 sm:gap-4">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2.5 text-[1.0625rem] font-semibold tracking-[-0.02em]">
          <LogoMark className="size-7 shrink-0" />
          <span className="whitespace-nowrap max-[459px]:sr-only">{site.name}</span>
        </Link>

        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
          <Link href="/#experience" className="link-quiet inline-flex min-h-11 items-center px-2.5 text-[0.9375rem] sm:px-3">
            work
          </Link>
          <Link href="/#services" className="link-quiet inline-flex min-h-11 items-center px-2.5 text-[0.9375rem] sm:px-3">
            services
          </Link>
          <Link href="/#about" className="link-quiet hidden min-h-11 items-center px-3 text-[0.9375rem] sm:inline-flex">
            about
          </Link>
          <a href={mailto} className="btn btn-solid ml-1 sm:ml-2">
            <span className="sm:hidden">contact</span>
            <span className="hidden sm:inline">get in touch</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
