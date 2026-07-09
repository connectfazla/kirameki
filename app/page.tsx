import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Mission } from "@/components/Mission";
import { Programs } from "@/components/Programs";
import { Locations } from "@/components/Locations";
import { Consultation } from "@/components/Consultation";
import { AsSeenOn } from "@/components/AsSeenOn";
import { Support } from "@/components/Support";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Mission />
        <Programs />
        <Locations />
        <Consultation />
        <AsSeenOn />
        <Support />
      </main>
      <Footer />
    </>
  );
}
