import React from 'react';
import { FREE_BENEFITS } from '../data';
import { WHATSAPP_LINK } from '../types';
import { CheckCircle2, MessageCircle, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const FreeSection: React.FC = () => {
  return (
    <section id="gratis" className="py-16 md:py-28 bg-[#0A0A0A] relative border-t border-b border-white/10 overflow-hidden">
      {/* Background visual glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[600px] h-[200px] sm:h-[300px] bg-red-600/15 rounded-full blur-[100px] sm:blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Card Wrapper */}
        <div className="p-6 sm:p-10 lg:p-12 rounded-3xl bg-white/5 border-2 border-red-600 shadow-2xl relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Rp0 Display */}
            <div className="lg:col-span-5 text-center lg:text-left flex flex-col items-center lg:items-start">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600 text-white text-[10px] sm:text-xs font-black uppercase tracking-widest mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>KOMITMEN BERSAMA</span>
              </div>

              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tighter uppercase font-display leading-tight mb-2">
                GRATIS. <br />
                <span className="text-red-600">BENERAN GRATIS.</span>
              </h2>

              <p className="text-xs sm:text-sm font-semibold text-slate-300 mb-5">
                Tidak ada biaya tersembunyi. Tidak ada paywall.
              </p>

              {/* Rp0 Badge */}
              <div className="p-5 sm:p-6 rounded-2xl bg-[#0A0A0A] border border-red-600/40 text-center w-full max-w-xs shadow-2xl">
                <span className="text-[10px] sm:text-xs font-black text-slate-400 uppercase tracking-widest block mb-1">
                  BIAYA KEANGGOTAAN
                </span>
                <div className="text-4xl sm:text-6xl font-black text-white tracking-tighter font-display leading-none my-1 flex items-baseline justify-center gap-1">
                  <span className="text-2xl sm:text-3xl text-slate-300">Rp</span>
                  <span className="text-red-600">0</span>
                </div>
                <span className="text-[10px] sm:text-xs text-emerald-400 font-bold uppercase tracking-wider block mt-2">
                  • Selamanya Tanpa Syarat
                </span>
              </div>
            </div>

            {/* Right Column: Checklist Items & Action */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-6">
              <div className="space-y-2.5 sm:space-y-3.5">
                {FREE_BENEFITS.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.08 }}
                    className="flex items-center gap-3 p-3 sm:p-4 rounded-xl bg-white/5 border border-white/10 hover:border-red-600 transition-colors"
                  >
                    <div className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-red-600 flex items-center justify-center text-white shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                    <span className="text-xs sm:text-lg font-black text-white uppercase tracking-tight">
                      {benefit}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Direct CTA */}
              <div className="pt-2 sm:pt-4">
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl bg-white hover:bg-red-600 text-black hover:text-white font-black text-xs sm:text-base uppercase tracking-wider shadow-2xl transition-all duration-200"
                >
                  <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 fill-current text-current shrink-0" />
                  <span>GABUNG WHATSAPP SEKARANG</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>
              </div>

              {/* Disclaimer */}
              <p className="text-[10px] sm:text-xs text-slate-500 font-medium pt-2 border-t border-white/10 text-center sm:text-left">
                “Ngonten Online adalah komunitas independen dan tidak berafiliasi dengan YouTube atau Google.”
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
