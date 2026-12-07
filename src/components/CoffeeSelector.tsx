"use client";

import Image from "next/image";
import { useState } from "react";
import { altFont, type Dict } from "@/lib/i18n";
import { coffees } from "@/lib/site";

function Meter({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/50">
        <span>{label}</span>
        <span dir="ltr">{value}/5</span>
      </div>
      <div className="mt-2 flex gap-1.5">
        {[1, 2, 3, 4, 5].map((n) => (
          <span
            key={n}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-700 ${n <= value ? "bg-gold-deep" : "bg-ink/10"}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function CoffeeSelector({ t }: { t: Dict }) {
  const [active, setActive] = useState(0);
  const data = coffees[active];
  const c = t.coffee.items[active];

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
      {/* Visual */}
      <div className="relative mx-auto w-full max-w-[17rem] sm:max-w-sm lg:max-w-md">
        <div
          className="absolute -inset-6 rounded-full blur-2xl transition-all duration-1000 sm:-inset-10"
          style={{ background: `radial-gradient(circle, ${data.glow}, transparent 68%)` }}
          aria-hidden
        />
        <div className="absolute -inset-3 rounded-t-full rounded-b-[2.2rem] border border-gold/35" aria-hidden />
        <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] bg-roast shadow-[0_50px_100px_-45px_rgba(22,15,10,.8)]">
          {coffees.map((cf, i) => (
            <Image
              key={cf.id}
              src={`/images/coffee-${cf.id}.webp`}
              alt={t.coffee.items[i].name}
              fill
              sizes="(min-width: 1024px) 448px, 90vw"
              className={`object-cover transition-all duration-1000 ${i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"}`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent" />
          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-espresso/60 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-light backdrop-blur">
            {c.roast}
          </p>
        </div>
      </div>

      {/* Details */}
      <div>
        <div role="tablist" aria-label={t.coffee.tabs} className="flex flex-wrap gap-2">
          {t.coffee.items.map((cf, i) => (
            <button
              key={cf.name}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 sm:px-5 sm:py-2.5 sm:text-sm ${
                i === active ? "border-espresso bg-espresso text-cream" : "border-ink/15 text-ink/70 hover:border-gold hover:text-ink"
              }`}
            >
              {cf.name}
            </button>
          ))}
        </div>

        <div key={active} className="mt-8 animate-[fadeUp_.7s_cubic-bezier(.2,.7,.2,1)]" role="tabpanel">
          <p lang={t.altLang} className={`text-lg text-gold-deep sm:text-xl ${altFont(t)}`}>
            {c.alt}
          </p>
          <h3 className="mt-1 text-3xl font-semibold text-espresso sm:text-4xl lg:text-5xl">{c.name}</h3>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-ink/70 sm:mt-6 sm:text-lg">{c.description}</p>

          <ul className="mt-6 flex flex-wrap gap-2 sm:mt-8">
            {c.notes.map((n) => (
              <li key={n} className="rounded-full bg-sand px-4 py-1.5 text-sm text-mocha sm:text-base">
                {n}
              </li>
            ))}
          </ul>

          <div className="mt-8 grid max-w-md gap-5 sm:mt-10">
            <Meter label={t.coffee.body} value={data.body} />
            <Meter label={t.coffee.aroma} value={data.aroma} />
            <Meter label={t.coffee.roast} value={data.roastLevel} />
          </div>

          <p className="mt-8 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink/60 sm:mt-10 sm:text-sm">
            <span className="h-px w-8 bg-gold" /> {c.pairing}
          </p>
        </div>
      </div>
    </div>
  );
}
