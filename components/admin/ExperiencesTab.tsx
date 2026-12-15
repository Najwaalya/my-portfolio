'use client';

import React, { useRef, useState } from 'react';
import {
  Loader2,
  Pencil,
  Plus,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { ExperienceCategory, ExperienceItem } from '@/lib/types';
import { createClient } from '@/lib/supabase/client';
import { uploadPortfolioAsset } from '@/lib/supabase/storage';
import { revalidateHomePage } from '@/app/actions/revalidate';
import { inputClass, labelClass } from './AdminShared';

const EXP_CATEGORIES: ExperienceCategory[] = [
  'Magang',
  'Asisten Praktikum',
  'Organisasi',
  'Lomba',
  'Sertifikasi',
];

export function ExperiencesTab({
  experiences,
  onChange,
  onNotify,
}: {
  experiences: ExperienceItem[];
  onChange: (next: ExperienceItem[]) => void;
  onNotify: (type: 'success' | 'error', text: string) => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [role, setRole] = useState('');
  const [organization, setOrganization] = useState('');
  const [category, setCategory] = useState<ExperienceCategory>('Magang');
  const [period, setPeriod] = useState('');
  const [description, setDescription] = useState('');
  const [highlightBadge, setHighlightBadge] = useState('');
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const galleryFileInputRef = useRef<HTMLInputElement | null>(null);
  const [sortOrder, setSortOrder] = useState(experiences.length + 1);
  const [saving, setSaving] = useState(false);

  const sorted = [...experiences].sort((a, b) => a.sort_order - b.sort_order);

  function resetForm() {
    setEditingId(null);
    setRole('');
    setOrganization('');
    setCategory('Magang');
    setPeriod('');
    setDescription('');
    setHighlightBadge('');
    setGalleryImages([]);
    setNewImageUrl('');
    setSortOrder(experiences.length + 1);
  }

  function startEdit(exp: ExperienceItem) {
    setEditingId(exp.id);
    setRole(exp.role);
    setOrganization(exp.organization);
    setCategory(exp.category);
    setPeriod(exp.period);
    setDescription(exp.description);
    setHighlightBadge(exp.highlight_badge);
    setGalleryImages(
      exp.gallery_images && exp.gallery_images.length > 0
        ? [...exp.gallery_images]
        : exp.image_url
        ? [exp.image_url]
        : []
    );
    setNewImageUrl('');
    setSortOrder(exp.sort_order);
  }

  async function handleGalleryFiles(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    setUploadingGallery(true);
    try {
      const uploaded: string[] = [];
      for (const file of files) {
        uploaded.push(await uploadPortfolioAsset(file, 'experiences'));
      }
      setGalleryImages((prev) => [...prev, ...uploaded]);
      onNotify(
        'success',
        `${uploaded.length} foto berhasil diunggah ke Supabase Storage.`
      );
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Gagal mengunggah foto.'
      );
    } finally {
      setUploadingGallery(false);
      if (galleryFileInputRef.current) {
        galleryFileInputRef.current.value = '';
      }
    }
  }

  function handleAddImageUrl() {
    const url = newImageUrl.trim();
    if (!url) return;
    setGalleryImages((prev) => [...prev, url]);
    setNewImageUrl('');
  }

  function handleRemoveGalleryImage(index: number) {
    setGalleryImages((prev) => prev.filter((_, i) => i !== index));
  }

  function handleMakeCoverImage(index: number) {
    setGalleryImages((prev) => {
      if (index <= 0) return prev;
      const next = [...prev];
      const [chosen] = next.splice(index, 1);
      return [chosen, ...next];
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!role.trim() || !organization.trim()) return;

    setSaving(true);
    try {
      const supabase = createClient();
      const payload = {
        role: role.trim(),
        organization: organization.trim(),
        category,
        period: period.trim(),
        description: description.trim(),
        highlight_badge: highlightBadge.trim(),
        image_url: galleryImages[0] ?? null,
        gallery_images: galleryImages,
        sort_order: Number(sortOrder) || 0,
      };

      if (editingId) {
        const { data, error } = await supabase
          .from('experiences')
          .update(payload)
          .eq('id', editingId)
          .select('*')
          .single();
        if (error) throw new Error(error.message);
        onChange(
          experiences.map((item) =>
            item.id === editingId ? (data as ExperienceItem) : item
          )
        );
        onNotify('success', 'Pengalaman berhasil diperbarui.');
      } else {
        const { data, error } = await supabase
          .from('experiences')
          .insert(payload)
          .select('*')
          .single();
        if (error) throw new Error(error.message);
        onChange([...experiences, data as ExperienceItem]);
        onNotify('success', 'Pengalaman baru ditambahkan.');
      }
      await revalidateHomePage();
      resetForm();
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Gagal menyimpan pengalaman.'
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from('experiences')
        .delete()
        .eq('id', id);
      if (error) throw new Error(error.message);
      onChange(experiences.filter((e) => e.id !== id));
      if (editingId === id) resetForm();
      await revalidateHomePage();
      onNotify('success', 'Pengalaman dihapus.');
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Gagal menghapus pengalaman.'
      );
    }
  }

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-[#432f2e]/20 bg-[#EFE7DC]/70 p-5 dark:border-[#4A3634] dark:bg-[#211716]"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-lg font-semibold text-[#432f2e] dark:text-[#F5EFE6]">
            {editingId
              ? 'Edit Pengalaman / Sertifikasi'
              : 'Tambah Pengalaman / Sertifikasi'}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#432f2e]/70 hover:text-[#432f2e] dark:text-[#C9BEB2] dark:hover:text-[#F5EFE6]"
            >
              <X className="h-3.5 w-3.5" />
              Batal Edit
            </button>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Peran / Judul Pencapaian</label>
            <input
              type="text"
              required
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="cth. Software Engineer Intern"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Instansi / Organisasi / Lab</label>
            <input
              type="text"
              required
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              placeholder="cth. Lab Rekayasa Perangkat Lunak"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className={labelClass}>Kategori</label>
            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as ExperienceCategory)
              }
              className={inputClass}
            >
              {EXP_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Periode</label>
            <input
              type="text"
              required
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              placeholder="cth. Jun 2025 – Sep 2025"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Highlight Badge (Opsional)</label>
            <input
              type="text"
              value={highlightBadge}
              onChange={(e) => setHighlightBadge(e.target.value)}
              placeholder="cth. Juara 1 / Top Intern"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>
            Galeri Dokumentasi Foto (Opsional)
          </label>
          {galleryImages.length > 0 ? (
            <div className="mb-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {galleryImages.map((src, idx) => (
                <div
                  key={`${src}-${idx}`}
                  className="relative overflow-hidden rounded-xl border border-[#432f2e]/20 bg-[#FAF6F0] dark:border-[#4A3634] dark:bg-[#2E201F]"
                >
                  <img
                    src={src}
                    alt={`Foto dokumentasi ${idx + 1}`}
                    className="h-24 w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  {idx === 0 && (
                    <span className="absolute left-1.5 top-1.5 rounded-full bg-[#432f2e] px-2 py-0.5 text-[10px] font-bold text-[#FAF6F0]">
                      Utama
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemoveGalleryImage(idx)}
                    aria-label={`Hapus foto ${idx + 1}`}
                    className="absolute right-1.5 top-1.5 rounded-full bg-[#211716]/70 p-1 text-[#FAF6F0] transition hover:bg-[#211716]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                  {idx > 0 && (
                    <button
                      type="button"
                      onClick={() => handleMakeCoverImage(idx)}
                      className="absolute inset-x-0 bottom-0 inline-flex items-center justify-center gap-1 bg-[#211716]/70 py-1 text-[10px] font-semibold text-[#FAF6F0] transition hover:bg-[#211716]/90"
                    >
                      <Star className="h-3 w-3" />
                      Jadikan Utama
                    </button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="mb-3 text-xs italic text-[#432f2e]/60 dark:text-[#C9BEB2]">
              Belum ada foto dokumentasi. Unggah file atau tambah URL foto di
              bawah.
            </p>
          )}
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <input
              type="text"
              value={newImageUrl}
              onChange={(e) => setNewImageUrl(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddImageUrl();
                }
              }}
              placeholder="https://... atau /images/project-1.svg"
              className={inputClass}
            />
            <button
              type="button"
              onClick={handleAddImageUrl}
              disabled={!newImageUrl.trim()}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#432f2e]/30 bg-[#FAF6F0] px-4 py-2.5 text-xs font-semibold text-[#432f2e] transition hover:bg-[#E3EEF6] disabled:opacity-60 dark:border-[#6C8EA4]/45 dark:bg-[#211716] dark:text-[#F5EFE6] dark:hover:bg-[#6C8EA4] dark:hover:text-[#211716]"
            >
              <Plus className="h-4 w-4" />
              Tambah URL
            </button>
            <input
              ref={galleryFileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleGalleryFiles}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => galleryFileInputRef.current?.click()}
              disabled={uploadingGallery}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#432f2e] bg-[#E3EEF6] px-4 py-2.5 text-xs font-semibold text-[#432f2e] transition hover:bg-[#6C8EA4] disabled:opacity-60 dark:border-[#6C8EA4]/45 dark:bg-[#1A2633] dark:text-[#6C8EA4] dark:hover:bg-[#6C8EA4] dark:hover:text-[#211716]"
            >
              {uploadingGallery ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
              {uploadingGallery ? 'Mengunggah...' : 'Upload Banyak Foto'}
            </button>
          </div>
          <p className="mt-1.5 text-[11px] text-[#432f2e]/60 dark:text-[#C9BEB2]">
            Jika ada lebih dari satu foto, pengunjung dapat menggesernya
            langsung dari kartu pengalaman di halaman depan.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-4">
          <div className="sm:col-span-3">
            <label className={labelClass}>Deskripsi Tugas &amp; Dampak</label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Urutan</label>
            <input
              type="number"
              value={sortOrder}
              onChange={(e) => setSortOrder(Number(e.target.value))}
              className={inputClass}
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-[#432f2e] px-5 py-2.5 text-xs font-semibold text-[#FAF6F0] transition hover:bg-[#2d1f1e] disabled:opacity-60 dark:bg-[#6C8EA4] dark:text-[#211716] dark:hover:bg-[#B6CFE2]"
          >
            <Plus className="h-4 w-4" />
            {saving
              ? 'Menyimpan...'
              : editingId
              ? 'Simpan Perubahan'
              : 'Tambah Pengalaman'}
          </button>
        </div>
      </form>

      <div className="grid gap-4 md:grid-cols-2">
        {sorted.map((exp) => (
          <div
            key={exp.id}
            className="flex flex-col justify-between rounded-2xl border border-[#432f2e]/20 bg-[#EFE7DC]/45 p-5 dark:border-[#4A3634] dark:bg-[#211716]"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#6C8EA4] px-2.5 py-0.5 text-[11px] font-bold text-[#FAF6F0] dark:bg-[#1A2633] dark:text-[#6C8EA4]">
                  {exp.category}
                </span>
                <span className="font-hand text-lg font-semibold text-[#432f2e]/80 dark:text-[#C9BEB2]">
                  {exp.period}
                </span>
              </div>

              {(exp.gallery_images?.[0] || '').trim() ||
              exp.image_url ? (
                <div className="mt-3 overflow-hidden rounded-xl border border-[#432f2e]/20 bg-[#FAF6F0] p-1 dark:border-[#4A3634] dark:bg-[#2E201F]">
                  <img
                    src={(exp.gallery_images?.[0] || exp.image_url) ?? ''}
                    alt={exp.role}
                    className="aspect-video w-full rounded-lg object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              ) : null}

              <h4 className="mt-3 font-serif text-lg font-semibold text-[#432f2e] dark:text-[#F5EFE6]">
                {exp.role}
              </h4>
              <p className="text-xs font-bold uppercase tracking-wider text-[#432f2e]/65 dark:text-[#6C8EA4]">
                {exp.organization}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#432f2e]/85 dark:text-[#C9BEB2]">
                {exp.description}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#432f2e]/10 pt-3 dark:border-[#4A3634]">
              <span className="text-[11px] font-semibold text-[#432f2e]/60 dark:text-[#C9BEB2]">
                Urutan #{exp.sort_order}
                {exp.highlight_badge ? ` • ${exp.highlight_badge}` : ''}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => startEdit(exp)}
                  aria-label={`Edit ${exp.role}`}
                  className="rounded-lg border border-[#432f2e]/20 bg-[#FAF6F0] p-1.5 text-[#432f2e] hover:bg-[#E3EEF6] dark:border-[#4A3634] dark:bg-[#2E201F] dark:text-[#F5EFE6] dark:hover:bg-[#6C8EA4] dark:hover:text-[#211716]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(exp.id)}
                  aria-label={`Hapus ${exp.role}`}
                  className="rounded-lg border border-rose-700/20 bg-[#FAF6F0] p-1.5 text-rose-700 hover:bg-rose-50 dark:border-rose-500/30 dark:bg-[#2E201F] dark:text-rose-300 dark:hover:bg-rose-950/60"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
