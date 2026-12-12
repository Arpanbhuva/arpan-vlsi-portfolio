import React, { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Save, Plus, Trash2 } from 'lucide-react';
import { cmsService } from '../../lib/cmsService';
import { useToast } from '../../context/ToastContext';
import ImageUploader from '../../components/common/ImageUploader';

export default function AdminAbout() {
  const { refreshPublishState } = useOutletContext();
  const toast = useToast();

  const [fullPayload, setFullPayload] = useState(null);
  const [about, setAbout] = useState(null);
  const [newInterest, setNewInterest] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function load() {
      const res = await cmsService.getSiteSettings('draft');
      setFullPayload(res.draft_payload);
      setAbout(res.draft_payload.about);
    }
    load();
  }, []);

  async function handleSaveDraft(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const nextPayload = { ...fullPayload, about };
      await cmsService.saveDraftSettings(nextPayload);
      setFullPayload(nextPayload);
      await refreshPublishState();
      toast.success('About section draft saved!');
    } catch (err) {
      toast.error(err.message || 'Failed to save About draft');
    } finally {
      setSaving(false);
    }
  }

  if (!about) return <div className="text-sm font-mono text-slate-400">Loading...</div>;

  return (
    <form onSubmit={handleSaveDraft} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-white">Manage About Section</h1>
          <p className="text-sm text-slate-400">
            Edit your introduction, journey paragraphs, engineering interests, and lab images.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-cyan-400 text-[#04070D] hover:bg-cyan-300"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Saving...' : 'Save Draft'}</span>
        </button>
      </div>

      <div className="glass-panel rounded-2xl p-6 space-y-5">
        <div>
          <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
            Section Heading
          </label>
          <input
            type="text"
            value={about.heading || ''}
            onChange={(e) => setAbout({ ...about, heading: e.target.value })}
            className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
            Lead Introduction
          </label>
          <textarea
            rows={3}
            value={about.introduction || ''}
            onChange={(e) => setAbout({ ...about, introduction: e.target.value })}
            className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400"
          />
        </div>

        {/* Dynamic Paragraphs */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono uppercase text-slate-400">
              Journey Paragraphs
            </label>
            <button
              type="button"
              onClick={() =>
                setAbout({ ...about, paragraphs: [...(about.paragraphs || []), ''] })
              }
              className="inline-flex items-center gap-1 text-xs text-cyan-300 hover:text-cyan-200"
            >
              <Plus className="w-3.5 h-3.5" /> Add Paragraph
            </button>
          </div>
          {(about.paragraphs || []).map((p, idx) => (
            <div key={idx} className="flex gap-2">
              <textarea
                rows={2}
                value={p}
                onChange={(e) => {
                  const updated = [...about.paragraphs];
                  updated[idx] = e.target.value;
                  setAbout({ ...about, paragraphs: updated });
                }}
                className="flex-1 rounded-xl bg-[#04070D] border border-slate-700 px-4 py-2 text-sm text-white focus:outline-none focus:border-cyan-400"
              />
              <button
                type="button"
                onClick={() => {
                  const updated = about.paragraphs.filter((_, i) => i !== idx);
                  setAbout({ ...about, paragraphs: updated });
                }}
                className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 self-start"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Interests */}
        <div className="space-y-2.5">
          <label className="block text-xs font-mono uppercase text-slate-400">
            Engineering Interests
          </label>
          <div className="flex flex-wrap gap-2">
            {(about.interests || []).map((item, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono bg-cyan-400/10 border border-cyan-400/30 text-cyan-200"
              >
                {item}
                <button
                  type="button"
                  onClick={() =>
                    setAbout({
                      ...about,
                      interests: about.interests.filter((_, i) => i !== idx),
                    })
                  }
                  className="text-slate-400 hover:text-rose-300"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={newInterest}
              onChange={(e) => setNewInterest(e.target.value)}
              placeholder="Add interest (e.g. Static Timing Analysis)"
              className="flex-1 rounded-xl bg-[#04070D] border border-slate-700 px-4 py-2 text-sm text-white focus:outline-none focus:border-cyan-400"
            />
            <button
              type="button"
              onClick={() => {
                if (!newInterest.trim()) return;
                setAbout({
                  ...about,
                  interests: [...(about.interests || []), newInterest.trim()],
                });
                setNewInterest('');
              }}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-medium text-cyan-300"
            >
              Add
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
              Current Learning Focus
            </label>
            <textarea
              rows={3}
              value={about.current_focus || ''}
              onChange={(e) => setAbout({ ...about, current_focus: e.target.value })}
              className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400"
            />
          </div>
          <div>
            <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
              Professional Objective
            </label>
            <textarea
              rows={3}
              value={about.professional_objective || ''}
              onChange={(e) => setAbout({ ...about, professional_objective: e.target.value })}
              className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>

        {/* About Gallery Images */}
        <div className="space-y-3 pt-2 border-t border-slate-800">
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono uppercase text-slate-400">
              Lab / Hardware Images
            </label>
            <button
              type="button"
              onClick={() => setAbout({ ...about, images: [...(about.images || []), ''] })}
              className="inline-flex items-center gap-1 text-xs text-cyan-300"
            >
              <Plus className="w-3.5 h-3.5" /> Add Image Slot
            </button>
          </div>
          {(about.images || []).map((imgUrl, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-[#04070D] border border-slate-800 space-y-3">
              <ImageUploader
                label={`About Image #${idx + 1}`}
                value={imgUrl}
                onChange={(url) => {
                  const updated = [...about.images];
                  updated[idx] = url;
                  setAbout({ ...about, images: updated });
                }}
                folder="about"
              />
              <button
                type="button"
                onClick={() =>
                  setAbout({ ...about, images: about.images.filter((_, i) => i !== idx) })
                }
                className="text-xs text-rose-400 hover:text-rose-300"
              >
                Remove Image Slot
              </button>
            </div>
          ))}
        </div>
      </div>
    </form>
  );
}
