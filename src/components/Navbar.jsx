import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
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
            <Link to="/" aria-label="AlgoMarketplace.in home" className="flex max-w-full items-center">
              <img src="/Website.svg" alt="AlgoMarketplace.in" width="1050" height="200"
                className="h-auto w-[min(66vw,210px)] sm:w-[252px] max-w-full" />
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-5 lg:space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                id={`nav-link-${link.name.toLowerCase().replace(' ', '-')}`}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors duration-300 relative py-2 ${
                    isActive
                      ? 'text-[#80aaff]'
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

          <Link to="/portfolio" className="hidden lg:flex rounded-lg bg-[#2962ff] hover:bg-[#1e4bd8] px-4 py-2 text-sm font-semibold text-white transition-colors">
            Explore Algo Demos
          </Link>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              id="mobile-menu-toggle"
              type="button"
              className="inline-flex items-center justify-center p-2.5 rounded-md text-[#d1d4dc] hover:text-white hover:bg-[#1c2030] focus:outline-none"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">{isOpen ? 'Close main menu' : 'Open main menu'}</span>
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
            className="lg:hidden bg-[#0b0e14] border-b border-[#2a2e39] overflow-hidden"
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
                        ? 'bg-[#2962ff]/10 text-[#80aaff] border-l-2 border-[#2962ff]'
                        : 'text-[#d1d4dc] hover:bg-[#131722] hover:text-white'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <Link to="/portfolio" onClick={() => setIsOpen(false)} className="block text-center rounded-lg bg-[#2962ff] px-4 py-3 font-semibold text-white">
                Explore Algo Demos
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
