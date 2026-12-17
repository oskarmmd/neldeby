import { supabase } from '@/lib/supabase';
import { projects as fallback } from '@/data/projekter';

const toProject = (row) => ({
  id: row.id,
  src: row.billede,
  type: row.type,
  place: row.omraade,
  title: row.titel,
  text: row.tekst,
});

export async function getProjekter() {
  try {
    const { data, error } = await supabase
      .from('projekter')
      .select('id, titel, type, omraade, tekst, billede')
      .order('oprettet', { ascending: false })
      .order('id', { ascending: false });
    if (error) return fallback;
    return data.map(toProject);
  } catch {
    return fallback;
  }
}
