import React from 'react';
import { Cpu } from 'lucide-react';

export default function Footer({ homepage, appearance }) {
  return (
    <footer className="border-t border-slate-800/80 bg-[#04070D]/90 py-8 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <div className="flex items-center gap-2 font-mono">
          <Cpu className="w-4 h-4 text-cyan-400" />
          <span>{appearance?.logo_text || 'AB // SILICON'}</span>
          <span className="text-slate-600">|</span>
          <span>{homepage?.heading || 'Arpan Bhuva'}</span>
        </div>
        <p className="font-mono text-slate-500">
          {homepage?.tagline || 'From Logic Gates to Silicon — Building the Future, One Design at a Time.'}
        </p>
      </div>
    </footer>
  );
}
