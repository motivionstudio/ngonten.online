import React from 'react';
import { WHATSAPP_LINK } from '../types';
import { MessageCircle, ArrowRight, Sparkles, HeartHandshake } from 'lucide-react';
import { motion } from 'motion/react';

export const CtaSection: React.FC = () => {
  return (
    <section className="py-16 md:py-36 bg-[#0A0A0A] relative border-t border-white/10 overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[300px] sm:w-[600px] h-[200px] sm:h-[300px] bg-red-600/20 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Main CTA Container Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-6 sm:p-16 rounded-2xl bg-white/5 border-2 border-red-600 shadow-2xl relative overflow-hidden"
        >
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600/20 border border-red-600/30 text-red-400 text-[10px] sm:text-xs font-black uppercase tracking-widest mb-4 sm:mb-6">
            <Sparkles className="w-3.5 h-3.5 text-red-500 shrink-0" />
            <span>LANGKAH PERTAMA PENTINGMU</span>
          </div>

          {/* Headline */}
          <h2 className="text-3xl xs:text-4xl sm:text-7xl font-black text-white tracking-tighter uppercase font-display leading-tight mb-3 sm:mb-4">
            Kamu Mau Mulai Ngonten?
          </h2>

          {/* Subheadline */}
          <p className="text-base sm:text-3xl font-extrabold text-slate-200 tracking-tight mb-6 sm:mb-10 max-w-2xl mx-auto">
            Jangan belajar sendirian. Gabung dan belajar bareng.
          </p>

          {/* Big CTA Button */}
          <div className="mb-6 sm:mb-8">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-2.5 px-6 sm:px-12 py-4 sm:py-6 rounded-xl bg-white hover:bg-red-600 text-black hover:text-white font-black text-sm sm:text-2xl uppercase tracking-wider shadow-2xl transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 w-full sm:w-auto"
            >
              <MessageCircle className="w-5 h-5 sm:w-7 sm:h-7 fill-current transition-transform group-hover:scale-110 shrink-0" />
              <span>GABUNG GRATIS SEKARANG</span>
              <ArrowRight className="w-4 h-4 sm:w-6 sm:h-6 transition-transform group-hover:translate-x-2 shrink-0" />
            </a>
          </div>

          {/* Final Tagline Statement */}
          <div className="pt-5 sm:pt-6 border-t border-white/10 max-w-md mx-auto">
            <span className="text-xl sm:text-3xl font-black tracking-tighter text-white uppercase font-display">
              Semua <span className="text-red-600">Bisa</span> Ngonten.
            </span>
          </div>

        </motion.div>

      </div>
    </section>
  );
};
