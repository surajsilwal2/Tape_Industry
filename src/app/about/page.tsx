import type { Metadata } from "next";
import Media from "@/components/Media";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import CtaBand from "@/components/CtaBand";
import { Icon } from "@/components/icons";
import { story, values, ceo, managers, crews, tours, cricket } from "@/data/about";
import { yearsServing } from "@/data/site";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Pioneering Nepal’s adhesive backbone"
        text={`${yearsServing()}+ years of making tape in Hetauda, built on engineering pride and respect for the people who run every machine.`}
      />

      {/* Story */}
      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="card p-8 md:p-10 lg:col-span-7">
            <h2 className="text-3xl font-bold tracking-tight text-primary md:text-4xl">{story.heading}</h2>
            {story.paragraphs.map((p) => (<p key={p} className="mt-5 leading-relaxed text-muted">{p}</p>))}
            <ol className="mt-8 grid gap-4 rounded-lg bg-mist p-5 sm:grid-cols-3">
              {story.phases.map((ph) => (
                <li key={ph.phase}>
                  <p className="font-display text-lg font-bold text-primary">{ph.phase}</p>
                  <p className="text-sm text-muted">{ph.label} ({ph.year})</p>
                </li>
              ))}
            </ol>
          </div>
          <Media src="/images/sample-factory.jpg" alt="Temporary stock photo of an automated factory floor" label="Photo: factory floor" className="min-h-[320px] w-full rounded-xl shadow-xl lg:col-span-5" />
        </div>
      </section>

      {/* Values */}
      <section className="section bg-white">
        <div className="container-page">
          <SectionHeading align="center" title="What we stand for" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="card border border-steel/40 p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-mist text-primary"><Icon name={v.icon} className="h-6 w-6" /></span>
                <h3 className="mt-4 font-display text-lg font-semibold text-primary">{v.title}</h3>
                <p className="mt-2 text-sm text-muted">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team hierarchy: CEO → managers → crews */}
      <section className="section">
        <div className="container-page">
          <SectionHeading title="The people running the plant" text="Leadership sits close to the shop floor, so decisions reach the machines quickly." />

          {/* Level 1 */}
          <div className="card overflow-hidden shadow-xl">
            <div className="grid lg:grid-cols-12">
                <Media src={ceo.image} alt="Temporary portrait placeholder; replace with the CEO's approved photo" label="Photo: CEO portrait placeholder" className="min-h-[300px] lg:col-span-4" />
              <div className="p-8 md:p-10 lg:col-span-8">
                <p className="inline-block rounded-md bg-mist px-3 py-1 text-sm font-semibold text-primary">{ceo.title}</p>
                <h3 className="mt-4 text-3xl font-extrabold text-primary">{ceo.name}</h3>
                <p className="mt-1 font-semibold text-accent-dark">{ceo.credential}</p>
                <blockquote className="mt-5 rounded-lg bg-mist p-5 italic text-muted">“{ceo.quote}”</blockquote>
                <p className="mt-4 text-sm leading-relaxed text-muted">{ceo.bio}</p>
              </div>
            </div>
          </div>

          <div className="mx-auto h-10 w-px bg-steel" aria-hidden />

          {/* Level 2 */}
          <p className="mb-6 text-center font-display text-xl font-semibold text-primary">Plant management</p>
          <div className="grid gap-6 md:grid-cols-3">
            {managers.map((m, i) => (
              <article key={i} className="card flex flex-col overflow-hidden shadow-md">
                <Media src={m.image} alt="Temporary portrait placeholder; replace with the manager's approved photo" label="Photo: manager portrait placeholder" className="h-52 w-full" />
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h4 className="font-display text-xl font-bold text-primary">{m.name}</h4>
                    <p className="text-sm font-medium text-muted">{m.title}</p>
                    <p className="mt-3 text-sm text-muted">{m.note}</p>
                  </div>
                  <p className="mt-4 rounded-md bg-mist px-3 py-2 text-sm font-medium text-primary">{m.tenure}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mx-auto h-10 w-px bg-steel" aria-hidden />

          {/* Level 3 */}
          <div className="rounded-2xl bg-blueprint p-8 text-white md:p-10">
            <h3 className="font-display text-2xl font-bold">Factory floor crews</h3>
            <p className="mt-2 max-w-xl text-white/70">The teams that make, test and ship every roll.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {crews.map((c) => (
                <div key={c.name} className="rounded-lg bg-white/10 p-5">
                  <p className="font-display text-3xl font-extrabold text-accent">{c.count}</p>
                  <h4 className="mt-1 font-display text-lg font-semibold">{c.name}</h4>
                  <p className="mt-2 text-sm text-white/70">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tours */}
      <section className="section bg-mist">
        <div className="container-page">
          <SectionHeading title="Life beyond the shop floor" text="Factory work needs focus. We balance it with trips and celebrations the whole team shares." />
          <div className="grid gap-6 lg:grid-cols-12">
            {tours.map((t) => (
              <article key={t.title} className={`card overflow-hidden shadow-md ${t.feature ? "lg:col-span-8 lg:row-span-2" : "lg:col-span-4"}`}>
                <Media src={t.image} alt={`Temporary stock landscape for ${t.title}`} label={`Photo: ${t.title}`} className={t.feature ? "h-72 w-full sm:h-96" : "h-44 w-full"} />
                <div className="p-6">
                  <p className="text-xs font-semibold text-accent-dark">{t.tag}</p>
                  <h3 className="mt-1 font-display text-xl font-bold text-primary">{t.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{t.text}</p>
                </div>
              </article>
            ))}
          </div>

          {/* Cricket */}
          <div className="card mt-12 p-6 shadow-md md:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h3 className="text-3xl font-bold tracking-tight text-primary">{cricket.title}</h3>
                {cricket.text.map((p) => (<p key={p} className="mt-4 leading-relaxed text-muted">{p}</p>))}
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                <Media src="/images/cricket-friends-placeholder.png" alt="Placeholder for friends playing cricket together" label="Friends playing cricket" className="h-56 w-full rounded-xl" />
                <Media src="/images/cricket-match-placeholder.png" alt="Placeholder for a friendly cricket match" label="Friendly cricket match" className="h-56 w-full rounded-xl" />
                <Media src="/images/cricket-colleagues-placeholder.png" alt="Placeholder for colleagues enjoying a casual cricket game" label="Weekend cricket with colleagues" className="h-56 w-full rounded-xl sm:col-span-2" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="pt-16 md:pt-24" />
      <CtaBand
        title="Work with a manufacturer that values its people"
        text="Whether you buy in bulk or want a career in Makwanpur, our gates are open."
        primary={{ label: "See our products", href: "/products" }}
        secondary={{ label: "Contact us", href: "/contact" }}
      />
    </>
  );
}
