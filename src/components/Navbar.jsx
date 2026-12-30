import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav id="main-navigation" className="sticky top-0 z-40 w-full bg-[#0b0e14]/80 backdrop-blur-md border-b border-[#2a2e39]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Brand */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="bg-[#2962ff]/10 p-2 rounded-lg border border-[#2962ff]/30 group-hover:border-[#2962ff]/60 transition-all duration-300">
                <TrendingUp className="h-6 w-6 text-[#2962ff] group-hover:scale-110 transition-transform duration-300" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white font-sans">
                AlgoMarketplace<span className="text-[#2962ff]">.in</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-5 lg:space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                id={`nav-link-${link.name.toLowerCase().replace(' ', '-')}`}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors duration-300 relative py-2 ${
                    isActive
                      ? 'text-[#2962ff]'
                      : 'text-[#d1d4dc] hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavLine"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#2962ff] shadow-[0_0_8px_rgba(41,98,255,0.8)]"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex items-center">
            <a
              href="https://live.algomarketplace.in/"
              target="_blank"
              rel="noopener noreferrer"
              id="desktop-cta-btn"
              className="px-5 py-2 rounded-lg bg-[#f23645] hover:bg-[#d12431] text-white text-sm font-semibold transition-all duration-300 border border-[#f23645] hover:border-[#d12431] shadow-[0_0_15px_rgba(242,54,69,0.3)] hover:shadow-[0_0_20px_rgba(242,54,69,0.5)] flex items-center space-x-2"
            >
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </div>
              <span>Watch Live Algo Trades</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              id="mobile-menu-toggle"
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-[#d1d4dc] hover:text-white hover:bg-[#1c2030] focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden bg-[#0b0e14] border-b border-[#2a2e39] overflow-hidden"
          >
            <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  id={`mobile-nav-link-${link.name.toLowerCase().replace(' ', '-')}`}
                  className={({ isActive }) =>
                    `block px-3 py-2.5 rounded-md text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#2962ff]/10 text-[#2962ff] border-l-2 border-[#2962ff]'
                        : 'text-[#d1d4dc] hover:bg-[#131722] hover:text-white'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <div className="pt-4 pb-2 px-3 border-t border-[#2a2e39]/50">
                <a
                  href="https://live.algomarketplace.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  id="mobile-cta-btn"
                  className="w-full flex items-center justify-center py-3 px-4 rounded-md bg-[#f23645] hover:bg-[#d12431] text-white font-medium shadow-[0_0_15px_rgba(242,54,69,0.25)] transition-all duration-300 border border-[#f23645]"
                >
                  <div className="relative flex h-2 w-2 mr-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                  </div>
                  <span>Watch Live Algo Trades</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
