import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import TickerTape from './components/TickerTape';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import Services from './pages/Services';
import Pricing from './pages/Pricing';
import Portfolio from './pages/Portfolio';
import About from './pages/About';
import Contact from './pages/Contact';

// Scroll to top helper on route transitions
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-[#0b0e14]">
        {/* Real-time Ticker Tape Info Panel at top */}
        <TickerTape />

        {/* Global Navigation Header */}
        <Navbar />

        {/* Dynamic Route Content */}
        <main className="flex-grow pt-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            {/* Fallback route redirect to Home */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        {/* Sticky floating CTA chat widget */}
        <WhatsAppButton />

        {/* Corporate & Compliance Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
