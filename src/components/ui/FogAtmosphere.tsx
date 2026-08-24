'use client';

import React from 'react';

export function FogAtmosphere() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#FF4655]/10 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] bg-[#8A2BE2]/10 rounded-full blur-[140px] animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
      <div className="absolute -bottom-40 left-1/3 w-[600px] h-[600px] bg-[#FF4655]/5 rounded-full blur-[150px]" />

      {/* Atmospheric Mist layers */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(11,12,16,0.85)_100%)]" />
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ff4655_1px,transparent_1px)] [background-size:24px_24px]" />
    </div>
  );
}
