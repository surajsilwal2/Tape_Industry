"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Phone, Factory } from "lucide-react";
import { nav, site, tel } from "@/data/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 bg-white/95 shadow-[0_1px_8px_rgba(0,0,0,0.05)] backdrop-blur">
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-white">
            <Factory className="h-5 w-5" aria-hidden />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-bold text-primary">
              {site.name} <span aria-label="SOi">SO<sub className="text-[0.65em]">i</sub></span>
            </span>
            <span className="block text-xs text-muted">Hetauda-8, Makwanpur, Nepal</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                isActive(item.href) ? "bg-primary-light text-white" : "text-muted hover:bg-mist hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href={tel(site.phone)} className="hidden items-center gap-2 rounded-md bg-mist px-4 py-2 text-sm font-semibold text-primary hover:bg-steel/50 sm:flex">
            <Phone className="h-4 w-4" aria-hidden />
            {site.phone}
          </a>
          <button
            type="button"
            className="rounded-md p-2 text-primary hover:bg-mist lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-steel/50 bg-white lg:hidden" aria-label="Mobile">
          <div className="container-page flex flex-col py-3">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`rounded-md px-3 py-3 text-base font-semibold ${isActive(item.href) ? "bg-mist text-primary" : "text-ink"}`}
              >
                {item.label}
              </Link>
            ))}
            <a href={tel(site.phone)} className="mt-2 flex items-center gap-2 px-3 py-3 font-semibold text-primary">
              <Phone className="h-4 w-4" aria-hidden /> {site.phone}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
