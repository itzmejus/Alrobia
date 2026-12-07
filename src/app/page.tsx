import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Story from "@/components/Story";
import Collection from "@/components/Collection";
import Process from "@/components/Process";
import Gallery from "@/components/Gallery";
import Branches from "@/components/Branches";
import Community from "@/components/Community";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Story />
        <Collection />
        <Process />
        <Gallery />
        <Branches />
        <Community />
      </main>
      <Footer />
    </>
  );
}
