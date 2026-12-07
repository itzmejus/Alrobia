import Image from "next/image";
import { altFont, type Dict } from "@/lib/i18n";
import { categories, site } from "@/lib/site";
import { ArrowUpRight } from "./icons";
import Reveal from "./Reveal";

const layout: Record<string, string> = {
  coffee: "sm:col-span-2 lg:row-span-2",
  nuts: "lg:col-span-2",
  honey: "lg:col-span-2",
};

export default function Collection({ t }: { t: Dict }) {
  const c = t.collection;
  return (
    <section id="collection" className="grain grain-dark relative isolate overflow-hidden bg-espresso py-16 text-cream sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(196,154,90,.18),transparent_70%)]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold sm:tracking-[0.4em]">{c.eyebrow}</p>
            <h2 className="mt-4 max-w-2xl text-3xl leading-[1.1] font-semibold sm:mt-6 sm:text-5xl lg:text-6xl">
              {c.title.pre} <span className="text-gold-gradient">{c.title.accent}</span> {c.title.post}
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-cream/60 sm:text-base">{c.intro}</p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:mt-16 sm:auto-rows-[minmax(15rem,auto)] sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {categories.map((cat, i) => {
            const big = cat.key === "coffee";
            const text = t.categories[cat.key];
            return (
              <Reveal
                key={cat.key}
                delay={(i % 4) * 90}
                className={`group relative flex min-h-[15rem] flex-col justify-between overflow-hidden rounded-3xl border border-cream/10 bg-roast p-5 transition-all duration-500 hover:-translate-y-1 hover:border-gold/50 sm:min-h-[20rem] sm:p-7 ${
                  layout[cat.key] ?? ""
                }`}
              >
                <Image
                  src={cat.image}
                  alt={`${text.name} ${c.imageSuffix}`}
                  fill
                  sizes={big ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
                  className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/40 to-espresso/10 transition-opacity duration-500 group-hover:opacity-90" />

                <div className="relative flex items-start justify-between">
                  <span className="rounded-full bg-espresso/50 px-3 py-1 text-[11px] font-semibold tracking-[0.3em] text-cream/80 backdrop-blur">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span lang={t.altLang} className={`text-gold-light drop-shadow ${altFont(t)} ${big ? "text-xl sm:text-2xl" : "text-base sm:text-lg"}`}>
                    {text.alt}
                  </span>
                </div>

                <div className="relative">
                  <h3 className={`font-semibold ${big ? "text-3xl sm:text-4xl lg:text-5xl" : "text-2xl"}`}>{text.name}</h3>
                  <p
                    className={`leading-relaxed text-cream/75 transition-all duration-500 ${
                      big
                        ? "mt-2 max-w-md text-sm sm:mt-3 sm:text-lg"
                        : "mt-2 text-sm lg:max-h-0 lg:opacity-0 lg:group-hover:max-h-24 lg:group-hover:opacity-100"
                    }`}
                  >
                    {text.blurb}
                  </p>
                </div>
              </Reveal>
            );
          })}

          {/* CTA tile */}
          <Reveal delay={180} className="sm:col-span-2 lg:col-span-2">
            <a
              href={site.orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full min-h-[12rem] flex-col justify-between rounded-3xl bg-gold p-6 text-espresso transition-colors duration-500 hover:bg-gold-light sm:min-h-[15rem] sm:p-8"
            >
              <div className="flex items-start justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.3em]">{c.shop}</span>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-espresso text-gold transition-transform duration-500 group-hover:rotate-45 sm:h-14 sm:w-14">
                  <ArrowUpRight className="h-5 w-5 sm:h-6 sm:w-6" />
                </span>
              </div>
              <div>
                <p className="text-2xl leading-tight font-semibold sm:text-4xl">
                  {c.cta.pre} <span className="underline decoration-espresso/30 decoration-2 underline-offset-8">{c.cta.accent}</span>
                </p>
                <p lang={t.altLang} className={`mt-2 text-base text-espresso/70 sm:text-lg ${altFont(t)}`}>
                  {c.ctaAlt}
                </p>
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
