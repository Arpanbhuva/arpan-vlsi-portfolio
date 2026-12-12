import React, { useState } from 'react';
import { Cpu, Menu, X } from 'lucide-react';

const SECTION_LABELS = {
  about: 'About',
  projects: 'Projects',
  experience: 'Journey',
  contact: 'Contact',
};

export default function Navbar({ appearance, sectionOrder = [], enabledSections = {}, isPreview = false }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = sectionOrder.filter(
    (key) => key !== 'hero' && enabledSections[key] !== false && SECTION_LABELS[key]
  );

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/70 bg-[#04070D]/80 backdrop-blur-xl">
      {isPreview && (
        <div className="bg-amber-500/15 border-b border-amber-500/30 px-4 py-1.5 text-center text-xs font-mono text-amber-200">
          PREVIEW MODE — Viewing unpublished draft changes.
        </div>
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group">
          {appearance?.logo_url ? (
            <img
              src={appearance.logo_url}
              alt="Logo"
              className="h-8 w-8 rounded-lg object-contain border border-cyan-400/30"
            />
          ) : (
            <div className="h-9 w-9 rounded-xl bg-cyan-400/10 border border-cyan-400/35 flex items-center justify-center text-cyan-400 group-hover:shadow-glow-cyan transition-shadow">
              <Cpu className="w-5 h-5" />
            </div>
          )}
          <span className="font-mono text-sm font-semibold tracking-wider text-slate-100">
            {appearance?.logo_text || 'AB // SILICON'}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {navItems.map((key) => (
            <a
              key={key}
              href={`#${key}`}
              className="text-sm text-slate-300 hover:text-cyan-300 transition-colors font-medium"
            >
              {SECTION_LABELS[key]}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800/70"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-800 bg-[#070B14] px-4 py-4 space-y-2">
          {navItems.map((key) => (
            <a
              key={key}
              href={`#${key}`}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm text-slate-200 hover:bg-slate-800/70"
            >
              {SECTION_LABELS[key]}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
