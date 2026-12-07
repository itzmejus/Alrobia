import { altFont, type Dict } from "@/lib/i18n";
import { categories } from "@/lib/site";
import { Bean } from "./icons";

export default function Marquee({ t }: { t: Dict }) {
  const items = [...categories, ...categories];
  return (
    // The ticker always scrolls in one physical direction, so lay it out left-to-right.
    <div dir="ltr" className="relative overflow-hidden border-y border-gold/20 bg-espresso py-4 text-cream sm:py-6">
      <div className="flex w-max animate-marquee items-center gap-6 hover:[animation-play-state:paused] sm:gap-10">
        {items.map((c, i) => {
          const cat = t.categories[c.key];
          return (
            <div key={i} className="flex items-center gap-6 whitespace-nowrap sm:gap-10" aria-hidden={i >= categories.length}>
              <span lang={t.lang} className={`text-xl font-semibold sm:text-3xl ${t.lang === "ar" ? "font-arabic" : ""}`}>
                {cat.name}
              </span>
              <span lang={t.altLang} className={`text-base text-gold-light/80 sm:text-xl ${altFont(t)}`}>
                {cat.alt}
              </span>
              <Bean aria-hidden className="h-4 rotate-45 text-gold" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
