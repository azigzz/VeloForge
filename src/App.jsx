import { useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Preloader } from "./components/Preloader.jsx";
import { Header } from "./components/Header.jsx";
import { HeroSection } from "./components/HeroSection.jsx";
import { EngineRevealSection } from "./components/EngineRevealSection.jsx";
import { CarQualitySection } from "./components/CarQualitySection.jsx";
import { ServicesSection } from "./components/ServicesSection.jsx";
import { ExplodedPhilosophySection } from "./components/ExplodedPhilosophySection.jsx";
import { ContactCTA } from "./components/ContactCTA.jsx";
import { Footer } from "./components/Footer.jsx";
import { useLenisScroll } from "./hooks/useLenisScroll.js";

export default function App() {
  const [loading, setLoading] = useState(true);
  const finishLoading = useMemo(() => () => setLoading(false), []);

  useLenisScroll(!loading);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <Preloader onDone={finishLoading} />}
      </AnimatePresence>
      <Header />
      <main>
        <HeroSection />
        <EngineRevealSection />
        <CarQualitySection />
        <ServicesSection />
        <ExplodedPhilosophySection />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
