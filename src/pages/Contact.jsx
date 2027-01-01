import { useSyncExternalStore } from 'react';
import { useLocation } from 'react-router-dom';
import { Mail, MessageSquare, CheckCircle2, Clock } from 'lucide-react';
import EnquiryForm from '../components/EnquiryForm';
import { selection } from '../enquiry';

const subscribe = () => () => {};
const Contact = () => {
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const location = useLocation();
  const selected = ready ? selection(new URLSearchParams(location.search).get('service')) : '';
  const whatsappUrl = "https://wa.me/919686928568?text=Hello%20AlgoMarketplace,%20I'm%20interested%20in%20custom%20algo%20development%20services.";

  return (
    <div id="contact-page-container" className="py-12 max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-8">

      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <p className="text-xs font-mono font-bold tracking-wider text-[#2962ff] uppercase">Inquiries</p>
        <h1 className="text-4xl font-extrabold text-white sm:text-5xl">Contact an Algo Trading Developer</h1>
        <div className="h-1 w-20 bg-[#2962ff] mx-auto rounded-full"></div>
        <p className="text-[#787b86] text-base leading-relaxed">
          Share your requirements for a quotation. You can also contact us directly by <a className="text-emerald-400 underline" href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a> or email.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">

        {/* Contact Form Section */}
        <div className="min-w-0 lg:col-span-7 bg-[#131722] border border-[#2a2e39] rounded-2xl p-3 min-[390px]:p-5 sm:p-6 md:p-8 relative">

          <EnquiryForm key={selected} selected={selected} />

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
