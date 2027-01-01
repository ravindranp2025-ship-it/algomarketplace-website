import { guides } from '../content';
import { Link } from 'react-router-dom';
import { 
  Code, 
  Terminal, 
  Layers, 
  LineChart, 
  ShieldCheck, 
  CheckCircle2,
  Settings,
  Zap,
  Globe
} from 'lucide-react';

const Services = () => {
  const serviceList = [
    {
      id: "python-development",
      title: "Python Algo Trading Development",
      description: "Deploy scalable, low-latency, and custom quantitative systems. We compile and configure logic utilizing modern libraries, connecting directly to local or global brokers via websocket feeds.",
      features: [
        "Vectorized strategy code (Pandas, NumPy, TA-Lib)",
        "Multi-threading order management handlers",
        "Direct WebSocket live streaming feed parsing",
        "Encrypted database logging (PostgreSQL/SQLite)"
      ],
      platforms: ["Zerodha Kite Connect", "AngelOne SmartAPI", "Fyers API", "Interactive Brokers", "Dhan API"],
      icon: <Terminal className="h-6 w-6 text-[#2962ff]" />
    },
    {
      id: "tradetron-development",
      title: "Tradetron Strategy Development",
      description: "Automate complex options trading systems (multi-leg spreads, iron condors, calendar spreads) on India's premier no-code deployment marketplace.",
      features: [
        "Condition block setups for entry, repair, and exits",
        "Runtime calculation adjustments for variables",
        "Multi-broker paper execution validation",
        "Dynamic capital and target profit adjustments"
      ],
      platforms: ["Tradetron Engine", "Broker API Bridges"],
      icon: <Layers className="h-6 w-6 text-[#089981]" />
    },
    {
      id: "pine-script-development",
      title: "TradingView Pine Script Development",
      description: "Code indicators, strategy backtesters, and multi-asset scanners on Pine Script v5. Configure real-time alerts to sync with automated webhooks.",
      features: [
        "Custom indicator math and plotting systems",
        "Historical strategy execution backtesters",
        "Table-based dashboard overlays on charts",
        "Alert templates for webhook JSON routing"
      ],
      platforms: ["TradingView Platform", "Webhooks JSON payload"],
      icon: <LineChart className="h-6 w-6 text-[#2962ff]" />
    },
    {
      id: "expert-advisor-development",
      title: "MT4/MT5 Expert Advisor Development",
      description: "Automate forex and global indices strategies. We write MT4 and MT5 Expert Advisors in native MQL4/MQL5 codebases for reliable execution.",
      features: [
        "Custom technical indicator calculations",
        "Rigid stop loss, take profit, and trailing calculations",
        "Multi-currency grid and martingale limits",
        "Tick-by-tick MT5 strategy tester optimization"
      ],
      platforms: ["MetaTrader 4", "MetaTrader 5", "MQL Market"],
      icon: <Code className="h-6 w-6 text-[#089981]" />
    },
    {
      id: "openalgo-integration",
      title: "OpenAlgo Integration",
      description: "Configure the free, open-source OpenAlgo server on your VPS to execute signals from TradingView, Excel, Python, or Webhooks seamlessly.",
      features: [
        "Deploy OpenAlgo hosting on local VPS",
        "Connect Excel/Python to local OpenAlgo APIs",
        "Zero execution licensing fees (Self-Hosted)",
        "Support for options, equity, and futures orders"
      ],
      platforms: ["OpenAlgo", "Python Bridge", "Excel Macros"],
      icon: <Settings className="h-6 w-6 text-[#2962ff]" />
    },
    {
      id: "custom-strategy-development",
      title: "Custom Algo Strategy Development",
      description: "Get a dedicated, end-to-end proprietary infrastructure. Includes a secure web dashboard, user authentication, risk control management, and telegram bot channels.",
      features: [
        "Client web portal to monitor strategy metrics",
        "Supervisory master controls (Panic switch button)",
        "Telegram integration for real-time order alerts",
        "AWS/DigitalOcean server environment set up"
      ],
      platforms: ["Custom Web Dashboards", "AWS Cloud", "Telegram API"],
      icon: <Zap className="h-6 w-6 text-[#089981]" />
    }
  ];

  return (
    <div id="services-page-container" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <p className="text-xs font-mono font-bold tracking-wider text-[#2962ff] uppercase">Services Suite</p>
        <h1 className="text-4xl font-extrabold text-white sm:text-5xl">Algo Trading Software Development Services</h1>
        <div className="h-1 w-20 bg-[#2962ff] mx-auto rounded-full"></div>
        <p className="text-[#787b86] text-base leading-relaxed">
          We combine quantitative research principles with modern software architectures to code performant algo strategies. Your individual quotation specifies source code ownership.
        </p>
      </div>

      <section className="glass-card rounded-2xl p-6 space-y-4">
        <h2 className="text-xl font-bold text-white">Compare development options</h2>
        <h3 className="font-semibold text-white">Which platform suits NIFTY options automation?</h3>
        <p>Choose Tradetron for supported platform workflows, Python for custom processing and broker APIs, or a dashboard for monitoring contracts and reviewing activity. A dashboard alone does not imply automated execution.</p>
        <div className="flex flex-wrap gap-3">
          {Object.entries(guides).map(([path, guide]) => <Link className="rounded-lg border border-slate-700 p-3 text-sm text-blue-300 hover:border-blue-400" key={path} to={path}>{guide.name}</Link>)}
        </div>
      </section>
      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
        {serviceList.map((service, index) => (
          <div 
            key={index} 
            id={`service-card-${service.id}`}
            className="glass-card p-8 rounded-2xl border border-[#2a2e39] flex flex-col justify-between hover:border-[#2962ff]/40 transition-all duration-300 relative group"
          >
            {/* Background glowing dot */}
            <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[#2a2e39] group-hover:bg-[#2962ff] transition-colors"></div>

            <div className="space-y-6">
              {/* Header Icon + Title */}
              <div className="flex items-center space-x-4">
                <div className="p-3.5 bg-[#131722] border border-[#2a2e39] rounded-xl shrink-0 group-hover:border-[#2962ff]/30 transition-colors">
                  {service.icon}
                </div>
                <h2 className="text-xl font-extrabold text-white tracking-tight">{service.title}</h2>
              </div>

              {/* Description */}
              <p className="text-sm text-[#787b86] leading-relaxed">
                {service.description}
              </p>

              {/* Bullet features */}
              <div className="space-y-3.5 pt-2 border-t border-[#2a2e39]/50">
                <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">Capabilities Include:</h3>
                <ul className="grid grid-cols-1 gap-2.5">
                  {service.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start space-x-2 text-sm text-[#d1d4dc]">
                      <CheckCircle2 className="h-4.5 w-4.5 text-[#089981] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Platform compatibility badges */}
              <div className="space-y-2 pt-4">
                <h3 className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#787b86]">Compatible Platforms:</h3>
                <div className="flex flex-wrap gap-1.5">
                  {service.platforms.map((plat, pIdx) => (
                    <span 
                      key={pIdx} 
                      className="text-[11px] font-mono bg-[#131722] border border-[#2a2e39] text-[#d1d4dc] py-1 px-2.5 rounded-md hover:border-[#2962ff]/30 transition-all"
                    >
                      {plat}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Quote Action */}
            <div className="pt-8 mt-6 border-t border-[#2a2e39]/30">
              <Link 
                to={`/contact?service=${encodeURIComponent(service.title)}`}
                className="w-full flex items-center justify-center py-3.5 px-4 rounded-xl bg-[#131722] hover:bg-[#2962ff] text-white border border-[#2a2e39] hover:border-[#2962ff] text-sm font-semibold transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(41,98,255,0.15)]"
              >
                <span>Discuss {service.title.split(' ')[0]} Project</span>
                <Globe className="h-4 w-4 ml-2 group-hover:rotate-12 transition-transform" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Support Quote Overlay Card */}
      <div className="bg-gradient-to-r from-[#131722] to-[#1e222d] border border-[#2a2e39] rounded-2xl p-8 md:p-12 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 mt-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#089981]/5 blur-[80px] pointer-events-none"></div>
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center space-x-1.5 bg-[#089981]/10 border border-[#089981]/20 px-2.5 py-1 rounded text-xs text-[#089981] font-semibold">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Project quotation</span>
          </div>
          <h2 className="text-2xl font-bold text-white font-sans">Have a custom indicator or logic idea?</h2>
          <p className="text-sm text-[#787b86] leading-relaxed">
            We protect confidential trading rules. An NDA is available by mutual agreement.
          </p>
        </div>
        <div className="shrink-0 w-full md:w-auto">
          <Link
            to="/contact"
            className="w-full md:w-auto block text-center bg-[#2962ff] hover:bg-[#1e4bd8] text-white font-bold py-3.5 px-8 rounded-xl transition-all shadow-[0_0_20px_rgba(41,98,255,0.3)] hover:shadow-[0_0_25px_rgba(41,98,255,0.5)] text-sm"
          >
            Schedule Briefing call
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Services;
