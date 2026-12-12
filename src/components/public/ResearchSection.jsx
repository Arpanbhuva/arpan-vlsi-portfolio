import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, FileText, ExternalLink, BookOpen, X } from 'lucide-react';

export default function ResearchSection({ researchItems = [] }) {
  const [activeItem, setActiveItem] = useState(null);

  return (
    <section id="research" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
            04 // Technical Notes & Experiments
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold font-display text-white">
            Research & Engineering Lab
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-400 max-w-2xl">
            RTL design experiments, digital architecture breakdowns, signal integrity notes, and
            technical documentation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {researchItems.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="glass-panel rounded-2xl p-6 flex flex-col justify-between space-y-5 hover:border-violet-400/45 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono bg-violet-500/15 border border-violet-400/30 text-violet-200">
                    <FlaskConical className="w-3.5 h-3.5" />
                    {item.category}
                  </span>
                  {item.published_date && (
                    <span className="text-xs font-mono text-slate-500">{item.published_date}</span>
                  )}
                </div>

                {item.image_url && (
                  <div className="rounded-xl overflow-hidden border border-slate-800 h-40">
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <h3 className="text-lg font-bold font-display text-white">{item.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{item.summary}</p>
              </div>

              <div className="space-y-4">
                {Array.isArray(item.tags) && item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-800/80 text-slate-300"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-slate-800/80 text-xs">
                  {item.content_markdown && (
                    <button
                      type="button"
                      onClick={() => setActiveItem(item)}
                      className="inline-flex items-center gap-1.5 font-semibold text-cyan-300 hover:text-cyan-200"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Read Technical Notes</span>
                    </button>
                  )}

                  {item.document_url && (
                    <a
                      href={item.document_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-violet-300 hover:text-violet-200"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Technical PDF</span>
                    </a>
                  )}

                  {item.external_url && (
                    <a
                      href={item.external_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white ml-auto"
                    >
                      <span>Reference</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      {activeItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl bg-[#0B1221] border border-slate-700 p-6 sm:p-8 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-mono uppercase text-violet-300">
                  {activeItem.category}
                </span>
                <h3 className="mt-1 text-2xl font-bold font-display text-white">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeItem.image_url && (
              <img
                src={activeItem.image_url}
                alt={activeItem.title}
                className="w-full max-h-64 object-cover rounded-xl border border-slate-800"
              />
            )}

            <div className="space-y-3 text-sm text-slate-200 leading-relaxed whitespace-pre-line">
              {activeItem.content_markdown}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
