import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Award, FlaskConical, MapPin, Calendar } from 'lucide-react';

const ROLE_ICONS = {
  Education: GraduationCap,
  Internship: Briefcase,
  Experience: Briefcase,
  Milestone: Award,
  Research: FlaskConical,
};

export default function ExperienceSection({ experiences = [] }) {
  return (
    <section id="experience" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
            03 // Engineering Timeline
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold font-display text-white">
            Experience & Academic Journey
          </h2>
        </div>

        <div className="relative pl-6 sm:pl-10 border-l border-slate-800 space-y-8">
          {experiences.map((exp, idx) => {
            const Icon = ROLE_ICONS[exp.role_type] || Briefcase;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="relative"
              >
                <span className="absolute -left-[33px] sm:-left-[49px] top-6 w-4 h-4 rounded-full bg-[#04070D] border-2 border-cyan-400 shadow-glow-cyan" />

                <div className="glass-panel rounded-2xl p-6 sm:p-7 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      {exp.logo_url ? (
                        <img
                          src={exp.logo_url}
                          alt={exp.organization}
                          className="w-12 h-12 rounded-xl object-contain bg-slate-900 border border-slate-700 p-1.5 shrink-0"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded-xl bg-cyan-400/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shrink-0">
                          <Icon className="w-5 h-5" />
                        </div>
                      )}

                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-mono uppercase tracking-wider bg-violet-500/15 border border-violet-400/30 text-violet-200 mb-1.5">
                          {exp.role_type}
                        </span>
                        <h3 className="text-lg sm:text-xl font-bold font-display text-white">
                          {exp.title}
                        </h3>
                        <p className="text-sm font-medium text-cyan-300">{exp.organization}</p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1 text-xs font-mono text-slate-400 shrink-0">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        {exp.start_date} — {exp.is_current ? 'Present' : exp.end_date}
                      </span>
                      {exp.location && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-violet-400" />
                          {exp.location}
                        </span>
                      )}
                    </div>
                  </div>

                  {exp.description && (
                    <p className="text-sm text-slate-300 leading-relaxed">{exp.description}</p>
                  )}

                  {Array.isArray(exp.highlights) && exp.highlights.length > 0 && (
                    <ul className="space-y-1.5 pt-1">
                      {exp.highlights.map((h, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2.5 text-sm text-slate-300">
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
