import React from 'react';
import { WHATSAPP_LINK } from '../types';
import { MessageCircle, CheckCircle, Users, Youtube, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-24 pb-12 sm:pt-32 sm:pb-20 md:pt-36 md:pb-28 overflow-hidden bg-radial-gradient bg-grid-pattern">
      {/* Decorative background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] sm:w-[600px] h-[280px] sm:h-[600px] bg-red-600/10 rounded-full blur-[100px] sm:blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-4 sm:left-10 w-48 sm:w-72 h-48 sm:h-72 bg-rose-600/5 rounded-full blur-[70px] sm:blur-[90px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Single Ultra-Clean Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex justify-center mb-5 sm:mb-8"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 sm:px-5 sm:py-2 rounded-full bg-red-600/15 border border-red-600/30 text-white text-[11px] sm:text-sm font-extrabold shadow-lg backdrop-blur-md">
            <span className="flex h-2 w-2 relative shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
            </span>
            <span className="text-red-500 font-black tracking-wider">100% GRATIS</span>
            <span className="text-white/30">•</span>
            <span className="text-slate-200 font-bold tracking-tight">KOMUNITAS CREATOR PEMULA</span>
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-4xl xs:text-5xl sm:text-7xl md:text-8xl lg:text-[96px] font-black tracking-tighter text-white leading-[0.92] sm:leading-[0.9] mb-4 sm:mb-6 font-display uppercase">
            SEMUA <span className="text-red-600">BISA</span> NGONTEN.
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-2xl md:text-3xl font-extrabold text-slate-200 tracking-tight leading-snug mb-4 sm:mb-6">
            Mulai dari nol. Belajar bareng. Berbagi pengalaman. Tumbuh bareng.
          </p>

          {/* Short copy */}
          <p className="text-sm sm:text-lg text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed mb-8 sm:mb-10 px-2 sm:px-0">
            “Punya keinginan bikin YouTube atau konten tapi bingung mulai dari mana? Yuk gabung bersama orang-orang yang sama-sama belajar dan mencoba.”
          </p>

          {/* Rebahan & HP Kentang Highlight Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300 font-bold mb-6 max-w-full text-center">
            <span className="text-base">📱</span>
            <span>Cuma Rebahan & Modal HP Kentang? <strong className="text-red-500 font-black">BISA BANGET!</strong></span>
          </div>

          {/* CTA Button Group */}
          <div className="flex flex-col items-center justify-center gap-4 mb-8 w-full max-w-md mx-auto">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-2.5 sm:gap-3 px-4 sm:px-8 py-3.5 sm:py-4 rounded-2xl bg-white hover:bg-red-600 text-black hover:text-white font-black text-sm xs:text-base sm:text-lg md:text-xl shadow-2xl transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 w-full"
            >
              <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 fill-current transition-transform group-hover:scale-110 shrink-0 text-red-600 group-hover:text-white" />
              <span className="text-center font-display leading-tight">GABUNG GRATIS SEKARANG</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-1 shrink-0" />
            </a>

            {/* Small text under button */}
            <p className="text-[11px] sm:text-sm text-slate-400 font-medium flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap italic">
              <span>Tanpa biaya</span>
              <span className="text-slate-600">•</span>
              <span>Tanpa guru & murid</span>
              <span className="text-slate-600">•</span>
              <span>Sama-sama belajar</span>
            </p>
          </div>

          {/* Key Value Checklist Bar */}
          <div className="pt-6 sm:pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 text-left max-w-3xl mx-auto">
            <div className="flex items-center gap-2 p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
              <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-500 shrink-0" />
              <span className="text-[11px] sm:text-sm text-slate-300 font-medium leading-tight">Tanpa biaya pendaftaran</span>
            </div>
            <div className="flex items-center gap-2 p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
              <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-500 shrink-0" />
              <span className="text-[11px] sm:text-sm text-slate-300 font-medium leading-tight">Tanpa biaya bulanan</span>
            </div>
            <div className="flex items-center gap-2 p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
              <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-500 shrink-0" />
              <span className="text-[11px] sm:text-sm text-slate-300 font-medium leading-tight">Tidak perlu jadi ahli</span>
            </div>
            <div className="flex items-center gap-2 p-2 sm:p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
              <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-500 shrink-0" />
              <span className="text-[11px] sm:text-sm text-slate-300 font-medium leading-tight">0 subscriber tidak masalah</span>
            </div>
          </div>

        </motion.div>

        {/* Live Community Visual Card Component */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 sm:mt-14 max-w-3xl mx-auto"
        >
          <div className="p-0.5 sm:p-1 rounded-2xl sm:rounded-3xl bg-gradient-to-b from-white/15 via-white/5 to-transparent shadow-2xl">
            <div className="bg-[#121218] rounded-[20px] sm:rounded-[22px] p-4 sm:p-7 border border-white/10 relative overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 sm:pb-4 mb-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-white tracking-wide uppercase font-display">
                    SUASANA GRUP WHATSAPP
                  </span>
                </div>
                <div className="flex items-center gap-2 self-start sm:self-auto">
                  <span className="text-[10px] sm:text-[11px] font-semibold text-emerald-400 bg-emerald-950/80 px-2.5 py-0.5 sm:py-1 rounded-full border border-emerald-500/30 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Aktif Berbagi
                  </span>
                </div>
              </div>

              {/* Chat preview sample */}
              <div className="space-y-3 text-xs sm:text-sm">
                <div className="p-3 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/5 border border-white/5 flex items-start gap-2.5 sm:gap-3">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-red-600/30 text-red-400 flex items-center justify-center font-bold shrink-0 border border-red-500/30 text-xs">
                    A
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mb-1">
                      <span className="font-bold text-white">Andi</span>
                      <span className="text-[10px] text-slate-400">Pemula Youtube • 10:14 WIB</span>
                    </div>
                    <p className="text-slate-300 text-xs sm:text-sm leading-normal">
                      "Baru pertama kali bikin video YouTube pakai HP. Ternyata dubbing-nya agak canggung ya 😂 Ada saran buat yang pemula banget?"
                    </p>
                  </div>
                </div>

                <div className="p-3 sm:p-3.5 rounded-xl sm:rounded-2xl bg-red-950/40 border border-red-500/20 flex items-start gap-2.5 sm:gap-3 ml-2 sm:ml-8">
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-rose-600/30 text-rose-300 flex items-center justify-center font-bold shrink-0 border border-rose-500/30 text-xs">
                    K
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mb-1">
                      <span className="font-bold text-red-300">Kiki</span>
                      <span className="text-[10px] text-slate-400">Sama-sama belajar • 10:17 WIB</span>
                    </div>
                    <p className="text-slate-200 text-xs sm:text-sm leading-normal">
                      "Wajar banget bro! Dulu aku juga kaku banget di 5 video awal. Coba latihan ngomong poin utamanya aja dulu, gak usah dihafal kata per kata. Semangat!"
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 text-center border-t border-white/5">
                <span className="text-[11px] sm:text-xs text-slate-400">
                  Semua saling mendukung tanpa merasa paling jago 🚀
                </span>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
