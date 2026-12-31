import React, { useState, useEffect } from 'react';
import { useMatch } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const WhatsAppButton = () => {
  // Keep the chat link below the cards so it cannot obscure demo disclosures.
  const placement = useMatch('/portfolio') ? 'self-end mr-6 mb-6' : 'fixed bottom-6 right-6 z-40';
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show tooltip after 3 seconds to capture user attention
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 3000);

    // Hide it after 8 seconds automatically to avoid clutter
    const hideTimer = setTimeout(() => {
      setShowTooltip(false);
    }, 11000);

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  // Target phone number: placeholder or default for business (e.g. +91 9876543210 or general contact link)
  const whatsappUrl = "https://wa.me/919686928568?text=Hello%20AlgoMarketplace,%20I'm%20interested%20in%20custom%20algo%20development%20services.";

  return (
    <div id="whatsapp-floating-action" className={`${placement} flex items-center space-x-3`}>
      {/* Interactive Tooltip Invite */}
      <AnimatePresence>
        {showTooltip && (
          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: 20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.95 }}
            className="hidden sm:flex items-center bg-[#131722] border border-[#2a2e39] text-[#d1d4dc] text-xs font-semibold py-2.5 px-4 rounded-xl shadow-[0_4px_20px_rgba(0,0,0,0.5)] cursor-pointer group hover:border-[#089981]/50 hover:bg-[#1e222d] transition-all duration-300"
          >
            <span className="mr-1">Chat with an</span>
            <span className="text-[#089981] group-hover:underline">Algo Expert</span>
            <span className="ml-1 text-[#787b86]">Online</span>
          </motion.a>
        )}
      </AnimatePresence>

      {/* Main Floating Button */}
      <motion.a
        id="whatsapp-cta-link"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 bg-[#089981] rounded-full flex items-center justify-center shadow-[0_6px_25px_rgba(8,153,129,0.4)] text-white relative live-pulse cursor-pointer transition-shadow hover:shadow-[0_8px_30px_rgba(8,153,129,0.6)]"
        onMouseEnter={() => setShowTooltip(true)}
      >
        <svg 
          className="w-7 h-7 fill-current" 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.458L0 24zm6.59-4.846c1.6.95 3.18 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.968C16.63 1.97 14.155 1.945 12.01 1.945 6.57 1.945 2.147 6.315 2.143 11.746c-.001 1.696.446 3.353 1.295 4.81l-1.012 3.696 3.821-.998zM17.15 15.358c-.285-.141-1.687-.821-1.947-.914-.26-.094-.45-.141-.64.141-.19.285-.736.914-.903 1.102-.167.188-.333.212-.617.071-.285-.141-1.202-.437-2.289-1.394-.846-.744-1.417-1.662-1.583-1.945-.167-.282-.018-.435.125-.574.129-.125.285-.329.428-.493.143-.165.19-.282.285-.47.095-.188.047-.353-.023-.494-.071-.141-.64-1.523-.877-2.087-.23-.554-.463-.48-.64-.49-.164-.008-.353-.01-.542-.01-.19 0-.498.07-.759.353-.26.282-.996.963-.996 2.348 0 1.385 1.018 2.72 1.161 2.908.143.188 2.002 3.011 4.85 4.211.678.286 1.208.456 1.62.585.681.213 1.3.184 1.79.112.546-.08 1.686-.68 1.924-1.337.239-.657.239-1.22.169-1.338-.071-.117-.26-.188-.545-.33z" />
        </svg>
      </motion.a>
    </div>
  );
};

export default WhatsAppButton;
