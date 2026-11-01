type Props = { title: string; text: string; children?: React.ReactNode };

export default function PageHero({ title, text, children }: Props) {
  return (
    <section className="blueprint-grid bg-blueprint text-white">
      <div className="container-page py-16 md:py-24">
        <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight md:text-6xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">{text}</p>
        {children}
      </div>
    </section>
  );
}
