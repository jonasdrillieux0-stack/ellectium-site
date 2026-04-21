import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Doelgroepen from "@/components/Doelgroepen";
import LoxoneSection from "@/components/LoxoneSection";
import Brands from "@/components/Brands";
import Projects from "@/components/Projects";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Doelgroepen />
      <LoxoneSection />
      <Brands />
      <Projects />
      <Reviews />
      <Contact />
      <Footer />
    </>
  );
}
