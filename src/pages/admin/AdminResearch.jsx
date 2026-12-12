import React, { useEffect, useState } from 'react';
import { Plus, Edit3, Trash2, X, Upload } from 'lucide-react';
import { cmsService } from '../../lib/cmsService';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import ImageUploader from '../../components/common/ImageUploader';

const EMPTY_RESEARCH = {
  title: '',
  category: 'RTL Experiment',
  summary: '',
  content_markdown: '',
  document_url: '',
  image_url: '',
  external_url: '',
  tags: [],
  published_date: '',
  display_order: 1,
  status: 'published',
};

export default function AdminResearch() {
  const toast = useToast();
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [tagsText, setTagsText] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  async function load() {
    const data = await cmsService.getResearchItems({ includeDrafts: true });
    setItems(data);
  }

  useEffect(() => {
    load();
  }, []);

  function openNew() {
    setEditing({ ...EMPTY_RESEARCH, display_order: items.length + 1 });
    setTagsText('');
  }

  function openEdit(item) {
    setEditing({ ...item });
    setTagsText((item.tags || []).join(', '));
  }

  async function handlePdfUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPdf(true);
    try {
      const url = await cmsService.uploadAsset(file, 'research-docs');
      setEditing((prev) => ({ ...prev, document_url: url }));
      toast.success('Technical document uploaded');
    } catch (err) {
      toast.error(err.message || 'Upload failed');
    } finally {
      setUploadingPdf(false);
    }
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const tags = tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);
      const payload = { ...editing, tags };

      if (editing.id) {
        const { id, created_at, updated_at, ...updates } = payload;
        await cmsService.updateResearchItem(id, updates);
        toast.success('Research article updated');
      } else {
        await cmsService.createResearchItem(payload);
        toast.success('Research article created');
      }
      setEditing(null);
      await load();
    } catch (err) {
      toast.error(err.message || 'Failed to save research item');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    await cmsService.deleteResearchItem(deleteTarget.id);
    toast.success('Research item deleted');
    setDeleteTarget(null);
    await load();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-white">Research & Engineering</h1>
          <p className="text-sm text-slate-400">
            Publish RTL experiments, digital architecture notes, ASIC research, and technical PDFs.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-cyan-400 text-[#04070D]"
        >
          <Plus className="w-4 h-4" /> Add Article
        </button>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="glass-panel rounded-2xl p-5 flex items-center justify-between gap-4"
          >
            <div className="min-w-0">
              <span className="text-[10px] font-mono uppercase text-violet-300">
                {item.category} · {item.published_date || 'Undated'}
              </span>
              <h3 className="text-base font-bold text-white truncate">{item.title}</h3>
              <p className="text-xs text-slate-400 line-clamp-1">{item.summary}</p>
            </div>
            <div className="flex gap-2 shrink-0">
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
                {editing.id ? 'Edit Research Item' : 'New Research / Engineering Note'}
              </h2>
              <button type="button" onClick={() => setEditing(null)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                Title *
              </label>
              <input
                required
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3 py-2 text-sm text-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                  Category
                </label>
                <select
                  value={editing.category}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                  className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3 py-2 text-sm text-white"
                >
                  <option value="RTL Experiment">RTL Experiment</option>
                  <option value="Digital Architecture">Digital Architecture</option>
                  <option value="ASIC Research">ASIC Research</option>
                  <option value="Signal Integrity">Signal Integrity</option>
                  <option value="Technical Documentation">Technical Documentation</option>
                  <option value="Engineering Article">Engineering Article</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                  Date
                </label>
                <input
                  value={editing.published_date || ''}
                  onChange={(e) => setEditing({ ...editing, published_date: e.target.value })}
                  placeholder="2026-08"
                  className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                  Status
                </label>
                <select
                  value={editing.status}
                  onChange={(e) => setEditing({ ...editing, status: e.target.value })}
                  className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3 py-2 text-sm text-white"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                Summary
              </label>
              <textarea
                rows={2}
                value={editing.summary}
                onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
                className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3 py-2 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                Detailed Technical Content
              </label>
              <textarea
                rows={5}
                value={editing.content_markdown}
                onChange={(e) => setEditing({ ...editing, content_markdown: e.target.value })}
                className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3 py-2 text-sm text-white font-mono"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                  Tags (comma separated)
                </label>
                <input
                  value={tagsText}
                  onChange={(e) => setTagsText(e.target.value)}
                  className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3 py-2 text-sm text-white"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                  External Reference URL
                </label>
                <input
                  type="url"
                  value={editing.external_url || ''}
                  onChange={(e) => setEditing({ ...editing, external_url: e.target.value })}
                  className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3 py-2 text-sm text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                Technical Document (PDF)
              </label>
              <div className="flex gap-2 items-center">
                <label className="cursor-pointer inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-800 text-xs text-cyan-300">
                  <Upload className="w-4 h-4" />
                  <span>{uploadingPdf ? 'Uploading...' : 'Upload PDF'}</span>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={handlePdfUpload}
                    className="hidden"
                  />
                </label>
                <input
                  type="url"
                  value={editing.document_url || ''}
                  onChange={(e) => setEditing({ ...editing, document_url: e.target.value })}
                  placeholder="Or paste PDF URL..."
                  className="flex-1 rounded-xl bg-[#04070D] border border-slate-700 px-3 py-2 text-xs text-white"
                />
              </div>
            </div>

            <ImageUploader
              label="Diagram / Cover Image"
              value={editing.image_url}
              onChange={(url) => setEditing({ ...editing, image_url: url })}
              folder="research"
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
                {saving ? 'Saving...' : 'Save Article'}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Research Article"
        message={`Delete "${deleteTarget?.title}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
