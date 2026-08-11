import React from 'react';
import { WHO_CAN_JOIN } from '../data';
import { Clapperboard, Smartphone, Palette, Lightbulb, BarChart3, Rocket, Camera, Users, Video } from 'lucide-react';
import { motion } from 'motion/react';

export const WhoCanJoinSection: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Clapperboard': return <Clapperboard className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />;
      case 'Smartphone': return <Smartphone className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />;
      case 'Palette': return <Palette className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />;
      case 'Lightbulb': return <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />;
      case 'BarChart3': return <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />;
      case 'Rocket': return <Rocket className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />;
      default: return <Video className="w-5 h-5 sm:w-6 sm:h-6 text-red-500" />;
    }
  };

  return (
    <section id="siapa-bisa-gabung" className="py-16 md:py-28 bg-[#0A0A0A] relative border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-black text-slate-300 uppercase tracking-widest mb-3">
            INKLUSIF & DUKUNGAN PENUH
          </span>

          <h2 className="text-3xl xs:text-4xl sm:text-6xl font-black text-white tracking-tighter uppercase font-display">
            Siapa Pun <span className="text-red-600">Bisa Ikut.</span>
          </h2>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {WHO_CAN_JOIN.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="p-5 sm:p-7 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-red-600/40 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center mb-4 sm:mb-5 group-hover:scale-110 transition-transform">
                  {getIcon(item.icon)}
                </div>

                <h3 className="text-base sm:text-xl font-extrabold text-white mb-2 group-hover:text-red-500 transition-colors font-display">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-400 font-medium leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Key Inclusive Statement Bar */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 sm:mt-14 p-6 sm:p-10 rounded-2xl bg-red-600 text-white text-center shadow-xl"
        >
          <p className="text-base sm:text-2xl font-black tracking-tight leading-snug font-display uppercase">
            Tidak harus punya kamera mahal. <br className="hidden sm:inline" />
            Tidak harus punya ribuan subscriber. <br className="hidden sm:inline" />
            Tidak harus jago editing.
          </p>
          <span className="inline-block mt-3 text-xs sm:text-sm text-white/90 font-bold uppercase tracking-wider">
            Yang penting punya kemauan untuk mulai dan belajar bareng.
          </span>
        </motion.div>

      </div>
    </section>
  );
};
