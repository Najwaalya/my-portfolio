'use client';

import React, { useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Loader2,
  Pencil,
  Plus,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { FolderColor, ProjectItem } from '@/lib/types';
import { createClient } from '@/lib/supabase/client';
import { uploadPortfolioAsset } from '@/lib/supabase/storage';
import { revalidateHomePage } from '@/app/actions/revalidate';
import { inputClass, labelClass } from './AdminShared';

const FOLDER_COLORS: { value: FolderColor; label: string }[] = [
  { value: 'cream', label: 'Crisp Ivory (#FAF6F0)' },
  { value: 'blue', label: 'Dusty Sky Blue (#6C8EA4)' },
  { value: 'butter', label: 'Pastel Sky Blue (#B6CFE2)' },
  { value: 'taupe', label: 'Warm Taupe (#D7C8B8)' },
];

export function ProjectsTab({
  projects,
  onChange,
  onNotify,
}: {
  projects: ProjectItem[];
  onChange: (next: ProjectItem[]) => void;
  onNotify: (type: 'success' | 'error', text: string) => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [caseStudy, setCaseStudy] = useState('');
  const [techInput, setTechInput] = useState('');
  const [period, setPeriod] = useState('');
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const galleryFileInputRef = useRef<HTMLInputElement | null>(null);
  const [githubUrl, setGithubUrl] = useState('');
  const [liveDemoUrl, setLiveDemoUrl] = useState('');
  const [folderColor, setFolderColor] = useState<FolderColor>('blue');
  const [sortOrder, setSortOrder] = useState(projects.length + 1);
  const [saving, setSaving] = useState(false);

  const sorted = [...projects].sort((a, b) => a.sort_order - b.sort_order);

  function resetForm() {
    setEditingId(null);
    setTitle('');
    setSummary('');
    setCaseStudy('');
    setTechInput('');
    setPeriod('');
    setGalleryImages([]);
    setNewImageUrl('');
    setGithubUrl('');
    setLiveDemoUrl('');
    setFolderColor('blue');
    setSortOrder(projects.length + 1);
  }

  function startEdit(p: ProjectItem) {
    setEditingId(p.id);
    setTitle(p.title);
    setSummary(p.summary);
    setCaseStudy(p.case_study);
    setTechInput(p.tech_stack.join(', '));
    setPeriod(p.period ?? '');
    setGalleryImages(
      p.gallery_images && p.gallery_images.length > 0
        ? [...p.gallery_images]
        : p.thumbnail_url
        ? [p.thumbnail_url]
        : []
    );
    setNewImageUrl('');
    setGithubUrl(p.github_url);
    setLiveDemoUrl(p.live_demo_url);
    setFolderColor(p.folder_color);
    setSortOrder(p.sort_order);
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
        uploaded.push(await uploadPortfolioAsset(file, 'projects'));
      }
      setGalleryImages((prev) => [...prev, ...uploaded]);
      onNotify(
        'success',
        `${uploaded.length} gambar berhasil diunggah ke Supabase Storage.`
      );
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Gagal mengunggah gambar.'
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
    if (!title.trim() || !summary.trim()) return;

    setSaving(true);
    try {
      const supabase = createClient();
      const tech_stack = techInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

      const payload = {
        title: title.trim(),
        summary: summary.trim(),
        case_study: caseStudy.trim(),
        tech_stack,
        thumbnail_url: galleryImages[0] ?? '',
        period: period.trim(),
        gallery_images: galleryImages,
        github_url: githubUrl.trim(),
        live_demo_url: liveDemoUrl.trim(),
        folder_color: folderColor,
        is_featured: true,
        sort_order: Number(sortOrder) || 0,
      };

      if (editingId) {
        const { data, error } = await supabase
          .from('projects')
          .update(payload)
          .eq('id', editingId)
          .select('*')
          .single();
        if (error) throw new Error(error.message);
        onChange(
          projects.map((p) => (p.id === editingId ? (data as ProjectItem) : p))
        );
        onNotify('success', 'Proyek berhasil diperbarui.');
      } else {
        const { data, error } = await supabase
          .from('projects')
          .insert(payload)
          .select('*')
          .single();
        if (error) throw new Error(error.message);
        onChange([...projects, data as ProjectItem]);
        onNotify('success', 'Proyek baru berhasil ditambahkan.');
      }
      await revalidateHomePage();
      resetForm();
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Gagal menyimpan proyek.'
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      const supabase = createClient();
      const { error } = await supabase.from('projects').delete().eq('id', id);
      if (error) throw new Error(error.message);
      onChange(projects.filter((p) => p.id !== id));
      if (editingId === id) resetForm();
      await revalidateHomePage();
      onNotify('success', 'Proyek dihapus.');
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Gagal menghapus proyek.'
      );
    }
  }

  async function moveOrder(index: number, direction: -1 | 1) {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= sorted.length) return;

    const current = sorted[index];
    const target = sorted[targetIndex];
    const currentOrder = current.sort_order;
    const targetOrder =
      target.sort_order === currentOrder
        ? currentOrder + direction
        : target.sort_order;

    try {
      const supabase = createClient();
      const [resA, resB] = await Promise.all([
        supabase
          .from('projects')
          .update({ sort_order: targetOrder })
          .eq('id', current.id),
        supabase
          .from('projects')
          .update({ sort_order: currentOrder })
          .eq('id', target.id),
      ]);
      if (resA.error) throw new Error(resA.error.message);
      if (resB.error) throw new Error(resB.error.message);

      onChange(
        projects.map((p) => {
          if (p.id === current.id) return { ...p, sort_order: targetOrder };
          if (p.id === target.id) return { ...p, sort_order: currentOrder };
          return p;
        })
      );
      await revalidateHomePage();
      onNotify('success', 'Urutan proyek diperbarui.');
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Gagal mengubah urutan.'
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
            {editingId ? 'Edit Proyek' : 'Tambah Proyek Baru'}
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

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label className={labelClass}>Judul Proyek</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="cth. KampusFlow — Academic Planner"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Warna Folder Tab</label>
            <select
              value={folderColor}
              onChange={(e) => setFolderColor(e.target.value as FolderColor)}
              className={inputClass}
            >
              {FOLDER_COLORS.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass}>Ringkasan Fitur (Tampil di Kartu)</label>
          <textarea
            rows={2}
            required
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Deskripsi singkat 1-2 kalimat..."
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>
            Detail Studi Kasus (Tampil di Modal Popup)
          </label>
          <textarea
            rows={4}
            value={caseStudy}
            onChange={(e) => setCaseStudy(e.target.value)}
            placeholder="Latar Belakang, Solusi Teknis, dan Dampak..."
            className={inputClass}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>
              Tech Stack (pisahkan dengan koma)
            </label>
            <input
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              placeholder="Next.js, TypeScript, Supabase, Tailwind CSS"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Urutan Tampil</label>
            <input
              type="number"
              value={sortOrder}
              onChange={(e) => setSortOrder(Number(e.target.value))}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>Periode Pengerjaan</label>
          <input
            type="text"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            placeholder="e.g. Oct 2025 – Dec 2025"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Galeri Gambar Proyek</label>
          {galleryImages.length > 0 ? (
            <div className="mb-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {galleryImages.map((src, idx) => (
                <div
                  key={`${src}-${idx}`}
                  className="relative overflow-hidden rounded-xl border border-[#432f2e]/20 bg-[#EFE7DC] dark:border-[#4A3634] dark:bg-[#211716]"
                >
                  <img
                    src={src}
                    alt={`Gambar proyek ${idx + 1}`}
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
                    aria-label={`Hapus gambar ${idx + 1}`}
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
              Belum ada gambar. Unggah file atau tambah URL gambar di bawah.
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
              {uploadingGallery ? 'Mengunggah...' : 'Upload Banyak Gambar'}
            </button>
          </div>
          <p className="mt-1.5 text-[11px] text-[#432f2e]/60 dark:text-[#C9BEB2]">
            Gambar pertama menjadi cover utama kartu proyek di halaman depan.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Link GitHub Repo</label>
            <input
              type="url"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              placeholder="https://github.com/username/repo"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Link Live Demo</label>
            <input
              type="url"
              value={liveDemoUrl}
              onChange={(e) => setLiveDemoUrl(e.target.value)}
              placeholder="https://demo.vercel.app"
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
              : 'Tambah Proyek'}
          </button>
        </div>
      </form>

      {/* Project List */}
      <div className="space-y-3">
        {sorted.map((project, idx) => (
          <div
            key={project.id}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-[#432f2e]/20 bg-[#EFE7DC]/45 p-4 dark:border-[#4A3634] dark:bg-[#211716] sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-4">
              {(project.gallery_images?.[0] || '').trim() ||
              project.thumbnail_url.trim() ? (
                <img
                  src={project.gallery_images?.[0] || project.thumbnail_url}
                  alt={project.title}
                  className="h-16 w-24 shrink-0 rounded-xl border border-[#432f2e]/20 object-cover dark:border-[#4A3634]"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              ) : null}
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#6C8EA4] px-2 py-0.5 text-[10px] font-bold uppercase text-[#FAF6F0] dark:bg-[#1A2633] dark:text-[#6C8EA4]">
                    #{idx + 1} &bull;{' '}
                    {project.folder_color === 'butter'
                      ? 'pastel blue'
                      : project.folder_color}
                  </span>
                  <h4 className="font-serif text-lg font-semibold text-[#432f2e] dark:text-[#F5EFE6]">
                    {project.title}
                  </h4>
                </div>
                <p className="mt-1 line-clamp-1 text-xs text-[#432f2e]/75 dark:text-[#C9BEB2]">
                  {project.summary}
                </p>
                {project.period?.trim() ? (
                  <p className="mt-1 text-[11px] font-semibold text-[#58788E] dark:text-[#6C8EA4]">
                    {project.period}
                  </p>
                ) : null}
                <div className="mt-2 flex flex-wrap gap-1">
                  {project.tech_stack.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-[#432f2e]/15 bg-[#FAF6F0] px-2 py-0.5 text-[10px] font-semibold text-[#432f2e] dark:border-[#4A3634] dark:bg-[#2E201F] dark:text-[#C9BEB2]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 self-end sm:self-center">
              <button
                type="button"
                onClick={() => moveOrder(idx, -1)}
                disabled={idx === 0}
                aria-label="Naikkan urutan"
                className="rounded-lg border border-[#432f2e]/20 bg-[#FAF6F0] p-2 text-[#432f2e] hover:bg-[#6C8EA4] disabled:opacity-40 dark:border-[#4A3634] dark:bg-[#2E201F] dark:text-[#F5EFE6] dark:hover:bg-[#6C8EA4] dark:hover:text-[#211716]"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => moveOrder(idx, 1)}
                disabled={idx === sorted.length - 1}
                aria-label="Turunkan urutan"
                className="rounded-lg border border-[#432f2e]/20 bg-[#FAF6F0] p-2 text-[#432f2e] hover:bg-[#6C8EA4] disabled:opacity-40 dark:border-[#4A3634] dark:bg-[#2E201F] dark:text-[#F5EFE6] dark:hover:bg-[#6C8EA4] dark:hover:text-[#211716]"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => startEdit(project)}
                aria-label={`Edit ${project.title}`}
                className="rounded-lg border border-[#432f2e]/20 bg-[#FAF6F0] p-2 text-[#432f2e] hover:bg-[#E3EEF6] dark:border-[#4A3634] dark:bg-[#2E201F] dark:text-[#F5EFE6] dark:hover:bg-[#6C8EA4] dark:hover:text-[#211716]"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(project.id)}
                aria-label={`Hapus ${project.title}`}
                className="rounded-lg border border-rose-700/20 bg-[#FAF6F0] p-2 text-rose-700 hover:bg-rose-50 dark:border-rose-500/30 dark:bg-[#2E201F] dark:text-rose-300 dark:hover:bg-rose-950/60"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
