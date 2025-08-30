'use client';

import React from 'react';

export function Watermark() {
  return (
    <div className="fixed bottom-4 right-4 z-50 pointer-events-none">
      <div className="bg-black bg-opacity-20 text-white text-xs px-2 py-1 rounded backdrop-blur-sm">
        © 2025 Compétition Pêche
      </div>
    </div>
  );
}