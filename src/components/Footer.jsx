import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Mail, MessageSquare, ShieldCheck, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="footer-section" className="bg-[#0b0e14] border-t border-[#2a2e39] text-[#787b86]">
      {/* Upper Grid Area */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Pitch */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2 text-white">
              <TrendingUp className="h-6 w-6 text-[#2962ff]" />
              <span className="text-xl font-bold tracking-tight">
                AlgoMarketplace<span className="text-[#2962ff]">.in</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              Premium custom algorithmic trading development and integrations. We translate your manual trading models into robust, low-latency automated software execution.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="hover:text-white transition-colors duration-200">
                <span className="sr-only">Twitter</span>
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="#" className="hover:text-white transition-colors duration-200">
                <span className="sr-only">GitHub</span>
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.164 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
              </a>
              <a href="#" className="hover:text-white transition-colors duration-200">
                <span className="sr-only">Telegram</span>
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.96 1.25-5.54 3.66-.52.36-.97.53-1.34.52-.41-.01-1.2-.23-1.79-.42-.72-.24-1.3-.37-1.25-.79.03-.22.33-.44.9-.67 3.53-1.53 5.89-2.54 7.07-3.03 3.37-1.39 4.07-1.63 4.53-1.64.1 0 .33.02.48.15.12.1.16.24.18.35-.01.06-.01.12-.02.18z"/></svg>
              </a>
            </div>
          </div>

          {/* Core Services Links */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-semibold tracking-wider uppercase">Services</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/services" className="hover:text-white transition-colors duration-200">Python Algo Development</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors duration-200">Pine Script Indicators</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors duration-200">Tradetron Strategy Bots</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors duration-200">MT4/MT5 Expert Advisors</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors duration-200">OpenAlgo Systems</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors duration-200">Custom Trading Infrastructure</Link></li>
            </ul>
          </div>

          {/* Quick Sitemap Links */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-semibold tracking-wider uppercase">Company</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors duration-200">Home</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition-colors duration-200">Pricing</Link></li>
              <li><Link to="/portfolio" className="hover:text-white transition-colors duration-200">Portfolio</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors duration-200">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors duration-200">Contact</Link></li>
              <li><a href="#faq" className="hover:text-white transition-colors duration-200">Frequently Asked FAQs</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h3 className="text-white text-sm font-semibold tracking-wider uppercase">Get In Touch</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <Mail className="h-5.5 w-5.5 text-[#2962ff] shrink-0 mt-0.5" />
                <span className="break-all text-white">dev@algomarketplace.in</span>
              </li>
              <li className="flex items-start space-x-2">
                <MessageSquare className="h-5.5 w-5.5 text-[#089981] shrink-0 mt-0.5" />
                <span>WhatsApp: Instant chat available via widget</span>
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
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors duration-150 flex items-center">
              Privacy Policy <ArrowUpRight className="h-3 w-3 ml-0.5" />
            </a>
            <a href="#" className="hover:text-white transition-colors duration-150 flex items-center">
              Terms of Service <ArrowUpRight className="h-3 w-3 ml-0.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
