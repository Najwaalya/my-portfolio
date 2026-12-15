'use server';

import { revalidatePath } from 'next/cache';
import { createServerSupabaseClient } from '@/lib/supabase/server';

/**
 * Invalidasi cache halaman utama setelah data di /admin berhasil disimpan.
 * Tab admin yang menulis langsung ke Supabase dari browser (client) tidak
 * bisa memanggil revalidatePath sendiri, jadi mereka memanggil server
 * action ini. Hanya user yang sudah login yang diizinkan.
 */
export async function revalidateHomePage(): Promise<boolean> {
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return false;
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return false;
    }

    revalidatePath('/');
    return true;
  } catch {
    return false;
  }
}
