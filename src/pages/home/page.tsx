import Navbar from "../../components/feature/Navbar";
import WhatsAppFloat from "../../components/feature/WhatsAppFloat";
import WhatsAppBookingModal from "../../components/feature/WhatsAppBookingModal";
import SchemaMarkup from "./components/SchemaMarkup";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import Booking from "./components/Booking";
import FAQ from "./components/FAQ";
import Location from "./components/Location";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-white">
      <SchemaMarkup />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <WhyChooseUs />
        <Testimonials />
        <Booking />
        <FAQ />
        <Location />
      </main>
      <Footer />
      <WhatsAppFloat />
      <WhatsAppBookingModal />
    </div>
  );
}