import React, { useState } from 'react';
import { WHAT_YOU_CAN_DO } from '../data';
import { MessageSquare, Target, Image, TrendingUp, Sparkles, Award, MessageCircle, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const WhatYouCanDoSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('tanya');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageSquare': return <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />;
      case 'Target': return <Target className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />;
      case 'Image': return <Image className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />;
      case 'Award': return <Award className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />;
      default: return <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />;
    }
  };

  const activeCard = WHAT_YOU_CAN_DO.find(c => c.id === activeTab) || WHAT_YOU_CAN_DO[0];

  return (
    <section id="komunitas" className="py-16 md:py-28 bg-[#0A0A0A] border-t border-b border-white/10 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-red-600/10 border border-red-600/20 text-xs font-black text-red-500 uppercase tracking-widest mb-3">
            AKTIVITAS SEHARI-HARI
          </span>

          <h2 className="text-3xl xs:text-4xl sm:text-6xl font-black text-white tracking-tighter uppercase font-display mb-3 sm:mb-4">
            Ngobrol. Tanya. Share. Coba.
          </h2>

          <p className="text-sm sm:text-lg text-slate-300 font-semibold px-2 sm:px-0">
            Berikut adalah hal-hal seru yang bisa kamu lakukan kapan saja bersama teman-teman komunitas di WhatsApp:
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {WHAT_YOU_CAN_DO.map((item) => {
            const isSelected = activeTab === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`p-5 sm:p-6 rounded-2xl cursor-pointer transition-all duration-200 border ${
                  isSelected
                    ? 'bg-white/10 border-red-600 shadow-2xl ring-1 ring-red-600'
                    : 'bg-white/5 border-white/10 hover:border-white/30 hover:bg-white/10'
                }`}
              >
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center ${
                    isSelected ? 'bg-red-600 text-white' : 'bg-red-600/10 border border-red-600/20'
                  }`}>
                    {getIcon(item.icon)}
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-200">
                    {item.badge}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-extrabold text-white mb-1.5 font-display">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-400 font-medium leading-relaxed mb-3">
                  {item.description}
                </p>

                <div className="text-[11px] font-black text-red-500 uppercase tracking-wider flex items-center gap-1">
                  <span>Lihat Contoh Obrolan</span>
                  <span>→</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Interactive Chat Example Preview Box */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCard.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="p-5 sm:p-8 rounded-2xl bg-white/5 border border-red-600/40 shadow-2xl"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-3 sm:pb-4 mb-3 sm:mb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-red-600 text-white shrink-0">
                  {getIcon(activeCard.icon)}
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm sm:text-lg font-display">
                    Contoh Obrolan Topik: {activeCard.title}
                  </h4>
                  <span className="text-xs text-slate-400 font-medium">Suasana Nyata di Grup WhatsApp Ngonten Online</span>
                </div>
              </div>
              <span className="text-[10px] sm:text-xs font-bold text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-500/30">
                Grup WhatsApp • Aktif 24/7
              </span>
            </div>

            <div className="p-3.5 sm:p-4 rounded-xl bg-[#0B0B0E] border border-white/10 text-xs sm:text-sm text-slate-200 leading-relaxed">
              <span className="text-red-500 font-black uppercase text-[11px] block mb-1">💬 Anggota Komunitas:</span>
              <p className="italic text-slate-300 font-medium">
                {activeCard.exampleText}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};
