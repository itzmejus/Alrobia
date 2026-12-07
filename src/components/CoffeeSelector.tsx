"use client";

import Image from "next/image";
import { useState } from "react";

type Coffee = {
  id: string;
  name: string;
  nameAr: string;
  roast: string;
  roastLevel: number; // 1–5
  bean: string;
  glow: string;
  notes: string[];
  body: number;
  aroma: number;
  description: string;
  pairing: string;
};

const coffees: Coffee[] = [
  {
    id: "arabic",
    name: "Arabic Coffee",
    nameAr: "قهوة عربية",
    roast: "Light Roast",
    roastLevel: 1,
    bean: "#b8854f",
    glow: "rgba(226,195,143,.55)",
    notes: ["Cardamom", "Saffron", "Golden"],
    body: 2,
    aroma: 5,
    description:
      "The heart of Emirati hospitality. Lightly roasted beans blended with cardamom — and saffron if you wish — for a fragrant, golden qahwa.",
    pairing: "Best with dates",
  },
  {
    id: "turkish",
    name: "Turkish Coffee",
    nameAr: "قهوة تركية",
    roast: "Medium-Dark Roast",
    roastLevel: 4,
    bean: "#5a3520",
    glow: "rgba(156,116,56,.5)",
    notes: ["Cocoa", "Toasted", "Velvety"],
    body: 5,
    aroma: 4,
    description:
      "Ground ultra-fine for the cezve. A rich, velvety cup with a thick crema — plain, or with a touch of cardamom.",
    pairing: "Best with Turkish delight",
  },
  {
    id: "espresso",
    name: "Espresso Blend",
    nameAr: "إسبريسو",
    roast: "Dark Roast",
    roastLevel: 5,
    bean: "#2e1a10",
    glow: "rgba(120,80,40,.5)",
    notes: ["Dark chocolate", "Caramel", "Bold"],
    body: 4,
    aroma: 4,
    description:
      "A European-style blend built for the machine — syrupy shots that stand up beautifully to milk.",
    pairing: "Best with roasted almonds",
  },
];

function Meter({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex justify-between text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/50">
        <span>{label}</span>
        <span>{value}/5</span>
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

export default function CoffeeSelector() {
  const [active, setActive] = useState(0);
  const c = coffees[active];

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
      {/* Visual */}
      <div className="relative mx-auto w-full max-w-[17rem] sm:max-w-sm lg:max-w-md">
        <div
          className="absolute -inset-6 rounded-full sm:-inset-10 blur-2xl transition-all duration-1000"
          style={{ background: `radial-gradient(circle, ${c.glow}, transparent 68%)` }}
          aria-hidden
        />
        <div className="absolute -inset-3 rounded-t-full rounded-b-[2.2rem] border border-gold/35" aria-hidden />
        <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] bg-roast shadow-[0_50px_100px_-45px_rgba(22,15,10,.8)]">
          {coffees.map((cf, i) => (
            <Image
              key={cf.id}
              src={`/images/coffee-${cf.id}.webp`}
              alt={cf.name}
              fill
              sizes="(min-width: 1024px) 448px, 90vw"
              className={`object-cover transition-all duration-1000 ${
                i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent" />
          <p className="absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-espresso/60 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.35em] text-gold-light backdrop-blur">
            {c.roast}
          </p>
        </div>
      </div>

      {/* Details */}
      <div>
        <div role="tablist" aria-label="Coffee styles" className="flex flex-wrap gap-2">
          {coffees.map((cf, i) => (
            <button
              key={cf.id}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`rounded-full border px-4 py-2 text-xs sm:px-5 sm:py-2.5 sm:text-sm font-semibold tracking-wide transition-all duration-300 ${
                i === active
                  ? "border-espresso bg-espresso text-cream"
                  : "border-ink/15 text-ink/70 hover:border-gold hover:text-ink"
              }`}
            >
              {cf.name}
            </button>
          ))}
        </div>

        <div key={c.id} className="mt-8 animate-[fadeUp_.7s_cubic-bezier(.2,.7,.2,1)]" role="tabpanel">
          <p dir="rtl" lang="ar" className="font-arabic text-2xl text-gold-deep sm:text-3xl">{c.nameAr}</p>
          <h3 className="mt-1 font-display text-3xl font-semibold text-espresso sm:text-4xl lg:text-5xl">{c.name}</h3>
          <p className="mt-4 max-w-lg text-base leading-relaxed sm:mt-6 sm:text-lg text-ink/70">{c.description}</p>

          <ul className="mt-6 flex flex-wrap gap-2 sm:mt-8">
            {c.notes.map((n) => (
              <li key={n} className="rounded-full bg-sand px-4 py-1.5 font-display text-sm text-mocha sm:text-base">
                {n}
              </li>
            ))}
          </ul>

          <div className="mt-8 grid max-w-md gap-5 sm:mt-10">
            <Meter label="Body" value={c.body} />
            <Meter label="Aroma" value={c.aroma} />
            <Meter label="Roast" value={c.roastLevel} />
          </div>

          <p className="mt-8 flex items-center gap-3 text-xs sm:mt-10 sm:text-sm font-semibold uppercase tracking-[0.2em] text-ink/60">
            <span className="h-px w-8 bg-gold" /> {c.pairing}
          </p>
        </div>
      </div>
    </div>
  );
}
