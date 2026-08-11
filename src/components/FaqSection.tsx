import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '../types';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-16 md:py-28 bg-[#0A0A0A] relative border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-black text-slate-300 uppercase tracking-widest mb-3">
            <HelpCircle className="w-3.5 h-3.5 text-red-500" />
            <span>TANYA JAWAB</span>
          </span>

          <h2 className="text-3xl xs:text-4xl sm:text-6xl font-black text-white tracking-tighter uppercase font-display">
            Masih Ragu? <span className="text-red-600">Cek di Sini.</span>
          </h2>
          <p className="text-xs sm:text-base text-slate-300 font-semibold mt-2 px-2 sm:px-0">
            Jawaban jujur untuk pertanyaan yang paling sering ditanyakan pemula.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3 sm:space-y-4">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-xl bg-white/5 border border-white/10 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left p-4 sm:p-6 flex items-center justify-between gap-3 focus:outline-none"
                >
                  <span className="text-sm sm:text-xl font-extrabold text-white font-display leading-snug">
                    {item.question}
                  </span>
                  <div className={`p-1.5 sm:p-2 rounded-full bg-white/5 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-red-500 bg-red-600/20' : 'text-slate-400'}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-base text-slate-300 leading-relaxed font-medium border-t border-white/10 pt-3 sm:pt-4">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Support Callout */}
        <div className="mt-8 sm:mt-12 text-center p-5 sm:p-6 rounded-2xl bg-white/5 border border-white/10">
          <p className="text-xs sm:text-sm text-slate-300 mb-3 font-medium">
            Punya pertanyaan lain yang belum terjawab? Langsung tanyakan di grup WhatsApp!
          </p>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-red-400 font-bold hover:text-red-300 text-xs sm:text-sm uppercase tracking-wider"
          >
            <MessageCircle className="w-4 h-4 fill-red-400 text-transparent shrink-0" />
            <span>Tanya Langsung di Grup WhatsApp →</span>
          </a>
        </div>

      </div>
    </section>
  );
};
