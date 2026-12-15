'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, KeyRound, Lock, Mail } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { ThemeToggle } from '@/components/ThemeToggle';
import {
  SparkleClusterSvg,
  WaxSealEnvelopeSvg,
} from '@/components/ScrapbookSvgs';

function formatAuthError(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('invalid login credentials')) {
    return 'Email atau password salah. Pastikan email dan password sesuai dengan akun di Supabase Auth.';
  }
  if (lower.includes('email not confirmed')) {
    return 'Email belum dikonfirmasi. Aktifkan "Auto Confirm User" atau konfirmasi user di Supabase Dashboard → Authentication → Users.';
  }
  if (lower.includes('too many requests') || lower.includes('rate limit')) {
    return 'Terlalu banyak percobaan login. Silakan tunggu sebentar lalu coba lagi.';
  }
  return message;
}

function getSafeRedirectPath(rawPath: string): string {
  if (!rawPath || !rawPath.startsWith('/') || rawPath.startsWith('//')) {
    return '/admin';
  }
  return rawPath;
}

export function LoginForm({
  isConfigured,
  redirectTo = '/admin',
}: {
  isConfigured: boolean;
  redirectTo?: string;
}) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);

    if (!isConfigured) {
      setErrorMsg(
        'Environment variables Supabase belum diatur. Salin .env.example menjadi .env.local terlebih dahulu.'
      );
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMsg(formatAuthError(error.message));
        setLoading(false);
        return;
      }

      if (!data.session || !data.user) {
        setErrorMsg(
          'Login berhasil tetapi sesi tidak terbentuk. Pastikan email akun sudah terkonfirmasi di Supabase Auth.'
        );
        setLoading(false);
        return;
      }

      // Sinkronkan cookie sesi dengan server/proxy lalu lakukan full navigation ke /admin
      // agar tidak terkena stale RSC/prefetch redirect sebelum login.
      router.refresh();
      const targetPath = getSafeRedirectPath(redirectTo);
      window.location.href = targetPath;
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Terjadi kesalahan saat login.'
      );
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-blue-pattern px-4 py-12">
      <div className="relative w-full max-w-md">
        <div className="pointer-events-none absolute -right-5 -top-10 rotate-12">
          <WaxSealEnvelopeSvg className="h-24 w-28 drop-shadow-md" />
        </div>

        <div className="scrapbook-shadow relative rounded-2xl border border-[#432f2e]/25 bg-[#FAF6F0] p-7 dark:border-[#6C8EA4]/40 dark:bg-[#2E201F] sm:p-9">
          <div className="mb-6 flex items-center justify-between">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#432f2e]/75 hover:text-[#432f2e] dark:text-[#C9BEB2] dark:hover:text-[#F5EFE6]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Kembali ke Portofolio
            </Link>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <SparkleClusterSvg className="h-8 w-10" />
            </div>
          </div>

          <div className="mb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6C8EA4] bg-[#E3EEF6] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#432f2e] dark:border-[#6C8EA4]/40 dark:bg-[#1A2633] dark:text-[#6C8EA4]">
              <Lock className="h-3 w-3" />
              Admin CMS Access
            </span>
            <h1 className="mt-3 font-serif text-3xl font-semibold text-[#432f2e] dark:text-[#F5EFE6]">
              Masuk ke Dashboard
            </h1>
            <p className="mt-1.5 text-sm text-[#432f2e]/75 dark:text-[#C9BEB2]">
              Kelola profil, tech stack, proyek, pengalaman, dan inbox pesan
              secara dinamis.
            </p>
          </div>

          {!isConfigured && (
            <div className="mb-5 rounded-xl border border-[#6C8EA4] bg-[#E3EEF6] p-4 text-xs leading-relaxed text-[#432f2e] dark:border-[#6C8EA4]/40 dark:bg-[#1A2633] dark:text-[#F5EFE6]">
              <p className="font-bold">Supabase belum dikonfigurasi</p>
              <p className="mt-1">
                Isi <code className="font-mono font-semibold">.env.local</code>{' '}
                dengan <code className="font-mono">NEXT_PUBLIC_SUPABASE_URL</code>{' '}
                dan <code className="font-mono">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>,
                lalu buat user admin di Supabase Authentication.
              </p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="login-email"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#432f2e] dark:text-[#F5EFE6]"
              >
                Email Admin
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#432f2e]/50 dark:text-[#C9BEB2]/60" />
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@informatika.dev"
                  className="w-full rounded-xl border border-[#432f2e]/25 bg-[#FFFDF9] py-2.5 pl-10 pr-4 text-sm text-[#432f2e] outline-none transition focus:border-[#432f2e] focus:ring-2 focus:ring-[#6C8EA4] dark:border-[#4A3634] dark:bg-[#211716] dark:text-[#F5EFE6] dark:placeholder-[#C9BEB2]/50 dark:focus:border-[#6C8EA4]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="login-password"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#432f2e] dark:text-[#F5EFE6]"
              >
                Password
              </label>
              <div className="relative">
                <KeyRound className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#432f2e]/50 dark:text-[#C9BEB2]/60" />
                <input
                  id="login-password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-[#432f2e]/25 bg-[#FFFDF9] py-2.5 pl-10 pr-4 text-sm text-[#432f2e] outline-none transition focus:border-[#432f2e] focus:ring-2 focus:ring-[#6C8EA4] dark:border-[#4A3634] dark:bg-[#211716] dark:text-[#F5EFE6] dark:placeholder-[#C9BEB2]/50 dark:focus:border-[#6C8EA4]"
                />
              </div>
            </div>

            {errorMsg && (
              <div className="rounded-xl border border-rose-700/30 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-900 dark:border-rose-500/40 dark:bg-rose-950/50 dark:text-rose-200">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full border-2 border-[#432f2e] bg-[#432f2e] py-3 text-sm font-semibold text-[#FAF6F0] transition hover:bg-[#2d1f1e] disabled:opacity-60 dark:border-[#6C8EA4] dark:bg-[#6C8EA4] dark:text-[#211716] dark:hover:bg-[#B6CFE2]"
            >
              {loading ? 'Memverifikasi...' : 'Masuk ke Admin CMS'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
