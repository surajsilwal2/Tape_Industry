import Image from "next/image";

type Props = {
  src?: string;
  alt: string;
  /** Text shown on the placeholder, e.g. "Photo: factory floor". */
  label?: string;
  className?: string;
  priority?: boolean;
};

/**
 * Shows a real photo when `src` is set (file in /public/images),
 * otherwise a branded placeholder. Give it a height via className.
 */
export default function Media({ src, alt, label, className = "", priority }: Props) {
  if (src) {
    return (
      <div className={`relative overflow-hidden bg-mist ${className}`}>
        <Image src={src} alt={alt} fill priority={priority} sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className={`blueprint-grid relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-light to-blueprint ${className}`}
    >
      <span className="px-4 text-center text-xs font-medium text-white/70">{label ?? "Photo placeholder"}</span>
    </div>
  );
}
