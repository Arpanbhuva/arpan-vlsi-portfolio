import React, { useEffect, useState } from 'react';
import { Plus, Edit3, Trash2, X } from 'lucide-react';
import { cmsService } from '../../lib/cmsService';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import ImageUploader from '../../components/common/ImageUploader';

const EMPTY_EXP = {
  title: '',
  organization: '',
  role_type: 'Internship',
  start_date: '',
  end_date: '',
  is_current: false,
  location: '',
  description: '',
  highlights: [],
  logo_url: '',
  display_order: 1,
  status: 'published',
};

export default function AdminExperience() {
  const toast = useToast();
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [highlightsText, setHighlightsText] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  async function load() {
    const data = await cmsService.getExperiences({ includeDrafts: true });
    setItems(data);
  }

  useEffect(() => {
    load();
  }, []);

  function openNew() {
    setEditing({ ...EMPTY_EXP, display_order: items.length + 1 });
    setHighlightsText('');
  }

  function openEdit(item) {
    setEditing({ ...item });
    setHighlightsText((item.highlights || []).join('\n'));
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const highlights = highlightsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);
      const payload = { ...editing, highlights };

      if (editing.id) {
        const { id, created_at, updated_at, ...updates } = payload;
        await cmsService.updateExperience(id, updates);
        toast.success('Experience updated');
      } else {
        await cmsService.createExperience(payload);
        toast.success('Experience added');
      }
      setEditing(null);
      await load();
    } catch (err) {
      toast.error(err.message || 'Failed to save experience');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    await cmsService.deleteExperience(deleteTarget.id);
    toast.success('Experience deleted');
    setDeleteTarget(null);
    await load();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-white">Experience & Journey</h1>
          <p className="text-sm text-slate-400">
            Manage education, internships, technical milestones, and research roles.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-cyan-400 text-[#04070D]"
        >
          <Plus className="w-4 h-4" /> Add Entry
        </button>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="glass-panel rounded-2xl p-5 flex items-center justify-between gap-4"
          >
            <div>
              <span className="text-[10px] font-mono uppercase text-violet-300">
                {item.role_type} · {item.start_date} — {item.is_current ? 'Present' : item.end_date}
              </span>
              <h3 className="text-base font-bold text-white">{item.title}</h3>
              <p className="text-xs text-cyan-300">{item.organization}</p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => openEdit(item)}
                className="p-2 rounded-lg bg-slate-800 text-cyan-300"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(item)}
                className="p-2 rounded-lg bg-rose-500/10 text-rose-400"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSave}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0B1221] border border-slate-700 p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">
                {editing.id ? 'Edit Entry' : 'Add Experience / Education'}
              </h2>
              <button type="button" onClick={() => setEditing(null)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                  Role / Degree Title *
                </label>
                <input
                  required
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                  Organization / University *
                </label>
                <input
                  required
                  value={editing.organization}
                  onChange={(e) => setEditing({ ...editing, organization: e.target.value })}
                  className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3 py-2 text-sm text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1">Type</label>
                <select
                  value={editing.role_type}
                  onChange={(e) => setEditing({ ...editing, role_type: e.target.value })}
                  className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3 py-2 text-sm text-white"
                >
                  <option value="Education">Education</option>
                  <option value="Internship">Internship</option>
                  <option value="Experience">Experience</option>
                  <option value="Milestone">Milestone</option>
                  <option value="Research">Research</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                  Start Date
                </label>
                <input
                  value={editing.start_date}
                  onChange={(e) => setEditing({ ...editing, start_date: e.target.value })}
                  placeholder="2025-05"
                  className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                  End Date
                </label>
                <input
                  value={editing.end_date}
                  disabled={editing.is_current}
                  onChange={(e) => setEditing({ ...editing, end_date: e.target.value })}
                  placeholder="2025-08"
                  className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3 py-2 text-sm text-white disabled:opacity-40"
                />
              </div>
            </div>

            <div className="flex items-center gap-6">
              <label className="inline-flex items-center gap-2 text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={Boolean(editing.is_current)}
                  onChange={(e) => setEditing({ ...editing, is_current: e.target.checked })}
                />
                Currently Active / Ongoing
              </label>
              <input
                value={editing.location || ''}
                onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                placeholder="Location (e.g. Bengaluru, India)"
                className="flex-1 rounded-xl bg-[#04070D] border border-slate-700 px-3 py-2 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                Description
              </label>
              <textarea
                rows={3}
                value={editing.description}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3 py-2 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                Key Highlights (one per line)
              </label>
              <textarea
                rows={3}
                value={highlightsText}
                onChange={(e) => setHighlightsText(e.target.value)}
                className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3 py-2 text-sm text-white"
              />
            </div>

            <ImageUploader
              label="Organization Logo"
              value={editing.logo_url}
              onChange={(url) => setEditing({ ...editing, logo_url: url })}
              folder="logos"
            />

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 rounded-xl text-xs bg-slate-800 text-slate-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-xl text-xs font-semibold bg-cyan-400 text-[#04070D]"
              >
                {saving ? 'Saving...' : 'Save Entry'}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Experience Entry"
        message={`Delete "${deleteTarget?.title}" at ${deleteTarget?.organization}?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
