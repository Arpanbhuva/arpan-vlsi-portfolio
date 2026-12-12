import React, { useState } from 'react';
import { Mail, Github, Linkedin, Download, Send, MapPin, CheckCircle2 } from 'lucide-react';
import { cmsService } from '../../lib/cmsService';
import { useToast } from '../../context/ToastContext';

export default function ContactSection({ contact, activeResume }) {
  const [form, setForm] = useState({
    sender_name: '',
    sender_email: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const toast = useToast();

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.sender_name.trim() || !form.sender_email.trim() || !form.message.trim()) {
      toast.error('Please fill in your name, email, and message.');
      return;
    }

    setSubmitting(true);
    try {
      await cmsService.submitContactMessage(form);
      setSent(true);
      setForm({ sender_name: '', sender_email: '', subject: '', message: '' });
      toast.success('Message sent! Thank you for reaching out.');
    } catch (err) {
      toast.error(err.message || 'Could not send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
                05 // Connect
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold font-display text-white">
                Let&apos;s Build Silicon Together
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                {contact?.availability_note ||
                  'Open to VLSI, RTL Design, and Embedded Systems internships and collaborations.'}
              </p>
            </div>

            <div className="space-y-3">
              {contact?.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-3 p-3.5 rounded-xl glass-panel hover:border-cyan-400/40 transition-colors"
                >
                  <Mail className="w-5 h-5 text-cyan-400" />
                  <div>
                    <div className="text-[11px] font-mono uppercase text-slate-400">Email</div>
                    <div className="text-sm text-white">{contact.email}</div>
                  </div>
                </a>
              )}

              {contact?.linkedin && (
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-xl glass-panel hover:border-cyan-400/40 transition-colors"
                >
                  <Linkedin className="w-5 h-5 text-cyan-400" />
                  <div>
                    <div className="text-[11px] font-mono uppercase text-slate-400">LinkedIn</div>
                    <div className="text-sm text-white">{contact.linkedin}</div>
                  </div>
                </a>
              )}

              {contact?.github && (
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-xl glass-panel hover:border-cyan-400/40 transition-colors"
                >
                  <Github className="w-5 h-5 text-cyan-400" />
                  <div>
                    <div className="text-[11px] font-mono uppercase text-slate-400">GitHub</div>
                    <div className="text-sm text-white">{contact.github}</div>
                  </div>
                </a>
              )}

              {contact?.location && (
                <div className="flex items-center gap-3 p-3.5 rounded-xl glass-panel">
                  <MapPin className="w-5 h-5 text-violet-400" />
                  <div>
                    <div className="text-[11px] font-mono uppercase text-slate-400">Location</div>
                    <div className="text-sm text-white">{contact.location}</div>
                  </div>
                </div>
              )}

              {activeResume?.file_url && (
                <a
                  href={activeResume.file_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  download={activeResume.file_name || 'Resume.pdf'}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-violet-500/15 border border-violet-400/40 text-violet-200 hover:bg-violet-500/25 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume PDF</span>
                </a>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="glass-panel rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <h3 className="text-xl font-bold font-display text-white">Send a Message</h3>

              {sent && (
                <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-200 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Your message has been delivered to the inbox.</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.sender_name}
                    onChange={(e) => setForm({ ...form, sender_name: e.target.value })}
                    placeholder="Recruiter or Engineer Name"
                    className="w-full rounded-xl bg-[#04070D] border border-slate-700/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={form.sender_email}
                    onChange={(e) => setForm({ ...form, sender_email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full rounded-xl bg-[#04070D] border border-slate-700/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="VLSI Internship / RTL Collaboration"
                  className="w-full rounded-xl bg-[#04070D] border border-slate-700/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
                  Message *
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share details about the role, project, or collaboration..."
                  className="w-full rounded-xl bg-[#04070D] border border-slate-700/80 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-[#04070D] disabled:opacity-60 transition-all shadow-glow-cyan"
                style={{ backgroundColor: 'var(--accent-primary, #00F0FF)' }}
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Sending...' : 'Transmit Message'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
