"use client";

import React from 'react';
import Hero from '@/components/sections/hero';
import LunaStats from '@/components/sections/luna-stats';
import DestinySection from '@/components/sections/destiny-section';
import ScienceProof from '@/components/sections/science-proof';
import Footer from '@/components/sections/footer';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-white">
      <Hero />
      <LunaStats />
      <ScienceProof />
      <DestinySection />
      <Footer />
    </main>
  );
}
