import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  Cpu, 
  Activity, 
  Send, 
  CheckCircle, 
  Users, 
  Code2, 
  ShieldAlert,
  ArrowRight
} from 'lucide-react';

const About = () => {
  const steps = [
    {
      step: "01",
      title: "Logic Mapping & Requirement NDA",
      icon: <FileText className="h-6 w-6 text-[#2962ff]" />,
      description: "We work with you to map out your manual entry, exit, stop loss, trailing stop, and position sizing logic. We execute a strict mutual NDA before reviewing proprietary trade logic.",
      timeframe: "Days 1 - 3"
    },
    {
      step: "02",
      title: "Backtesting Validation & Refactoring",
      icon: <Cpu className="h-6 w-6 text-[#089981]" />,
      description: "We build a backtesting model in Python or Pine Script to test the logic across 5+ years of historical data. We check the Sharpe Ratio, Profit Factor, and Max Drawdown, refactoring logic to optimize parameters.",
      timeframe: "Days 4 - 8"
    },
    {
      step: "03",
      title: "Sandbox API Dry-Run / Paper Trading",
      icon: <Activity className="h-6 w-6 text-[#2962ff]" />,
      description: "We deploy the strategy on a simulated paper-trading account (Sandbox broker terminal). This allows us to observe order submission latencies, evaluate slippage, and optimize bid-ask execution dynamics.",
      timeframe: "Days 9 - 14"
    },
    {
      step: "04",
      title: "VPS Setup & Live Execution Deployment",
      icon: <Send className="h-6 w-6 text-[#089981]" />,
      description: "We set up a virtual private server (VPS) running 24/7. We establish telemetry alerts, auto-restart systems, daily reports, and connect to telegram alerts. The strategy is now live and stable.",
      timeframe: "Day 15+"
    }
  ];

  return (
    <div id="about-page-container" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
      
      {/* 1. Header Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6 text-left">
          <h1 className="text-xs font-mono font-bold tracking-wider text-[#2962ff] uppercase">Who We Are</h1>
          <p className="text-4xl font-extrabold text-white sm:text-5xl leading-tight">
            Bridging Quantitative Logic & Execution Software
          </p>
          <div className="h-1 w-20 bg-[#2962ff] rounded-full"></div>
          <p className="text-[#787b86] text-base leading-relaxed">
            AlgoMarketplace.in is a dedicated quantitative software development agency. We are not financial advisors, fund managers, or market analysts. We are developers who specialize in coding clean, low-latency, and resilient algorithmic execution layers.
          </p>
          <p className="text-[#787b86] text-base leading-relaxed">
            Whether you are a retail swing trader utilizing Pine Script, or a proprietary fund running python multi-thread connections to brokers, we write the software integration layers that execute your signals reliably.
          </p>
        </div>

        {/* Brand Core Philosophy Card */}
        <div className="lg:col-span-5 bg-[#131722] border border-[#2a2e39] p-8 rounded-2xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-[#2962ff]/5 blur-[50px] pointer-events-none"></div>
          <h2 className="text-xl font-bold text-white flex items-center">
            <Users className="h-5 w-5 mr-2 text-[#2962ff]" />
            <span>Our Philosophy</span>
          </h2>
          <ul className="space-y-4 text-sm text-[#d1d4dc]">
            <li className="flex items-start space-x-3">
              <CheckCircle className="h-5 w-5 text-[#089981] shrink-0 mt-0.5" />
              <span><strong>100% Client Ownership</strong>: We hand over all raw source code. No licenses.</span>
            </li>
            <li className="flex items-start space-x-3">
              <CheckCircle className="h-5 w-5 text-[#089981] shrink-0 mt-0.5" />
              <span><strong>Execution Safety First</strong>: We mandate automatic daily caps, stop losses, and panic buttons.</span>
            </li>
            <li className="flex items-start space-x-3">
              <CheckCircle className="h-5 w-5 text-[#089981] shrink-0 mt-0.5" />
              <span><strong>Data Privacy Protection</strong>: We never lease, trade, or share your proprietary strategy models.</span>
            </li>
          </ul>
        </div>
      </div>

      {/* 2. Process Pipeline Timeline */}
      <section id="development-pipeline-section" className="space-y-12">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <h2 className="text-xs font-mono font-bold tracking-wider text-[#089981] uppercase">Workflow</h2>
          <p className="text-3xl font-extrabold text-white">Our 4-Step Development Pipeline</p>
          <div className="h-1 w-16 bg-[#089981] mx-auto rounded-full"></div>
          <p className="text-[#787b86] text-sm">
            We follow a structured engineering lifecycle to translate raw requirements into robust live scripts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-8">
          {steps.map((item, index) => (
            <div 
              key={index}
              id={`pipeline-step-${item.step}`}
              className="bg-[#131722]/60 border border-[#2a2e39] rounded-2xl p-6 relative flex flex-col justify-between hover:border-[#089981]/50 transition-all duration-300"
            >
              {/* Step number watermark */}
              <div className="absolute top-4 right-4 text-3xl font-black text-[#2a2e39]/50 font-mono tracking-tighter">
                {item.step}
              </div>

              <div className="space-y-4">
                <div className="w-11 h-11 rounded-xl bg-[#0b0e14] border border-[#2a2e39] flex items-center justify-center">
                  {item.icon}
                </div>
                <h3 className="text-base font-extrabold text-white tracking-tight">{item.title}</h3>
                <p className="text-xs text-[#787b86] leading-relaxed">{item.description}</p>
              </div>

              <div className="pt-6 border-t border-[#2a2e39]/30 mt-6 flex justify-between items-center text-[10px] font-mono uppercase tracking-widest">
                <span className="text-[#787b86]">Target:</span>
                <span className="text-white font-bold">{item.timeframe}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Call to Action Banner */}
      <div className="bg-gradient-to-r from-[#131722] to-[#0b0e14] border border-[#2a2e39] p-8 md:p-12 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-[#2962ff] text-xs font-mono font-bold uppercase tracking-wider">
            <Code2 className="h-4.5 w-4.5" />
            <span>Quantitative Infrastructure coding</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-white leading-tight">
            Ready to convert your strategy into clean code?
          </h2>
          <p className="text-sm text-[#787b86] max-w-2xl leading-relaxed">
            Reach out for a quick project review under NDA. We analyze manual rules and suggest broker API integrations.
          </p>
        </div>
        <div className="shrink-0 w-full md:w-auto">
          <Link
            to="/contact"
            className="w-full md:w-auto text-center block bg-[#2962ff] hover:bg-[#1e4bd8] text-white font-bold py-3.5 px-8 rounded-xl transition-all shadow-[0_0_15px_rgba(41,98,255,0.3)] text-sm flex items-center justify-center space-x-2"
          >
            <span>Consult Developers</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

    </div>
  );
};

export default About;
