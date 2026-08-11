/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { WhoCanJoinSection } from './components/WhoCanJoinSection';
import { WhatYouCanDoSection } from './components/WhatYouCanDoSection';
import { HpKentangRebahanCTA } from './components/HpKentangRebahanCTA';
import { AdsenseProofSection } from './components/AdsenseProofSection';
import { CoreValuesSection } from './components/CoreValuesSection';
import { FreeSection } from './components/FreeSection';
import { FaqSection } from './components/FaqSection';
import { CtaSection } from './components/CtaSection';
import { Footer } from './components/Footer';
import { StickyMobileCta } from './components/StickyMobileCta';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0C] text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Fixed top navigation */}
      <Header />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <WhoCanJoinSection />
        <HpKentangRebahanCTA />
        <WhatYouCanDoSection />
        <AdsenseProofSection />
        <CoreValuesSection />
        <FreeSection />
        <FaqSection />
        <CtaSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sticky Mobile WhatsApp CTA */}
      <StickyMobileCta />
    </div>
  );
}
