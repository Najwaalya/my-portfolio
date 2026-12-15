'use client';

import React, { useState } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import type { SkillCategory, SkillItem } from '@/lib/types';
import { createClient } from '@/lib/supabase/client';
import { revalidateHomePage } from '@/app/actions/revalidate';
import { inputClass, labelClass } from './AdminShared';

const CATEGORIES: SkillCategory[] = [
  'Frontend & Mobile',
  'Backend & API',
  'Data & AI',
  'DevOps & Tools',
];

const PROFICIENCIES = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

export function TechStackTab({
  skills,
  onChange,
  onNotify,
}: {
  skills: SkillItem[];
  onChange: (next: SkillItem[]) => void;
  onNotify: (type: 'success' | 'error', text: string) => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [category, setCategory] = useState<SkillCategory>('Frontend & Mobile');
  const [proficiency, setProficiency] = useState('Intermediate');
  const [sortOrder, setSortOrder] = useState(1);
  const [saving, setSaving] = useState(false);

  function resetForm() {
    setEditingId(null);
    setName('');
    setCategory('Frontend & Mobile');
    setProficiency('Intermediate');
    setSortOrder(skills.length + 1);
  }

  function startEdit(item: SkillItem) {
    setEditingId(item.id);
    setName(item.name);
    setCategory(item.category);
    setProficiency(item.proficiency);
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
        category,
        proficiency,
        sort_order: Number(sortOrder) || 0,
      };

      if (editingId) {
        const { data, error } = await supabase
          .from('skills')
          .update(payload)
          .eq('id', editingId)
          .select('*')
          .single();
        if (error) throw new Error(error.message);
        onChange(
          skills.map((s) => (s.id === editingId ? (data as SkillItem) : s))
        );
        onNotify('success', 'Skill berhasil diperbarui.');
      } else {
        const { data, error } = await supabase
          .from('skills')
          .insert(payload)
          .select('*')
          .single();
        if (error) throw new Error(error.message);
        onChange([...skills, data as SkillItem]);
        onNotify('success', 'Skill baru ditambahkan.');
      }
      await revalidateHomePage();
      resetForm();
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Gagal menyimpan skill.'
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      const supabase = createClient();
      const { error } = await supabase.from('skills').delete().eq('id', id);
      if (error) throw new Error(error.message);
      onChange(skills.filter((s) => s.id !== id));
      if (editingId === id) resetForm();
      await revalidateHomePage();
      onNotify('success', 'Skill dihapus.');
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Gagal menghapus skill.'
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
            {editingId ? 'Edit Skill' : 'Tambah Skill Baru'}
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

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className={labelClass}>Nama Teknologi</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="cth. Next.js 16"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>Kategori Sticky Note</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as SkillCategory)}
              className={inputClass}
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>Tingkat Keahlian</label>
            <select
              value={proficiency}
              onChange={(e) => setProficiency(e.target.value)}
              className={inputClass}
            >
              {PROFICIENCIES.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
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
            className="inline-flex items-center gap-2 rounded-full bg-[#432f2e] px-5 py-2.5 text-xs font-semibold text-[#FAF6F0] transition hover:bg-[#2d1f1e] disabled:opacity-60 dark:bg-[#6C8EA4] dark:text-[#211716] dark:hover:bg-[#B6CFE2]"
          >
            <Plus className="h-4 w-4" />
            {saving
              ? 'Menyimpan...'
              : editingId
              ? 'Simpan Perubahan'
              : 'Tambah Skill'}
          </button>
        </div>
      </form>

      {/* Grouped List */}
      <div className="grid gap-5 md:grid-cols-2">
        {CATEGORIES.map((cat) => {
          const items = skills
            .filter((s) => s.category === cat)
            .sort((a, b) => a.sort_order - b.sort_order);

          return (
            <div
              key={cat}
              className="rounded-2xl border border-[#432f2e]/20 bg-[#EFE7DC]/45 p-5 dark:border-[#4A3634] dark:bg-[#211716]"
            >
              <div className="mb-3 flex items-center justify-between border-b border-[#432f2e]/15 pb-2.5 dark:border-[#4A3634]">
                <h4 className="font-serif text-lg font-semibold text-[#432f2e] dark:text-[#F5EFE6]">
                  {cat}
                </h4>
                <span className="rounded-full bg-[#6C8EA4] px-2.5 py-0.5 text-xs font-bold text-[#FAF6F0] dark:bg-[#1A2633] dark:text-[#6C8EA4]">
                  {items.length}
                </span>
              </div>

              <div className="space-y-2">
                {items.length === 0 ? (
                  <p className="text-xs italic text-[#432f2e]/60 dark:text-[#C9BEB2]">
                    Belum ada skill.
                  </p>
                ) : (
                  items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-[#432f2e]/15 bg-[#FAF6F0] px-3 py-2 dark:border-[#4A3634] dark:bg-[#2E201F]"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#432f2e] dark:text-[#F5EFE6]">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-[#432f2e]/65 dark:text-[#C9BEB2]">
                          {item.proficiency} &bull; Urutan #{item.sort_order}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => startEdit(item)}
                          aria-label={`Edit ${item.name}`}
                          className="rounded-lg border border-[#432f2e]/20 bg-[#FAF6F0] p-1.5 text-[#432f2e] hover:bg-[#E3EEF6] dark:border-[#6C8EA4]/30 dark:bg-[#211716] dark:text-[#F5EFE6] dark:hover:bg-[#6C8EA4] dark:hover:text-[#211716]"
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
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
