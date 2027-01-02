import { Link } from 'react-router-dom';
import { Mail, MessageSquare, ShieldCheck, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="footer-section" className="bg-[#0b0e14] border-t border-[#2a2e39] text-[#787b86]">
      {/* Upper Grid Area */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Pitch */}
          <div className="space-y-4">
            <Link to="/" aria-label="AlgoMarketplace.in home" className="flex max-w-full items-center">
              <img src="/Website.svg" alt="AlgoMarketplace.in" width="1050" height="200"
                className="h-auto w-[min(66vw,210px)] sm:w-[252px] max-w-full" />
            </Link>
            <p className="text-sm leading-relaxed">
              Premium custom algorithmic trading development and integrations. We translate your manual trading models into robust, low-latency automated software execution.
            </p>
            <Link to="/project-brief" className="text-blue-300">How to prepare a project brief</Link>
          </div>

          {/* Core Services Links */}
          <div className="space-y-4">
            <h2 className="text-white text-sm font-semibold tracking-wider uppercase">Services</h2>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/python-algo-development" className="hover:text-white transition-colors duration-200">Python Algo Development</Link></li>
              <li><Link to="/services#service-card-pine-script-development" className="hover:text-white transition-colors duration-200">Pine Script Indicators</Link></li>
              <li><Link to="/tradetron-strategy-development" className="hover:text-white transition-colors duration-200">Tradetron Strategy Bots</Link></li>
              <li><Link to="/mt5-ea-development" className="hover:text-white transition-colors duration-200">MT4/MT5 Expert Advisors</Link></li>
              <li><Link to="/broker-api-integration" className="hover:text-white transition-colors duration-200">OpenAlgo Systems</Link></li>
              <li><Link to="/trading-dashboard-development" className="hover:text-white transition-colors duration-200">Custom Trading Infrastructure</Link></li>
            </ul>
          </div>

          {/* Quick Sitemap Links */}
          <div className="space-y-4">
            <h2 className="text-white text-sm font-semibold tracking-wider uppercase">Company</h2>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors duration-200">Home</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition-colors duration-200">Pricing</Link></li>
              <li><Link to="/portfolio" className="hover:text-white transition-colors duration-200">Portfolio</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors duration-200">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors duration-200">Contact</Link></li>
              <li><a href="/#faq" className="hover:text-white transition-colors duration-200">FAQs</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h2 className="text-white text-sm font-semibold tracking-wider uppercase">Get In Touch</h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <Mail className="h-5.5 w-5.5 text-[#2962ff] shrink-0 mt-0.5" />
                <a className="break-all text-white" href="mailto:dev@algomarketplace.in">dev@algomarketplace.in</a>
              </li>
              <li className="flex items-start space-x-2">
                <MessageSquare className="h-5.5 w-5.5 text-[#089981] shrink-0 mt-0.5" />
                <a href="https://wa.me/919686928568">WhatsApp +91 96869 28568</a>
              </li>
              <li className="flex items-start space-x-2">
                <ShieldCheck className="h-5.5 w-5.5 text-[#089981] shrink-0 mt-0.5" />
                <span>Secure SSL encrypted code delivery.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Regulatory Disclaimer (Highly important for Fintech website) */}
        <div className="mt-12 pt-8 border-t border-[#2a2e39]/50 text-xs leading-relaxed space-y-4">
          <div className="flex items-center space-x-2 text-white font-semibold">
            <ShieldCheck className="h-4.5 w-4.5 text-[#2962ff]" />
            <span>FINTECH REGULATORY & RISK DISCLAIMER</span>
          </div>
          <p>
            <strong>AlgoMarketplace.in</strong> is an independent software development provider specializing in custom algorithmic trading systems, custom indicator coding, and broker API integrations. We are <strong>not</strong> registered investment advisors, financial analysts, or portfolio managers under the Securities and Exchange Board of India (SEBI) or any other regulatory body. The tools, scripts, and software we deliver are written strictly according to customer-provided parameters and logic.
          </p>
          <p>
            Trading financial instruments (including equities, derivatives, commodities, and currencies) involves significant risk of capital loss. Past simulated performance or backtesting results are not indicative of future live trading returns. We make no guarantees of system profitability. The customer holds full responsibility for strategy verification, paper trading, system latency adjustments, and risk configurations prior to live market deployment.
          </p>
        </div>

        {/* Bottom copyright and taglines */}
        <div className="mt-8 pt-8 border-t border-[#2a2e39]/30 flex flex-col md:flex-row items-center justify-between text-xs">
          <p>&copy; {new Date().getFullYear()} AlgoMarketplace.in. All rights reserved.</p>
          <div className="flex flex-wrap gap-4 mt-4 md:mt-0">
            <a href="/refund-policy">Refunds</a>
            <button type="button" style={{display:'none'}} data-analytics-settings>Analytics settings</button>
            <a href="/privacy-policy" className="hover:text-white transition-colors duration-150 flex items-center">
              Privacy Policy <ArrowUpRight className="h-3 w-3 ml-0.5" />
            </a>
            <a href="/terms-of-service" className="hover:text-white transition-colors duration-150 flex items-center">
              Terms of Service <ArrowUpRight className="h-3 w-3 ml-0.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
