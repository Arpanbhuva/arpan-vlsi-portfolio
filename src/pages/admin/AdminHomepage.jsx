import React, { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Save } from 'lucide-react';
import { cmsService } from '../../lib/cmsService';
import { useToast } from '../../context/ToastContext';
import ImageUploader from '../../components/common/ImageUploader';

export default function AdminHomepage() {
  const { refreshPublishState } = useOutletContext();
  const toast = useToast();

  const [fullPayload, setFullPayload] = useState(null);
  const [homepage, setHomepage] = useState(null);
  const [contact, setContact] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function load() {
      const res = await cmsService.getSiteSettings('draft');
      setFullPayload(res.draft_payload);
      setHomepage(res.draft_payload.homepage);
      setContact(res.draft_payload.contact);
    }
    load();
  }, []);

  async function handleSaveDraft(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const nextPayload = {
        ...fullPayload,
        homepage,
        contact,
      };
      await cmsService.saveDraftSettings(nextPayload);
      setFullPayload(nextPayload);
      await refreshPublishState();
      toast.success('Homepage draft saved! Click "Publish Changes" when ready to go live.');
    } catch (err) {
      toast.error(err.message || 'Failed to save homepage draft');
    } finally {
      setSaving(false);
    }
  }

  if (!homepage) return <div className="text-sm font-mono text-slate-400">Loading...</div>;

  return (
    <form onSubmit={handleSaveDraft} className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-white">Manage Homepage</h1>
          <p className="text-sm text-slate-400">
            Update hero heading, tagline, introduction, profile image, and illustration style.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-cyan-400 text-[#04070D] hover:bg-cyan-300 disabled:opacity-60"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Saving...' : 'Save Draft'}</span>
        </button>
      </div>

      <div className="glass-panel rounded-2xl p-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
              Main Heading (Name)
            </label>
            <input
              type="text"
              required
              value={homepage.heading || ''}
              onChange={(e) => setHomepage({ ...homepage, heading: e.target.value })}
              className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
              Role Badge
            </label>
            <input
              type="text"
              value={homepage.role_badge || ''}
              onChange={(e) => setHomepage({ ...homepage, role_badge: e.target.value })}
              className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
            Professional Tagline
          </label>
          <input
            type="text"
            required
            value={homepage.tagline || ''}
            onChange={(e) => setHomepage({ ...homepage, tagline: e.target.value })}
            className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
            Hero Introduction
          </label>
          <textarea
            rows={3}
            value={homepage.introduction || ''}
            onChange={(e) => setHomepage({ ...homepage, introduction: e.target.value })}
            className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400"
          />
        </div>

        <div>
          <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
            Hero Illustration Mode
          </label>
          <select
            value={homepage.hero_illustration_mode || 'silicon_die'}
            onChange={(e) =>
              setHomepage({ ...homepage, hero_illustration_mode: e.target.value })
            }
            className="w-full sm:w-72 rounded-xl bg-[#04070D] border border-slate-700 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400"
          >
            <option value="silicon_die">Animated Silicon Die & IC Pins</option>
            <option value="wafer_grid">Rotating Silicon Wafer Grid</option>
          </select>
        </div>

        <ImageUploader
          label="Profile Image"
          value={homepage.profile_image_url}
          onChange={(url) => setHomepage({ ...homepage, profile_image_url: url })}
          folder="profile"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-800">
          <div>
            <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
              GitHub URL
            </label>
            <input
              type="url"
              value={contact?.github || ''}
              onChange={(e) => setContact({ ...contact, github: e.target.value })}
              className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
              LinkedIn URL
            </label>
            <input
              type="url"
              value={contact?.linkedin || ''}
              onChange={(e) => setContact({ ...contact, linkedin: e.target.value })}
              className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>
      </div>
    </form>
  );
}
