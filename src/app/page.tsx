import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Booking from "@/components/Booking";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main>
      <Nav />
      <Hero />
      <Process />
      <About />
      <Testimonials />
      <FAQ />
      <Booking />
      <Footer />
    </main>
  );
}
