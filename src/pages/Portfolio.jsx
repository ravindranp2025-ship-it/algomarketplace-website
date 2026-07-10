import React from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  Cpu, 
  BarChart3, 
  CheckCircle, 
  Layers, 
  ArrowUpRight,
  ShieldCheck,
  Calendar,
  Zap
} from 'lucide-react';

const Portfolio = () => {
  const projects = [
    {
      title: "Multi-Leg Option Selling Scalper",
      category: "Python + OpenAlgo Integration",
      description: "Automated options strategy that executes weekly and monthly Nifty/BankNifty short straddles and strangles based on real-time VIX levels. Features automatic hedge buying for margin benefits and trailing stop losses.",
      metrics: [
        { label: "Win Rate", value: "68.2%" },
        { label: "Sharpe Ratio", value: "2.14" },
        { label: "Max Drawdown", value: "4.82%" },
        { label: "Profit Factor", value: "1.92" },
        { label: "Avg. Slippage", value: "< 0.4%" }
      ],
      points: [
        "Vectorized execution engine written in Python (FastAPI)",
        "OpenAlgo interface running on secure AWS Lightsail VPS",
        "Configured multi-broker routing for corporate accounts",
        "Custom Telegram Bot interface for real-time order notifications"
      ],
      chartPath: "M 0,100 C 50,90 100,70 150,75 S 200,45 250,30 S 300,40 350,15 S 400,-10 450,-20",
      accent: "#089981"
    },
    {
      title: "High-Frequency Arbitrage Engine",
      category: "C++ / Python API Core",
      description: "Low-latency triangular and cross-broker arbitrage engine executing across crypto spot/futures and commodity derivative interfaces. Analyzes tick-level order book anomalies to execute orders in under 8 milliseconds.",
      metrics: [
        { label: "Win Rate", value: "84.5%" },
        { label: "Sharpe Ratio", value: "3.28" },
        { label: "Max Drawdown", value: "1.95%" },
        { label: "Profit Factor", value: "2.84" },
        { label: "Execution Speed", value: "< 8ms" }
      ],
      points: [
        "Core order-book math written in C++ for maximum throughput",
        "Python API wrappers for quick strategy parameter configurations",
        "Low-latency websocket connections to Binance and OKX endpoints",
        "Dynamic risk auto-cut switch activated on threshold deviations"
      ],
      chartPath: "M 0,100 C 50,85 100,65 150,50 S 200,35 250,25 S 300,10 350,-5 S 400,-25 450,-45",
      accent: "#2962ff"
    },
    {
      title: "Trend-Following Breakout Bot",
      category: "Pine Script v5 + Webhook Bridge",
      description: "TradingView-native swing trading system utilizing dynamic exponential moving averages and ATR indicators to enter trades on high-volume breakout patterns. Executes trades seamlessly on local broker terminals.",
      metrics: [
        { label: "Win Rate", value: "54.1%" },
        { label: "Sharpe Ratio", value: "1.86" },
        { label: "Max Drawdown", value: "8.40%" },
        { label: "Profit Factor", value: "1.65" },
        { label: "Total Backtest", value: "5 Years" }
      ],
      points: [
        "Pine Script v5 code optimized for TradingView Strategy Tester",
        "Visual chart buy/sell tag plots and custom panel table dashboards",
        "Secure webhook API endpoints to parse JSON payloads",
        "Compatible with equity, options, futures, and forex instruments"
      ],
      chartPath: "M 0,100 C 50,95 100,70 150,85 S 200,50 250,55 S 300,20 350,28 S 400,0 450,-15",
      accent: "#089981"
    },
    {
      title: "Gold & Forex Grid Trading EA",
      category: "MQL5 Expert Advisor",
      description: "Automated grid trading advisor built for MetaTrader 5, specifically tuned to capture gold (XAUUSD) intra-day volatility. Incorporates smart grid positioning filters to avoid execution during HFT news sweeps.",
      metrics: [
        { label: "Win Rate", value: "62.4%" },
        { label: "Sharpe Ratio", value: "1.68" },
        { label: "Max Drawdown", value: "11.1%" },
        { label: "Profit Factor", value: "1.58" },
        { label: "Account Size", value: "$25,000+" }
      ],
      points: [
        "MQL5 source file with clean object-oriented architecture",
        "Configured news-filter API integration to suspend trading during CPI/FOMC",
        "Rigid equity-drawdown target alerts and automatic cut-offs",
        "Tested on 100% real tick-data history with simulated slippage"
      ],
      chartPath: "M 0,100 C 50,92 100,88 150,75 S 200,60 250,68 S 300,45 350,50 S 400,10 450,0",
      accent: "#2962ff"
    }
  ];

  return (
    <div id="portfolio-page-container" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-xs font-mono font-bold tracking-wider text-[#2962ff] uppercase">Portfolio</h1>
        <p className="text-4xl font-extrabold text-white sm:text-5xl">Engineered Solutions</p>
        <div className="h-1 w-20 bg-[#2962ff] mx-auto rounded-full"></div>
        <p className="text-[#787b86] text-base leading-relaxed">
          Explore a selection of quantitative trading bots, webhooks execution bridges, and customized trading infrastructure projects we have delivered. All systems represent simulated backtests and real-world software logic.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="space-y-12">
        {projects.map((proj, index) => (
          <div 
            key={index} 
            className="glass-card p-6 md:p-8 rounded-2xl border border-[#2a2e39] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* Project Specifications */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-[#2962ff] uppercase tracking-wider bg-[#2962ff]/10 border border-[#2962ff]/20 px-2.5 py-1 rounded">
                  {proj.category}
                </span>
                <h2 className="text-2xl font-black text-white pt-2">{proj.title}</h2>
              </div>

              <p className="text-sm text-[#787b86] leading-relaxed">
                {proj.description}
              </p>

              {/* Key Capabilities */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">System Highlights:</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-[#d1d4dc]">
                  {proj.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start space-x-2">
                      <CheckCircle className="h-4.5 w-4.5 text-[#089981] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Metrics block */}
              <div className="pt-4 border-t border-[#2a2e39]/50">
                <h4 className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#787b86] mb-3">Simulated Backtest Performance Indicators:</h4>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 font-mono">
                  {proj.metrics.map((met, mIdx) => (
                    <div key={mIdx} className="bg-[#0b0e14] border border-[#2a2e39] p-3 rounded-lg text-center">
                      <div className="text-[10px] text-[#787b86] uppercase tracking-wide truncate">{met.label}</div>
                      <div className="text-sm font-extrabold text-white mt-1" style={{ color: met.label === "Max Drawdown" ? "#f23645" : (met.label === "Win Rate" ? "#089981" : "white") }}>
                        {met.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Equity Curve SVG Mini Chart Graph */}
            <div className="lg:col-span-5 w-full bg-[#0b0e14] border border-[#2a2e39] rounded-2xl p-6 relative tradingview-grid h-[280px] flex flex-col justify-between">
              {/* Chart top indicators */}
              <div className="flex items-center justify-between text-xs font-mono text-[#787b86]">
                <div className="flex items-center space-x-2">
                  <BarChart3 className="h-4 w-4 text-[#2962ff]" />
                  <span className="text-white font-bold">EQUITY_CURVE</span>
                </div>
                <span>100% Complete Backtest</span>
              </div>

              {/* Equity Line graph SVG */}
              <div className="h-[160px] relative mt-4">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 450 120">
                  {/* Grid baseline */}
                  <line x1="0" y1="100" x2="450" y2="100" stroke="#2a2e39" strokeWidth="1" strokeDasharray="4 4" />
                  
                  {/* Glowing filter */}
                  <defs>
                    <filter id={`glow-${index}`} x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="5" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>

                  {/* Equity Line */}
                  <path
                    d={proj.chartPath}
                    fill="none"
                    stroke={proj.accent}
                    strokeWidth="3"
                    filter={`url(#glow-${index})`}
                    className="opacity-90"
                  />
                  
                  {/* Gradient Area under equity curve */}
                  <path
                    d={`${proj.chartPath} L 450,110 L 0,110 Z`}
                    fill={`url(#grad-${index})`}
                    className="opacity-15"
                  />
                  
                  {/* Gradients */}
                  <defs>
                    <linearGradient id={`grad-${index}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={proj.accent} />
                      <stop offset="100%" stopColor="transparent" />
                    </linearGradient>
                  </defs>

                  {/* Profit Callout circle at end */}
                  <circle cx="450" cy="2" r="5" fill={proj.accent} className="animate-ping" />
                  <circle cx="450" cy="2" r="3.5" fill={proj.accent} />
                </svg>
              </div>

              {/* Chart footer details */}
              <div className="flex items-center justify-between text-xs font-mono text-[#787b86] pt-2 border-t border-[#2a2e39]/50">
                <div className="flex items-center">
                  <Calendar className="h-3.5 w-3.5 mr-1" />
                  <span>2021 - 2026 Run</span>
                </div>
                <div className="flex items-center text-white font-semibold">
                  <Zap className="h-3.5 w-3.5 text-[#089981] mr-0.5" />
                  <span>Simulated Live Stable</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* NDA notice callout */}
      <div className="bg-[#131722] border border-[#2a2e39] rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-[#2962ff]/10 border border-[#2962ff]/20 rounded-xl text-[#2962ff]">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">We prioritize Intellectual Property Protection</h3>
            <p className="text-xs text-[#787b86] leading-relaxed">
              We sign Non-Disclosure Agreements (NDAs) prior to discussing complex trading structures. Your edge remains strictly your own.
            </p>
          </div>
        </div>
        <Link 
          to="/contact"
          className="w-full md:w-auto text-center px-6 py-3 rounded-lg bg-[#2962ff] hover:bg-[#1e4bd8] text-white text-xs font-bold transition-all shrink-0"
        >
          Request NDA Draft & Consult
        </Link>
      </div>
    </div>
  );
};

export default Portfolio;
