import React from 'react';

const TickerTape = () => {
  return (
    <div id="ticker-tape-container" className="w-full bg-[#131722] border-b border-[#2a2e39] text-xs font-mono py-2 overflow-hidden select-none relative z-50">
      <div className="h-4 flex items-center" aria-hidden="true"></div>
    </div>
  );
};

export default TickerTape;
