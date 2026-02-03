import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <main className="bg-background min-h-screen text-foreground selection:bg-mystic/30 selection:text-mystic">
      {/* Navigasi Utama */}
      <Navbar />

      {/* Zona 1: The Hook (Wajah) */}
      <Hero />

      {/* Zona 2: The Persona (Jiwa) */}
      <About />

      {/* Zona 3: The Arsenal (Senjata) */}
      <Skills />

      {/* Zona 4: The Track Record (Jejak) */}
      <Experience />

      {/* Zona 5: The Artifacts (Karya) */}
      <Projects />

      {/* Zona 6: The Uplink (Komunikasi & Footer) */}
      <Contact />
    </main>
  );
}
