import Image from "next/image";
import type { Dict } from "@/lib/i18n";
import Reveal from "./Reveal";

export default function Story({ t }: { t: Dict }) {
  const s = t.story;
  return (
    <section id="story" className="relative overflow-hidden bg-parchment py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 sm:gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-deep sm:tracking-[0.4em]">{s.eyebrow}</p>
            <h2 className="mt-4 text-3xl leading-[1.1] font-semibold text-espresso sm:mt-6 sm:text-5xl lg:text-6xl">
              {s.title.pre} <span className="text-gold-gradient">{s.title.accent}</span> {s.title.post}
            </h2>
          </Reveal>

          <Reveal delay={150} className="flex flex-col justify-end">
            <p className="text-base leading-relaxed text-ink/75 sm:text-lg">{s.p1}</p>
            <p className="mt-4 text-base leading-relaxed text-ink/75 sm:mt-6 sm:text-lg">{s.p2}</p>
          </Reveal>
        </div>

        <Reveal className="relative mt-10 grid gap-3 sm:mt-20 sm:grid-cols-[1.6fr_1fr] sm:gap-4">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-roast sm:aspect-auto sm:min-h-[22rem] lg:min-h-[26rem]">
            <Image
              src="/images/story.webp"
              alt={s.img1Alt}
              fill
              sizes="(min-width: 640px) 60vw, 100vw"
              className="object-cover transition-transform duration-[2s] hover:scale-105"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-roast sm:aspect-auto">
            <Image
              src="/images/cat-nuts.webp"
              alt={s.img2Alt}
              fill
              sizes="(min-width: 640px) 38vw, 100vw"
              className="object-cover transition-transform duration-[2s] hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 to-transparent" />
            <p className="absolute inset-x-0 bottom-0 p-5 text-xl leading-tight font-semibold text-cream sm:p-7 sm:text-3xl">
              {s.quote1}
              <br />
              <span className="text-gold-light">{s.quote2}</span>
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-gold/25 bg-gold/25 sm:mt-16 md:grid-cols-3">
          {s.pillars.map((p, i) => (
            <Reveal key={p.t} delay={i * 120} className="group relative bg-parchment p-6 transition-colors duration-500 hover:bg-cream sm:p-10">
              <span className="text-4xl font-semibold text-gold/40 transition-colors group-hover:text-gold sm:text-5xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-xl font-semibold text-espresso sm:mt-8 sm:text-2xl">{p.t}</h3>
              <p className="mt-3 leading-relaxed text-ink/65 sm:mt-4">{p.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
