import React, { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Save, Mail, Trash2, Check } from 'lucide-react';
import { cmsService } from '../../lib/cmsService';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';

export default function AdminContact() {
  const { refreshPublishState } = useOutletContext();
  const toast = useToast();

  const [fullPayload, setFullPayload] = useState(null);
  const [contact, setContact] = useState(null);
  const [messages, setMessages] = useState([]);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  async function load() {
    const [siteRes, msgs] = await Promise.all([
      cmsService.getSiteSettings('draft'),
      cmsService.getContactMessages(),
    ]);
    setFullPayload(siteRes.draft_payload);
    setContact(siteRes.draft_payload.contact);
    setMessages(msgs);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSaveDraft(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const nextPayload = { ...fullPayload, contact };
      await cmsService.saveDraftSettings(nextPayload);
      setFullPayload(nextPayload);
      await refreshPublishState();
      toast.success('Contact info draft saved!');
    } catch (err) {
      toast.error(err.message || 'Failed to save contact info');
    } finally {
      setSaving(false);
    }
  }

  async function toggleRead(msg) {
    await cmsService.markMessageRead(msg.id, !msg.is_read);
    await load();
  }

  async function confirmDeleteMsg() {
    if (!deleteTarget) return;
    await cmsService.deleteContactMessage(deleteTarget.id);
    toast.success('Message deleted');
    setDeleteTarget(null);
    await load();
  }

  if (!contact) return <div className="text-sm font-mono text-slate-400">Loading...</div>;

  return (
    <div className="space-y-8">
      <form onSubmit={handleSaveDraft} className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold font-display text-white">Contact & Inbox</h1>
            <p className="text-sm text-slate-400">
              Update your public email, social links, and review contact form submissions.
            </p>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-cyan-400 text-[#04070D]"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Draft'}</span>
          </button>
        </div>

        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={contact.email || ''}
                onChange={(e) => setContact({ ...contact, email: e.target.value })}
                className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3.5 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                Location
              </label>
              <input
                type="text"
                value={contact.location || ''}
                onChange={(e) => setContact({ ...contact, location: e.target.value })}
                className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3.5 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                GitHub URL
              </label>
              <input
                type="url"
                value={contact.github || ''}
                onChange={(e) => setContact({ ...contact, github: e.target.value })}
                className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3.5 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                LinkedIn URL
              </label>
              <input
                type="url"
                value={contact.linkedin || ''}
                onChange={(e) => setContact({ ...contact, linkedin: e.target.value })}
                className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3.5 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
              Availability Note
            </label>
            <input
              type="text"
              value={contact.availability_note || ''}
              onChange={(e) => setContact({ ...contact, availability_note: e.target.value })}
              className="w-full rounded-xl bg-[#04070D] border border-slate-700 px-3.5 py-2 text-sm text-white"
            />
          </div>
        </div>
      </form>

      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Mail className="w-5 h-5 text-cyan-400" />
          <h2 className="text-lg font-bold font-display text-white">
            Contact Form Inbox ({messages.length})
          </h2>
        </div>

        {messages.length === 0 ? (
          <div className="glass-panel rounded-2xl p-8 text-center text-sm text-slate-400">
            No messages received yet.
          </div>
        ) : (
          <div className="space-y-3">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`glass-panel rounded-2xl p-5 space-y-2 ${
                  !m.is_read ? 'border-cyan-400/40' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white">{m.sender_name}</span>
                      <span className="text-xs font-mono text-cyan-300">{m.sender_email}</span>
                      {!m.is_read && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-400/15 text-cyan-300">
                          New
                        </span>
                      )}
                    </div>
                    {m.subject && <div className="text-xs font-medium text-slate-300 mt-0.5">{m.subject}</div>}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleRead(m)}
                      className="p-2 rounded-lg bg-slate-800 text-emerald-300"
                      title={m.is_read ? 'Mark Unread' : 'Mark Read'}
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(m)}
                      className="p-2 rounded-lg bg-rose-500/10 text-rose-400"
                      title="Delete Message"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{m.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Message"
        message={`Delete message from ${deleteTarget?.sender_name}?`}
        onConfirm={confirmDeleteMsg}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
