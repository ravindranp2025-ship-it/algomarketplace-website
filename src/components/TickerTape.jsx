import React from 'react';

const TickerTape = () => {
  const tickerItems = [
    { label: "NIFTY OPTIONS BOT", value: "+28.4% YTD", status: "up" },
    { label: "BANKNIFTY GRID", value: "+34.1% YTD", status: "up" },
    { label: "FINNIFTY SCALPER", value: "+19.8% YTD", status: "up" },
    { label: "CRUDE MOMENTUM", value: "+42.5% YTD", status: "up" },
    { label: "BTC PINE STRATEGY", value: "+54.9% YTD", status: "up" },
    { label: "GOLD BREAKOUT EA", value: "+15.2% YTD", status: "up" },
    { label: "OPENALGO INTEGRATION", value: "ACTIVE (0ms lag)", status: "active" },
    { label: "TRADETRON ENGINE", value: "99.9% UPTIME", status: "active" },
    { label: "MT5 FOREX EA", value: "STABLE", status: "active" },
    { label: "SYSTEM LATENCY", value: "< 45ms", status: "active" },
    { label: "TOTAL EXECUTED TRADES", value: "3.48M+", status: "active" },
    { label: "ACTIVE CLIENTS", value: "1,250+", status: "active" }
  ];

  // Duplicate items for seamless continuous looping
  const items = [...tickerItems, ...tickerItems];

  return (
    <div id="ticker-tape-container" className="w-full bg-[#131722] border-b border-[#2a2e39] text-xs font-mono py-2 overflow-hidden select-none relative z-50">
      <div className="ticker-marquee flex space-x-12 items-center">
        {items.map((item, index) => (
          <div key={index} className="flex items-center space-x-2 shrink-0">
            <span className="text-[#787b86] font-medium">{item.label}</span>
            <span className={`font-semibold ${
              item.status === 'up' ? 'text-[#089981]' : 
              item.status === 'down' ? 'text-[#f23645]' : 
              'text-[#2962ff]'
            }`}>
              {item.value}
            </span>
            <span className={`inline-block w-1.5 h-1.5 rounded-full ${
              item.status === 'up' ? 'bg-[#089981]' : 
              item.status === 'down' ? 'bg-[#f23645]' : 
              'bg-[#2962ff] live-pulse'
            }`}></span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TickerTape;
