"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Media from "./Media";
import type { Slide } from "@/data/home";

const INTERVAL = 7000;

export default function HeroCarousel({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback((i: number) => setIndex((i + slides.length) % slides.length), [slides.length]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => clearInterval(t);
  }, [paused, slides.length]);

  return (
    <section
      className="blueprint-grid bg-blueprint text-white"
      aria-roledescription="carousel"
      aria-label="Featured products"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="container-page py-12 md:py-20">
        <div className="grid">
          {slides.map((s, i) => (
            <div
              key={s.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              aria-hidden={i !== index}
              className={`col-start-1 row-start-1 grid items-center gap-10 transition-opacity duration-700 lg:grid-cols-12 ${
                i === index ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <div className={`lg:col-span-7 transition-all duration-700 ${i === index ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
                <p className="inline-block rounded-md bg-white/10 px-3 py-1 text-sm text-white/80">{s.badge}</p>
                {i === 0 ? (
                  <h1 className="mt-5 text-4xl font-extrabold tracking-tight md:text-6xl">{s.title}</h1>
                ) : (
                  <h2 className="mt-5 text-4xl font-extrabold tracking-tight md:text-6xl">{s.title}</h2>
                )}
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">{s.text}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link href={s.cta.href} tabIndex={i === index ? 0 : -1} className="btn-accent">{s.cta.label}</Link>
                  <Link href={s.cta2.href} tabIndex={i === index ? 0 : -1} className="btn-ghost">{s.cta2.label}</Link>
                </div>
                <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4">
                  {s.specs.map((sp) => (
                    <div key={sp.label}>
                      <dd className="font-display text-xl font-bold md:text-2xl">{sp.value}</dd>
                      <dt className="mt-1 text-xs text-white/60">{sp.label}</dt>
                    </div>
                  ))}
                </dl>
              </div>
              <div className={`lg:col-span-5 transition-all delay-100 duration-700 ${i === index ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"}`}>
                <Media src={s.image} alt={s.caption} label={`Photo: ${s.caption}`} className="aspect-[4/3] w-full rounded-xl shadow-2xl" priority={i === 0} />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {slides.map((s, i) => (
              <button
                key={s.title}
                type="button"
                aria-label={`Show slide ${i + 1}`}
                aria-current={i === index}
                onClick={() => go(i)}
                className={`h-2.5 rounded-full transition-all ${i === index ? "w-10 bg-accent" : "w-3 bg-white/30 hover:bg-white/60"}`}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button type="button" aria-label="Previous slide" onClick={() => go(index - 1)} className="rounded-md bg-white/10 p-2.5 hover:bg-white/20">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" aria-label="Next slide" onClick={() => go(index + 1)} className="rounded-md bg-white/10 p-2.5 hover:bg-white/20">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
