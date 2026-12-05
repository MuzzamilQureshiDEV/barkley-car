import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Planner } from "@/components/planner";
import { Difference } from "@/components/difference";
import { Work } from "@/components/work";
import { Services } from "@/components/services";
import { Reviews } from "@/components/reviews";
import { ServiceArea } from "@/components/service-area";
import { About, Marquee } from "@/components/about";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { MobileActions } from "@/components/mobile-actions";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Planner />
        <Difference />
        <Work />
        <Services />
        <Reviews />
        <ServiceArea />
        <Marquee />
        <About />
        <Contact />
      </main>
      <Footer />
      <MobileActions />
    </>
  );
}
