import { useState, useSyncExternalStore } from 'react';
import { trackWhatsApp } from '../tracking';
import { useLocation } from 'react-router-dom';
import { 
  Mail, 
  MessageSquare, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  FileLock2, 
  Clock
} from 'lucide-react';

const subscribe = () => () => {};
const services = ['Python Algo Trading Development', 'Tradetron Strategy Development', 'TradingView Pine Script Development', 'MT4/MT5 Expert Advisor Development', 'OpenAlgo Integration', 'Custom Algo Strategy Development', 'Mobile App Development'];

const Contact = () => {
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const location = useLocation();

  const selected = new URLSearchParams(location.search).get('service');
  const [formData, setFormData] = useState({
    serviceType: '',
    broker: '',
    message: ''
  });

  const service = formData.serviceType || (ready && services.includes(selected) ? selected : services[0]);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic Validation
    if (!formData.message.trim()) {
      setErrorMsg("Please explain your project requirements.");
      return;
    }

    // Package WhatsApp text
    const text = [
      '*New Algo Scoping Request*',
      `*Service:* ${service}`,
      formData.broker.trim() && `*Broker:* ${formData.broker.trim()}`,
      `*Project overview:* ${formData.message.trim()}`
    ].filter(Boolean).join('\n');

    const encodedText = encodeURIComponent(text);
    const targetUrl = `https://wa.me/919686928568?text=${encodedText}`;

    trackWhatsApp('contact_form');
    window.location.assign(targetUrl);
  };

  const whatsappUrl = "https://wa.me/919686928568?text=Hello%20AlgoMarketplace,%20I'm%20interested%20in%20custom%20algo%20development%20services.";

  return (
    <div id="contact-page-container" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">

      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <p className="text-xs font-mono font-bold tracking-wider text-[#2962ff] uppercase">Inquiries</p>
        <h1 className="text-4xl font-extrabold text-white sm:text-5xl">Contact an Algo Trading Developer</h1>
        <div className="h-1 w-20 bg-[#2962ff] mx-auto rounded-full"></div>
        <p className="text-[#787b86] text-base leading-relaxed">
          This form prepares a WhatsApp draft. Review it and press Send in WhatsApp to contact us. You can also email us directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch pt-8">

        {/* Contact Form Section */}
        <div className="lg:col-span-7 bg-[#131722] border border-[#2a2e39] rounded-2xl p-6 md:p-8 relative">

            <form onSubmit={handleSubmit} id="contact-form" className="space-y-6">

              {/* NDA Security Banner */}
              <div className="bg-[#0b0e14] border border-[#2a2e39] p-4 rounded-xl flex items-start space-x-3 text-xs text-[#787b86]">
                <FileLock2 className="h-5 w-5 text-[#2962ff] shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-semibold">Before continuing</span> Continuing transfers your entries to WhatsApp in a link before you press Send. Keep credentials, account information and proprietary trading rules out of the brief. An NDA is available by mutual agreement.
                </div>
              </div>

              {/* Validation alert block */}
              {errorMsg && (
                <div role="alert" id="form-validation-error" className="bg-[#f23645]/10 border border-[#f23645]/30 p-3 rounded-lg flex items-center space-x-2 text-xs text-[#f23645] font-mono">
                  <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="serviceType" className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#787b86]">Target Service *</label>
                  <select
                    id="serviceType"
                    name="serviceType"
                    value={service}
                    onChange={handleChange}
                    className="w-full bg-[#0b0e14] border border-[#2a2e39] focus:border-[#2962ff] focus:ring-1 focus:ring-[#2962ff] text-sm text-white rounded-xl py-3 px-4 outline-none transition-all"
                  >
                    {services.map(item => <option key={item}>{item}</option>)}
                  </select>
                </div>
                {/* Targeted Broker */}
                <div className="space-y-2">
                  <label htmlFor="broker" className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#787b86]">Broker Connection (Optional)</label>
                  <input
                    type="text"
                    id="broker"
                    name="broker"
                    value={formData.broker}
                    onChange={handleChange}
                    placeholder="e.g. Zerodha, Fyers, AngelOne, Interactive Brokers, MT5"
                    className="w-full bg-[#0b0e14] border border-[#2a2e39] focus:border-[#2962ff] focus:ring-1 focus:ring-[#2962ff] text-sm text-white rounded-xl py-3 px-4 outline-none transition-all placeholder-[#787b86]"
                  />
                </div>
              </div>

              {/* Project description textarea */}
              <div className="space-y-2">
                <label htmlFor="message" className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#787b86]">Project overview *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  maxLength={1000} placeholder="Platform, market, screens and testing needs"
                  className="w-full bg-[#0b0e14] border border-[#2a2e39] focus:border-[#2962ff] focus:ring-1 focus:ring-[#2962ff] text-sm text-white rounded-xl py-3 px-4 outline-none transition-all placeholder-[#787b86] resize-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                id="submit-form-btn" disabled={!ready}

                className="w-full flex items-center justify-center py-4 px-6 rounded-xl bg-[#2962ff] text-white hover:bg-[#1e4bd8] text-sm font-bold transition-all shadow-[0_0_15px_rgba(41,98,255,0.2)] hover:shadow-[0_0_20px_rgba(41,98,255,0.4)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <Send className="h-4 w-4 mr-2" /> Review and send on WhatsApp
              </button>
            </form>

        </div>

        {/* Alternative Support & Details */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-8">

          {/* Quick Contacts details */}
          <div className="bg-[#131722] border border-[#2a2e39] p-6 md:p-8 rounded-2xl space-y-6">
            <h2 className="text-xl font-bold text-white">Alternative Contact Options</h2>
            <p className="text-xs text-[#787b86] leading-relaxed">
              Prefer direct chat? Connect directly with our development leads for faster responses.
            </p>

            <div className="space-y-4">
              {/* WhatsApp direct link card */}
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start space-x-4 bg-[#0b0e14] border border-[#2a2e39] hover:border-[#089981]/50 p-4 rounded-xl transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#089981]/15 text-[#089981] flex items-center justify-center shrink-0">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white group-hover:text-[#089981] transition-colors">Direct WhatsApp Chat</h3>
                  <p className="text-sm font-semibold text-[#089981] mt-0.5">+91 96869 28568</p>
                  <p className="text-xs text-[#787b86] mt-1 leading-relaxed">Open WhatsApp to discuss your project.</p>
                </div>
              </a>

              {/* Email card */}
              <a 
                href="mailto:dev@algomarketplace.in"
                className="flex items-start space-x-4 bg-[#0b0e14] border border-[#2a2e39] hover:border-[#2962ff]/50 p-4 rounded-xl transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#2962ff]/15 text-[#2962ff] flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white group-hover:text-[#2962ff] transition-colors">Developer Lead Email</h3>
                  <p className="text-xs text-[#787b86] mt-1 leading-relaxed">dev@algomarketplace.in</p>
                </div>
              </a>
            </div>
          </div>

          {/* SLA Response Hours info card */}
          <div className="bg-[#131722]/60 border border-[#2a2e39] p-6 md:p-8 rounded-2xl space-y-4 flex flex-col justify-between">
            <div className="flex items-center space-x-2 text-white font-semibold text-sm">
              <Clock className="h-4.5 w-4.5 text-[#2962ff]" />
              <span>Contact hours</span>
            </div>
            <ul className="text-xs text-[#787b86] leading-relaxed space-y-2 font-mono">
              <li className="flex justify-between">
                <span>Trading Days (Mon - Fri):</span>
                <span className="text-white">9:00 AM - 6:30 PM IST</span>
              </li>
              <li className="flex justify-between">
                <span>Off-Market Hours / Sat:</span>
                <span className="text-white">10:00 AM - 4:00 PM IST</span>
              </li>
              <li className="flex justify-between">
                <span>Sundays:</span>
                <span className="text-white">Emergency Support Only</span>
              </li>
            </ul>

            <div className="border-t border-[#2a2e39]/50 pt-4 text-xs text-[#787b86] flex items-center space-x-2">
              <CheckCircle2 className="h-4 w-4 text-[#089981] shrink-0" />
              <span>Ask about VPS monitoring options.</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Contact;
