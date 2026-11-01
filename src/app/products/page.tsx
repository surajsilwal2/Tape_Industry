import type { Metadata } from "next";
import Media from "@/components/Media";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import { Icon } from "@/components/icons";
import { plantStats, facility, machines, workers, categories, products, qcSteps } from "@/data/products";

export const metadata: Metadata = { title: "Products & Factory" };

export default function ProductsPage() {
  return (
    <>
      <PageHero
        title="Our factory, machines and products"
        text="A purpose-built plant in Hetauda Industrial District with coating, slitting, printing and testing in one place."
      >
        <ul className="mt-8 flex flex-wrap gap-3 text-sm">
          {plantStats.map((s) => (<li key={s} className="rounded-md bg-white/10 px-3 py-1.5">{s}</li>))}
        </ul>
      </PageHero>

      {/* Factory */}
      <section className="section">
        <div className="container-page">
          <SectionHeading title="Inside the plant" text={facility.intro} />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-xl md:col-span-2">
              <Media src="/images/sample-factory.jpg" alt="Temporary stock photo of an automated factory floor" label="Photo: high-bay coating hall" className="absolute inset-0" />
              <div className="relative bg-gradient-to-t from-blueprint via-blueprint/70 to-transparent p-6 pt-24 text-white">
                <h3 className="font-display text-2xl font-semibold">High-bay coating hall</h3>
                <p className="mt-1 max-w-lg text-sm text-white/80">Extraction systems keep dust low so the adhesive goes on bubble-free.</p>
              </div>
            </div>
            {facility.tiles.map((t) => (
              <div key={t.label} className="card flex flex-col justify-between p-6">
                <div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white"><Icon name={t.icon} className="h-5 w-5" /></span>
                  <p className="mt-4 text-sm text-muted">{t.label}</p>
                  <p className="font-display text-2xl font-bold text-ink">{t.value}</p>
                  <p className="mt-2 text-sm text-muted">{t.text}</p>
                </div>
                <p className="mt-4 rounded-md bg-mist px-3 py-2 text-sm font-medium text-primary">{t.foot}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Machinery */}
      <section className="section bg-mist">
        <div className="container-page">
          <SectionHeading title="Machinery" text="Coating, slitting, printing and testing equipment, each with closed-loop controls." />
          <div className="grid gap-6 md:grid-cols-2">
            {machines.map((m) => (
              <article key={m.name} className="card flex flex-col overflow-hidden shadow-sm">
                <div className="relative">
                  <Media src={m.image} alt={`Temporary stock photo for ${m.name}`} label={`Photo: ${m.name}`} className="h-56 w-full" />
                  <span className="absolute left-4 top-4 rounded-md bg-blueprint/90 px-3 py-1 text-xs text-white">{m.unit}</span>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold text-primary">{m.name}</h3>
                      <span className="rounded bg-mist px-2 py-0.5 text-xs text-muted">{m.badge}</span>
                    </div>
                    <p className="mt-2 text-muted">{m.text}</p>
                  </div>
                  <dl className="grid grid-cols-3 gap-3 rounded-lg bg-surface p-4 text-sm">
                    {m.metrics.map(([k, v]) => (
                      <div key={k}><dt className="text-xs text-muted">{k}</dt><dd className="font-semibold">{v}</dd></div>
                    ))}
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Workers */}
      <section className="section">
        <div className="container-page">
          <SectionHeading title="The people at work" text="Experienced operators, chemists and technicians keep the lines running." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {workers.map((w, i) => (
              <article key={i} className="card overflow-hidden shadow-sm">
                <Media src={w.image} alt={`Temporary stock photo for ${w.role}`} label={`Photo: ${w.role}`} className="h-60 w-full" />
                <div className="border-l-2 border-accent p-5">
                  <h3 className="font-display font-bold">{w.name}</h3>
                  <p className="text-sm text-muted">{w.role} · {w.years}</p>
                  <p className="mt-2 text-sm text-muted">{w.note}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section bg-mist" id="catalog">
        <div className="container-page">
          <SectionHeading title="Tape specifications" text="All rolls are made to ISO and ASTM dimension limits." />
          <ul className="mb-8 flex flex-wrap gap-2 text-sm font-medium">
            {categories.map((c) => (<li key={c} className="rounded-md bg-white px-4 py-2 shadow-sm">{c}</li>))}
          </ul>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <article key={p.name} className="card flex flex-col overflow-hidden shadow-sm">
                <div className="flex items-center justify-between bg-blueprint px-5 py-2 text-sm text-white">
                  <span className="font-semibold">{p.series}</span>
                  <span className="text-amber">{p.range}</span>
                </div>
                <Media src={p.image} alt={`Temporary product image placeholder: ${p.name}`} label={`Photo: ${p.name}`} className="h-44 w-full" />
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <h3 className="font-display text-xl font-semibold text-primary">{p.name}</h3>
                  <p className="text-sm text-muted">{p.text}</p>
                  <dl className="space-y-1.5 rounded-lg bg-surface p-3 text-sm">
                    {p.specs.map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-3"><dt className="text-muted">{k}</dt><dd className="text-right font-semibold">{v}</dd></div>
                    ))}
                  </dl>
                  <div className="mt-auto">
                    <p className="mb-2 text-xs text-muted">Used for</p>
                    <ul className="flex flex-wrap gap-2">
                      {p.uses.map((u) => (<li key={u} className="rounded bg-mist px-2 py-0.5 text-xs">{u}</li>))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* QC */}
      <section className="section">
        <div className="container-page">
          <SectionHeading title="Four-step quality check" text="Every master roll carries a barcode and a lot record." />
          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {qcSteps.map((s, i) => (
              <li key={s.title} className="card flex flex-col p-6 shadow-sm">
                <span className="font-display text-4xl font-extrabold text-primary/25">{i + 1}</span>
                <h3 className="mt-2 font-display text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm text-muted">{s.text}</p>
                <p className="mt-4 rounded-md bg-mist px-3 py-2 text-sm font-semibold text-primary">{s.gate}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        title="Need test sheets or safety data?"
        text="Ask the plant engineering desk for property sheets, RoHS certificates and trial rolls."
        primary={{ label: "Contact the plant", href: "/contact" }}
      />
    </>
  );
}
