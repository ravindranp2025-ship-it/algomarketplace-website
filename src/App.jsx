import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import TickerTape from './components/TickerTape';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import { guides, articles } from './content';
import { head, origin } from './seo';

const clientPages = {
  Home: lazy(() => import('./pages/Home')),
  Services: lazy(() => import('./pages/Services')),
  Pricing: lazy(() => import('./pages/Pricing')),
  Portfolio: lazy(() => import('./pages/Portfolio')),
  About: lazy(() => import('./pages/About')),
  Contact: lazy(() => import('./pages/Contact')),
  Guide: lazy(() => import('./pages/Guide')),
};

function PageEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    window.dispatchEvent(new Event('am:page'));
  }, [pathname]);
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
    if (document.querySelector('link[data-seo][rel="canonical"]')?.getAttribute('href') === origin + pathname) return;
    const html = head(pathname);
    document.head.querySelectorAll('[data-seo]').forEach(node => node.remove());
    const template = document.createElement('template');
    template.innerHTML = html;
    for (const node of template.content.children) node.dataset.seo = '';
    document.head.append(template.content);
  }, [pathname, hash]);
  return null;
}

function App({ pages = clientPages }) {
  const { Home, Services, Pricing, Portfolio, About, Contact, Guide } = pages;
  return (
      <div className="flex flex-col min-h-screen bg-[#0b0e14]">
        {/* Real-time Ticker Tape Info Panel at top */}
        <TickerTape />

        {/* Global Navigation Header */}
        <Navbar />

        {/* Dynamic Route Content */}
        <main className="flex-grow pt-4">
          <Suspense fallback={<p className="p-10 text-center">Loading…</p>}>
          <PageEffects />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            {Object.keys({...guides, ...articles}).map(path =>
              <Route path={path} key={path} element={<Guide />} />)}
            <Route path="*" element={<section className="py-20 text-center space-y-6">
              <h1 className="text-4xl font-bold text-white">Page not found</h1>
              <a href="/services" className="text-blue-300 underline">Browse development services</a>
            </section>} />
          </Routes>
          </Suspense>
        </main>

        {/* Sticky floating CTA chat widget */}
        <WhatsAppButton />

        {/* Corporate & Compliance Footer */}
        <Footer />
      </div>
  );
}

export default App;
