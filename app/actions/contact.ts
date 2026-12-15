'use server';

import { createPublicSupabaseClient } from '@/lib/supabase/server';

export interface ContactBackupResult {
  saved: boolean;
}

export async function saveContactMessageCopy(payload: {
  sender_name: string;
  sender_email: string;
  subject: string;
  body: string;
}): Promise<ContactBackupResult> {
  try {
    const supabase = createPublicSupabaseClient();
    if (!supabase) {
      return { saved: false };
    }

    const { error } = await supabase.from('messages').insert({
      sender_name: payload.sender_name,
      sender_email: payload.sender_email,
      subject: payload.subject || 'Message from Portfolio',
      body: payload.body,
    });

    return { saved: !error };
  } catch {
    return { saved: false };
  }
}
