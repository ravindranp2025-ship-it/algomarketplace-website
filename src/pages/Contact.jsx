import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Mail, 
  MessageSquare, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  FileLock2, 
  ShieldAlert,
  Loader2,
  Clock
} from 'lucide-react';

const Contact = () => {
  const location = useLocation();

  // Form Fields State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: 'Python Algo Trading Development',
    broker: '',
    message: ''
  });

  // Load pre-selected service from URL query param if present
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const serviceParam = params.get('service');
    if (serviceParam) {
      setFormData(prev => ({ ...prev, serviceType: serviceParam }));
    }
  }, [location]);

  // Form Status States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic Validation
    if (!formData.name.trim()) {
      setErrorMsg("Please provide your name.");
      return;
    }
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      setErrorMsg("Please provide a valid email address.");
      return;
    }
    if (!formData.phone.trim()) {
      setErrorMsg("Please provide your phone/WhatsApp number.");
      return;
    }
    if (!formData.message.trim()) {
      setErrorMsg("Please explain your trading strategy rules or requirements.");
      return;
    }

    // Submit Simulation & WhatsApp Redirect
    setIsSubmitting(true);
    setErrorMsg('');

    // Package WhatsApp text
    const text = `*New Algo Scoping Request*
-----------------------------
*Name:* ${formData.name}
*Email:* ${formData.email}
*WhatsApp:* ${formData.phone}
*Service:* ${formData.serviceType}
*Broker:* ${formData.broker || 'None'}

*Strategy Rules:*
${formData.message}`;

    const encodedText = encodeURIComponent(text);
    const targetUrl = `https://wa.me/919686928568?text=${encodedText}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      window.open(targetUrl, '_blank');
      setFormData({
        name: '',
        email: '',
        phone: '',
        serviceType: 'Python Algo Trading Development',
        broker: '',
        message: ''
      });
    }, 1200);
  };

  const whatsappUrl = "https://wa.me/919686928568?text=Hello%20AlgoMarketplace,%20I'm%20interested%20in%20custom%20algo%20development%20services.";

  return (
    <div id="contact-page-container" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-xs font-mono font-bold tracking-wider text-[#2962ff] uppercase">Inquiries</h1>
        <p className="text-4xl font-extrabold text-white sm:text-5xl">Connect With Developers</p>
        <div className="h-1 w-20 bg-[#2962ff] mx-auto rounded-full"></div>
        <p className="text-[#787b86] text-base leading-relaxed">
          Submit your algo concept securely. We will analyze your inputs and set up a call under mutual NDA to review logic mapping.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch pt-8">
        
        {/* Contact Form Section */}
        <div className="lg:col-span-7 bg-[#131722] border border-[#2a2e39] rounded-2xl p-6 md:p-8 relative">
          
          {isSuccess ? (
            /* Success Response State */
            <div id="form-success-overlay" className="py-12 text-center space-y-6 flex flex-col items-center justify-center h-full">
              <div className="w-16 h-16 rounded-full bg-[#089981]/10 flex items-center justify-center border border-[#089981]/30">
                <CheckCircle2 className="h-10 w-10 text-[#089981] animate-bounce" />
              </div>
              <h2 className="text-2xl font-bold text-white font-sans">Details Submitted Securely!</h2>
              <p className="text-[#787b86] text-sm max-w-md leading-relaxed mx-auto">
                Thank you for reaching out. We have logged your request and will follow up via email/phone within 24 hours to schedule a code scoping call.
              </p>
              <button 
                onClick={() => setIsSuccess(false)}
                className="px-6 py-2.5 rounded-lg bg-[#2962ff] text-white text-xs font-bold hover:bg-[#1e4bd8] transition-colors"
              >
                Submit another request
              </button>
            </div>
          ) : (
            /* Contact Form Input Fields */
            <form onSubmit={handleSubmit} id="contact-form" className="space-y-6">
              
              {/* NDA Security Banner */}
              <div className="bg-[#0b0e14] border border-[#2a2e39] p-4 rounded-xl flex items-start space-x-3 text-xs text-[#787b86]">
                <FileLock2 className="h-5 w-5 text-[#2962ff] shrink-0 mt-0.5" />
                <div>
                  <span className="text-white font-semibold">Protected Scoping:</span> We sign mutual NDAs before reviewing logic code details. Your trading strategy remains strictly confidential.
                </div>
              </div>

              {/* Validation alert block */}
              {errorMsg && (
                <div id="form-validation-error" className="bg-[#f23645]/10 border border-[#f23645]/30 p-3 rounded-lg flex items-center space-x-2 text-xs text-[#f23645] font-mono">
                  <AlertCircle className="h-4.5 w-4.5 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Name & Email Group */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#787b86]">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full bg-[#0b0e14] border border-[#2a2e39] focus:border-[#2962ff] focus:ring-1 focus:ring-[#2962ff] text-sm text-white rounded-xl py-3 px-4 outline-none transition-all placeholder-[#787b86]"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#787b86]">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className="w-full bg-[#0b0e14] border border-[#2a2e39] focus:border-[#2962ff] focus:ring-1 focus:ring-[#2962ff] text-sm text-white rounded-xl py-3 px-4 outline-none transition-all placeholder-[#787b86]"
                  />
                </div>
              </div>

              {/* Phone & Service Type Group */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="phone" className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#787b86]">WhatsApp / Phone *</label>
                  <input
                    type="text"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full bg-[#0b0e14] border border-[#2a2e39] focus:border-[#2962ff] focus:ring-1 focus:ring-[#2962ff] text-sm text-white rounded-xl py-3 px-4 outline-none transition-all placeholder-[#787b86]"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="serviceType" className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#787b86]">Target Service *</label>
                  <select
                    id="serviceType"
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    className="w-full bg-[#0b0e14] border border-[#2a2e39] focus:border-[#2962ff] focus:ring-1 focus:ring-[#2962ff] text-sm text-white rounded-xl py-3 px-4 outline-none transition-all"
                  >
                    <option value="Python Algo Trading Development">Python Algo Trading Development</option>
                    <option value="Tradetron Strategy Development">Tradetron Strategy Development</option>
                    <option value="TradingView Pine Script Development">TradingView Pine Script Development</option>
                    <option value="MT4/MT5 Expert Advisor Development">MT4/MT5 Expert Advisor Development</option>
                    <option value="OpenAlgo Integration">OpenAlgo Integration</option>
                    <option value="Custom Algo Strategy Development">Custom Algo Strategy Development</option>
                  </select>
                </div>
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

              {/* Project description textarea */}
              <div className="space-y-2">
                <label htmlFor="message" className="block text-xs font-mono font-semibold uppercase tracking-wider text-[#787b86]">Strategy Brief & Rules *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Provide details on entry metrics (e.g. crossing EMAs), exit signals, instruments (equity/options), and risk settings..."
                  className="w-full bg-[#0b0e14] border border-[#2a2e39] focus:border-[#2962ff] focus:ring-1 focus:ring-[#2962ff] text-sm text-white rounded-xl py-3 px-4 outline-none transition-all placeholder-[#787b86] resize-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                id="submit-form-btn"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center py-4 px-6 rounded-xl bg-[#2962ff] text-white hover:bg-[#1e4bd8] text-sm font-bold transition-all shadow-[0_0_15px_rgba(41,98,255,0.2)] hover:shadow-[0_0_20px_rgba(41,98,255,0.4)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                    <span>Scoping requirements...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4.5 w-4.5 mr-2" />
                    <span>Submit Project Scoping Request</span>
                  </>
                )}
              </button>
            </form>
          )}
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
                  <p className="text-xs text-[#787b86] mt-1 leading-relaxed">Average response time: &lt; 30 mins during trading hours.</p>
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
              <span>SLA Response Window</span>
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
              <span>99.9% Cloud VPS monitoring coverage.</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Contact;
