import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import GallerySection from "./components/GallerySection";
import WhyChooseUs from "./components/WhyChooseUs";
import SeasonalServicesSection from "./components/SeasonalServicesSection";
import ServiceAreasSection from "./components/ServiceAreasSection";
import ReviewsFacebookSection from "./components/ReviewsFacebookSection";
import ContactQuoteSection from "./components/ContactQuoteSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F0] text-[#242B26]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <ServicesSection />
        <GallerySection />
        <WhyChooseUs />
        <SeasonalServicesSection />
        <ServiceAreasSection />
        <ReviewsFacebookSection />
        <ContactQuoteSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;