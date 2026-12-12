import React, { useEffect, useState } from 'react';
import {
  Plus,
  Edit3,
  Trash2,
  Star,
  ArrowUp,
  ArrowDown,
  Github,
  DownloadCloud,
  Search,
  X,
  Check,
  Loader2,
} from 'lucide-react';
import { cmsService } from '../../lib/cmsService';
import { fetchGitHubRepositories, mapGitHubRepoToProject } from '../../lib/github';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import ImageUploader from '../../components/common/ImageUploader';

const EMPTY_PROJECT = {
  slug: '',
  title: '',
  category: 'VLSI',
  short_description: '',
  full_description: '',
  technologies: [],
  github_url: '',
  github_repo_name: '',
  thumbnail_url: '',
  architecture_diagram_url: '',
  waveform_url: '',
  rtl_screenshot_url: '',
  is_featured: false,
  display_order: 1,
  status: 'published',
};

export default function AdminProjects() {
  const toast = useToast();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const [editing, setEditing] = useState(null);
  const [techInput, setTechInput] = useState('');
  const [saving, setSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // GitHub Importer State
  const [ghOpen, setGhOpen] = useState(false);
  const [ghUsername, setGhUsername] = useState('Arpanbhuva');
  const [ghRepos, setGhRepos] = useState([]);
  const [ghLoading, setGhLoading] = useState(false);
  const [selectedRepos, setSelectedRepos] = useState([]);
  const [importing, setImporting] = useState(false);

  async function loadProjects() {
    setLoading(true);
    try {
      const data = await cmsService.getProjects({ includeDrafts: true });
      setProjects(data);
    } catch (err) {
      toast.error(err.message || 'Failed to load projects');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProjects();
  }, []);

  function openNew() {
    setEditing({ ...EMPTY_PROJECT, display_order: projects.length + 1 });
    setTechInput('');
  }

  function openEdit(proj) {
    setEditing({ ...proj });
    setTechInput((proj.technologies || []).join(', '));
  }

  async function handleSave(e) {
    e.preventDefault();
    if (!editing.title.trim()) {
      toast.error('Project title is required');
      return;
    }

    const slug =
      editing.slug.trim() ||
      editing.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    const technologies = techInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      ...editing,
      slug,
      technologies,
    };

    setSaving(true);
    try {
      if (editing.id) {
        const { id, created_at, updated_at, ...updates } = payload;
        await cmsService.updateProject(id, updates);
        toast.success('Project updated');
      } else {
        await cmsService.createProject(payload);
        toast.success('Project created');
      }
      setEditing(null);
      await loadProjects();
    } catch (err) {
      toast.error(err.message || 'Failed to save project');
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleFeatured(proj) {
    try {
      await cmsService.updateProject(proj.id, { is_featured: !proj.is_featured });
      await loadProjects();
      toast.success(proj.is_featured ? 'Removed from featured' : 'Marked as featured');
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleToggleStatus(proj) {
    const nextStatus = proj.status === 'published' ? 'draft' : 'published';
    try {
      await cmsService.updateProject(proj.id, { status: nextStatus });
      await loadProjects();
      toast.success(`Project set to ${nextStatus}`);
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleMove(index, direction) {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= projects.length) return;
    const current = projects[index];
    const neighbor = projects[targetIdx];
    try {
      await Promise.all([
        cmsService.updateProject(current.id, { display_order: targetIdx + 1 }),
        cmsService.updateProject(neighbor.id, { display_order: index + 1 }),
      ]);
      await loadProjects();
    } catch (err) {
      toast.error(err.message || 'Reorder failed');
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await cmsService.deleteProject(deleteTarget.id);
      toast.success('Project deleted');
      setDeleteTarget(null);
      await loadProjects();
    } catch (err) {
      toast.error(err.message || 'Failed to delete project');
    } finally {
      setDeleting(false);
    }
  }

  async function handleFetchGitHub() {
    setGhLoading(true);
    try {
      const repos = await fetchGitHubRepositories(ghUsername);
      setGhRepos(repos);
      setSelectedRepos([]);
    } catch (err) {
      toast.error(err.message || 'Failed to fetch GitHub repositories');
    } finally {
      setGhLoading(false);
    }
  }

  function toggleRepoSelection(repoId) {
    setSelectedRepos((prev) =>
      prev.includes(repoId) ? prev.filter((id) => id !== repoId) : [...prev, repoId]
    );
  }

  async function handleImportSelected() {
    if (selectedRepos.length === 0) return;
    setImporting(true);
    try {
      const existingNames = new Set(projects.map((p) => p.github_repo_name));
      let importedCount = 0;

      for (const repo of ghRepos) {
        if (!selectedRepos.includes(repo.id)) continue;
        if (existingNames.has(repo.name)) continue;

        const payload = mapGitHubRepoToProject(repo, projects.length + importedCount);
        await cmsService.createProject(payload);
        importedCount += 1;
      }

      toast.success(
        importedCount > 0
          ? `Imported ${importedCount} repository(ies) as drafts. Customize descriptions & images!`
          : 'Selected repositories are already imported.'
      );
      setGhOpen(false);
      await loadProjects();
    } catch (err) {
      toast.error(err.message || 'GitHub import failed');
    } finally {
      setImporting(false);
    }
  }

  const filtered = projects.filter((p) => {
    const q = search.trim().toLowerCase();
    return (
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.technologies || []).some((t) => t.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-white">Projects & GitHub Sync</h1>
          <p className="text-sm text-slate-400">
            Create, edit, reorder, upload RTL/waveform diagrams, or import from GitHub.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => {
              setGhOpen(true);
              if (ghRepos.length === 0) handleFetchGitHub();
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300"
          >
            <Github className="w-4 h-4" />
            <span>Import from GitHub</span>
          </button>

          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-cyan-400 text-[#04070D] hover:bg-cyan-300"
          >
            <Plus className="w-4 h-4" />
            <span>New Project</span>
          </button>
        </div>
      </div>

      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search projects..."
          className="w-full rounded-xl bg-[#0B1221] border border-slate-700/80 pl-10 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
        />
      </div>

      {loading ? (
        <div className="text-sm font-mono text-slate-400">Loading projects...</div>
      ) : (
        <div className="space-y-3">
          {filtered.map((proj, idx) => (
            <div
              key={proj.id}
              className="glass-panel rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4 min-w-0">
                <div className="w-16 h-14 rounded-xl bg-[#04070D] border border-slate-800 overflow-hidden shrink-0 flex items-center justify-center">
                  {proj.thumbnail_url ? (
                    <img
                      src={proj.thumbnail_url}
                      alt={proj.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-[10px] font-mono text-slate-500">{proj.category}</span>
                  )}
                </div>

                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold font-display text-white truncate">
                      {proj.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => handleToggleStatus(proj)}
                      className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase cursor-pointer ${
                        proj.status === 'published'
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                          : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                      }`}
                    >
                      {proj.status}
                    </button>
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-1">{proj.short_description}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleMove(idx, -1)}
                  disabled={idx === 0}
                  className="p-2 rounded-lg bg-slate-800/80 text-slate-300 hover:text-white disabled:opacity-30"
                  title="Move Up"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(idx, 1)}
                  disabled={idx === filtered.length - 1}
                  className="p-2 rounded-lg bg-slate-800/80 text-slate-300 hover:text-white disabled:opacity-30"
                  title="Move Down"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleFeatured(proj)}
                  className={`p-2 rounded-lg border transition-colors ${
                    proj.is_featured
                      ? 'bg-violet-500/20 border-violet-400/50 text-violet-300'
                      : 'bg-slate-800/80 border-slate-700 text-slate-400 hover:text-white'
                  }`}
                  title="Feature / Unfeature"
                >
                  <Star className={`w-4 h-4 ${proj.is_featured ? 'fill-violet-300' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(proj)}
                  className="p-2 rounded-lg bg-slate-800/80 border border-slate-700 text-cyan-300 hover:bg-slate-700"
                  title="Edit Project"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(proj)}
                  className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 hover:bg-rose-500/20"
                  title="Delete Project"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Project Add/Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSave}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0B1221] border border-slate-700 p-6 sm:p-8 space-y-5 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold font-display text-white">
                {editing.id ? 'Edit Project' : 'Create New Project'}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-2 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3.5 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                  URL Slug
                </label>
                <input
                  type="text"
                  value={editing.slug}
                  onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                  placeholder="auto-generated-from-title"
                  className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3.5 py-2 text-sm text-white font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                  Category
                </label>
                <select
                  value={editing.category}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                  className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3.5 py-2 text-sm text-white"
                >
                  <option value="VLSI">VLSI</option>
                  <option value="RTL Design">RTL Design</option>
                  <option value="FPGA">FPGA</option>
                  <option value="Hardware">Hardware</option>
                  <option value="Embedded & IoT">Embedded & IoT</option>
                  <option value="ASIC">ASIC</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                  Publish Status
                </label>
                <select
                  value={editing.status}
                  onChange={(e) => setEditing({ ...editing, status: e.target.value })}
                  className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3.5 py-2 text-sm text-white"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
              <div className="flex items-end pb-2">
                <label className="inline-flex items-center gap-2 text-sm text-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(editing.is_featured)}
                    onChange={(e) => setEditing({ ...editing, is_featured: e.target.checked })}
                    className="rounded border-slate-600"
                  />
                  <span>Featured Project</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                Short Summary
              </label>
              <textarea
                rows={2}
                value={editing.short_description}
                onChange={(e) => setEditing({ ...editing, short_description: e.target.value })}
                className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3.5 py-2 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                Full Engineering Description
              </label>
              <textarea
                rows={4}
                value={editing.full_description}
                onChange={(e) => setEditing({ ...editing, full_description: e.target.value })}
                className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3.5 py-2 text-sm text-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                  Technologies (comma separated)
                </label>
                <input
                  type="text"
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  placeholder="Verilog, SystemVerilog, Intel Quartus"
                  className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3.5 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                  GitHub Repository URL
                </label>
                <input
                  type="url"
                  value={editing.github_url || ''}
                  onChange={(e) => setEditing({ ...editing, github_url: e.target.value })}
                  className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3.5 py-2 text-sm text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-slate-800">
              <ImageUploader
                label="Project Thumbnail"
                value={editing.thumbnail_url}
                onChange={(url) => setEditing({ ...editing, thumbnail_url: url })}
                folder="thumbnails"
              />
              <ImageUploader
                label="Architecture Diagram"
                value={editing.architecture_diagram_url}
                onChange={(url) => setEditing({ ...editing, architecture_diagram_url: url })}
                folder="diagrams"
              />
              <ImageUploader
                label="Simulation Waveform"
                value={editing.waveform_url}
                onChange={(url) => setEditing({ ...editing, waveform_url: url })}
                folder="waveforms"
              />
              <ImageUploader
                label="RTL Screenshot"
                value={editing.rtl_screenshot_url}
                onChange={(url) => setEditing({ ...editing, rtl_screenshot_url: url })}
                folder="rtl"
              />
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 rounded-xl text-xs font-medium bg-slate-800 text-slate-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-xl text-xs font-semibold bg-cyan-400 text-[#04070D] hover:bg-cyan-300"
              >
                {saving ? 'Saving...' : 'Save Project'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* GitHub Repository Importer Modal */}
      {ghOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl bg-[#0B1221] border border-slate-700 p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Github className="w-5 h-5 text-cyan-300" />
                <h2 className="text-lg font-bold font-display text-white">
                  Import GitHub Repositories
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setGhOpen(false)}
                className="p-2 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={ghUsername}
                onChange={(e) => setGhUsername(e.target.value)}
                className="flex-1 rounded-xl bg-[#04070D] border border-slate-700 px-3.5 py-2 text-sm text-white font-mono"
              />
              <button
                type="button"
                onClick={handleFetchGitHub}
                disabled={ghLoading}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-cyan-300"
              >
                {ghLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <DownloadCloud className="w-4 h-4" />
                )}
                <span>Fetch Repos</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {ghRepos.map((repo) => {
                const alreadyImported = projects.some((p) => p.github_repo_name === repo.name);
                const checked = selectedRepos.includes(repo.id);
                return (
                  <button
                    key={repo.id}
                    type="button"
                    disabled={alreadyImported}
                    onClick={() => toggleRepoSelection(repo.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-colors flex items-start justify-between gap-3 ${
                      alreadyImported
                        ? 'bg-slate-900/40 border-slate-800 opacity-55 cursor-not-allowed'
                        : checked
                          ? 'bg-cyan-400/10 border-cyan-400/50'
                          : 'bg-[#04070D] border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white">{repo.name}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-cyan-300">
                          {repo.language}
                        </span>
                        {alreadyImported && (
                          <span className="text-[10px] font-mono text-emerald-400">
                            Already Imported
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 line-clamp-2">
                        {repo.description || 'No description on GitHub.'}
                      </p>
                    </div>
                    {!alreadyImported && (
                      <div
                        className={`w-5 h-5 rounded flex items-center justify-center border shrink-0 mt-1 ${
                          checked
                            ? 'bg-cyan-400 border-cyan-400 text-[#04070D]'
                            : 'border-slate-600'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" />}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setGhOpen(false)}
                className="px-4 py-2 rounded-xl text-xs bg-slate-800 text-slate-300"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleImportSelected}
                disabled={selectedRepos.length === 0 || importing}
                className="px-5 py-2 rounded-xl text-xs font-semibold bg-cyan-400 text-[#04070D] disabled:opacity-50"
              >
                {importing ? 'Importing...' : `Import Selected (${selectedRepos.length})`}
              </button>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Project"
        message={`Are you sure you want to delete "${deleteTarget?.title}"?`}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
        loading={deleting}
      />
    </div>
  );
}
