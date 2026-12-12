import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowUpRight, Search, Cpu, Star } from 'lucide-react';

export default function ProjectsSection({ projects = [] }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(() => {
    const cats = new Set(['All']);
    projects.forEach((p) => {
      if (p.category) cats.add(p.category);
    });
    return Array.from(cats);
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        (p.short_description || '').toLowerCase().includes(q) ||
        (p.technologies || []).some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [projects, selectedCategory, searchQuery]);

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
              02 // Hardware & RTL Portfolio
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold font-display text-white">
              Silicon & Digital Design Projects
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by Verilog, FSM, ALU..."
              className="w-full rounded-xl bg-[#0B1221] border border-slate-700/80 pl-10 pr-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all border ${
                selectedCategory === cat
                  ? 'bg-cyan-400/15 border-cyan-400/60 text-cyan-300'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="glass-panel rounded-2xl p-10 text-center text-slate-400 text-sm">
            No matching projects found.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group glass-panel rounded-2xl overflow-hidden flex flex-col hover:border-cyan-400/45 transition-all"
              >
                {/* Thumbnail or Blueprint Placeholder */}
                <Link
                  to={`/projects/${project.slug}`}
                  className="relative h-44 bg-[#060B14] border-b border-slate-800/80 overflow-hidden block"
                >
                  {project.thumbnail_url ? (
                    <img
                      src={project.thumbnail_url}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full silicon-grid-bg flex flex-col items-center justify-center p-4 text-center">
                      <Cpu className="w-9 h-9 text-cyan-400/70 mb-2" />
                      <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
                        {project.category || 'VLSI DESIGN'}
                      </span>
                    </div>
                  )}

                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-mono uppercase bg-[#04070D]/85 border border-cyan-400/30 text-cyan-300">
                      {project.category}
                    </span>
                    {project.is_featured && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-mono uppercase bg-violet-500/20 border border-violet-400/40 text-violet-200">
                        <Star className="w-3 h-3 fill-violet-300" />
                        Featured
                      </span>
                    )}
                  </div>
                </Link>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <Link to={`/projects/${project.slug}`} className="block">
                      <h3 className="text-lg font-bold font-display text-white group-hover:text-cyan-300 transition-colors">
                        {project.title}
                      </h3>
                    </Link>
                    <p className="text-sm text-slate-300 leading-relaxed line-clamp-3">
                      {project.short_description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {(project.technologies || []).slice(0, 5).map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-800/80 text-slate-300 border border-slate-700/60"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-300 hover:text-cyan-200"
                      >
                        <span>Architecture & Waveforms</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>

                      {project.github_url && (
                        <a
                          href={project.github_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Repo</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
