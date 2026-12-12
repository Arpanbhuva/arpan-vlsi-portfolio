import React, { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Save, ArrowUp, ArrowDown, Rocket } from 'lucide-react';
import { cmsService } from '../../lib/cmsService';
import { useToast } from '../../context/ToastContext';
import ImageUploader from '../../components/common/ImageUploader';

const SECTION_NAMES = {
  hero: 'Hero / Semiconductor Showcase',
  about: 'About & Engineering Focus',
  projects: 'Projects Gallery',
  experience: 'Experience & Journey Timeline',
  research: 'Research & Engineering Lab',
  contact: 'Contact Form & Links',
};

export default function AdminAppearance() {
  const { refreshPublishState } = useOutletContext();
  const toast = useToast();

  const [fullPayload, setFullPayload] = useState(null);
  const [appearance, setAppearance] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function load() {
      const res = await cmsService.getSiteSettings('draft');
      setFullPayload(res.draft_payload);
      setAppearance(res.draft_payload.appearance);
    }
    load();
  }, []);

  function moveSection(idx, dir) {
    const order = [...(appearance.section_order || [])];
    const target = idx + dir;
    if (target < 0 || target >= order.length) return;
    [order[idx], order[target]] = [order[target], order[idx]];
    setAppearance({ ...appearance, section_order: order });
  }

  function toggleSection(key) {
    setAppearance({
      ...appearance,
      enabled_sections: {
        ...(appearance.enabled_sections || {}),
        [key]: !(appearance.enabled_sections?.[key] !== false),
      },
    });
  }

  async function handleSaveDraft(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const nextPayload = { ...fullPayload, appearance };
      await cmsService.saveDraftSettings(nextPayload);
      setFullPayload(nextPayload);
      await refreshPublishState();
      toast.success('Appearance & section order saved as draft!');
    } catch (err) {
      toast.error(err.message || 'Failed to save appearance');
    } finally {
      setSaving(false);
    }
  }

  async function handlePublishNow() {
    setSaving(true);
    try {
      const nextPayload = { ...fullPayload, appearance };
      await cmsService.saveDraftSettings(nextPayload);
      await cmsService.publishSiteChanges();
      await refreshPublishState();
      toast.success('Appearance changes published to live site!');
    } catch (err) {
      toast.error(err.message || 'Publish failed');
    } finally {
      setSaving(false);
    }
  }

  if (!appearance) return <div className="text-sm font-mono text-slate-400">Loading...</div>;

  return (
    <form onSubmit={handleSaveDraft} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-white">
            Website Appearance & Section Order
          </h1>
          <p className="text-sm text-slate-400">
            Customize accent colors, logo, section visibility, and homepage section order.
          </p>
        </div>
        <div className="flex gap-2.5">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 text-cyan-300"
          >
            <Save className="w-4 h-4" />
            <span>Save Draft</span>
          </button>
          <button
            type="button"
            onClick={handlePublishNow}
            disabled={saving}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-cyan-400 text-[#04070D] hover:bg-cyan-300"
          >
            <Rocket className="w-4 h-4" />
            <span>Publish Now</span>
          </button>
        </div>
      </div>

      <div className="glass-panel rounded-2xl p-6 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
              Primary Accent (Cyan)
            </label>
            <div className="flex items-center gap-2.5">
              <input
                type="color"
                value={appearance.accent_primary || '#00F0FF'}
                onChange={(e) =>
                  setAppearance({ ...appearance, accent_primary: e.target.value })
                }
                className="h-10 w-12 rounded bg-transparent border border-slate-700 cursor-pointer"
              />
              <input
                type="text"
                value={appearance.accent_primary || '#00F0FF'}
                onChange={(e) =>
                  setAppearance({ ...appearance, accent_primary: e.target.value })
                }
                className="flex-1 rounded-xl bg-[#04070D] border border-slate-700 px-3 py-2 text-xs font-mono text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
              Secondary Accent (Violet)
            </label>
            <div className="flex items-center gap-2.5">
              <input
                type="color"
                value={appearance.accent_secondary || '#8B5CF6'}
                onChange={(e) =>
                  setAppearance({ ...appearance, accent_secondary: e.target.value })
                }
                className="h-10 w-12 rounded bg-transparent border border-slate-700 cursor-pointer"
              />
              <input
                type="text"
                value={appearance.accent_secondary || '#8B5CF6'}
                onChange={(e) =>
                  setAppearance({ ...appearance, accent_secondary: e.target.value })
                }
                className="flex-1 rounded-xl bg-[#04070D] border border-slate-700 px-3 py-2 text-xs font-mono text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
              Brand / Logo Text
            </label>
            <input
              type="text"
              value={appearance.logo_text || ''}
              onChange={(e) => setAppearance({ ...appearance, logo_text: e.target.value })}
              className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3.5 py-2.5 text-sm font-mono text-white"
            />
          </div>
        </div>

        <ImageUploader
          label="Website Logo Image (optional)"
          value={appearance.logo_url}
          onChange={(url) => setAppearance({ ...appearance, logo_url: url })}
          folder="branding"
        />

        <div className="space-y-3 pt-2 border-t border-slate-800">
          <label className="block text-xs font-mono uppercase text-slate-400">
            Homepage Section Visibility & Order
          </label>
          <div className="space-y-2">
            {(appearance.section_order || []).map((key, idx) => {
              const enabled = appearance.enabled_sections?.[key] !== false;
              return (
                <div
                  key={key}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-[#04070D] border border-slate-800"
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={enabled}
                      onChange={() => toggleSection(key)}
                      className="rounded border-slate-600"
                    />
                    <span className="text-sm font-medium text-white">
                      {SECTION_NAMES[key] || key}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => moveSection(idx, -1)}
                      disabled={idx === 0}
                      className="p-1.5 rounded-lg bg-slate-800 text-slate-300 disabled:opacity-30"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveSection(idx, 1)}
                      disabled={idx === appearance.section_order.length - 1}
                      className="p-1.5 rounded-lg bg-slate-800 text-slate-300 disabled:opacity-30"
                    >
                      <ArrowDown className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </form>
  );
}
