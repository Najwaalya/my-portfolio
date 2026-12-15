'use server';

import { revalidatePath } from 'next/cache';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { ProfileData } from '@/lib/types';

export interface SaveProfileResult {
  success: boolean;
  data?: ProfileData;
  error?: string;
}

export async function saveProfile(
  payload: ProfileData
): Promise<SaveProfileResult> {
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return {
        success: false,
        error:
          'Supabase belum dikonfigurasi. Periksa NEXT_PUBLIC_SUPABASE_URL dan anon/publishable key di .env.local.',
      };
    }

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return {
        success: false,
        error:
          authError?.message ??
          'Sesi login tidak valid. Silakan login ulang ke halaman admin.',
      };
    }

    const { data: existing, error: existingError } = await supabase
      .from('profile')
      .select('id')
      .limit(1)
      .maybeSingle();

    if (existingError) {
      return { success: false, error: existingError.message };
    }

    // Whitelist eksplisit kolom public.profile sesuai supabase/schema.sql.
    // Field apa pun di luar daftar ini tidak pernah dikirim ke Supabase,
    // sehingga tidak ada risiko error "column does not exist".
    const record = {
      full_name: payload.full_name,
      nickname: payload.nickname,
      headline: payload.headline,
      hero_bio: payload.hero_bio,
      availability_status: payload.availability_status,
      avatar_url: payload.avatar_url,
      secondary_photo_url: payload.secondary_photo_url,
      cv_url: payload.cv_url,
      university: payload.university,
      major: payload.major,
      specialization: payload.specialization,
      student_id_code: payload.student_id_code,
      ipk: payload.ipk ?? '',
      about_title: payload.about_title,
      about_story: payload.about_story,
      certification_label: payload.certification_label,
      certification_url: payload.certification_url,
      github_url: payload.github_url,
      linkedin_url: payload.linkedin_url,
      email: payload.email,
      updated_at: new Date().toISOString(),
    };

    // Baris profile sudah ada -> update baris itu. Belum ada -> insert baru.
    const query = existing
      ? supabase
          .from('profile')
          .update(record)
          .eq('id', existing.id)
          .select('*')
          .maybeSingle()
      : supabase
          .from('profile')
          .insert({
            ...record,
            id: /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
              payload.id ?? ''
            )
              ? payload.id
              : '00000000-0000-0000-0000-000000000001',
          })
          .select('*')
          .maybeSingle();

    const { data, error } = await query;

    if (error) {
      return { success: false, error: error.message };
    }

    if (!data) {
      return {
        success: false,
        error:
          'Supabase tidak mengembalikan baris profil setelah disimpan. Periksa GRANT/RLS pada tabel public.profile.',
      };
    }

    revalidatePath('/');
    revalidatePath('/admin');

    return { success: true, data: data as ProfileData };
  } catch (err) {
    return {
      success: false,
      error:
        err instanceof Error ? err.message : 'Gagal menyimpan profil ke Supabase.',
    };
  }
}
