import { supabase } from '@/lib/supabase';

export async function getIndstillinger() {
  try {
    const { data } = await supabase.from('indstillinger').select('besked').eq('id', 1).maybeSingle();
    return data ?? {};
  } catch {
    return {};
  }
}
