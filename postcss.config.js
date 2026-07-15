import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Nosotros from "@/components/Nosotros";
import Servicios from "@/components/Servicios";
import Galeria from "@/components/Galeria";
import Testimonios from "@/components/Testimonios";
import Ubicacion from "@/components/Ubicacion";
import ReservarCTA from "@/components/ReservarCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Marquee text="CORTES DE AUTOR" />
      <Nosotros />
      <Servicios />
      <Galeria />
      <Testimonios />
      <Ubicacion />
      <ReservarCTA />
      <Footer />
    </main>
  );
}
