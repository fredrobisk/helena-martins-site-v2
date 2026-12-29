import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import LocationHours from './components/LocationHours';
import WhatsAppCTA from './components/WhatsAppCTA';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

import { HERO_IMAGE, ABOUT_IMAGE, PORTFOLIO_DATA } from './data/siteData';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#312A25] font-sans antialiased overflow-x-hidden selection:bg-[#B89A5E]/20 selection:text-[#312A25]">
      {/* 1. Header Navigation */}
      <Navbar />

      <main id="main-content">
        {/* 2. Hero Section */}
        <Hero heroImage={HERO_IMAGE} />

        {/* 3. Sobre Helena Martins */}
        <About aboutImage={ABOUT_IMAGE} />

        {/* 4. Serviços */}
        <Services />

        {/* 5. Portfólio */}
        <Portfolio portfolioItems={PORTFOLIO_DATA} />

        {/* 6. Localização e horários */}
        <div className="border-t border-[#E9E1D5]">
          <LocationHours />
        </div>

        {/* 7. CTA final */}
        <WhatsAppCTA />
      </main>

      {/* 8. Footer */}
      <Footer />

      {/* Floating WhatsApp Discrete Button */}
      <FloatingWhatsApp />
    </div>
  );
}

