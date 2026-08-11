import React from 'react';
import { BrandLogo } from './BrandLogo';
import { WHATSAPP_LINK } from '../types';
import { MessageCircle, Heart, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0A0A] border-t border-white/10 text-slate-400 py-12 md:py-16 pb-28 md:pb-16 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="space-y-3 max-w-md">
            <BrandLogo size="md" showTagline={true} />
            <p className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed pt-2">
              “Komunitas independen untuk belajar, berbagi, dan berkembang bersama dalam dunia content creation.”
            </p>
          </div>

          {/* WhatsApp Direct Link */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase tracking-wider shadow-lg transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-white text-red-600" />
              <span>Gabung WhatsApp</span>
            </a>

            <button
              onClick={scrollToTop}
              className="p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors"
              title="Kembali ke Atas"
            >
              <ArrowUp className="w-4 h-4" />
              <span>Ke Atas</span>
            </button>
          </div>

        </div>

        {/* Bottom copyright & disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-slate-400">
          <p>© {new Date().getFullYear()} NGONTEN ONLINE. SEMUA BISA NGONTEN.</p>
          <p className="text-[11px] text-slate-400">
            Komunitas independen. Tidak berafiliasi dengan YouTube LLC atau Google LLC.
          </p>
        </div>

      </div>
    </footer>
  );
};
