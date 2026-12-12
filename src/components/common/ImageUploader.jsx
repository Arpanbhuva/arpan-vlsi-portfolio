import React, { useState } from 'react';
import { Upload, X, Image as ImageIcon, Loader2 } from 'lucide-react';
import { cmsService } from '../../lib/cmsService';
import { useToast } from '../../context/ToastContext';

export default function ImageUploader({
  label,
  value,
  onChange,
  folder = 'images',
  accept = 'image/*',
  helperText,
}) {
  const [uploading, setUploading] = useState(false);
  const toast = useToast();

  async function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await cmsService.uploadAsset(file, folder);
      onChange(url);
      toast.success(`${label} uploaded successfully`);
    } catch (err) {
      toast.error(err.message || `Failed to upload ${label}`);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  }

  return (
    <div className="space-y-2">
      <label className="block text-xs font-mono uppercase tracking-wider text-slate-300">
        {label}
      </label>

      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <label className="cursor-pointer inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 text-xs font-medium text-cyan-300 transition-colors">
          {uploading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Upload className="w-4 h-4" />
          )}
          <span>{uploading ? 'Uploading...' : 'Upload File'}</span>
          <input
            type="file"
            accept={accept}
            onChange={handleFileChange}
            disabled={uploading}
            className="hidden"
          />
        </label>

        <input
          type="url"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Or paste image URL..."
          className="flex-1 w-full rounded-lg bg-[#04070D] border border-slate-700/80 px-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-400"
        />

        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 hover:bg-rose-500/20"
            title="Remove image"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {helperText && <p className="text-[11px] text-slate-400">{helperText}</p>}

      {value ? (
        <div className="mt-2 relative w-full max-w-xs rounded-xl overflow-hidden border border-slate-700/70 bg-[#04070D]">
          <img
            src={value}
            alt={label}
            className="w-full h-36 object-cover"
          />
        </div>
      ) : (
        <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
          <ImageIcon className="w-4 h-4" />
          <span>No image selected</span>
        </div>
      )}
    </div>
  );
}
