import { categories, site } from "@/lib/site";
import Image from "next/image";
import { ArrowUpRight } from "./icons";
import Reveal from "./Reveal";

const layout: Record<string, string> = {
  coffee: "sm:col-span-2 lg:row-span-2",
  nuts: "lg:col-span-2",
  honey: "lg:col-span-2",
};

export default function Collection() {
  return (
    <section id="collection" className="grain grain-dark relative isolate overflow-hidden bg-espresso py-28 text-cream sm:py-36">
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(196,154,90,.18),transparent_70%)]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] sm:tracking-[0.4em] text-gold">The Collection · تشكيلتنا</p>
            <h2 className="mt-6 max-w-2xl font-display text-3xl leading-[1.1] font-semibold sm:text-5xl lg:text-6xl">
              A pantry of <em className="text-gold-gradient">fine</em> things.
            </h2>
          </div>
          <p className="max-w-sm leading-relaxed text-cream/60">
            Nine worlds under one roof — from the roaster&apos;s drum to your table. Explore in-store at any branch
            or order online.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:mt-16 sm:auto-rows-[minmax(15rem,auto)] sm:gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => {
            const big = c.key === "coffee";
            return (
              <Reveal
                key={c.key}
                delay={(i % 4) * 90}
                className={`group relative flex min-h-[15rem] sm:min-h-[20rem] flex-col justify-between overflow-hidden rounded-3xl border border-cream/10 bg-roast p-5 transition sm:p-7-all duration-500 hover:-translate-y-1 hover:border-gold/50 ${
                  layout[c.key] ?? ""
                }`}
              >
                <Image
                  src={c.image}
                  alt={`${c.name} at Alorobia Roastery`}
                  fill
                  sizes={big ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
                  className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/40 to-espresso/10 transition-opacity duration-500 group-hover:opacity-90" />

                <div className="relative flex items-start justify-between">
                  <span className="rounded-full bg-espresso/50 px-3 py-1 text-[11px] font-semibold tracking-[0.3em] text-cream/80 backdrop-blur">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span dir="rtl" lang="ar" className={`font-arabic text-gold-light drop-shadow ${big ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"}`}>
                    {c.nameAr}
                  </span>
                </div>

                <div className="relative">
                  <h3 className={`font-display font-medium ${big ? "text-3xl sm:text-4xl lg:text-5xl" : "text-2xl"}`}>{c.name}</h3>
                  <p
                    className={`leading-relaxed text-cream/75 transition-all duration-500 ${
                      big ? "mt-2 max-w-md text-sm sm:mt-3 sm:text-lg" : "mt-2 text-sm lg:max-h-0 lg:opacity-0 lg:group-hover:max-h-24 lg:group-hover:opacity-100"
                    }`}
                  >
                    {c.blurb}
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
              className="group flex h-full min-h-[12rem] flex-col justify-between rounded-3xl bg-gold p-6 sm:min-h-[15rem] sm:p-8 text-espresso transition-colors duration-500 hover:bg-gold-light"
            >
              <div className="flex items-start justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.3em]">Shop online</span>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-espresso sm:h-14 sm:w-14 text-gold transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="h-6 w-6" />
                </span>
              </div>
              <div>
                <p className="font-display text-2xl leading-tight font-semibold sm:text-4xl">
                  Order the whole <em>collection</em>
                </p>
                <p dir="rtl" lang="ar" className="mt-2 font-arabic text-xl text-espresso/70">اطلب الآن</p>
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
