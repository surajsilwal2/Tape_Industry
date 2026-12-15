import Link from "next/link";
import { BadgeCheck, Clock, Mail, MapPin, Phone } from "lucide-react";
import { nav, site, tel } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-blueprint text-white/70">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-lg font-bold text-white">
              {site.name} <span aria-label="SOi">SO<sub className="text-[0.65em]">i</sub></span>
            </p>
            <p className="mt-3 text-sm leading-relaxed">{site.description}</p>
            {site.certifications && <p className="mt-4 flex items-center gap-2 text-sm text-white">
              <BadgeCheck className="h-4 w-4 text-amber" aria-hidden /> {site.certifications}
            </p>}
          </div>

          <div>
            <p className="font-display font-semibold text-white">Pages</p>
            <ul className="mt-3 space-y-2 text-sm">
              {nav.map((n) => (
                <li key={n.href}><Link href={n.href} className="hover:text-white">{n.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display font-semibold text-white">Factory</p>
            <p className="mt-3 flex gap-2 text-sm">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
              <span>{site.address.map((l, i) => (<span key={l}>{l}{i < site.address.length - 1 && <br />}</span>))}</span>
            </p>
            <p className="mt-3 flex gap-2 text-sm">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden /> {site.hours}
            </p>
          </div>

          <div>
            <p className="font-display font-semibold text-white">Contact</p>
            <ul className="mt-3 space-y-3 text-sm">
              <li className="flex gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                <a href={tel(site.phone)} className="hover:text-white">{site.phone}</a></li>
              <li className="flex gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                <a href={`mailto:${site.email}`} className="break-all hover:text-white">{site.email}</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs">
          © {new Date().getFullYear()} {site.legalName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
