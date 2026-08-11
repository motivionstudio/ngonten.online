import React from 'react';
import { WHATSAPP_LINK } from '../types';
import { Smartphone, Bed, Flame, MessageCircle, ArrowRight, CheckCircle2, Sparkles, DollarSign } from 'lucide-react';
import { motion } from 'motion/react';

export const HpKentangRebahanCTA: React.FC = () => {
  return (
    <section className="py-12 sm:py-20 bg-gradient-to-b from-[#0A0A0A] via-[#120D14] to-[#0A0A0A] relative overflow-hidden border-t border-b border-red-600/20">
      {/* Background glow behind card */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[650px] h-[320px] sm:h-[400px] bg-red-600/15 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="p-6 sm:p-12 rounded-3xl bg-[#13121A] border-2 border-red-600/50 shadow-2xl relative overflow-hidden text-center sm:text-left">
          
          {/* Badge */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/20 border border-red-500/40 text-red-400 text-xs font-black uppercase tracking-wider">
              <Smartphone className="w-3.5 h-3.5 text-red-500" />
              <span>SPESIAL CREATOR PEMULA</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-black uppercase tracking-wider">
              <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
              <span>POTENSI ADSENSER REAL</span>
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-2xl xs:text-3xl sm:text-5xl font-black text-white tracking-tighter uppercase font-display leading-[1.05]">
                CUMA REBAHAN & <br />
                <span className="text-red-600 underline decoration-red-600/50 underline-offset-4">MODAL HP KENTANG?</span> <br />
                BISA HASILKAN CUAN!
              </h2>

              <p className="text-xs sm:text-base text-slate-300 font-medium leading-relaxed">
                Nggak perlu laptop spec dewa, kamera DSLR puluhan juta, atau studio mahal. Banyak kawan di komunitas kami yang memulainya hanya dari tempat tidur pakai HP biasa!
              </p>

              {/* Feature Points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3 text-left">
                  <div className="p-2 rounded-lg bg-red-600/20 text-red-500 shrink-0 mt-0.5">
                    <Bed className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-extrabold text-white font-display">Konten Sambil Rebahan</h4>
                    <p className="text-[11px] sm:text-xs text-slate-400 leading-normal">Bikin konten tanpa muka (faceless), cukup rekam suara/dubbing santai dari kamar.</p>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3 text-left">
                  <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 shrink-0 mt-0.5">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-extrabold text-white font-display">Cukup HP Kentang</h4>
                    <p className="text-[11px] sm:text-xs text-slate-400 leading-normal">HP RAM 2GB-3GB biasa sudah cukup. Pakai aplikasi edit video HP yang 100% gratis.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Action Box */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center p-5 sm:p-7 rounded-2xl bg-[#0A0A0E] border border-white/10 text-center shadow-xl">
              <div className="w-12 h-12 rounded-full bg-red-600/20 text-red-500 flex items-center justify-center mb-3">
                <Flame className="w-6 h-6 animate-bounce" />
              </div>

              <h3 className="text-base sm:text-xl font-black text-white uppercase font-display mb-1">
                SIAP MULAI NGONTEN?
              </h3>
              <p className="text-xs text-slate-400 font-medium mb-5">
                Gabung grup WA sekarang. Nanti kawan-kawan komunitas siap bantu arahkan dari nol.
              </p>

              {/* Ultra-Responsive Full-Wrap CTA Button */}
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full group inline-flex items-center justify-center gap-2 sm:gap-3 px-4 sm:px-6 py-3.5 sm:py-4 rounded-xl bg-red-600 hover:bg-red-500 text-white font-black text-xs sm:text-base uppercase tracking-wider shadow-lg shadow-red-600/30 transition-all duration-300 transform active:scale-95 leading-normal"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 fill-white text-red-600 shrink-0" />
                <span className="text-center font-display">GABUNG GRUP WHATSAPP (100% GRATIS)</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 shrink-0 transition-transform group-hover:translate-x-1" />
              </a>

              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-3 block">
                • Langsung Masuk Grup WA Tanpa Duit •
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
