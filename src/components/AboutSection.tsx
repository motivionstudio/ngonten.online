import React from 'react';
import { FLOW_STEPS } from '../data';
import { Users2, ArrowRight, ShieldAlert, Sparkles, HeartHandshake } from 'lucide-react';
import { motion } from 'motion/react';

export const AboutSection: React.FC = () => {
  return (
    <section id="apa-itu" className="py-16 md:py-28 bg-[#0A0A0A] relative border-t border-b border-white/10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Badge & Title */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600/10 border border-red-600/20 text-red-500 text-xs font-black uppercase tracking-widest mb-3 sm:mb-4">
            <HeartHandshake className="w-4 h-4" />
            <span>Konsep Komunitas</span>
          </div>

          <h2 className="text-3xl xs:text-4xl sm:text-6xl font-black text-white tracking-tighter leading-tight mb-4 sm:mb-6 font-display uppercase">
            Bukan Kelas. <br className="hidden sm:inline" />
            <span className="text-red-600">Kita Belajar Bareng.</span>
          </h2>

          <p className="text-base sm:text-2xl text-slate-200 font-bold leading-relaxed px-2 sm:px-0">
            “Ngonten Online adalah ruang untuk orang-orang yang ingin mulai membuat konten, berbagi pengalaman, bertanya, berdiskusi, dan saling membantu.”
          </p>
        </div>

        {/* Emphasized Philosophy Highlight Box: TIDAK ADA GURU. TIDAK ADA MURID. */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 sm:mb-16 p-6 sm:p-12 rounded-2xl bg-white/5 border border-white/10 relative overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 right-0 p-8 text-red-600/10 pointer-events-none hidden sm:block">
            <Users2 className="w-48 h-48 -mr-10 -mt-10" />
          </div>

          <div className="relative z-10 max-w-3xl">
            <div className="inline-block px-3 py-1 rounded-full bg-red-600 text-white font-black text-[10px] sm:text-xs uppercase tracking-widest mb-3">
              PRINSIP UTAMA
            </div>
            
            <h3 className="text-2xl xs:text-3xl sm:text-5xl font-black text-white mb-3 sm:mb-4 tracking-tighter uppercase font-display leading-tight">
              Tidak Ada Guru. <br />
              <span className="text-red-500">Tidak Ada Murid.</span>
            </h3>

            <p className="text-sm sm:text-xl text-slate-200 leading-relaxed font-semibold">
              “Yang sudah mencoba bisa berbagi pengalaman. Yang baru mulai bisa bertanya. Semua punya kesempatan untuk belajar dari satu sama lain.”
            </p>

            <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs sm:text-sm font-bold text-slate-300">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-600 shrink-0" />
                <span>Bukan lembaga resmi atau sekolah formal</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-600 shrink-0" />
                <span>Bukan jualan ecourse atau webinar berbayar</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Concept Flow: SHARE → LEARN → CREATE → GROW */}
        <div className="mt-10 sm:mt-12">
          <div className="text-center mb-6 sm:mb-8">
            <span className="text-[11px] sm:text-xs font-bold tracking-widest text-slate-400 uppercase">
              SIKLUS BELAJAR DI KOMUNITAS
            </span>
            <h3 className="text-lg sm:text-2xl font-black text-white mt-1 font-display tracking-wide">
              SHARE → LEARN → CREATE → GROW
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {FLOW_STEPS.map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-5 sm:p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-red-600 transition-all duration-300 relative group"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-2xl font-black bg-gradient-to-r ${item.color} bg-clip-text text-transparent font-display`}>
                    {item.step}
                  </span>
                  <span className="text-xs font-bold text-slate-400 tracking-wider uppercase">
                    {item.title}
                  </span>
                </div>

                <h4 className="text-base sm:text-lg font-extrabold text-white mb-1.5 font-display">
                  {item.subtitle}
                </h4>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-medium">
                  {item.description}
                </p>

                {index < FLOW_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-20 text-slate-600">
                    <ArrowRight className="w-5 h-5 text-red-500/50" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
