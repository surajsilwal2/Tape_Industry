import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import { categories, products } from "@/data/products";

export const metadata: Metadata = { title: "Tapes & Adhesives" };

const productStyles = ["from-amber-300 to-amber-500", "from-primary to-primary-light", "from-stone-200 to-stone-400", "from-slate-500 to-slate-700", "from-rose-300 to-rose-500"];

export default function ProductsPage() {
  return <>
    <PageHero title="Tapes and adhesive gum for everyday work" text="From sealing cartons to painting, repairs and branding your packages, Shiva Om Industries has the right tape for the job.">
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="#catalog" className="btn-accent">View our tapes <ArrowRight className="h-4 w-4" aria-hidden /></Link>
        <Link href="/contact" className="btn-ghost">Ask for a price</Link>
      </div>
    </PageHero>

    <section className="section" id="catalog"><div className="container-page">
      <SectionHeading title="Find the tape you need" text="Simple, dependable tape and adhesive solutions for homes, shops, factories and delivery businesses." />
      <ul className="mb-10 flex flex-wrap gap-2 text-sm font-medium">
        {categories.map((category) => <li key={category} className="rounded-full border border-steel/60 bg-white px-4 py-2 transition hover:-translate-y-0.5 hover:border-primary hover:text-primary">{category}</li>)}
      </ul>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product, index) => <article key={product.name} className="product-card group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className={`relative h-36 overflow-hidden bg-gradient-to-br ${productStyles[index]}`}>
            <div className="absolute -right-8 top-4 h-28 w-28 rounded-full border-[18px] border-white/80 shadow-xl transition duration-500 group-hover:scale-110 group-hover:rotate-6" />
            <span className="absolute bottom-4 left-5 rounded-full bg-white/85 px-3 py-1 text-xs font-bold text-primary">{product.series}</span>
          </div>
          <div className="flex flex-1 flex-col p-6">
            <p className="text-sm font-semibold text-accent-dark">{product.range}</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-primary">{product.name}</h2>
            <p className="mt-3 leading-relaxed text-muted">{product.text}</p>
            <div className="mt-5 border-t border-steel/40 pt-4"><p className="text-xs font-bold uppercase tracking-wider text-muted">Good for</p>
              <ul className="mt-2 flex flex-wrap gap-2">{product.uses.map((use) => <li key={use} className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-primary">{use}</li>)}</ul>
            </div>
            <Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-primary transition group-hover:gap-3">Get a quote <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
        </article>)}
      </div>
    </div></section>

    <section className="section bg-mist"><div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
      <div><p className="text-sm font-bold uppercase tracking-[0.18em] text-accent-dark">Why customers choose us</p><h2 className="mt-3 font-display text-3xl font-bold text-primary md:text-4xl">The right hold, at the right price.</h2><p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">Tell us what you are packing, fixing or building. We will help you choose a tape that works.</p></div>
      <ul className="grid gap-3 sm:grid-cols-2">{["Strong hold for daily use", "Available in common sizes", "Custom printed tape available", "Helpful local support"].map((item) => <li key={item} className="flex items-center gap-3 rounded-xl bg-white p-4 font-semibold shadow-sm"><Check className="h-5 w-5 shrink-0 text-accent-dark" aria-hidden />{item}</li>)}</ul>
    </div></section>
    <CtaBand title="Not sure which tape to choose?" text="Call or message us. Tell us what you need to stick, seal or pack, and we will help." primary={{ label: "Contact us", href: "/contact" }} />
  </>;
}
