/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { JourneySection } from './components/JourneySection';
import { IndiaRisingSection } from './components/IndiaRisingSection';
import { FutureSection } from './components/FutureSection';
import { FinalCelebration } from './components/FinalCelebration';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="relative bg-black min-h-screen text-white overflow-x-hidden selection:bg-saffron/30">
      <Navbar />
      <main>
        <Hero />
        <JourneySection />
        <IndiaRisingSection />
        <FutureSection />
        <FinalCelebration />
      </main>
      <Footer />
    </div>
  );
}

