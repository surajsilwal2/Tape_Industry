import Link from "next/link";

type Props = { title: string; text: string; primary: { label: string; href: string }; secondary?: { label: string; href: string } };

export default function CtaBand({ title, text, primary, secondary }: Props) {
  return (
    <section className="section pt-0">
      <div className="container-page">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-blueprint p-8 text-white md:flex-row md:items-center md:p-12">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
            <p className="mt-3 text-white/70">{text}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={primary.href} className="btn-accent">{primary.label}</Link>
            {secondary && <Link href={secondary.href} className="btn-ghost">{secondary.label}</Link>}
          </div>
        </div>
      </div>
    </section>
  );
}
