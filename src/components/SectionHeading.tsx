type Props = { title: string; text?: string; align?: "left" | "center"; light?: boolean };

export default function SectionHeading({ title, text, align = "left", light }: Props) {
  return (
    <div className={`mb-10 max-w-2xl md:mb-14 ${align === "center" ? "mx-auto text-center" : ""}`}>
      <h2 className={`text-3xl font-bold tracking-tight md:text-4xl ${light ? "text-white" : "text-primary"}`}>{title}</h2>
      {text && <p className={`mt-3 text-base leading-relaxed md:text-lg ${light ? "text-white/70" : "text-muted"}`}>{text}</p>}
    </div>
  );
}
