import type { PostgrestError } from "@supabase/supabase-js";

/** PostgREST caps responses (default 1000 rows); page through up to `max` rows. */
export async function fetchAll<T>(
  page: (from: number, to: number) => PromiseLike<{ data: T[] | null; error: PostgrestError | null }>,
  max = 20000,
): Promise<{ rows: T[]; truncated: boolean; error: string | null }> {
  const rows: T[] = [];
  const size = 1000;
  for (let from = 0; from < max; from += size) {
    const { data, error } = await page(from, from + size - 1);
    if (error) return { rows, truncated: false, error: error.message };
    rows.push(...(data ?? []));
    if (!data || data.length < size) return { rows, truncated: false, error: null };
  }
  return { rows, truncated: true, error: null };
}
