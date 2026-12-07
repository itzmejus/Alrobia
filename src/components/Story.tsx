import Image from "next/image";
import Reveal from "./Reveal";

const pillars = [
  {
    n: "01",
    t: "Roasted in-house",
    d: "Coffee and nuts are roasted in small batches in our own roastery, so what you take home is always at its freshest.",
  },
  {
    n: "02",
    t: "Carefully sourced",
    d: "Beans, nuts, dates and honey chosen from trusted origins — selected for flavour first, every single time.",
  },
  {
    n: "03",
    t: "Made for gathering",
    d: "From the morning qahwa to the evening majlis, we prepare the things that bring family and friends together.",
  },
];

export default function Story() {
  return (
    <section id="story" className="relative overflow-hidden bg-parchment py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 sm:gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] sm:tracking-[0.4em] text-gold-deep">Our Story · قصتنا</p>
            <h2 className="mt-6 font-display text-3xl leading-[1.1] font-semibold text-espresso sm:text-5xl lg:text-6xl">
              Where the <em className="text-gold-gradient">aroma</em> of the roast becomes a ritual.
            </h2>
          </Reveal>

          <Reveal delay={150} className="flex flex-col justify-end">
            <p className="text-base leading-relaxed sm:text-lg text-ink/75">
              Alorobia Roastery — <span lang="ar" className="font-arabic">المحمصة الأوروبية</span> — was born
              from a simple love for good coffee and the perfect handful of nuts. Inspired by European roasting
              craft and rooted in Emirati hospitality, we roast, season and pack by hand so every visit fills the
              air with that unmistakable warmth.
            </p>
            <p className="mt-4 text-base leading-relaxed sm:mt-6 sm:text-lg text-ink/75">
              Today our tree has grown into six branches across Abu Dhabi, each one a neighbourhood stop for
              cardamom-scented qahwa, fresh-from-the-roaster cashews, glistening dates and sweets to share.
            </p>
          </Reveal>
        </div>

        <Reveal className="relative mt-10 grid gap-3 sm:mt-20 sm:gap-4 sm:grid-cols-[1.6fr_1fr]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-roast sm:aspect-auto sm:min-h-[22rem] lg:min-h-[26rem]">
            <Image
              src="/images/story.webp"
              alt="Inside the roastery: the coffee roaster, sacks of green beans and jars of nuts"
              fill
              sizes="(min-width: 640px) 60vw, 100vw"
              className="object-cover transition-transform duration-[2s] hover:scale-105"
            />
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-roast sm:aspect-auto">
            <Image
              src="/images/cat-nuts.webp"
              alt="Freshly roasted cashews, pistachios and almonds"
              fill
              sizes="(min-width: 640px) 38vw, 100vw"
              className="object-cover transition-transform duration-[2s] hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 to-transparent" />
            <p className="absolute inset-x-0 bottom-0 p-5 font-display text-xl sm:p-7 sm:text-3xl leading-tight text-cream">
              Warm from the roaster,
              <br />
              <span className="text-gold-light">every single day.</span>
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-px sm:mt-16 overflow-hidden rounded-3xl border border-gold/25 bg-gold/25 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.n} delay={i * 120} className="group relative bg-parchment p-6 transition sm:p-10-colors duration-500 hover:bg-cream">
              <span className="font-display text-4xl text-gold/40 sm:text-5xl transition-colors group-hover:text-gold">{p.n}</span>
              <h3 className="mt-4 font-display text-xl font-semibold sm:mt-8 sm:text-2xl text-espresso">{p.t}</h3>
              <p className="mt-4 leading-relaxed text-ink/65">{p.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
