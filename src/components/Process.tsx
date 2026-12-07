import CoffeeSelector from "./CoffeeSelector";
import Reveal from "./Reveal";

const steps = [
  { t: "Select", ar: "انتقاء", d: "Green beans and raw nuts hand-checked for size, colour and quality." },
  { t: "Roast", ar: "تحميص", d: "Small batches, watched closely — every origin roasted to its own sweet spot." },
  { t: "Grind & Season", ar: "طحن", d: "Ground to your brew, or seasoned with our own house spice blends." },
  { t: "Pack Fresh", ar: "تعبئة", d: "Sealed the same day so the aroma reaches your home intact." },
];

export default function Process() {
  return (
    <section id="coffee" className="relative overflow-hidden bg-cream py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] sm:tracking-[0.4em] text-gold-deep">The Coffee · القهوة</p>
          <h2 className="mt-6 font-display text-3xl leading-[1.1] font-semibold text-espresso sm:text-5xl lg:text-6xl">
            Find your <em className="text-gold-gradient">perfect</em> cup.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed sm:mt-6 sm:text-lg text-ink/65">
            From a fragrant Emirati qahwa to a bold European espresso — explore the roasts our regulars return for.
          </p>
        </Reveal>

        <Reveal delay={150} className="mt-10 sm:mt-20">
          <CoffeeSelector />
        </Reveal>

        {/* Process */}
        <div className="mt-16 sm:mt-28">
          <Reveal className="flex items-center gap-6">
            <h3 className="font-display text-2xl font-semibold text-espresso sm:text-3xl lg:text-4xl">
              From the drum, <em>to your table</em>
            </h3>
            <span className="h-px flex-1 bg-gradient-to-r from-gold/60 to-transparent" />
          </Reveal>

          <ol className="mt-8 grid gap-8 sm:mt-12 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4 lg:gap-8">
            {steps.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 120} className="group relative">
                <div className="flex items-center gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-full border sm:h-14 sm:w-14 border-gold/50 font-display text-xl text-gold-deep transition-all duration-500 group-hover:bg-espresso group-hover:text-gold">
                    {i + 1}
                  </span>
                  <span dir="rtl" lang="ar" className="font-arabic text-lg text-ink/40">{s.ar}</span>
                </div>
                <h4 className="mt-4 font-display text-xl font-semibold text-espresso sm:mt-6 sm:text-2xl">{s.t}</h4>
                <p className="mt-3 leading-relaxed text-ink/65">{s.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
