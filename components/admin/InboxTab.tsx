'use client';

import React from 'react';
import { Check, Inbox, Mail, Trash2 } from 'lucide-react';
import type { MessageItem } from '@/lib/types';
import { createClient } from '@/lib/supabase/client';

export function InboxTab({
  messages,
  onChange,
  onNotify,
}: {
  messages: MessageItem[];
  onChange: (next: MessageItem[]) => void;
  onNotify: (type: 'success' | 'error', text: string) => void;
}) {
  async function toggleRead(msg: MessageItem) {
    try {
      const supabase = createClient();
      const { error } = await supabase
        .from('messages')
        .update({ is_read: !msg.is_read })
        .eq('id', msg.id);
      if (error) throw new Error(error.message);
      onChange(
        messages.map((m) =>
          m.id === msg.id ? { ...m, is_read: !msg.is_read } : m
        )
      );
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Gagal memperbarui status pesan.'
      );
    }
  }

  async function handleDelete(id: string) {
    try {
      const supabase = createClient();
      const { error } = await supabase.from('messages').delete().eq('id', id);
      if (error) throw new Error(error.message);
      onChange(messages.filter((m) => m.id !== id));
      onNotify('success', 'Pesan dihapus.');
    } catch (err) {
      onNotify(
        'error',
        err instanceof Error ? err.message : 'Gagal menghapus pesan.'
      );
    }
  }

  if (messages.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#432f2e]/30 bg-[#EFE7DC]/60 px-6 py-16 text-center dark:border-[#6C8EA4]/35 dark:bg-[#211716]">
        <Inbox className="h-10 w-10 text-[#432f2e]/40 dark:text-[#6C8EA4]/50" />
        <h3 className="mt-3 font-serif text-xl font-semibold text-[#432f2e] dark:text-[#F5EFE6]">
          Inbox Masih Kosong
        </h3>
        <p className="mt-1 max-w-md text-sm text-[#432f2e]/70 dark:text-[#C9BEB2]">
          Pesan yang dikirim pengunjung melalui form Contact pada halaman
          portofolio akan muncul di sini secara otomatis.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`rounded-2xl border p-5 transition ${
            msg.is_read
              ? 'border-[#432f2e]/20 bg-[#EFE7DC]/45 dark:border-[#4A3634] dark:bg-[#211716]'
              : 'border-2 border-[#432f2e] bg-[#E3EEF6]/70 dark:border-[#6C8EA4] dark:bg-[#1A2633]'
          }`}
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                {!msg.is_read && (
                  <span className="rounded-full bg-[#432f2e] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FAF6F0] dark:bg-[#6C8EA4] dark:text-[#211716]">
                    Baru
                  </span>
                )}
                <h4 className="font-serif text-lg font-semibold text-[#432f2e] dark:text-[#F5EFE6]">
                  {msg.subject || 'Pesan Portofolio'}
                </h4>
              </div>
              <p className="mt-1 text-xs font-semibold text-[#432f2e]/75 dark:text-[#C9BEB2]">
                Dari: {msg.sender_name} ({msg.sender_email})
              </p>
              <p className="mt-0.5 text-[11px] text-[#432f2e]/55 dark:text-[#C9BEB2]/70">
                {new Date(msg.created_at).toLocaleString('id-ID', {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                })}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${msg.sender_email}?subject=Re: ${encodeURIComponent(
                  msg.subject || 'Portofolio'
                )}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#432f2e]/30 bg-[#FAF6F0] px-3 py-1.5 text-xs font-semibold text-[#432f2e] hover:bg-[#6C8EA4] dark:border-[#6C8EA4]/35 dark:bg-[#2E201F] dark:text-[#F5EFE6] dark:hover:bg-[#6C8EA4] dark:hover:text-[#211716]"
              >
                <Mail className="h-3.5 w-3.5" />
                Balas
              </a>
              <button
                type="button"
                onClick={() => toggleRead(msg)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#432f2e]/30 bg-[#FAF6F0] px-3 py-1.5 text-xs font-semibold text-[#432f2e] hover:bg-[#E3EEF6] dark:border-[#6C8EA4]/35 dark:bg-[#2E201F] dark:text-[#F5EFE6] dark:hover:bg-[#6C8EA4] dark:hover:text-[#211716]"
              >
                <Check className="h-3.5 w-3.5" />
                {msg.is_read ? 'Tandai Belum Dibaca' : 'Tandai Dibaca'}
              </button>
              <button
                type="button"
                onClick={() => handleDelete(msg.id)}
                aria-label="Hapus pesan"
                className="rounded-full border border-rose-700/25 bg-[#FAF6F0] p-1.5 text-rose-700 hover:bg-rose-50 dark:border-rose-500/30 dark:bg-[#2E201F] dark:text-rose-300 dark:hover:bg-rose-950/60"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <p className="mt-4 whitespace-pre-line rounded-xl border border-[#432f2e]/15 bg-[#FAF6F0] p-4 text-sm leading-relaxed text-[#432f2e] dark:border-[#4A3634] dark:bg-[#2E201F] dark:text-[#C9BEB2]">
            {msg.body}
          </p>
        </div>
      ))}
    </div>
  );
}
