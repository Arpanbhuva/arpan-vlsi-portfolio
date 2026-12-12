import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Briefcase, FlaskConical, Mail, FileText, ArrowRight, ExternalLink } from 'lucide-react';
import { cmsService } from '../../lib/cmsService';

export default function AdminOverview() {
  const [stats, setStats] = useState({
    projectsPublished: 0,
    projectsDraft: 0,
    experiences: 0,
    research: 0,
    unreadMessages: 0,
    activeResume: null,
    recentProjects: [],
    recentMessages: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [projects, experiences, research, messages, activeResume] = await Promise.all([
          cmsService.getProjects({ includeDrafts: true }),
          cmsService.getExperiences({ includeDrafts: true }),
          cmsService.getResearchItems({ includeDrafts: true }),
          cmsService.getContactMessages(),
          cmsService.getActiveResume(),
        ]);

        setStats({
          projectsPublished: projects.filter((p) => p.status === 'published').length,
          projectsDraft: projects.filter((p) => p.status === 'draft').length,
          experiences: experiences.length,
          research: research.length,
          unreadMessages: messages.filter((m) => !m.is_read).length,
          activeResume,
          recentProjects: projects.slice(0, 4),
          recentMessages: messages.slice(0, 4),
        });
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) {
    return <div className="text-sm font-mono text-slate-400">Loading dashboard overview...</div>;
  }

  const cards = [
    {
      label: 'Published Projects',
      value: stats.projectsPublished,
      sub: `${stats.projectsDraft} draft(s)`,
      icon: Cpu,
      to: '/admin/dashboard/projects',
    },
    {
      label: 'Journey Entries',
      value: stats.experiences,
      sub: 'Education & Roles',
      icon: Briefcase,
      to: '/admin/dashboard/experience',
    },
    {
      label: 'Research & Lab Notes',
      value: stats.research,
      sub: 'Articles & Docs',
      icon: FlaskConical,
      to: '/admin/dashboard/research',
    },
    {
      label: 'Unread Messages',
      value: stats.unreadMessages,
      sub: 'Contact Inbox',
      icon: Mail,
      to: '/admin/dashboard/contact',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-white">Dashboard Overview</h1>
          <p className="text-sm text-slate-400">
            Manage your VLSI portfolio content, GitHub imports, resume, and publishing state.
          </p>
        </div>
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300"
        >
          <span>View Live Site</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Link
              key={c.label}
              to={c.to}
              className="glass-panel rounded-2xl p-5 hover:border-cyan-400/40 transition-colors space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-slate-400">{c.label}</span>
                <Icon className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="text-3xl font-bold font-display text-white">{c.value}</div>
              <div className="text-xs text-slate-400">{c.sub}</div>
            </Link>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold font-display text-white">Recent Projects</h2>
            <Link
              to="/admin/dashboard/projects"
              className="text-xs font-mono text-cyan-300 inline-flex items-center gap-1"
            >
              Manage <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-2.5">
            {stats.recentProjects.map((p) => (
              <div
                key={p.id}
                className="flex items-center justify-between p-3 rounded-xl bg-[#04070D] border border-slate-800/80"
              >
                <div className="min-w-0 pr-3">
                  <div className="text-sm font-medium text-white truncate">{p.title}</div>
                  <div className="text-xs font-mono text-slate-500">{p.category}</div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase ${
                    p.status === 'published'
                      ? 'bg-emerald-500/15 text-emerald-300'
                      : 'bg-amber-500/15 text-amber-300'
                  }`}
                >
                  {p.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold font-display text-white">Active Resume & Inbox</h2>
            <Link
              to="/admin/dashboard/resume"
              className="text-xs font-mono text-cyan-300 inline-flex items-center gap-1"
            >
              Resume <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="p-4 rounded-xl bg-[#04070D] border border-slate-800/80 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-violet-400" />
              <div>
                <div className="text-sm font-medium text-white">
                  {stats.activeResume ? stats.activeResume.file_name : 'No active PDF uploaded'}
                </div>
                <div className="text-xs text-slate-400">
                  {stats.activeResume
                    ? 'Linked to public Download Resume buttons'
                    : 'Upload a PDF in Resume Manager'}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            {stats.recentMessages.length === 0 ? (
              <p className="text-xs text-slate-500">No contact messages yet.</p>
            ) : (
              stats.recentMessages.map((m) => (
                <div
                  key={m.id}
                  className="p-3 rounded-xl bg-[#04070D] border border-slate-800/80 flex items-center justify-between"
                >
                  <div className="min-w-0 pr-3">
                    <div className="text-xs font-semibold text-white truncate">
                      {m.sender_name} — {m.subject || 'Inquiry'}
                    </div>
                    <div className="text-xs text-slate-400 truncate">{m.message}</div>
                  </div>
                  {!m.is_read && <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
