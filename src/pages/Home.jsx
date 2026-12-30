import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Shield, 
  Cpu, 
  Terminal, 
  Zap, 
  Clock, 
  Code, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight,
  Database,
  Lock,
  Layers
} from 'lucide-react';
import ChartWidget from '../components/ChartWidget';

const Home = () => {
  // FAQ state
  const [activeFaq, setActiveFaq] = useState(null);

  const faqs = [
    {
      question: "Which brokers and platforms do your algorithms support?",
      answer: "We build broker-agnostic systems. Our integrations work with major Indian brokers (Zerodha, AngelOne, Fyers, Dhan, AliceBlue, IIFL) using OpenAlgo, and global platforms (Interactive Brokers, Binance) as well as MT4/MT5 platforms."
    },
    {
      question: "Do I get full ownership of the source code?",
      answer: "Yes, absolutely. We hand over 100% of the proprietary source code upon project completion. There are no licensing lock-ins, recurring code fees, or hidden charges."
    },
    {
      question: "How do you connect TradingView alerts to live execution?",
      answer: "We write customized Pine Script strategies on TradingView. When an alert condition triggers, TradingView sends a secure webhook payload to a dedicated cloud server we deploy for you. The execution engine receives it and submits the order to your broker API in under 50 milliseconds."
    },
    {
      question: "How is the automated system hosted and maintained?",
      answer: "We set up lightweight, low-latency Virtual Private Servers (VPS) on cloud platforms like AWS, DigitalOcean, or Contabo. We configure auto-restart services, telemetry alerts, and logging systems to ensure 99.9% execution uptime."
    },
    {
      question: "Can we run backtesting and paper trading first?",
      answer: "We mandate strict validation. Every strategy undergoes historical backtesting (up to 5+ years of tick-by-tick data) to analyze drawdown and Sharpe ratio. We then deploy it on paper-trading (simulated broker environment) for a minimum of 2 weeks to verify live slippage before committing actual capital."
    }
  ];

  const features = [
    {
      icon: <Terminal className="h-6 w-6 text-[#2962ff]" />,
      title: "Clean Codebase & Speed",
      description: "Optimized Python and Pine Script code utilizing vectorized analysis to minimize execution latency and slippage."
    },
    {
      icon: <Lock className="h-6 w-6 text-[#089981]" />,
      title: "IP Protection & Privacy",
      description: "Your proprietary logic is fully secured. We sign strict Non-Disclosure Agreements (NDAs) to protect your intellectual trading edge."
    },
    {
      icon: <Database className="h-6 w-6 text-[#2962ff]" />,
      title: "Historical Backtesting",
      description: "Validate your ideas with high-resolution historical data across multi-timeframe structures before live trading."
    },
    {
      icon: <Layers className="h-6 w-6 text-[#089981]" />,
      title: "Broker API Bridging",
      description: "Direct integrations with OpenAlgo, Interactive Brokers, and MQL Expert Advisors for swift order execution."
    },
    {
      icon: <Shield className="h-6 w-6 text-[#2962ff]" />,
      title: "Advanced Risk Management",
      description: "Built-in controls for max daily loss limits, trailing stop losses, position sizing limits, and automatic circuit breakers."
    },
    {
      icon: <Zap className="h-6 w-6 text-[#089981]" />,
      title: "VPS System Provisioning",
      description: "End-to-end cloud server configuration with telemetry tracking and telegram notification bots for trade alerts."
    }
  ];

  const stats = [
    { label: "Developed Systems", value: "340+" },
    { label: "Broker API Integrations", value: "18+" },
    { label: "Execution Latency", value: "< 50ms" },
    { label: "Client Retention Rate", value: "94.8%" }
  ];

  return (
    <div id="home-page-container" className="space-y-24 pb-20">
      {/* 1. Hero Section */}
      <section id="hero-section" className="relative pt-12 md:pt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Glow Background elements */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-[#2962ff]/10 blur-[120px] pointer-events-none"></div>
        <div className="absolute top-1/2 right-1/4 translate-x-1/2 translate-y-1/2 w-80 h-80 rounded-full bg-[#089981]/8 blur-[140px] pointer-events-none"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 bg-[#1e222d] border border-[#2a2e39] py-1.5 px-3 rounded-full text-xs font-mono">
              <span className="w-2.5 h-2.5 rounded-full bg-[#089981] live-pulse"></span>
              <span className="text-white font-medium">Next-Gen Algo Trading Code</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight font-sans">
              Automate Your Trading. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2962ff] to-[#089981]">
                Scale Your Edge.
              </span>
            </h1>

            <p className="text-[#787b86] text-base sm:text-lg max-w-2xl leading-relaxed">
              We build professional, custom algorithmic trading software and API execution bridges for retail traders, proprietary desks, and investors. From Pine Script to high-performance Python engines.
            </p>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
              <Link
                to="/contact"
                id="hero-primary-cta"
                className="px-7 py-3.5 rounded-xl bg-[#2962ff] hover:bg-[#1e4bd8] text-white font-bold transition-all duration-300 shadow-[0_0_20px_rgba(41,98,255,0.4)] text-center flex items-center justify-center space-x-2 cta-pulse"
              >
                <span>Request Free Consultation</span>
                <ArrowRight className="h-4.5 w-4.5" />
              </Link>
              <Link
                to="/pricing"
                id="hero-pricing-cta"
                className="px-7 py-3.5 rounded-xl bg-[#089981] hover:bg-[#067a67] text-white font-bold transition-all duration-300 shadow-[0_0_16px_rgba(8,153,129,0.25)] text-center flex items-center justify-center"
              >
                View Pricing
              </Link>
              <Link
                to="/portfolio"
                id="hero-secondary-cta"
                className="px-7 py-3.5 rounded-xl bg-[#131722] hover:bg-[#1e222d] text-white font-bold transition-all border border-[#2a2e39] text-center"
              >
                View Built Algos
              </Link>
            </div>

            {/* Badges/Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-[#2a2e39]/50 font-mono">
              {stats.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-2xl font-bold text-white font-sans">{stat.value}</div>
                  <div className="text-[11px] text-[#787b86] uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Right - Candlestick chart simulation */}
          <div className="lg:col-span-5 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <ChartWidget />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Short Service Summary Section */}
      <section id="services-intro-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-xs font-mono font-bold tracking-wider text-[#2962ff] uppercase">Core Services</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white">What We Develop</p>
          <div className="h-1 w-16 bg-[#2962ff] mx-auto rounded-full"></div>
          <p className="text-[#787b86] max-w-2xl mx-auto text-sm">
            Professional code execution models custom-tailored to support popular brokers, scripting engines, and platforms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: "Python Algo Trading Development",
              desc: "Deploy highly customized setups. We code logic utilizing libraries like Pandas, NumPy, and TA-Lib with direct web sockets connectivity for Indian & global brokers.",
              link: "/services"
            },
            {
              title: "TradingView Pine Script Development",
              desc: "Turn manual charting strategies into functional scripts. We write custom indicators, alerts, alerts-to-webhook structures, and multi-indicator scanners.",
              link: "/services"
            },
            {
              title: "MT4/MT5 Expert Advisor Development",
              desc: "Automated forex, indices, and commodity execution coded in MQL4 or MQL5. Built with rigid capital allocation parameters and high-resolution testing.",
              link: "/services"
            }
          ].map((item, idx) => (
            <div key={idx} className="glass-card p-6 rounded-2xl flex flex-col justify-between transition-all duration-300 group">
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-lg bg-[#2962ff]/10 flex items-center justify-center border border-[#2962ff]/20">
                  <Code className="h-5.5 w-5.5 text-[#2962ff]" />
                </div>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-sm text-[#787b86] leading-relaxed">{item.desc}</p>
              </div>
              <div className="pt-6">
                <Link to={item.link} className="inline-flex items-center text-xs font-bold text-[#2962ff] group-hover:text-white transition-colors">
                  <span>Learn more</span>
                  <ArrowRight className="h-3 w-3 ml-1 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Why Choose Us Section */}
      <section id="why-choose-us-section" className="bg-[#131722] border-y border-[#2a2e39] py-20 relative">
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#0b0e14]/50 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-xs font-mono font-bold tracking-wider text-[#089981] uppercase">Engineering Edge</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-white">Why Choose AlgoMarketplace.in?</p>
            <div className="h-1 w-16 bg-[#089981] mx-auto rounded-full"></div>
            <p className="text-[#787b86] max-w-2xl mx-auto text-sm">
              We operate strictly as financial software engineers. We prioritize execution safety, capital security, and robust code.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-[#0b0e14]/60 border border-[#2a2e39]/80 p-6 rounded-2xl flex items-start space-x-4 hover:border-[#089981]/40 transition-colors duration-300">
                <div className="bg-[#131722] border border-[#2a2e39] p-3 rounded-xl shrink-0">
                  {feature.icon}
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-white">{feature.title}</h3>
                  <p className="text-xs text-[#787b86] leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Accordion FAQ Section */}
      <section id="faq" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-xs font-mono font-bold tracking-wider text-[#2962ff] uppercase">Support</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white">Frequently Asked Questions</p>
          <div className="h-1 w-16 bg-[#2962ff] mx-auto rounded-full"></div>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isActive = activeFaq === idx;
            return (
              <div 
                key={idx} 
                className="bg-[#131722]/80 border border-[#2a2e39] rounded-xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setActiveFaq(isActive ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-semibold text-white hover:bg-[#1e222d]/60 transition-colors"
                >
                  <span className="pr-4">{faq.question}</span>
                  {isActive ? (
                    <ChevronUp className="h-5 w-5 text-[#2962ff] shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-[#787b86] shrink-0" />
                  )}
                </button>
                
                {/* Accordion Expansion animation */}
                <div 
                  className={`overflow-hidden transition-all duration-300 ${
                    isActive ? 'max-h-[300px] border-t border-[#2a2e39]/50' : 'max-h-0'
                  }`}
                >
                  <p className="p-5 text-sm text-[#787b86] leading-relaxed bg-[#0b0e14]/40">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default Home;
