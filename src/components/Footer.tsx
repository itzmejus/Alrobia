import Image from "next/image";
import mark from "../../public/logo-mark-light.png";
import { branches, navLinks, site } from "@/lib/site";
import { ArrowUpRight, Facebook, Instagram, Pin, TikTok } from "./icons";

const socials = [
  { href: site.socials.instagram, Icon: Instagram, label: "Instagram" },
  { href: site.socials.tiktok, Icon: TikTok, label: "TikTok" },
  { href: site.socials.facebook, Icon: Facebook, label: "Facebook" },
];

function Heading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{children}</h3>;
}

export default function Footer() {
  return (
    <footer className="grain grain-dark relative isolate overflow-hidden bg-espresso text-cream">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* CTA band */}
        <div className="flex flex-col gap-6 border-b border-cream/10 py-12 sm:flex-row sm:items-center sm:justify-between sm:py-16">
          <div>
            <h2 className="text-2xl leading-tight font-semibold sm:text-4xl">
              Freshly roasted, <span className="text-gold-gradient">waiting for you.</span>
            </h2>
            <p className="mt-2 text-sm text-cream/60 sm:text-base">
              Order online or visit any of our {branches.length} branches across Abu Dhabi.
            </p>
          </div>
          <a
            href={site.orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-gold py-3 pl-6 pr-3 text-sm font-semibold text-espresso transition-colors hover:bg-gold-light"
          >
            Order Online
            <span className="grid h-8 w-8 place-items-center rounded-full bg-espresso text-gold transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-x-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-4">
            <a href="#top" className="flex items-center gap-4" aria-label="Alorobia Roastery, back to top">
              <Image src={mark} alt="" className="h-16 w-16 shrink-0" />
              <div className="leading-tight">
                <p className="text-lg font-bold">Alorobia Roastery</p>
                <p lang="ar" className="mt-0.5 font-arabic text-base text-gold-light">{site.nameAr}</p>
              </div>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/60">
              For coffee and nuts lovers. Freshly roasted coffee, premium nuts, dates, sweets and honey.
            </p>
            <div className="mt-6 flex gap-2.5">
              {socials.map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 text-cream/80 transition-colors hover:border-gold hover:bg-gold hover:text-espresso"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <nav className="col-span-1 lg:col-span-2" aria-label="Footer">
            <Heading>Explore</Heading>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-cream/70 transition-colors hover:text-gold-light">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={site.orderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/70 transition-colors hover:text-gold-light"
                >
                  Online Order
                </a>
              </li>
            </ul>
          </nav>

          {/* Follow */}
          <div className="col-span-1 lg:col-span-2">
            <Heading>Follow us</Heading>
            <ul className="mt-5 space-y-3 text-sm">
              {socials.map(({ href, label }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cream/70 transition-colors hover:text-gold-light"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches */}
          <div className="col-span-2 lg:col-span-4">
            <Heading>Our branches · Abu Dhabi</Heading>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              {branches.map((b) => (
                <li key={b.name}>
                  <a
                    href={b.map}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-cream/70 transition-colors hover:text-gold-light"
                  >
                    <Pin className="h-4 w-4 shrink-0 text-gold/70 transition-colors group-hover:text-gold" />
                    {b.name}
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
          <p>© 2026 Alorobia Roastery. All rights reserved.</p>
          <div className="flex items-center justify-between gap-6">
            <p>Abu Dhabi, United Arab Emirates</p>
            <a href="#top" className="inline-flex items-center gap-1.5 text-cream/60 transition-colors hover:text-gold-light">
              Back to top
              <ArrowUpRight className="h-3.5 w-3.5 -rotate-45" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
