import React from 'react';
import { WHATSAPP_LINK } from '../types';
import { MessageCircle, ArrowRight } from 'lucide-react';

export const StickyMobileCta: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden p-3 bg-[#0A0A0A]/95 backdrop-blur-lg border-t border-red-600/50 shadow-2xl">
      <div className="flex items-center justify-between gap-3 max-w-md mx-auto">
        <div className="flex flex-col">
          <span className="text-[10px] font-black text-red-500 uppercase tracking-widest">
            100% GRATIS
          </span>
          <span className="text-xs font-black text-white font-display uppercase tracking-tight">
            NGONTEN ONLINE
          </span>
        </div>

        <a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-black active:scale-95 font-black text-xs uppercase tracking-wider shadow-2xl transition-transform"
        >
          <MessageCircle className="w-4 h-4 fill-current text-current" />
          <span>GABUNG GRATIS</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};
