'use client';

import React, { useState } from 'react';
import { Loader2, Save } from 'lucide-react';
import type { ProfileData } from '@/lib/types';
import { saveProfile } from '@/app/actions/profile';
import { AssetUploadField, inputClass, labelClass } from './AdminShared';

export function ProfileAndAboutTab({
  mode,
  profile,
  onUpdated,
  onNotify,
}: {
  mode: 'profile' | 'about';
  profile: ProfileData;
  onUpdated: (next: ProfileData) => void;
  onNotify: (type: 'success' | 'error', text: string) => void;
}) {
  const [form, setForm] = useState<ProfileData>(profile);
  const [saving, setSaving] = useState(false);

  function updateField<K extends keyof ProfileData>(
    key: K,
    value: ProfileData[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const result = await saveProfile(form);

      if (!result.success || !result.data) {
        onNotify(
          'error',
          result.error || 'Gagal menyimpan profil ke Supabase.'
        );
        return;
      }

      setForm(result.data);
      onUpdated(result.data);
      onNotify(
        'success',
        mode === 'profile'
          ? 'Profil & Hero berhasil disimpan dan halaman depan sudah diperbarui.'
          : 'About & Student ID berhasil disimpan dan halaman depan sudah diperbarui.'
      );
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Gagal menyimpan profil.'
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {mode === 'profile' ? (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Nama Lengkap</label>
              <input
                type="text"
                required
                value={form.full_name}
                onChange={(e) => updateField('full_name', e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Nama Panggilan (Tanda Tangan)</label>
              <input
                type="text"
                required
                value={form.nickname}
                onChange={(e) => updateField('nickname', e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Headline Peran IT (Hero Title)</label>
            <input
              type="text"
              required
              value={form.headline}
              onChange={(e) => updateField('headline', e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Ringkasan Profil (Hero Bio)</label>
            <textarea
              rows={3}
              required
              value={form.hero_bio}
              onChange={(e) => updateField('hero_bio', e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Status Ketersediaan</label>
            <input
              type="text"
              value={form.availability_status}
              onChange={(e) =>
                updateField('availability_status', e.target.value)
              }
              placeholder="cth. Open for Software Engineer Intern"
              className={inputClass}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <AssetUploadField
              label="Foto Profil Utama (Hero & Student ID)"
              value={form.avatar_url}
              onChange={(url) => updateField('avatar_url', url)}
              folder="avatars"
              accept="image/*"
              placeholder="https://... atau /images/avatar-placeholder.svg"
              onNotify={onNotify}
            />
            <AssetUploadField
              label="Foto Kedua (Section About Me)"
              value={form.secondary_photo_url}
              onChange={(url) => updateField('secondary_photo_url', url)}
              folder="avatars"
              accept="image/*"
              placeholder="https://... atau /images/about-placeholder.svg"
              onNotify={onNotify}
            />
          </div>

          <AssetUploadField
            label="File CV / Link Download CV"
            value={form.cv_url}
            onChange={(url) => updateField('cv_url', url)}
            folder="cv"
            accept=".pdf,.doc,.docx,image/*"
            placeholder="https://... atau /cv-najwa-alya-nurizzah.svg"
            isImagePreview={false}
            onNotify={onNotify}
          />

          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <label className={labelClass}>Email Kontak</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>URL GitHub</label>
              <input
                type="url"
                value={form.github_url}
                onChange={(e) => updateField('github_url', e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>URL LinkedIn</label>
              <input
                type="url"
                value={form.linkedin_url}
                onChange={(e) => updateField('linkedin_url', e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Nama Kampus / Universitas</label>
              <input
                type="text"
                required
                value={form.university}
                onChange={(e) => updateField('university', e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Program Studi / Jurusan</label>
              <input
                type="text"
                required
                value={form.major}
                onChange={(e) => updateField('major', e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Spesialisasi IT</label>
              <input
                type="text"
                required
                value={form.specialization}
                onChange={(e) => updateField('specialization', e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Kode Student ID</label>
              <input
                type="text"
                value={form.student_id_code}
                onChange={(e) => updateField('student_id_code', e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>IPK (Indeks Prestasi Kumulatif)</label>
              <input
                type="text"
                inputMode="decimal"
                value={form.ipk ?? ''}
                onChange={(e) => updateField('ipk', e.target.value)}
                placeholder="cth. 3.85"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Judul Bagian About Me</label>
            <input
              type="text"
              required
              value={form.about_title}
              onChange={(e) => updateField('about_title', e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>
              Cerita Latar Belakang IT (Pisahkan paragraf dengan Enter)
            </label>
            <textarea
              rows={6}
              required
              value={form.about_story}
              onChange={(e) => updateField('about_story', e.target.value)}
              className={inputClass}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Label Tombol Sertifikasi</label>
              <input
                type="text"
                value={form.certification_label}
                onChange={(e) =>
                  updateField('certification_label', e.target.value)
                }
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass}>Link Sertifikasi / Highlight</label>
              <input
                type="text"
                value={form.certification_url}
                onChange={(e) =>
                  updateField('certification_url', e.target.value)
                }
                placeholder="https://... atau #experience"
                className={inputClass}
              />
            </div>
          </div>
        </>
      )}

      <div className="flex justify-end border-t border-[#432f2e]/15 pt-5 dark:border-[#4A3634]">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full border-2 border-[#432f2e] bg-[#432f2e] px-6 py-2.5 text-sm font-semibold text-[#FAF6F0] transition hover:bg-[#2d1f1e] disabled:opacity-60 dark:border-[#6C8EA4] dark:bg-[#6C8EA4] dark:text-[#211716] dark:hover:bg-[#B6CFE2]"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
        </button>
      </div>
    </form>
  );
}
