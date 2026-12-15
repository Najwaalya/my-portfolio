import React, { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getSupabaseConfig } from '@/lib/supabase/config';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { LoginForm } from '@/components/admin/LoginForm';

async function LoginGate({
  searchParams,
}: {
  searchParams: Promise<{ redirectTo?: string }>;
}) {
  const { isConfigured } = getSupabaseConfig();
  const params = await searchParams;
  const redirectTo = params.redirectTo || '/admin';

  if (isConfigured) {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        redirect('/admin');
      }
    }
  }

  return <LoginForm isConfigured={isConfigured} redirectTo={redirectTo} />;
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirectTo?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#6C8EA4] text-sm font-semibold text-[#211716] dark:bg-[#1A2633] dark:text-[#F5EFE6]">
          Memuat halaman login...
        </div>
      }
    >
      <LoginGate searchParams={searchParams} />
    </Suspense>
  );
}
