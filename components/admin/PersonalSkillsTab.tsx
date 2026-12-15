'use client';

import React, { useState } from 'react';
import {
  Brain,
  Clock,
  Crown,
  MessageSquare,
  Pencil,
  Plus,
  RefreshCw,
  Sparkles,
  Target,
  Trash2,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react';
import type { PersonalSkillItem } from '@/lib/types';
import { createClient } from '@/lib/supabase/client';
import { revalidateHomePage } from '@/app/actions/revalidate';
import { inputClass, labelClass } from './AdminShared';

const ICON_OPTIONS: { value: string; label: string }[] = [
  { value: 'message', label: 'Komunikasi' },
  { value: 'crown', label: 'Kepemimpinan' },
  { value: 'users', label: 'Kerja Tim' },
  { value: 'clock', label: 'Manajemen Waktu' },
  { value: 'brain', label: 'Berpikir Kritis' },
  { value: 'refresh', label: 'Adaptabilitas' },
  { value: 'target', label: 'Target' },
  { value: 'sparkles', label: 'Umum' },
];

const ICON_MAP: Record<string, LucideIcon> = {
  message: MessageSquare,
  crown: Crown,
  users: Users,
  clock: Clock,
  brain: Brain,
  refresh: RefreshCw,
  sparkles: Sparkles,
  target: Target,
};

export function PersonalSkillsTab({
  personalSkills,
  onChange,
  onNotify,
}: {
  personalSkills: PersonalSkillItem[];
  onChange: (next: PersonalSkillItem[]) => void;
  onNotify: (type: 'success' | 'error', text: string) => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [icon, setIcon] = useState('sparkles');
  const [sortOrder, setSortOrder] = useState(1);
  const [saving, setSaving] = useState(false);

  const sorted = [...personalSkills].sort(
    (a, b) => a.sort_order - b.sort_order
  );

  function resetForm() {
    setEditingId(null);
    setName('');
    setDescription('');
    setIcon('sparkles');
    setSortOrder(personalSkills.length + 1);
  }

  function startEdit(item: PersonalSkillItem) {
    setEditingId(item.id);
    setName(item.name);
    setDescription(item.description);
    setIcon(item.icon || 'sparkles');
    setSortOrder(item.sort_order);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;

    setSaving(true);
    try {
      const supabase = createClient();
      const payload = {
        name: name.trim(),
        description: description.trim(),
        icon,
        sort_order: Number(sortOrder) || 0,
      };

      if (editingId) {
        const { data, error } = await supabase
          .from('personal_skills')
          .update(payload)
          .eq('id', editingId)
          .select('*')
          .single();
        if (error) throw new Error(error.message);
        onChange(
          personalSkills.map((s) =>
            s.id === editingId ? (data as PersonalSkillItem) : s
          )
        );
        onNotify('success', 'Personal skill berhasil diperbarui.');
      } else {
        const { data, error } = await supabase
          .from('personal_skills')
          .insert(payload)
          .select('*')
          .single();
        if (error) throw new Error(error.message);
        onChange([...personalSkills, data as PersonalSkillItem]);
        onNotify('success', 'Personal skill baru ditambahkan.');
      }
      await revalidateHomePage();
      resetForm();
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Gagal menyimpan personal skill.'
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from('personal_skills')
        .delete()
        .eq('id', id);
      if (error) throw new Error(error.message);
      onChange(personalSkills.filter((s) => s.id !== id));
      if (editingId === id) resetForm();
      await revalidateHomePage();
      onNotify('success', 'Personal skill dihapus.');
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Gagal menghapus personal skill.'
      );
    }
  }

  return (
    <div className="space-y-8">
      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#432f2e]/20 bg-[#EFE7DC]/70 p-5 dark:border-[#4A3634] dark:bg-[#211716]"
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-serif text-lg font-semibold text-[#432f2e] dark:text-[#F5EFE6]">
            {editingId ? 'Edit Personal Skill' : 'Tambah Personal Skill Baru'}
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
            <label className={labelClass}>Nama Personal Skill</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="cth. Komunikasi Efektif"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Ikon</label>
            <select
              value={icon}
              onChange={(e) => setIcon(e.target.value)}
              className={inputClass}
            >
              {ICON_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>Deskripsi Singkat</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="cth. Terampil menyampaikan ide dan berkolaborasi dalam tim."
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

        <div className="mt-4 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-[#432f2e] px-5 py-2.5 text-xs font-semibold text-[#FAF6F0] transition hover:bg-[#2d1f1e] disabled:opacity-60 dark:bg-[#6C8EA4] dark:text-[#211716] dark:hover:bg-[#58788E] dark:hover:text-[#FAF6F0]"
          >
            <Plus className="h-4 w-4" />
            {saving
              ? 'Menyimpan...'
              : editingId
              ? 'Simpan Perubahan'
              : 'Tambah Personal Skill'}
          </button>
        </div>
      </form>

      {/* List */}
      <div className="space-y-2">
        {sorted.length === 0 ? (
          <p className="text-xs italic text-[#432f2e]/60 dark:text-[#C9BEB2]">
            Belum ada personal skill.
          </p>
        ) : (
          sorted.map((item) => {
            const Icon = ICON_MAP[item.icon] ?? Sparkles;
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-[#432f2e]/15 bg-[#FAF6F0] px-3 py-2 dark:border-[#4A3634] dark:bg-[#2E201F]"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#6C8EA4]/15 text-[#58788E] dark:text-[#6C8EA4]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#432f2e] dark:text-[#F5EFE6]">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-[#432f2e]/65 dark:text-[#C9BEB2]">
                      {item.description} &bull; Urutan #{item.sort_order}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => startEdit(item)}
                    aria-label={`Edit ${item.name}`}
                    className="rounded-lg border border-[#432f2e]/20 bg-[#FAF6F0] p-1.5 text-[#432f2e] hover:bg-[#E3EEF6] dark:border-[#6C8EA4]/30 dark:bg-[#211716] dark:text-[#F5EFE6] dark:hover:bg-[#E3EEF6]/10"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    aria-label={`Hapus ${item.name}`}
                    className="rounded-lg border border-rose-700/20 bg-[#FAF6F0] p-1.5 text-rose-700 hover:bg-rose-50 dark:border-rose-500/30 dark:bg-[#211716] dark:text-rose-300 dark:hover:bg-rose-950/60"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
