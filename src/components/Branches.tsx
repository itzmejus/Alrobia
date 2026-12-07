import Image from "next/image";
import { branches } from "@/lib/site";
import { ArrowUpRight, Pin } from "./icons";
import Reveal from "./Reveal";

export default function Branches() {
  return (
    <section id="branches" className="grain grain-dark relative isolate overflow-hidden bg-roast py-28 text-cream sm:py-36">
      <div className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(47,143,85,.16),transparent_65%)]" />
      <div className="pointer-events-none absolute -right-20 top-10 -z-10 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(196,154,90,.18),transparent_65%)]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] sm:tracking-[0.4em] text-gold">Our Branches · فروعنا</p>
            <h2 className="mt-6 font-display text-3xl leading-[1.1] font-semibold sm:text-5xl lg:text-6xl">
              Six homes <br />
              across the <em className="text-gold-gradient">capital.</em>
            </h2>
            <p className="mt-4 max-w-sm text-base leading-relaxed sm:mt-8 sm:text-lg text-cream/60">
              Drop by to pick up your weekly roast, a bag of warm nuts straight from the roaster, or something
              sweet for your next gathering.
            </p>

            <div className="relative mt-8 aspect-[16/9] sm:mt-12 sm:aspect-[3/2] overflow-hidden rounded-3xl border border-cream/10 bg-espresso">
              <Image
                src="/images/shop.webp"
                alt="Display bins of roasted nuts inside an Alorobia branch"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 flex items-end gap-3">
                <span className="font-display text-4xl leading-none text-gold sm:text-6xl">{branches.length}</span>
                <span className="pb-1 text-[10px] font-semibold uppercase tracking-[0.3em] text-cream/70">
                  Locations in
                  <br />
                  Abu Dhabi
                </span>
              </div>
            </div>
          </Reveal>

          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            {branches.map((b, i) => (
              <Reveal as="li" key={b.name} delay={(i % 2) * 120}>
                <a
                  href={b.map}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-cream/10 bg-cream/[0.03] p-5 backdrop-blur sm:p-8 transition-all duration-500 hover:-translate-y-1 hover:border-gold/60 hover:bg-cream/[0.07]"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-gold/10 sm:h-12 sm:w-12 text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-espresso">
                      <Pin className="h-5 w-5" />
                    </span>
                    <span className="font-display text-3xl text-cream/10 sm:text-5xl transition-colors duration-500 group-hover:text-gold/30">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="mt-4 sm:mt-10">
                    <p lang="ar" className="font-arabic text-base text-gold-light/80 sm:text-lg">
                      {b.nameAr}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold sm:text-3xl">{b.name}</h3>
                    <p className="mt-1 text-sm text-cream/50">{b.area}</p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-2 text-[11px] sm:mt-8 sm:text-[12px] font-semibold uppercase tracking-[0.2em] text-gold">
                    Get directions
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
