import { supabase } from './supabase';

export async function uploadImage(file: File, prefix: string): Promise<string> {
  const ext = file.name.split('.').pop() || 'png';
  const path = `${prefix}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage.from('brand-assets').upload(path, file, {
    cacheControl: '3600',
    upsert: false,
  });
  if (error) throw error;
  return supabase.storage.from('brand-assets').getPublicUrl(path).data.publicUrl;
}
