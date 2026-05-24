import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Capabilities from "@/components/Capabilities";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import Estimators from "@/components/Estimators";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Capabilities />
        <Portfolio />
        <Testimonials />
        <Estimators />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
