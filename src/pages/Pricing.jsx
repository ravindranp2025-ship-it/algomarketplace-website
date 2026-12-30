import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Check,
  X,
  ArrowRight,
  MessageSquare,
  Layers,
  Cpu,
  Terminal,
  Smartphone,
  Info,
  ShieldCheck,
  HelpCircle
} from 'lucide-react';

const WHATSAPP_NUMBER = '919686928568';

const getWhatsAppUrl = (packageName, priceLabel) => {
  const message = `Hello AlgoMarketplace, I would like to book a FREE consultation for *${packageName}* (${priceLabel}). Please share the next steps.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

const Pricing = () => {
  // Dynamic SEO title, meta description, and canonical URL without extra dependencies
  useEffect(() => {
    const previousTitle = document.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    const previousDesc = metaDesc ? metaDesc.getAttribute('content') : '';

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    const hadCanonical = Boolean(canonicalLink);
    const previousCanonical = canonicalLink ? canonicalLink.getAttribute('href') : '';

    const ogUrl = document.querySelector('meta[property="og:url"]');
    const previousOgUrl = ogUrl ? ogUrl.getAttribute('content') : '';

    document.title = 'Algo Trading Development Pricing | AlgoMarketplace.in';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Transparent pricing for custom algo trading development in India: Tradetron strategies (₹6,000), MT5 Expert Advisors (₹6,000), Advanced Custom Algo systems (from ₹15,000), and custom Mobile Apps.'
      );
    }

    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', 'https://algomarketplace.in/pricing');

    if (ogUrl) {
      ogUrl.setAttribute('content', 'https://algomarketplace.in/pricing');
    }

    return () => {
      document.title = previousTitle;
      if (metaDesc) metaDesc.setAttribute('content', previousDesc);
      if (ogUrl) ogUrl.setAttribute('content', previousOgUrl);
      if (hadCanonical && canonicalLink) {
        canonicalLink.setAttribute('href', previousCanonical);
      } else if (canonicalLink && canonicalLink.parentNode) {
        canonicalLink.parentNode.removeChild(canonicalLink);
      }
    };
  }, []);

  const packages = [
    {
      id: 'tradetron',
      name: 'Tradetron Strategy Development',
      price: '₹6,000',
      priceNote: 'One-time development fee',
      badge: 'Quick Start',
      highlight: false,
      accent: 'blue',
      icon: <Layers className="h-6 w-6 text-[#2962ff]" />,
      description:
        'Ideal for traders who want to automate straightforward rule-based strategies on Tradetron with clear risk controls.',
      features: [
        'Simple trading strategies',
        'Custom entry and exit conditions',
        'SL, target and trailing SL',
        'Strategy modification possible',
        'No separate custom dashboard'
      ],
      excludedNote: 'No separate custom dashboard included',
      contactService: 'Tradetron Strategy Development',
      whatsappText: 'Tradetron Strategy Development'
    },
    {
      id: 'mt5-ea',
      name: 'MT5 EA Development',
      price: '₹6,000',
      priceNote: 'One-time development fee',
      badge: 'Forex & Crypto',
      highlight: false,
      accent: 'green',
      icon: <Cpu className="h-6 w-6 text-[#089981]" />,
      description:
        'Custom MetaTrader 5 Expert Advisors built for automated forex and crypto execution with configurable inputs.',
      features: [
        'Forex and crypto trading strategies',
        'Custom Expert Advisor development',
        'Automated entry and exit',
        'Editable strategy parameters'
      ],
      excludedNote: null,
      contactService: 'MT4/MT5 Expert Advisor Development',
      whatsappText: 'MT5 EA Development'
    },
    {
      id: 'advanced-custom',
      name: 'Advanced Custom Algo Development',
      price: 'Starting from ₹15,000',
      priceNote: 'Final pricing depends on development workload and complexity',
      badge: 'Most Popular',
      highlight: true,
      accent: 'blue',
      icon: <Terminal className="h-6 w-6 text-[#2962ff]" />,
      description:
        'End-to-end tailored trading software with interactive monitoring, broker API execution, and built-in risk controls.',
      features: [
        'Fully customised trading software',
        'Advanced interactive dashboard',
        'Strategy parameter modification without coding',
        'Broker API integration',
        'Real-time P&L monitoring',
        'Orderbook and tradebook',
        'Risk management controls',
        'Final pricing depends on development workload and complexity'
      ],
      excludedNote: 'Mobile app development is quoted separately',
      contactService: 'Custom Algo Strategy Development',
      whatsappText: 'Advanced Custom Algo Development'
    },
    {
      id: 'mobile-app',
      name: 'Mobile App Development',
      price: 'Separate Quotation',
      priceNote: 'Scoped based on platform & features',
      badge: 'Custom Quote',
      highlight: false,
      accent: 'green',
      icon: <Smartphone className="h-6 w-6 text-[#089981]" />,
      description:
        'Dedicated mobile applications for Android and iOS tailored to your trading workflow and monitoring needs.',
      features: [
        'Android and iOS requirements',
        'Custom mobile application features',
        'Mobile app development is not included in the ₹15,000 package'
      ],
      excludedNote: null,
      contactService: 'Custom Algo Strategy Development',
      whatsappText: 'Mobile App Development'
    }
  ];

  const comparisonRows = [
    {
      feature: 'Pricing',
      tradetron: '₹6,000',
      mt5: '₹6,000',
      advanced: 'From ₹15,000*',
      mobile: 'Separate Quotation'
    },
    {
      feature: 'Target Platform / Market',
      tradetron: 'Tradetron',
      mt5: 'MT5 (Forex & Crypto)',
      advanced: 'Custom Web / Python / API',
      mobile: 'Android & iOS'
    },
    {
      feature: 'Custom Entry & Exit Conditions',
      tradetron: true,
      mt5: true,
      advanced: true,
      mobile: 'Custom Scope'
    },
    {
      feature: 'SL, Target & Trailing SL',
      tradetron: true,
      mt5: true,
      advanced: true,
      mobile: 'Custom Scope'
    },
    {
      feature: 'Editable Parameters / Modifications',
      tradetron: 'Possible',
      mt5: true,
      advanced: 'Without Coding (UI)',
      mobile: 'Custom Scope'
    },
    {
      feature: 'Broker API Integration',
      tradetron: 'Via Tradetron',
      mt5: 'Via MT5 Terminal',
      advanced: true,
      mobile: 'Custom Scope'
    },
    {
      feature: 'Interactive Custom Dashboard',
      tradetron: false,
      mt5: false,
      advanced: true,
      mobile: 'Mobile UI'
    },
    {
      feature: 'Real-time P&L Monitoring',
      tradetron: false,
      mt5: false,
      advanced: true,
      mobile: 'Custom Scope'
    },
    {
      feature: 'Orderbook & Tradebook',
      tradetron: false,
      mt5: false,
      advanced: true,
      mobile: 'Custom Scope'
    },
    {
      feature: 'Risk Management Controls',
      tradetron: 'Basic SL / TSL',
      mt5: 'EA Parameters',
      advanced: true,
      mobile: 'Custom Scope'
    },
    {
      feature: 'Android & iOS Mobile App',
      tradetron: false,
      mt5: false,
      advanced: false,
      mobile: true
    }
  ];

  const renderCell = (value) => {
    if (value === true) {
      return (
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#089981]/15 text-[#089981]">
          <Check className="h-4 w-4" />
        </span>
      );
    }
    if (value === false) {
      return (
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#f23645]/10 text-[#f23645]/80">
          <X className="h-4 w-4" />
        </span>
      );
    }
    return <span className="text-xs sm:text-sm text-[#d1d4dc] font-medium">{value}</span>;
  };

  return (
    <div id="pricing-page-container" className="pb-24 space-y-20">
      {/* Header Section */}
      <section className="relative pt-12 md:pt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-56 rounded-full bg-[#2962ff]/10 blur-[120px] pointer-events-none" />

        <div className="relative z-10 space-y-5 max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-2 bg-[#1e222d] border border-[#2a2e39] py-1.5 px-3.5 rounded-full text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-[#089981] live-pulse" />
            <span className="text-white font-medium">Transparent Development Pricing</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white leading-tight font-sans">
            Simple, Clear{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2962ff] to-[#089981]">
              Algo Development Pricing
            </span>
          </h1>

          <p className="text-[#787b86] text-base sm:text-lg leading-relaxed">
            Choose the right development package for your trading automation needs — from focused Tradetron and MT5 Expert Advisors to fully customised software with interactive dashboards.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={getWhatsAppUrl('Custom Algo Trading Development', 'Free Consultation')}
              target="_blank"
              rel="noopener noreferrer"
              id="pricing-hero-consultation-btn"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#2962ff] hover:bg-[#1e4bd8] text-white font-bold transition-all duration-300 shadow-[0_0_20px_rgba(41,98,255,0.4)] flex items-center justify-center space-x-2 cta-pulse"
            >
              <MessageSquare className="h-4.5 w-4.5" />
              <span>Book FREE Consultation Now</span>
            </a>
            <Link
              to="/contact"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#131722] hover:bg-[#1e222d] text-white font-semibold border border-[#2a2e39] transition-colors flex items-center justify-center space-x-2"
            >
              <span>Share Strategy Details</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Cards Grid */}
      <section id="pricing-cards-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {packages.map((pkg, idx) => {
            const isHighlighted = pkg.highlight;
            return (
              <motion.div
                key={pkg.id}
                id={`pricing-card-${pkg.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`relative rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 ${
                  isHighlighted
                    ? 'bg-[#131722] border-2 border-[#2962ff] shadow-[0_0_30px_rgba(41,98,255,0.18)]'
                    : 'glass-card'
                }`}
              >
                {/* Badge */}
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center border ${
                        pkg.accent === 'green'
                          ? 'bg-[#089981]/10 border-[#089981]/30'
                          : 'bg-[#2962ff]/10 border-[#2962ff]/30'
                      }`}
                    >
                      {pkg.icon}
                    </div>
                    <span
                      className={`text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                        isHighlighted
                          ? 'bg-[#2962ff]/20 text-white border-[#2962ff]/50'
                          : pkg.accent === 'green'
                          ? 'bg-[#089981]/10 text-[#089981] border-[#089981]/30'
                          : 'bg-[#1e222d] text-[#d1d4dc] border-[#2a2e39]'
                      }`}
                    >
                      {pkg.badge}
                    </span>
                  </div>

                  {/* Title & Price */}
                  <div className="space-y-2">
                    <h2 className="text-xl font-bold text-white leading-snug">{pkg.name}</h2>
                    <div className="pt-1">
                      <div className="text-2xl sm:text-[26px] font-black text-white font-sans tracking-tight">
                        {pkg.price}
                      </div>
                      <p className="text-xs text-[#787b86] mt-1 leading-relaxed">
                        {pkg.priceNote}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-[#787b86] leading-relaxed border-b border-[#2a2e39]/70 pb-4">
                    {pkg.description}
                  </p>

                  {/* Feature List */}
                  <ul className="space-y-3">
                    {pkg.features.map((feature, fIdx) => {
                      const isNegative =
                        feature.toLowerCase().startsWith('no ') ||
                        feature.toLowerCase().includes('not included');
                      return (
                        <li key={fIdx} className="flex items-start space-x-2.5 text-sm">
                          {isNegative ? (
                            <Info className="h-4 w-4 text-[#787b86] shrink-0 mt-0.5" />
                          ) : (
                            <Check
                              className={`h-4 w-4 shrink-0 mt-0.5 ${
                                pkg.accent === 'green' ? 'text-[#089981]' : 'text-[#2962ff]'
                              }`}
                            />
                          )}
                          <span
                            className={`text-xs sm:text-[13px] leading-relaxed ${
                              isNegative ? 'text-[#787b86]' : 'text-[#d1d4dc]'
                            }`}
                          >
                            {feature}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {/* Card CTAs */}
                <div className="pt-7 mt-6 border-t border-[#2a2e39]/60 space-y-2.5">
                  <a
                    href={getWhatsAppUrl(pkg.whatsappText, pkg.price)}
                    target="_blank"
                    rel="noopener noreferrer"
                    id={`pricing-whatsapp-btn-${pkg.id}`}
                    className={`w-full py-3 px-4 rounded-xl text-sm font-bold flex items-center justify-center space-x-2 transition-all duration-300 ${
                      isHighlighted
                        ? 'bg-[#2962ff] hover:bg-[#1e4bd8] text-white shadow-[0_0_18px_rgba(41,98,255,0.35)]'
                        : 'bg-[#089981] hover:bg-[#067a67] text-white shadow-[0_0_15px_rgba(8,153,129,0.25)]'
                    }`}
                  >
                    <MessageSquare className="h-4 w-4 shrink-0" />
                    <span>Book FREE Consultation Now</span>
                  </a>
                  <Link
                    to={`/contact?service=${encodeURIComponent(pkg.contactService)}`}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#0b0e14]/70 hover:bg-[#1e222d] border border-[#2a2e39] text-xs font-semibold text-[#d1d4dc] hover:text-white flex items-center justify-center space-x-1.5 transition-colors"
                  >
                    <span>Send Requirements Form</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Package Comparison Table */}
      <section id="pricing-comparison-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-10">
          <h2 className="text-xs font-mono font-bold tracking-wider text-[#2962ff] uppercase">
            Side-by-Side Overview
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white">
            Compare Development Packages
          </p>
          <div className="h-1 w-16 bg-[#2962ff] mx-auto rounded-full" />
        </div>

        <div className="bg-[#131722] border border-[#2a2e39] rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.35)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="bg-[#0b0e14] border-b border-[#2a2e39]">
                  <th className="py-4 px-5 text-xs font-mono uppercase tracking-wider text-[#787b86]">
                    Feature / Deliverable
                  </th>
                  <th className="py-4 px-4 text-center text-sm font-bold text-white">
                    Tradetron Strategy
                    <div className="text-xs font-mono font-normal text-[#089981] mt-0.5">₹6,000</div>
                  </th>
                  <th className="py-4 px-4 text-center text-sm font-bold text-white">
                    MT5 EA
                    <div className="text-xs font-mono font-normal text-[#089981] mt-0.5">₹6,000</div>
                  </th>
                  <th className="py-4 px-4 text-center text-sm font-bold text-white bg-[#2962ff]/10 border-x border-[#2962ff]/30">
                    Advanced Custom Algo
                    <div className="text-xs font-mono font-normal text-[#2962ff] mt-0.5">
                      From ₹15,000
                    </div>
                  </th>
                  <th className="py-4 px-4 text-center text-sm font-bold text-white">
                    Mobile App
                    <div className="text-xs font-mono font-normal text-[#787b86] mt-0.5">
                      Custom Quote
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2a2e39]/60">
                {comparisonRows.map((row, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-[#1e222d]/40 transition-colors"
                  >
                    <td className="py-3.5 px-5 text-xs sm:text-sm font-medium text-[#d1d4dc]">
                      {row.feature}
                    </td>
                    <td className="py-3.5 px-4 text-center">{renderCell(row.tradetron)}</td>
                    <td className="py-3.5 px-4 text-center">{renderCell(row.mt5)}</td>
                    <td className="py-3.5 px-4 text-center bg-[#2962ff]/5 border-x border-[#2962ff]/20">
                      {renderCell(row.advanced)}
                    </td>
                    <td className="py-3.5 px-4 text-center">{renderCell(row.mobile)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3 bg-[#0b0e14]/70 border-t border-[#2a2e39]/60 text-[11px] text-[#787b86]">
            * Final pricing for Advanced Custom Algo Development depends on development workload and complexity. Mobile app development is not included in the ₹15,000 package.
          </div>
        </div>
      </section>

      {/* Important Billing & Scope Note + Risk Notice */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="bg-[#131722] border border-[#2a2e39] rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-5">
          <div className="w-11 h-11 rounded-xl bg-[#2962ff]/10 border border-[#2962ff]/30 flex items-center justify-center shrink-0">
            <Info className="h-5.5 w-5.5 text-[#2962ff]" />
          </div>
          <div className="space-y-2">
            <h2 className="text-lg font-bold text-white">Additional Charges & Third-Party Costs</h2>
            <p className="text-sm text-[#787b86] leading-relaxed">
              Please note that <strong className="text-[#d1d4dc]">third-party subscriptions, broker API charges, VPS hosting, and additional modifications may be charged separately</strong>. All development fees are scoped transparently before work begins.
            </p>
            <p className="text-xs text-[#787b86] leading-relaxed flex items-start space-x-1.5 pt-1">
              <ShieldCheck className="h-4 w-4 text-[#089981] shrink-0 mt-0.5" />
              <span>
                AlgoMarketplace.in provides custom software development only based on your strategy rules. Trading involves financial risk, and we do not make any claims of guaranteed profits or returns.
              </span>
            </p>
          </div>
        </div>

        {/* Bottom Consultation Banner */}
        <div className="bg-gradient-to-r from-[#131722] via-[#1e222d] to-[#131722] border border-[#2962ff]/40 rounded-2xl p-8 md:p-10 text-center space-y-5 relative overflow-hidden">
          <div className="inline-flex items-center space-x-2 text-xs font-mono text-[#089981] uppercase tracking-wider">
            <HelpCircle className="h-4 w-4" />
            <span>Not sure which package fits your strategy?</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Discuss Your Strategy With Our Developers
          </h2>
          <p className="text-sm text-[#787b86] max-w-2xl mx-auto leading-relaxed">
            Book a free consultation on WhatsApp (<strong className="text-white">+91 96869 28568</strong>) to review your entry/exit logic, broker compatibility, timeline, and exact quotation.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href={getWhatsAppUrl('Custom Algo Trading Development', 'Free Consultation')}
              target="_blank"
              rel="noopener noreferrer"
              id="pricing-bottom-consultation-btn"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#089981] hover:bg-[#067a67] text-white font-bold transition-all duration-300 shadow-[0_0_20px_rgba(8,153,129,0.35)] flex items-center justify-center space-x-2"
            >
              <MessageSquare className="h-4.5 w-4.5" />
              <span>Book FREE Consultation Now</span>
            </a>
            <Link
              to="/contact"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#0b0e14] hover:bg-[#131722] text-white font-semibold border border-[#2a2e39] transition-colors flex items-center justify-center space-x-2"
            >
              <span>Go to Contact Page</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
