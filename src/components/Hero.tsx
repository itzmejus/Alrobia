import Image from "next/image";
import { site, branches, categories } from "@/lib/site";
import { Arrow, ArrowUpRight } from "./icons";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function Hero() {
  const stats = [
    { v: `${branches.length}`, l: "Branches", lg: "Branches in Abu Dhabi" },
    { v: site.followers, l: "Followers", lg: "Followers on Instagram" },
    { v: `${categories.length}`, l: "Collections", lg: "Product collections" },
  ];

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-espresso text-cream lg:min-h-[100vh]"
    >
      {/* Background photo. On phones the still life sits at the bottom under the text;
          on larger screens it fills the frame with the subject on the right. */}
      <div className="absolute inset-x-0 bottom-0 -z-20 h-[48%] sm:inset-0 sm:h-auto">
        <Image
          src="/images/hero-wide.webp"
          alt="Arabic coffee, roasted beans, pistachios and cashews"
          fill
          preload
          sizes="100vw"
          className="animate-[heroZoom_18s_ease-out_forwards] object-cover object-[78%_center] sm:object-[70%_center]"
        />
      </div>

      {/* Readability overlays */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-espresso via-espresso/85 to-espresso/10 sm:hidden" />
      <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-espresso/95 via-espresso/60 to-transparent sm:block" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-espresso to-transparent" />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-start px-5 pt-28 pb-10 sm:justify-center sm:px-8 sm:pt-32 sm:pb-16">
        <div className="max-w-xl lg:max-w-2xl">
          <p
            className="hero-in flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-gold-light sm:text-xs sm:tracking-[0.3em]"
            style={d(100)}
          >
            <span className="h-px w-8 bg-gold sm:w-10" />
            Coffee &amp; Nuts Roastery · Abu Dhabi
          </p>

          <h1
            className="hero-in mt-5 text-[2.1rem] leading-[1.12] font-semibold sm:mt-7 sm:text-5xl lg:text-6xl xl:text-7xl"
            style={d(250)}
          >
            Freshly roasted,
            <br />
            <span className="text-gold-gradient">every single day.</span>
          </h1>

          <p lang="ar" className="hero-in mt-4 font-arabic text-lg text-cream/80 sm:mt-6 sm:text-2xl" style={d(400)}>
            {site.taglineAr}
          </p>

          <p
            className="hero-in mt-4 max-w-md text-sm leading-relaxed text-cream/70 sm:mt-6 sm:max-w-xl sm:text-base lg:text-lg"
            style={d(500)}
          >
            Specialty coffee, premium nuts, dates, sweets and honey, roasted in-house and served with warm
            Emirati hospitality across six branches in the capital.
          </p>

          <div className="hero-in mt-7 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4" style={d(650)}>
            <a
              href={site.orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-full bg-gold py-2.5 pl-5 pr-2.5 text-sm font-semibold text-espresso transition-colors hover:bg-gold-light sm:py-3.5 sm:pl-7 sm:pr-3.5"
            >
              Order Online
              <span className="grid h-7 w-7 place-items-center rounded-full bg-espresso text-gold transition-transform duration-300 group-hover:rotate-45 sm:h-8 sm:w-8">
                <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </span>
            </a>
            <a
              href="#branches"
              className="group inline-flex items-center gap-2 rounded-full border border-cream/25 px-5 py-3 text-sm font-semibold text-cream backdrop-blur-sm transition-colors hover:border-gold hover:text-gold-light sm:px-6 sm:py-3.5"
            >
              Find a branch
              <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="hero-in border-t border-cream/10 bg-espresso/50 backdrop-blur-md" style={d(800)}>
        <dl className="mx-auto grid max-w-7xl grid-cols-3 px-5 sm:px-8">
          {stats.map((s) => (
            <div
              key={s.l}
              className="flex flex-col-reverse border-l border-cream/10 py-4 pl-3 first:border-l-0 first:pl-0 sm:py-6 sm:pl-8"
            >
              <dt className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.15em] text-cream/55 sm:mt-1 sm:text-xs sm:tracking-[0.2em]">
                <span className="sm:hidden">{s.l}</span>
                <span className="hidden sm:inline">{s.lg}</span>
              </dt>
              <dd className="text-xl font-semibold text-cream sm:text-3xl">{s.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
