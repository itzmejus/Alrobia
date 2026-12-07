import Image from "next/image";
import { site } from "@/lib/site";
import { ArrowUpRight, Instagram } from "./icons";
import Reveal from "./Reveal";

// Real photos from the Alorobia Roastery Instagram account.
const photos = [
  { src: "/images/ig/chocolates.webp", alt: "Gift box of filled chocolates" },
  { src: "/images/ig/cookies.webp", alt: "Freshly baked cookies tied with a ribbon" },
  { src: "/images/ig/olive-oil.webp", alt: "Golden olive oil being poured" },
  { src: "/images/ig/produce.webp", alt: "Fresh fruit and vegetables in store" },
  { src: "/images/ig/shelf.webp", alt: "Coffee and tea shelves in store" },
  { src: "/images/ig/cheese.webp", alt: "Fresh white cheese" },
  { src: "/images/ig/olives.webp", alt: "Fresh green olives" },
  { src: "/images/ig/sweets.webp", alt: "Traditional date-filled sweets" },
];

export default function Gallery() {
  return (
    <section className="bg-cream py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep">Inside our branches</p>
            <h2 className="mt-4 text-3xl font-semibold text-espresso sm:text-4xl lg:text-5xl">
              Fresh on our <span className="text-gold-gradient">shelves</span> today.
            </h2>
          </div>
          <a
            href={site.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-ink/15 px-5 py-2.5 text-sm font-semibold text-espresso transition-colors hover:border-gold hover:bg-espresso hover:text-cream"
          >
            <Instagram className="h-4 w-4" /> @alorobiaroastery
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
          </a>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-2 sm:mt-12 sm:gap-4 lg:grid-cols-4">
          {photos.map((p, i) => (
            <Reveal key={p.src} delay={(i % 4) * 80}>
              <a
                href={site.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-square overflow-hidden rounded-xl bg-sand sm:rounded-2xl"
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 grid place-items-center bg-espresso/0 transition-colors duration-300 group-hover:bg-espresso/50">
                  <Instagram className="h-8 w-8 text-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
