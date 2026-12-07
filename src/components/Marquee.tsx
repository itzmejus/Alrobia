import { categories } from "@/lib/site";
import { Bean } from "./icons";

export default function Marquee() {
  const items = [...categories, ...categories];
  return (
    <div className="relative overflow-hidden border-y border-gold/20 bg-espresso py-4 text-cream sm:py-6">
      <div className="flex w-max animate-marquee items-center gap-6 sm:gap-10 hover:[animation-play-state:paused]">
        {items.map((c, i) => (
          <div key={i} className="flex items-center gap-6 whitespace-nowrap sm:gap-10">
            <span className="font-display text-xl font-semibold sm:text-3xl">{c.name}</span>
            <span dir="rtl" lang="ar" className="font-arabic text-base text-gold-light/80 sm:text-xl">{c.nameAr}</span>
            <Bean aria-hidden className="h-4 rotate-45 text-gold" />
          </div>
        ))}
      </div>
    </div>
  );
}
