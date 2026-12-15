import type { Metadata } from "next";
import { AlertTriangle, Clock, Mail, MapPin, Phone } from "lucide-react";
import Media from "@/components/Media";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { site, tel } from "@/data/site";

export const metadata: Metadata = { title: "Contact Us" };

const emails = [
  { label: "General inquiries", note: "Company affairs, jobs, supplier checks", value: site.email },
  { label: "Sales & bulk orders", note: "Tenders, distributorships, bulk quotes", value: site.salesEmail },
  { label: "Management & administration", note: "Executive office and legal", value: site.adminEmail },
];

const visitRules = [
  { title: "Gate pass", text: "Show a valid ID or the transport consignment note at the security post." },
  { title: "Safety gear", text: "Wear safety shoes and a high-visibility vest past the yellow line. Vests are issued at the gate." },
  { title: "Solvent zones", text: "No lighters, flammables or open electrical devices in coating and compounding areas." },
  { title: "Truck loading", text: "Trucks wait in the marshaling yard until their token is called." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact our Hetauda plant"
        text="Call or write to the factory directly for quotes, samples, technical sheets or visits."
      />

      <section className="section">
        <div className="container-page">
          {/* Quick cards */}
          <div className="-mt-24 mb-16 grid gap-6 md:-mt-32 md:grid-cols-3">
            <div className="card p-6 shadow-xl">
              <Clock className="h-6 w-6 text-accent" aria-hidden />
              <p className="mt-3 text-sm text-muted">Plant hours</p>
              <p className="font-display text-xl font-bold">{site.hours}</p>
              <p className="mt-3 text-sm text-muted">{site.closed}</p>
            </div>
            <div className="card p-6 shadow-xl">
              <Phone className="h-6 w-6 text-accent" aria-hidden />
              <p className="mt-3 text-sm text-muted">Phone</p>
              <a href={tel(site.phone)} className="block font-display text-xl font-bold text-primary hover:underline">{site.phone}</a>
              <a href={tel(site.altPhone)} className="mt-1 block text-sm font-medium hover:underline">{site.altPhone}</a>
              <a href={tel(site.mobile)} className="mt-1 block text-sm font-medium hover:underline">{site.mobile}</a>
            </div>
            <div className="card p-6 shadow-xl">
              <Mail className="h-6 w-6 text-accent" aria-hidden />
              <p className="mt-3 text-sm text-muted">Email</p>
              <a href={`mailto:${site.email}`} className="block break-all font-display text-xl font-bold text-primary hover:underline">{site.email}</a>
              <a href={`mailto:${site.salesEmail}`} className="mt-1 block break-all text-sm font-medium hover:underline">{site.salesEmail}</a>
            </div>
          </div>

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Emails */}
            <div className="lg:col-span-7">
              <SectionHeading title="Who to write to" />
              <ul className="space-y-3">
                {emails.map((e) => (
                  <li key={e.value} className="card flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center">
                    <div>
                      <p className="font-semibold">{e.label}</p>
                      <p className="text-sm text-muted">{e.note}</p>
                    </div>
                    <a href={`mailto:${e.value}`} className="break-all text-sm font-semibold text-primary hover:underline">{e.value}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Addresses */}
            <div className="space-y-6 lg:col-span-5">
              <SectionHeading title="Find us" />
              <div className="card p-6 shadow-md">
                <p className="flex items-center gap-2 font-semibold text-primary"><MapPin className="h-5 w-5 text-accent" aria-hidden /> Factory</p>
                <address className="mt-3 not-italic leading-relaxed text-muted">
                  {site.address.map((l) => (<span key={l} className="block">{l}</span>))}
                </address>
                {/* Replace with a Google Maps <iframe> or a map image when ready */}
                <Media src="/images/map-placeholder.png" alt="Hetauda factory map placeholder" label="Map placeholder: Hetauda Industrial District" className="mt-4 h-44 w-full rounded-lg" />
              </div>
              {site.liaisonAddress.length > 0 && <div className="card p-6 shadow-sm">
                <p className="flex items-center gap-2 font-semibold text-primary"><MapPin className="h-5 w-5 text-accent" aria-hidden /> Kathmandu liaison office</p>
                <address className="mt-3 not-italic leading-relaxed text-muted">
                  {site.liaisonAddress.map((l) => (<span key={l} className="block">{l}</span>))}
                </address>
              </div>}
            </div>
          </div>

          {/* Visiting rules */}
          <div className="mt-16 rounded-2xl bg-white p-8 shadow-md md:p-10">
            <h2 className="font-display text-2xl font-bold text-primary md:text-3xl">Visiting the factory</h2>
            <p className="mt-2 max-w-3xl text-muted">These rules protect visitors and keep us within ISO 9001 and chemical safety requirements.</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {visitRules.map((r) => (
                <li key={r.title} className="rounded-lg bg-mist p-5">
                  <h3 className="font-display font-semibold">{r.title}</h3>
                  <p className="mt-2 text-sm text-muted">{r.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 flex items-start gap-2 rounded-lg bg-amber/15 p-4 text-sm font-medium">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark" aria-hidden />
              Unscheduled visitors and freight arrivals should call the plant before 16:00 NST for same-day processing.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
