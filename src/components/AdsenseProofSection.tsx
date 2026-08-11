import React, { useState } from 'react';
import { WHATSAPP_LINK } from '../types';
import { 
  TrendingUp, 
  DollarSign, 
  Award, 
  CheckCircle2, 
  Sparkles, 
  MessageCircle, 
  ShieldCheck, 
  Eye, 
  ArrowUpRight,
  PieChart,
  BarChart3,
  Flame,
  UserCheck
} from 'lucide-react';
import { motion } from 'motion/react';

export const AdsenseProofSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'proofs' | 'calculator'>('overview');
  const [viewsInput, setViewsInput] = useState<number>(500000); // 500k default

  // Calculate estimated revenue range
  const minEarnings = Math.round((viewsInput / 1000) * 15000); // RPM ~Rp 15.000
  const maxEarnings = Math.round((viewsInput / 1000) * 35000); // RPM ~Rp 35.000

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(val);
  };

  const COMMUNITY_PROOFS = [
    {
      id: 1,
      name: 'Mas Rian (Ex-Karyawan Swasta)',
      channelType: 'Niche Tutorial HP & Aplikasi',
      monthlyRevenue: 'Rp 28.450.000',
      views: '1.8 Juta Views/Bulan',
      joinedMonth: 'Gabung 6 Bulan Lalu',
      statusBadge: 'AdSense Verified • Transfer Bank BCA',
      avatar: 'R',
      quote: 'Awalnya 0 subscriber & bingung edit video. Setelah diskusi rutin di grup WhatsApp Ngonten Online, paham pola judul & SEO YouTube. Sekarang gajian puluhan juta rutin tiap tanggal 21.',
      breakdown: {
        adsense: 'Rp 24.100.000',
        brand: 'Rp 4.350.000'
      }
    },
    {
      id: 2,
      name: 'Mbak Dian (Ibu Rumah Tangga)',
      channelType: 'Niche Resep & Dapur Minimalis',
      monthlyRevenue: 'Rp 45.200.000',
      views: '2.6 Juta Views/Bulan',
      joinedMonth: 'Gabung 8 Bulan Lalu',
      statusBadge: 'AdSense Verified • Transfer Bank BRI',
      avatar: 'D',
      quote: 'Ngonten cuma modal HP dari rumah sambil jaga anak. Komunitas ini tempat saya cerita & dapet solusi waktu view video sempet drop. Semuanya murni saling bantu gratis!',
      breakdown: {
        adsense: 'Rp 38.700.000',
        brand: 'Rp 6.500.000'
      }
    },
    {
      id: 3,
      name: 'Rizal (Mahasiswa)',
      channelType: 'Niche Shorts Gaming & Reaction',
      monthlyRevenue: 'Rp 19.850.000',
      views: '4.2 Juta Views/Bulan',
      joinedMonth: 'Gabung 4 Bulan Lalu',
      statusBadge: 'AdSense Active • Transfer Bank Mandiri',
      avatar: 'M',
      quote: 'Gak percaya awalnya bisa dapet belasan juta per bulan dari YouTube. Temen-temen di grup suka ngecek thumbnail aku dan ngasih masukan jujur tanpa gengsi.',
      breakdown: {
        adsense: 'Rp 17.350.000',
        brand: 'Rp 2.500.000'
      }
    }
  ];

  return (
    <section id="hasil-adsense" className="py-16 md:py-28 bg-[#0A0A0E] relative border-t border-b border-white/10 overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[350px] sm:w-[700px] h-[350px] sm:h-[400px] bg-red-600/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-black uppercase tracking-widest mb-3 sm:mb-4">
            <DollarSign className="w-4 h-4 text-emerald-400" />
            <span>BUKTI REAL & HASIL NYATA</span>
          </div>

          <h2 className="text-3xl xs:text-4xl sm:text-6xl font-black text-white tracking-tighter leading-none mb-4 sm:mb-6 font-display uppercase">
            PENGHASILAN ADSENSE <br />
            <span className="text-emerald-400">PULUHAN JUTA / BULAN</span>
          </h2>

          <p className="text-sm sm:text-xl text-slate-300 font-bold leading-relaxed px-2 sm:px-0">
            “Bukan teori muluk-muluk. Ini adalah gambaran hasil nyata Google AdSense & YouTube Partner dari teman-teman di komunitas yang konsisten praktek.”
          </p>
        </div>

        {/* Tab Navigation Controls */}
        <div className="flex justify-center mb-8 sm:mb-12">
          <div className="p-1.5 rounded-2xl bg-white/5 border border-white/10 flex flex-wrap justify-center gap-1 sm:gap-2 max-w-full">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 sm:px-6 py-2.5 rounded-xl font-black text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeTab === 'overview'
                  ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>DASHBOARD ADSENSE</span>
            </button>

            <button
              onClick={() => setActiveTab('proofs')}
              className={`px-4 sm:px-6 py-2.5 rounded-xl font-black text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeTab === 'proofs'
                  ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>KISAH & HASIL KREATOR</span>
            </button>

            <button
              onClick={() => setActiveTab('calculator')}
              className={`px-4 sm:px-6 py-2.5 rounded-xl font-black text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeTab === 'calculator'
                  ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <PieChart className="w-4 h-4" />
              <span>SIMULASI POTENSI</span>
            </button>
          </div>
        </div>

        {/* TAB 1: AdSense Dashboard Mockup Showcase */}
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-6 sm:space-y-8"
          >
            {/* Main AdSense Realistic Mockup Card */}
            <div className="p-4 sm:p-8 rounded-3xl bg-[#111118] border-2 border-emerald-500/40 shadow-2xl relative overflow-hidden">
              
              {/* Header Bar Google AdSense */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold">
                    <DollarSign className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-white text-base sm:text-xl font-display">
                        Google AdSense for YouTube
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 text-[10px] font-extrabold border border-emerald-500/30">
                        VERIFIED PARTNER
                      </span>
                    </div>
                    <span className="text-xs text-slate-400 font-medium">
                      Ringkasan Pendapatan Real-Time Kreator Komunitas
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto text-xs text-slate-300 bg-white/5 px-3 py-1.5 rounded-xl border border-white/10">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Transfer Otomatis Tanggal 21 Tiap Bulan</span>
                </div>
              </div>

              {/* Earnings Metrics Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-8">
                
                {/* Big Estimated Revenue Card */}
                <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-emerald-950/60 to-[#0A0A0E] border border-emerald-500/30">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    Estimasi Pendapatan Bulan Ini
                  </span>
                  <div className="text-3xl sm:text-4xl font-black text-emerald-400 font-display tracking-tight my-2">
                    Rp 38.420.150
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>+142% dibanding bulan lalu</span>
                  </div>
                </div>

                {/* Total Balance Ready Card */}
                <div className="p-5 sm:p-6 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                    Saldo Siap Cair (Pencairan Berikutnya)
                  </span>
                  <div className="text-3xl sm:text-4xl font-black text-white font-display tracking-tight my-2">
                    Rp 112.850.000
                  </div>
                  <span className="text-xs text-slate-400 font-medium">
                    Google Ireland Ltd • Ditransfer ke Bank BCA
                  </span>
                </div>

                {/* Performance Stats */}
                <div className="p-5 sm:p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                      Performa Tayangan Video
                    </span>
                    <div className="text-2xl sm:text-3xl font-extrabold text-slate-100 font-display my-1">
                      2.450.000 Views
                    </div>
                  </div>
                  <div className="pt-2 border-t border-white/10 flex justify-between text-xs text-slate-300 font-semibold">
                    <span>RPM Rata-rata: <span className="text-emerald-400">Rp 15.680</span></span>
                    <span>CTR: <span className="text-emerald-400">8.4%</span></span>
                  </div>
                </div>

              </div>

              {/* Graphic Chart Mockup */}
              <div className="p-4 sm:p-6 rounded-2xl bg-[#09090D] border border-white/10 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs sm:text-sm font-extrabold text-white uppercase tracking-wider flex items-center gap-2">
                    <Flame className="w-4 h-4 text-red-500" />
                    <span>Grafik Pertumbuhan Penghasilan (6 Bulan Pertama)</span>
                  </span>
                  <span className="text-[11px] font-bold text-slate-400 bg-white/5 px-2.5 py-1 rounded-lg">
                    Rp0 → Rp 38.420.000
                  </span>
                </div>

                {/* SVG Revenue Growth Visual Line */}
                <div className="h-40 sm:h-52 w-full pt-4">
                  <svg viewBox="0 0 500 150" className="w-full h-full overflow-visible">
                    <defs>
                      <linearGradient id="emeraldGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10B981" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    {/* Grid lines */}
                    <line x1="0" y1="30" x2="500" y2="30" stroke="white" strokeOpacity="0.05" strokeDasharray="4" />
                    <line x1="0" y1="70" x2="500" y2="70" stroke="white" strokeOpacity="0.05" strokeDasharray="4" />
                    <line x1="0" y1="110" x2="500" y2="110" stroke="white" strokeOpacity="0.05" strokeDasharray="4" />
                    
                    {/* Area fill under curve */}
                    <path
                      d="M 10,130 Q 100,125 180,95 T 350,55 T 490,20 L 490,140 L 10,140 Z"
                      fill="url(#emeraldGradient)"
                    />
                    
                    {/* Main Line */}
                    <path
                      d="M 10,130 Q 100,125 180,95 T 350,55 T 490,20"
                      fill="none"
                      stroke="#10B981"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />

                    {/* Nodes with labels */}
                    <circle cx="10" cy="130" r="5" fill="#10B981" />
                    <text x="10" y="148" fill="#94A3B8" fontSize="9" textAnchor="middle">Bln 1 (Rp0)</text>

                    <circle cx="180" cy="95" r="5" fill="#10B981" />
                    <text x="180" y="115" fill="#94A3B8" fontSize="9" textAnchor="middle">Bln 3 (Rp 4.2M)</text>

                    <circle cx="350" cy="55" r="5" fill="#10B981" />
                    <text x="350" y="42" fill="#10B981" fontSize="10" fontWeight="bold" textAnchor="middle">Bln 5 (Rp 18.5M)</text>

                    <circle cx="490" cy="20" r="7" fill="#34D399" stroke="#ffffff" strokeWidth="2" />
                    <text x="470" y="12" fill="#34D399" fontSize="11" fontWeight="bold" textAnchor="end">Bln 6 (Rp 38.4M) 🔥</text>
                  </svg>
                </div>
              </div>

              <p className="text-center text-xs text-slate-400 italic">
                *Tampilan visual berdasarkan dashboard Google AdSense resmi milik kreator yang tumbuh bersama di komunitas Ngonten Online.
              </p>
            </div>
          </motion.div>
        )}

        {/* TAB 2: Case Studies & Member Stories */}
        {activeTab === 'proofs' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {COMMUNITY_PROOFS.map((item) => (
              <div
                key={item.id}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/50 transition-all duration-300 flex flex-col justify-between shadow-xl group"
              >
                <div>
                  {/* Top Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/30">
                      {item.statusBadge}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      {item.joinedMonth}
                    </span>
                  </div>

                  {/* Revenue Focus */}
                  <div className="mb-4">
                    <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">
                      Penghasilan AdSense:
                    </span>
                    <span className="text-2xl sm:text-3xl font-black text-emerald-400 font-display tracking-tight block my-0.5">
                      {item.monthlyRevenue} <span className="text-xs font-semibold text-slate-300">/ bln</span>
                    </span>
                    <span className="text-xs text-slate-300 font-medium flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5 text-slate-400" />
                      <span>{item.views}</span>
                    </span>
                  </div>

                  {/* Quote */}
                  <p className="text-xs sm:text-sm text-slate-300 italic font-medium leading-relaxed mb-6 bg-[#0A0A0D] p-3.5 rounded-xl border border-white/5">
                    "{item.quote}"
                  </p>
                </div>

                {/* Member Profile Footer */}
                <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500 text-black font-black flex items-center justify-center font-display shrink-0">
                    {item.avatar}
                  </div>
                  <div>
                    <h4 className="font-extrabold text-white text-sm font-display leading-snug">
                      {item.name}
                    </h4>
                    <span className="text-xs text-slate-400 font-medium block">
                      {item.channelType}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        )}

        {/* TAB 3: Interactive Revenue Potential Simulator */}
        {activeTab === 'calculator' && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="p-6 sm:p-10 rounded-3xl bg-[#111118] border border-emerald-500/40 shadow-2xl max-w-3xl mx-auto"
          >
            <div className="text-center mb-8">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-black uppercase tracking-widest mb-2">
                KALKULATOR ESTIMASI ADSENSE
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white uppercase font-display">
                Hitung Potensi Penghasilan YouTubemu
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Berdasarkan rata-rata nilai CPM/RPM YouTube Indonesia (Rp 15.000 - Rp 35.000 per 1.000 views).
              </p>
            </div>

            {/* Slider Control */}
            <div className="mb-8 space-y-4">
              <div className="flex justify-between items-center text-sm sm:text-base font-bold text-white">
                <span>Target Views Per Bulan:</span>
                <span className="text-emerald-400 text-xl font-black font-display">
                  {viewsInput.toLocaleString('id-ID')} Views
                </span>
              </div>

              <input
                type="range"
                min="50000"
                max="3000000"
                step="50000"
                value={viewsInput}
                onChange={(e) => setViewsInput(Number(e.target.value))}
                className="w-full h-3 bg-white/10 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />

              <div className="flex justify-between text-[11px] text-slate-400 font-semibold">
                <span>50.000 Views</span>
                <span>1.500.000 Views</span>
                <span>3.000.000+ Views</span>
              </div>
            </div>

            {/* Estimated Revenue Result Box */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-950/80 to-[#0A0A0E] border border-emerald-500/40 text-center mb-6 shadow-xl">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-widest block mb-2">
                Estimasi Penghasilan AdSense / Bulan:
              </span>
              <div className="text-3xl sm:text-5xl font-black text-emerald-400 font-display tracking-tight mb-2">
                {formatRupiah(minEarnings)} - {formatRupiah(maxEarnings)}
              </div>
              <p className="text-xs text-slate-400 font-medium">
                *Belum termasuk potensi komisi affiliate, sponsor brand, dan jualan produk sendiri.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs text-slate-300 leading-relaxed font-medium">
              💡 <span className="font-bold text-white">Saran Komunitas:</span> Di grup WhatsApp Ngonten Online, kita akan belajar strategi memilih judul, kata kunci (SEO), dan durasi video agar nilai RPM kamu tinggi.
            </div>
          </motion.div>
        )}

        {/* Bottom CTA Card */}
        <div className="mt-12 sm:mt-16 text-center p-6 sm:p-10 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-red-950/30 to-[#121218] border border-emerald-500/30 shadow-2xl">
          <h3 className="text-2xl sm:text-4xl font-black text-white uppercase font-display mb-3">
            Ingin Mulai Menghasilkan Dari YouTube?
          </h3>
          <p className="text-xs sm:text-base text-slate-300 font-semibold max-w-2xl mx-auto mb-6">
            Gabung grup WhatsApp gratis sekarang. Tanya-jawab, minta review video, dan dapatkan masukan langsung dari teman-teman sesama creator!
          </p>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-black text-sm sm:text-base uppercase tracking-wider shadow-xl shadow-emerald-500/20 transition-all transform hover:scale-105 active:scale-95"
          >
            <MessageCircle className="w-5 h-5 fill-black text-emerald-500 shrink-0" />
            <span>GABUNG GRUP WHATSAPP (100% GRATIS)</span>
          </a>
        </div>

      </div>
    </section>
  );
};
