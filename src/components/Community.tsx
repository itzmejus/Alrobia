import { site } from "@/lib/site";
import { ArrowUpRight, Facebook, Instagram, TikTok } from "./icons";
import Reveal from "./Reveal";

const channels = [
  { name: "Instagram", handle: "@alorobiaroastery", href: site.socials.instagram, Icon: Instagram },
  { name: "TikTok", handle: "@alorobia_roastery", href: site.socials.tiktok, Icon: TikTok },
  { name: "Facebook", handle: "Alorobia Roastery", href: site.socials.facebook, Icon: Facebook },
];

export default function Community() {
  return (
    <section className="relative overflow-hidden bg-parchment py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="relative overflow-hidden rounded-3xl bg-sand px-5 py-12 sm:rounded-[2.5rem] sm:px-16 sm:py-20 text-center">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(196,154,90,.35),transparent_60%)]" />
          <div className="relative">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] sm:tracking-[0.4em] text-gold-deep">Join the family · انضم إلينا</p>
            <p className="mt-6 font-display text-6xl leading-none font-semibold text-espresso sm:mt-8 sm:text-8xl lg:text-9xl">
              <span className="text-gold-gradient">{site.followers}</span>
            </p>
            <h2 className="mx-auto mt-3 max-w-2xl font-display text-2xl leading-tight font-semibold text-espresso sm:mt-4 sm:text-4xl lg:text-5xl">
              coffee &amp; nuts lovers <em>already follow along.</em>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base text-ink/65 sm:mt-6 sm:text-lg">
              New arrivals, fresh roasts and behind-the-scenes from the roastery — every week on our socials.
            </p>

            <div className="mx-auto mt-8 grid max-w-3xl gap-3 sm:mt-12 sm:grid-cols-3">
              {channels.map(({ name, handle, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl bg-parchment px-5 py-4 text-left shadow-[0_10px_30px_-20px_rgba(43,31,23,.5)] transition-all duration-300 hover:-translate-y-1 hover:bg-espresso hover:text-cream"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sand text-gold-deep transition-colors group-hover:bg-gold group-hover:text-espresso">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">{name}</span>
                    <span className="block truncate text-xs opacity-60">{handle}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 opacity-40 transition-opacity group-hover:opacity-100" />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
