import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Home,
  User,
  Cpu,
  Briefcase,
  FlaskConical,
  FileText,
  Mail,
  Palette,
  LogOut,
  Eye,
  Rocket,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { cmsService } from '../../lib/cmsService';

const NAV_ITEMS = [
  { to: '/admin/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/dashboard/homepage', label: 'Homepage', icon: Home },
  { to: '/admin/dashboard/about', label: 'About Section', icon: User },
  { to: '/admin/dashboard/projects', label: 'Projects & GitHub', icon: Cpu },
  { to: '/admin/dashboard/experience', label: 'Experience', icon: Briefcase },
  { to: '/admin/dashboard/research', label: 'Research & Lab', icon: FlaskConical },
  { to: '/admin/dashboard/resume', label: 'Resume PDF', icon: FileText },
  { to: '/admin/dashboard/contact', label: 'Contact & Inbox', icon: Mail },
  { to: '/admin/dashboard/appearance', label: 'Appearance & Order', icon: Palette },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [hasUnpublished, setHasUnpublished] = useState(false);
  const [publishing, setPublishing] = useState(false);

  async function refreshPublishState() {
    try {
      const res = await cmsService.getSiteSettings('draft');
      setHasUnpublished(Boolean(res.has_unpublished_changes));
    } catch {
      // ignore
    }
  }

  useEffect(() => {
    refreshPublishState();
  }, []);

  async function handlePublish() {
    setPublishing(true);
    try {
      await cmsService.publishSiteChanges();
      setHasUnpublished(false);
      toast.success('All draft changes are now live on the public website!');
    } catch (err) {
      toast.error(err.message || 'Failed to publish changes');
    } finally {
      setPublishing(false);
    }
  }

  async function handleLogout() {
    await logout();
    toast.info('Signed out of Admin Dashboard');
    navigate('/admin', { replace: true });
  }

  return (
    <div className="min-h-screen bg-[#04070D] text-slate-100 flex">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#070B14] border-r border-slate-800/80 flex flex-col transition-transform duration-200 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-16 px-5 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-cyan-400/15 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
              <Cpu className="w-4 h-4" />
            </div>
            <span className="font-mono text-xs font-bold tracking-wider text-white">
              VLSI // CMS
            </span>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-cyan-400/15 text-cyan-300 border border-cyan-400/30'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800/80 space-y-3">
          <div className="text-xs text-slate-400 truncate font-mono">{user?.email}</div>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-medium bg-slate-800/80 hover:bg-rose-500/20 hover:text-rose-200 border border-slate-700 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 h-16 bg-[#04070D]/90 backdrop-blur-xl border-b border-slate-800/80 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-300 hover:bg-slate-800"
            >
              <Menu className="w-5 h-5" />
            </button>
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-mono border ${
                hasUnpublished
                  ? 'bg-amber-500/15 border-amber-400/40 text-amber-200'
                  : 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200'
              }`}
            >
              {hasUnpublished ? 'Unpublished Draft Changes' : 'All Changes Published'}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="/?preview=1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 transition-colors"
            >
              <Eye className="w-3.5 h-3.5 text-cyan-300" />
              <span className="hidden sm:inline">Preview Changes</span>
            </a>

            <button
              type="button"
              onClick={handlePublish}
              disabled={publishing}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-[#04070D] bg-cyan-400 hover:bg-cyan-300 disabled:opacity-60 transition-colors shadow-glow-cyan"
            >
              <Rocket className="w-3.5 h-3.5" />
              <span>{publishing ? 'Publishing...' : 'Publish Changes'}</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          <Outlet context={{ refreshPublishState }} />
        </main>
      </div>
    </div>
  );
}
