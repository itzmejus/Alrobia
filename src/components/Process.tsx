import { altFont, type Dict } from "@/lib/i18n";
import CoffeeSelector from "./CoffeeSelector";
import Reveal from "./Reveal";

export default function Process({ t }: { t: Dict }) {
  const c = t.coffee;
  return (
    <section id="coffee" className="relative overflow-hidden bg-cream py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold-deep sm:tracking-[0.4em]">{c.eyebrow}</p>
          <h2 className="mt-4 text-3xl leading-[1.1] font-semibold text-espresso sm:mt-6 sm:text-5xl lg:text-6xl">
            {c.title.pre} <span className="text-gold-gradient">{c.title.accent}</span> {c.title.post}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink/65 sm:mt-6 sm:text-lg">{c.intro}</p>
        </Reveal>

        <Reveal delay={150} className="mt-10 sm:mt-20">
          <CoffeeSelector t={t} />
        </Reveal>

        {/* Process */}
        <div className="mt-16 sm:mt-28">
          <Reveal className="flex items-center gap-6">
            <h3 className="text-2xl font-semibold text-espresso sm:text-3xl lg:text-4xl">
              {c.process.pre} <span className="text-gold-deep">{c.process.accent}</span>
            </h3>
            <span className="h-px flex-1 bg-gradient-to-r from-gold/60 to-transparent rtl:bg-gradient-to-l" />
          </Reveal>

          <ol className="mt-8 grid gap-8 sm:mt-12 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-8">
            {c.steps.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 120} className="group relative">
                <div className="flex items-center gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-gold/50 text-lg font-semibold text-gold-deep transition-all duration-500 group-hover:bg-espresso group-hover:text-gold sm:h-14 sm:w-14 sm:text-xl">
                    {i + 1}
                  </span>
                  <span lang={t.altLang} className={`text-sm text-ink/40 sm:text-base ${altFont(t)}`}>
                    {s.alt}
                  </span>
                </div>
                <h4 className="mt-4 text-xl font-semibold text-espresso sm:mt-6 sm:text-2xl">{s.t}</h4>
                <p className="mt-3 leading-relaxed text-ink/65">{s.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
