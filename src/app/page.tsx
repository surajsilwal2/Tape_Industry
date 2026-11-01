import Link from "next/link";
import { Handshake, Leaf, Star, Truck } from "lucide-react";
import HeroCarousel from "@/components/HeroCarousel";
import Media from "@/components/Media";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import { slides, loyaltyHighlights, testimonials, dispatchHubs } from "@/data/home";
import { products } from "@/data/products";
import { site, yearsServing } from "@/data/site";

export default function HomePage() {
  const years = yearsServing();

  return (
    <>
      <HeroCarousel slides={slides} />

      {/* Years of service */}
      <section className="bg-white">
        <div className="container-page grid gap-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-mist p-6">
            <p className="font-display text-4xl font-extrabold text-primary">{years}+</p>
            <p className="mt-1 font-display text-lg font-semibold">Years of service</p>
            <p className="mt-1 text-sm text-muted">Making tape in Hetauda since {site.established}.</p>
          </div>
          {loyaltyHighlights.map((h) => (
            <div key={h.title} className="rounded-xl bg-mist p-6">
              <p className="font-display text-4xl font-extrabold text-primary">{h.value}</p>
              <p className="mt-1 font-display text-lg font-semibold">{h.title}</p>
              <p className="mt-1 text-sm text-muted">{h.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Who we are */}
      <section className="section">
        <div className="container-page grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Media src="/images/sample-engineer.jpg" alt="Temporary stock photo of an engineer working with machinery" label="Photo: technicians at the slitting machine" className="aspect-[4/3] w-full rounded-xl shadow-xl" />
          </div>
          <div className="lg:col-span-7 lg:pl-6">
            <h2 className="text-3xl font-bold tracking-tight text-primary md:text-4xl">Trusted because every roll holds</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              A failed carton seal can stop a whole supply chain. We started with one converting line and now run Nepal’s
              integrated tape factory, with coating, slitting, printing and a testing lab in Hetauda. Our customers stay
              with us because we answer the phone, ship on time and keep quality steady.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="card p-5">
                <Handshake className="h-6 w-6 text-accent" aria-hidden />
                <h3 className="mt-2 font-display text-lg font-semibold text-primary">Direct from the factory</h3>
                <p className="mt-1 text-sm text-muted">Customers talk to plant engineers about roll width, length and adhesive weight.</p>
              </div>
              <div className="card p-5">
                <Leaf className="h-6 w-6 text-accent" aria-hidden />
                <h3 className="mt-2 font-display text-lg font-semibold text-primary">Solvent-free adhesives</h3>
                <p className="mt-1 text-sm text-muted">No VOC fumes, which keeps food and pharma packing areas clean.</p>
              </div>
            </div>
            <Link href="/about" className="btn-primary mt-8">Read our story</Link>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section bg-white">
        <div className="container-page">
          <SectionHeading title="Tapes for packing, painting and bundling" text="Each roll is made to tight tolerances. See full specifications on the products page." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 4).map((p) => (
              <Link key={p.name} href="/products" className="card group flex flex-col overflow-hidden border border-steel/40 transition-shadow hover:shadow-md">
                <Media src={p.image} alt={`Temporary product image placeholder: ${p.name}`} label={`Photo: ${p.name}`} className="aspect-[4/3] w-full" />
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-semibold text-accent-dark">{p.series} · {p.range}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-primary">{p.name}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted">{p.text}</p>
                  <span className="mt-4 text-sm font-semibold text-primary group-hover:underline">View specifications</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Customers */}
      <section className="section">
        <div className="container-page">
          <SectionHeading align="center" title="Trusted across Nepal’s supply chains" text="From Birgunj’s logistics yards to Kathmandu’s packing lines, customers rely on tape that does not fail." />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <figure key={i} className="card flex flex-col justify-between p-6">
                <div>
                  <div className="flex gap-1 text-amber" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, n) => (<Star key={n} className="h-5 w-5 fill-current" aria-hidden />))}
                  </div>
                  <blockquote className="mt-4 italic leading-relaxed">“{t.quote}”</blockquote>
                </div>
                <figcaption className="mt-5 text-sm">
                  <span className="block font-semibold">{t.name}</span>
                  <span className="text-muted">{t.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3 rounded-xl bg-mist p-5">
            <span className="flex items-center gap-2 font-semibold text-primary"><Truck className="h-5 w-5 text-accent" aria-hidden /> Daily dispatch to</span>
            {dispatchHubs.map((h) => (<span key={h} className="rounded-md bg-white px-3 py-1.5 text-sm shadow-sm">{h}</span>))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Need custom roll sizes or bulk quantities?"
        text="Call the Hetauda plant desk for samples, bulk pricing and printed tape proofs."
        primary={{ label: "Contact the plant", href: "/contact" }}
        secondary={{ label: "See the factory", href: "/products" }}
      />
    </>
  );
}
