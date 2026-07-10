import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowDown, Activity, RefreshCw } from 'lucide-react';

const ChartWidget = () => {
  const [candles, setCandles] = useState([
    { o: 150, h: 158, l: 148, c: 156, type: 'up' },
    { o: 156, h: 162, l: 154, c: 160, type: 'up' },
    { o: 160, h: 161, l: 152, c: 154, type: 'down' },
    { o: 154, h: 159, l: 150, c: 158, type: 'up' },
    { o: 158, h: 164, l: 157, c: 163, type: 'up' },
    { o: 163, h: 167, l: 159, c: 161, type: 'down' },
    { o: 161, h: 163, l: 151, c: 153, type: 'down' },
    { o: 153, h: 160, l: 152, c: 159, type: 'up' },
    { o: 159, h: 168, l: 158, c: 166, type: 'up' },
    { o: 166, h: 172, l: 165, c: 171, type: 'up' },
  ]);

  const [currentPrice, setCurrentPrice] = useState(171.25);
  const [priceChange, setPriceChange] = useState(0.85);
  const [signals, setSignals] = useState([
    { index: 4, type: 'BUY', price: 158.40 },
    { index: 7, type: 'BUY', price: 153.80 },
    { index: 9, type: 'SELL', price: 170.10 }
  ]);

  useEffect(() => {
    // Simulate real-time ticking
    const interval = setInterval(() => {
      setCurrentPrice((prevPrice) => {
        const delta = (Math.random() - 0.48) * 0.5; // Slightly bullish bias
        const nextPrice = +(prevPrice + delta).toFixed(2);
        
        // Update price change percentage
        const startingPrice = 150;
        setPriceChange(+(((nextPrice - startingPrice) / startingPrice) * 100).toFixed(2));
        
        // Update the last candle
        setCandles(prev => {
          const list = [...prev];
          const last = { ...list[list.length - 1] };
          
          last.c = nextPrice;
          if (nextPrice > last.h) last.h = nextPrice;
          if (nextPrice < last.l) last.l = nextPrice;
          last.type = last.c >= last.o ? 'up' : 'down';
          list[list.length - 1] = last;
          return list;
        });

        return nextPrice;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  // Form a strategy mock event list
  const maxPrice = 175;
  const minPrice = 145;
  const height = 240;

  const getPercentageY = (price) => {
    return ((maxPrice - price) / (maxPrice - minPrice)) * height;
  };

  return (
    <div id="chart-widget-panel" className="w-full glass-card rounded-2xl overflow-hidden border border-[#2a2e39] font-mono select-none">
      {/* Chart Header Bar */}
      <div className="bg-[#131722] border-b border-[#2a2e39] px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1.5 bg-[#2962ff]/10 px-2.5 py-1 rounded text-xs text-[#2962ff] font-semibold border border-[#2962ff]/20">
            <Activity className="h-3.5 w-3.5" />
            <span>ALGO-ACTIVE</span>
          </div>
          <span className="text-white font-bold text-sm">NIFTY_PINE_MA_CROSS</span>
          <span className="text-xs text-[#787b86]">1m</span>
        </div>
        <div className="flex items-center space-x-2 text-xs">
          <span className="text-[#787b86]">LIVE:</span>
          <span className={`font-bold ${priceChange >= 0 ? 'text-[#089981]' : 'text-[#f23645]'}`}>
            ₹{currentPrice.toFixed(2)}
          </span>
          <span className={`px-1.5 py-0.5 rounded text-[10px] ${
            priceChange >= 0 ? 'bg-[#089981]/15 text-[#089981]' : 'bg-[#f23645]/15 text-[#f23645]'
          }`}>
            {priceChange >= 0 ? '+' : ''}{priceChange}%
          </span>
        </div>
      </div>

      {/* Main Chart Body */}
      <div className="p-4 relative bg-[#0b0e14]/90 tradingview-grid h-[280px]">
        {/* Moving price indicator overlay */}
        <div 
          className="absolute left-0 right-0 border-t border-dashed border-[#2962ff]/60 flex justify-end z-10 transition-all duration-300"
          style={{ top: `${getPercentageY(currentPrice) + 16}px` }}
        >
          <span className="bg-[#2962ff] text-white text-[9px] px-1 py-0.5 rounded-l font-bold -mt-2.5 shadow-[0_0_8px_rgba(41,98,255,0.6)]">
            ₹{currentPrice.toFixed(2)}
          </span>
        </div>

        {/* Candlestick SVG Container */}
        <svg viewBox="0 0 420 240" className="w-full h-[240px]">
          {/* Indicator Lines */}
          <path
            d={`M 0,${getPercentageY(154)} 
                C 100,${getPercentageY(155)} 200,${getPercentageY(162)} 300,${getPercentageY(159)}
                S 380,${getPercentageY(169)} 420,${getPercentageY(currentPrice)}`}
            fill="none"
            stroke="#2962ff"
            strokeWidth="2"
            className="opacity-70"
          />

          {/* Render Candlesticks */}
          {candles.map((candle, index) => {
            const candleWidth = 24;
            const gap = 16;
            const x = index * (candleWidth + gap) + 10;
            const openY = getPercentageY(candle.o);
            const closeY = getPercentageY(candle.c);
            const highY = getPercentageY(candle.h);
            const lowY = getPercentageY(candle.l);

            const isUp = candle.type === 'up';
            const color = isUp ? '#089981' : '#f23645';

            return (
              <g key={index} className="transition-all duration-300">
                {/* Upper/Lower Wick */}
                <line
                  x1={x + candleWidth / 2}
                  y1={highY}
                  x2={x + candleWidth / 2}
                  y2={lowY}
                  stroke={color}
                  strokeWidth="1.5"
                />
                {/* Real Body */}
                <rect
                  x={x}
                  y={Math.min(openY, closeY)}
                  width={candleWidth}
                  height={Math.max(Math.abs(openY - closeY), 2)}
                  fill={isUp ? 'rgba(8, 153, 129, 0.2)' : 'rgba(242, 54, 69, 0.2)'}
                  stroke={color}
                  strokeWidth="1.5"
                  rx="2"
                />

                {/* Strategy Signals (BUY/SELL Arrow annotations) */}
                {signals.filter(sig => sig.index === index).map((sig, sIdx) => {
                  const isBuy = sig.type === 'BUY';
                  const signalY = isBuy ? lowY + 18 : highY - 18;
                  return (
                    <g key={sIdx}>
                      <circle
                        cx={x + candleWidth / 2}
                        cy={signalY}
                        r="9"
                        fill={isBuy ? 'rgba(8, 153, 129, 0.9)' : 'rgba(242, 54, 69, 0.9)'}
                        className="animate-ping opacity-75"
                      />
                      <rect
                        x={x - 10}
                        y={isBuy ? signalY + 10 : signalY - 26}
                        width="44"
                        height="16"
                        rx="3"
                        fill={isBuy ? '#089981' : '#f23645'}
                        className="shadow-lg"
                      />
                      <text
                        x={x + 12}
                        y={isBuy ? signalY + 21 : signalY - 15}
                        fill="white"
                        fontSize="9px"
                        fontWeight="bold"
                        textAnchor="middle"
                      >
                        {sig.type}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Chart Footer Stats */}
      <div className="bg-[#131722] border-t border-[#2a2e39] px-4 py-2.5 flex items-center justify-between text-xs text-[#787b86]">
        <div className="flex space-x-4">
          <div>Win Rate: <span className="text-[#089981] font-semibold">68.4%</span></div>
          <div>Profit Factor: <span className="text-[#2962ff] font-semibold">2.42</span></div>
          <div>Drawdown: <span className="text-[#f23645] font-semibold">4.8%</span></div>
        </div>
        <div className="flex items-center space-x-1.5">
          <RefreshCw className="h-3 w-3 animate-spin text-[#2962ff]" />
          <span>Execution Engine V2.4</span>
        </div>
      </div>
    </div>
  );
};

export default ChartWidget;
