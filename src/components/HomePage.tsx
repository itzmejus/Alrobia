import { getDict, type Lang } from "@/lib/i18n";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Marquee from "./Marquee";
import Story from "./Story";
import Collection from "./Collection";
import Process from "./Process";
import Gallery from "./Gallery";
import Branches from "./Branches";
import Community from "./Community";
import Footer from "./Footer";

export default function HomePage({ lang }: { lang: Lang }) {
  const t = getDict(lang);
  return (
    <>
      <Navbar t={t} />
      <main>
        <Hero t={t} />
        <Marquee t={t} />
        <Story t={t} />
        <Collection t={t} />
        <Process t={t} />
        <Gallery t={t} />
        <Branches t={t} />
        <Community t={t} />
      </main>
      <Footer t={t} />
    </>
  );
}
