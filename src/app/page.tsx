import About from "@/components/About";
import BackToTop from "@/components/BackToTop";
import Contact from "@/components/Contact";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Experience from "@/components/experience/Experience";
import PlanetSection from "@/components/planet/PlanetSection";
import Skills from "@/components/Skills";
import NightSky from "@/components/NightSky";

export default function Home() {
  return (
    <>
      <NightSky />
      <Header />
      <main>
        <PlanetSection />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
