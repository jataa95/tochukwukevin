import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Works } from "@/components/Works";
import { Compare } from "@/components/Compare";
import { Process } from "@/components/Process";
import { About, Award, Commissions, Footer, Statement, Ticker } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <a href="#works" className="skip">
        Skip to the work
      </a>
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Works />
        <Statement />
        <Compare />
        <Process />
        <Award />
        <Commissions />
        <About />
      </main>
      <Footer />
    </>
  );
}
