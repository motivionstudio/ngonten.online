import React, { useState, useEffect } from 'react';
import { BrandLogo } from './BrandLogo';
import { WHATSAPP_LINK } from '../types';
import { MessageCircle, Menu, X, Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/10 py-2.5 sm:py-3 shadow-2xl' 
        : 'bg-transparent py-3 sm:py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand */}
        <a href="#" className="flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-red-500 rounded-lg p-0.5">
          <BrandLogo size="sm" />
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-xs font-bold uppercase tracking-wider text-slate-300">
          <a href="#apa-itu" className="hover:text-white transition-colors">
            Apa Itu?
          </a>
          <a href="#siapa-bisa-gabung" className="hover:text-white transition-colors">
            Siapa Boleh Ikut?
          </a>
          <a href="#komunitas" className="hover:text-white transition-colors">
            Aktivitas
          </a>
          <a href="#hasil-adsense" className="text-emerald-400 font-extrabold hover:text-emerald-300 transition-colors flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Hasil AdSense
          </a>
          <a href="#gratis" className="hover:text-white transition-colors flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span>
            100% Gratis
          </a>
          <a href="#faq" className="hover:text-white transition-colors">
            FAQ
          </a>
        </nav>

        {/* Right Action CTA (Desktop) */}
        <div className="hidden md:flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600/10 border border-red-600/20 text-red-500 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-red-500 animate-pulse" />
            <span>100% TANPA BIAYA</span>
          </div>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase tracking-wider shadow-lg transition-all transform hover:scale-105"
          >
            <MessageCircle className="w-4 h-4 fill-white text-red-600" />
            <span>GABUNG WHATSAPP</span>
          </a>
        </div>

        {/* Mobile Corner Hamburger Menu Button (Garis 3 Pojok) */}
        <div className="flex md:hidden items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex items-center justify-center p-2.5 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 text-white border border-white/15 transition-all shadow-md"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-red-500" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0D0D12]/98 backdrop-blur-2xl border-b border-red-600/30 px-5 py-4 space-y-4 shadow-2xl animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-1 font-bold text-slate-200 text-xs uppercase tracking-wider">
            <a 
              href="#apa-itu" 
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl hover:bg-white/10 active:bg-red-600/20 transition-colors flex items-center justify-between"
            >
              <span>Apa itu Ngonten Online?</span>
              <span className="text-slate-500">→</span>
            </a>
            <a 
              href="#siapa-bisa-gabung" 
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl hover:bg-white/10 active:bg-red-600/20 transition-colors flex items-center justify-between"
            >
              <span>Siapa Boleh Ikut?</span>
              <span className="text-slate-500">→</span>
            </a>
            <a 
              href="#komunitas" 
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl hover:bg-white/10 active:bg-red-600/20 transition-colors flex items-center justify-between"
            >
              <span>Aktivitas Komunitas</span>
              <span className="text-slate-500">→</span>
            </a>
            <a 
              href="#hasil-adsense" 
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 font-extrabold flex items-center justify-between"
            >
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Hasil AdSense (Puluhan Juta)
              </span>
              <span>🔥</span>
            </a>
            <a 
              href="#gratis" 
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl hover:bg-white/10 active:bg-red-600/20 transition-colors flex items-center justify-between"
            >
              <span>Skema Komunitas</span>
              <span className="text-[10px] font-black text-red-500 bg-red-600/10 px-2 py-0.5 rounded-full border border-red-600/20">
                100% GRATIS
              </span>
            </a>
            <a 
              href="#faq" 
              onClick={() => setMobileMenuOpen(false)}
              className="p-3 rounded-xl hover:bg-white/10 active:bg-red-600/20 transition-colors flex items-center justify-between"
            >
              <span>Tanya Jawab (FAQ)</span>
              <span className="text-slate-500">→</span>
            </a>
          </div>

          <div className="pt-2 border-t border-white/10">
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 active:scale-98 text-white font-black text-xs uppercase tracking-wider shadow-lg shadow-red-600/40 transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-white text-red-600" />
              <span>GABUNG WHATSAPP GRATIS</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
