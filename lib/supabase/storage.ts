import { createClient } from './client';

export async function uploadPortfolioAsset(
  file: File,
  folder: 'avatars' | 'projects' | 'cv' | 'experiences'
): Promise<string> {
  const supabase = createClient();
  const ext = file.name.split('.').pop()?.toLowerCase() || 'bin';
  const safeBase = file.name
    .replace(/\.[^/.]+$/, '')
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .slice(0, 40);
  const path = `${folder}/${Date.now()}-${safeBase}.${ext}`;

  const { error } = await supabase.storage
    .from('portfolio-assets')
    .upload(path, file, {
      cacheControl: '3600',
      upsert: true,
    });

  if (error) {
    throw new Error(`Upload gagal: ${error.message}`);
  }

  const { data } = supabase.storage
    .from('portfolio-assets')
    .getPublicUrl(path);

  return data.publicUrl;
}
