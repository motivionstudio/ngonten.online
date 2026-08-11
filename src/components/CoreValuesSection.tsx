import React from 'react';
import { Sparkles, Heart, Zap, Compass, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';

export const CoreValuesSection: React.FC = () => {
  return (
    <section className="py-16 md:py-32 bg-[#0A0A0A] relative overflow-hidden border-t border-white/5">
      {/* Background glow circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-red-600/10 rounded-full blur-[100px] sm:blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600/10 border border-red-600/20 text-red-500 text-xs font-black uppercase tracking-widest mb-4 sm:mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>NILAI UTAMA KOMUNITAS</span>
          </span>

          {/* Headline */}
          <h2 className="text-3xl xs:text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tighter uppercase font-display leading-tight mb-8 sm:mb-12">
            Kita Tidak Harus Jago <br className="hidden sm:inline" />
            <span className="text-red-600">
              Untuk Mulai.
            </span>
          </h2>
        </motion.div>

        {/* Big Manifesto Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="p-6 sm:p-14 rounded-2xl bg-white/5 border border-white/10 shadow-2xl relative overflow-hidden max-w-4xl mx-auto"
        >
          <div className="space-y-4 sm:space-y-6 text-2xl xs:text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tighter uppercase font-display leading-tight">
            <p className="flex items-center justify-center gap-2 sm:gap-3">
              <span className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 rounded-full bg-red-600 animate-ping shrink-0" />
              <span>Mulai dulu.</span>
            </p>
            <p className="text-red-600">
              Belajar sambil jalan.
            </p>
            <p className="text-slate-200 text-base sm:text-4xl font-extrabold tracking-tight">
              Kesalahan adalah bagian dari proses.
            </p>
          </div>

          <div className="my-6 sm:my-8 w-16 sm:w-24 h-1 sm:h-1.5 bg-red-600 mx-auto rounded-full" />

          <p className="text-sm sm:text-2xl text-slate-300 font-bold leading-relaxed max-w-2xl mx-auto">
            “Di sini tidak ada yang harus merasa paling pintar. Kita semua pernah menjadi pemula.”
          </p>
        </motion.div>

        {/* 3 Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-12 max-w-4xl mx-auto text-left">
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
            <div className="w-9 h-9 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-500 mb-3 font-black text-xs font-display">
              01
            </div>
            <h3 className="text-white font-extrabold text-sm sm:text-base mb-1 font-display">Tanpa Penghakiman</h3>
            <p className="text-xs text-slate-400 font-medium leading-relaxed">Semua pertanyaan dihargai. Bebas bertanya dari hal dasar tanpa takut diejek.</p>
          </div>

          <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
            <div className="w-9 h-9 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-500 mb-3 font-black text-xs font-display">
              02
            </div>
            <h3 className="text-white font-extrabold text-sm sm:text-base mb-1 font-display">Saling Menyemangati</h3>
            <p className="text-xs text-slate-400 font-medium leading-relaxed">Merayakan sekecil apa pun langkah awalmu: dari upload video pertama hingga 10 view pertama.</p>
          </div>

          <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
            <div className="w-9 h-9 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center text-red-500 mb-3 font-black text-xs font-display">
              03
            </div>
            <h3 className="text-white font-bold text-sm sm:text-base mb-1 font-display">Real & Nyata</h3>
            <p className="text-xs text-slate-400 font-medium leading-relaxed">Berbagi strategi nyata yang sudah dicoba di lapangan, bukan teori muluk-muluk.</p>
          </div>
        </div>

      </div>
    </section>
  );
};
