import Image from "next/image";
import mark from "../../public/logo-mark-light.png";
import { altFont, type Dict } from "@/lib/i18n";
import { branches, site } from "@/lib/site";
import { ArrowUpRight, Facebook, Instagram, Pin, TikTok } from "./icons";

const socials = [
  { key: "instagram", Icon: Instagram },
  { key: "tiktok", Icon: TikTok },
  { key: "facebook", Icon: Facebook },
] as const;

function Heading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{children}</h3>;
}

export default function Footer({ t }: { t: Dict }) {
  const f = t.footer;
  return (
    <footer className="grain grain-dark relative isolate overflow-hidden bg-espresso text-cream">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* CTA band */}
        <div className="flex flex-col gap-6 border-b border-cream/10 py-12 sm:flex-row sm:items-center sm:justify-between sm:py-16">
          <div>
            <h2 className="text-2xl leading-tight font-semibold sm:text-4xl">
              {f.cta.pre} <span className="text-gold-gradient">{f.cta.accent}</span>
            </h2>
            <p className="mt-2 text-sm text-cream/60 sm:text-base">{f.sub}</p>
          </div>
          <a
            href={site.orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-gold py-3 ps-6 pe-3 text-sm font-semibold text-espresso transition-colors hover:bg-gold-light"
          >
            {t.nav.order}
            <span className="grid h-8 w-8 place-items-center rounded-full bg-espresso text-gold transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-x-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-4">
            <a href="#top" className="flex items-center gap-4" aria-label={t.nav.homeAria}>
              <Image src={mark} alt="" className="h-16 w-16 shrink-0" />
              <div className="leading-tight">
                <p className="text-lg font-bold">{t.brand.full}</p>
                <p lang={t.altLang} className={`mt-0.5 text-sm text-gold-light ${altFont(t)}`}>
                  {t.brand.altFull}
                </p>
              </div>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/60">{f.about}</p>
            <div className="mt-6 flex gap-2.5">
              {socials.map(({ key, Icon }) => (
                <a
                  key={key}
                  href={site.socials[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.community.channels[key]}
                  className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream/80 transition-colors hover:border-gold hover:bg-gold hover:text-espresso"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <nav className="col-span-1 lg:col-span-2" aria-label={f.explore}>
            <Heading>{f.explore}</Heading>
            <ul className="mt-5 space-y-3 text-sm">
              {t.nav.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-cream/70 transition-colors hover:text-gold-light">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={site.orderUrl} target="_blank" rel="noopener noreferrer" className="text-cream/70 transition-colors hover:text-gold-light">
                  {f.onlineOrder}
                </a>
              </li>
            </ul>
          </nav>

          {/* Follow */}
          <div className="col-span-1 lg:col-span-2">
            <Heading>{f.follow}</Heading>
            <ul className="mt-5 space-y-3 text-sm">
              {socials.map(({ key }) => (
                <li key={key}>
                  <a href={site.socials[key]} target="_blank" rel="noopener noreferrer" className="text-cream/70 transition-colors hover:text-gold-light">
                    {t.community.channels[key]}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches */}
          <div className="col-span-2 lg:col-span-4">
            <Heading>{f.branches}</Heading>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {branches.map((b) => (
                <li key={b.key}>
                  <a
                    href={b.map}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-cream/70 transition-colors hover:text-gold-light"
                  >
                    <Pin className="h-4 w-4 shrink-0 text-gold/70 transition-colors group-hover:text-gold" />
                    {t.branches.items[b.key].name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-cream/45 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>{f.rights}</p>
          <div className="flex items-center justify-between gap-6">
            <p>{f.location}</p>
            <a href="#top" className="inline-flex items-center gap-1.5 text-cream/60 transition-colors hover:text-gold-light">
              {f.top}
              <ArrowUpRight className="h-3.5 w-3.5 -rotate-45 rtl:rotate-45" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
