import React, { useEffect, useState } from 'react';
import { Upload, FileText, CheckCircle2, Trash2, ExternalLink } from 'lucide-react';
import { cmsService } from '../../lib/cmsService';
import { useToast } from '../../context/ToastContext';
import ConfirmDialog from '../../components/common/ConfirmDialog';

export default function AdminResume() {
  const toast = useToast();
  const [resumes, setResumes] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  async function load() {
    const data = await cmsService.getResumes();
    setResumes(data);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      toast.error('Please upload a PDF file.');
      return;
    }

    setUploading(true);
    try {
      await cmsService.uploadResume(file);
      toast.success('New resume uploaded and set as active! Public download buttons updated.');
      await load();
    } catch (err) {
      toast.error(err.message || 'Resume upload failed');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  async function handleActivate(id) {
    await cmsService.setActiveResume(id);
    toast.success('Active resume updated');
    await load();
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    await cmsService.deleteResume(deleteTarget.id);
    toast.success('Resume deleted');
    setDeleteTarget(null);
    await load();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-white">Resume Manager</h1>
        <p className="text-sm text-slate-400">
          Upload a PDF resume. The active resume automatically updates all public Download Resume
          buttons.
        </p>
      </div>

      <div className="glass-panel rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-white">Upload New PDF Resume</h2>
          <p className="text-xs text-slate-400">
            Uploading a new PDF automatically sets it as the active resume.
          </p>
        </div>
        <label className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-cyan-400 text-[#04070D] hover:bg-cyan-300">
          <Upload className="w-4 h-4" />
          <span>{uploading ? 'Uploading PDF...' : 'Upload & Activate PDF'}</span>
          <input
            type="file"
            accept="application/pdf"
            onChange={handleUpload}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>

      <div className="space-y-3">
        {resumes.length === 0 ? (
          <div className="glass-panel rounded-2xl p-8 text-center text-sm text-slate-400">
            No resume PDFs uploaded yet.
          </div>
        ) : (
          resumes.map((r) => (
            <div
              key={r.id}
              className="glass-panel rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5">
                <FileText className="w-6 h-6 text-violet-400 shrink-0" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-white">{r.file_name}</span>
                    {r.is_active && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                        <CheckCircle2 className="w-3 h-3" /> Active
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-mono text-slate-500">
                    Uploaded {new Date(r.uploaded_at).toLocaleDateString()}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={r.file_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 text-xs text-cyan-300"
                >
                  <span>Preview</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                {!r.is_active && (
                  <button
                    type="button"
                    onClick={() => handleActivate(r.id)}
                    className="px-3 py-1.5 rounded-lg bg-violet-500/20 border border-violet-400/40 text-xs text-violet-200"
                  >
                    Set Active
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setDeleteTarget(r)}
                  className="p-2 rounded-lg bg-rose-500/10 text-rose-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Resume"
        message={`Delete "${deleteTarget?.file_name}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
