import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Target, Sparkles, Layers } from 'lucide-react';

export default function AboutSection({ about }) {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-10"
        >
          <div className="max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
              01 // Architecture & Background
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold font-display text-white">
              {about?.heading || 'Engineering at the Silicon Frontier'}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Personal Introduction & Journey */}
            <div className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8 space-y-5">
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-medium">
                {about?.introduction}
              </p>

              {(about?.paragraphs || []).map((para, idx) => (
                <p key={idx} className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {para}
                </p>
              ))}

              {Array.isArray(about?.images) && about.images.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                  {about.images.map((imgUrl, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl overflow-hidden border border-slate-700/70 bg-[#04070D]"
                    >
                      <img
                        src={imgUrl}
                        alt={`Engineering lab ${idx + 1}`}
                        className="w-full h-44 object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Interests, Current Focus, Professional Objectives */}
            <div className="lg:col-span-5 space-y-5">
              <div className="glass-panel rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs uppercase tracking-wider">
                  <Layers className="w-4 h-4" />
                  <span>Engineering Interests</span>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {(about?.interests || []).map((item, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono bg-cyan-400/10 border border-cyan-400/25 text-cyan-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {about?.current_focus && (
                <div className="glass-panel rounded-2xl p-6 space-y-2.5">
                  <div className="flex items-center gap-2 text-violet-300 font-mono text-xs uppercase tracking-wider">
                    <Compass className="w-4 h-4" />
                    <span>Current Learning Focus</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{about.current_focus}</p>
                </div>
              )}

              {about?.professional_objective && (
                <div className="glass-panel rounded-2xl p-6 space-y-2.5">
                  <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs uppercase tracking-wider">
                    <Target className="w-4 h-4" />
                    <span>Professional Objectives</span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {about.professional_objective}
                  </p>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
