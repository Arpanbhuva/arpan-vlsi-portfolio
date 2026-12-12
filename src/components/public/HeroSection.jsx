import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Cpu } from 'lucide-react';
import SiliconChipHero from '../visuals/SiliconChipHero';

export default function HeroSection({ homepage, contact, activeResume }) {
  return (
    <section id="top" className="relative pt-14 pb-20 lg:pt-20 lg:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-mono tracking-wider uppercase">
              <Cpu className="w-3.5 h-3.5" />
              <span>{homepage?.role_badge || 'VLSI & Semiconductor Design Engineer'}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display tracking-tight text-white leading-[1.1]">
              {homepage?.heading || 'Arpan Bhuva'}
            </h1>

            <p className="text-lg sm:text-xl font-medium accent-gradient-text font-display leading-snug max-w-2xl">
              {homepage?.tagline ||
                'From Logic Gates to Silicon — Building the Future, One Design at a Time.'}
            </p>

            <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
              {homepage?.introduction}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-[#04070D] transition-all shadow-glow-cyan hover:scale-[1.02]"
                style={{ backgroundColor: 'var(--accent-primary, #00F0FF)' }}
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              {activeResume?.file_url ? (
                <a
                  href={activeResume.file_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={activeResume.file_name || 'Resume.pdf'}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm border border-violet-400/45 bg-violet-500/10 text-violet-200 hover:bg-violet-500/20 transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm border border-slate-700 bg-slate-900/70 text-slate-200 hover:border-cyan-400/50 transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Request Resume</span>
                </a>
              )}

              <div className="flex items-center gap-2.5 pl-1">
                {contact?.github && (
                  <a
                    href={contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                    className="p-3 rounded-xl glass-panel text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                )}
                {contact?.linkedin && (
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    className="p-3 rounded-xl glass-panel text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <SiliconChipHero
              mode={homepage?.hero_illustration_mode || 'silicon_die'}
              profileImageUrl={homepage?.profile_image_url}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
