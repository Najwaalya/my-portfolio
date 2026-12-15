'use client';

import React, { useRef, useState } from 'react';
import { Loader2, Upload } from 'lucide-react';
import { uploadPortfolioAsset } from '@/lib/supabase/storage';

export const inputClass =
  'w-full rounded-xl border border-[#432f2e]/25 bg-[#FFFDF9] px-3.5 py-2.5 text-sm text-[#432f2e] outline-none transition focus:border-[#432f2e] focus:ring-2 focus:ring-[#6C8EA4] dark:border-[#4A3634] dark:bg-[#211716] dark:text-[#F5EFE6] dark:placeholder-[#C9BEB2]/50 dark:focus:border-[#6C8EA4]';

export const labelClass =
  'mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#432f2e]/85 dark:text-[#C9BEB2]';

export function AssetUploadField({
  label,
  value,
  onChange,
  folder,
  accept,
  placeholder,
  isImagePreview = true,
  onNotify,
}: {
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder: 'avatars' | 'projects' | 'cv' | 'experiences';
  accept: string;
  placeholder: string;
  isImagePreview?: boolean;
  onNotify: (type: 'success' | 'error', text: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const publicUrl = await uploadPortfolioAsset(file, folder);
      onChange(publicUrl);
      onNotify('success', 'File berhasil diunggah ke Supabase Storage.');
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Gagal mengunggah file.'
      );
    } finally {
      setUploading(false);
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    }
  }

  return (
    <div>
      <label className={labelClass}>{label}</label>
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={inputClass}
        />
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#432f2e] bg-[#E3EEF6] px-4 py-2.5 text-xs font-semibold text-[#432f2e] transition hover:bg-[#6C8EA4] disabled:opacity-60 dark:border-[#6C8EA4]/45 dark:bg-[#1A2633] dark:text-[#6C8EA4] dark:hover:bg-[#6C8EA4] dark:hover:text-[#211716]"
        >
          {uploading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Upload className="h-4 w-4" />
          )}
          {uploading ? 'Mengunggah...' : 'Upload Storage'}
        </button>
      </div>
      {isImagePreview && value ? (
        <div className="mt-2.5 flex items-center gap-3">
          <img
            src={value}
            alt={label}
            className="h-14 w-20 rounded-lg border border-[#432f2e]/25 bg-[#EFE7DC] object-cover dark:border-[#4A3634] dark:bg-[#211716]"
          />
          <span className="truncate text-xs text-[#432f2e]/65 dark:text-[#C9BEB2]">
            {value}
          </span>
        </div>
      ) : null}
    </div>
  );
}
