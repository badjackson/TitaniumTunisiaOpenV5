'use client';

import React from 'react';
import Hero from '@/components/public/Hero';
import LiveRankings from '@/components/public/LiveRankings';
import StatsDashboard from '@/components/public/StatsDashboard';
import LiveStream from '@/components/public/LiveStream';
import BeachMap from '@/components/public/BeachMap';
import Sponsors from '@/components/public/Sponsors';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Hero />
      <StatsDashboard />
      <LiveRankings />
      <LiveStream />
      <BeachMap />
      <Sponsors />
    </div>
  );
}