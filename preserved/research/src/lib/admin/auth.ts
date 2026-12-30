import "server-only";
import { redirect } from "next/navigation";
import { getSessionClient } from "@/lib/supabase/server";

/**
 * Data-access-layer guard. Verifies the JWT with Supabase (getUser, not just
 * decoding the cookie) AND checks the admin allow-list through RLS.
 * Every admin page, action and API route calls this — the proxy is only an
 * optimistic first redirect.
 */
export async function requireAdmin() {
  const supabase = await getSessionClient();
  if (!supabase) redirect("/admin/login");
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/admin/login");
  const { data: row } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", data.user.id)
    .maybeSingle();
  if (!row) {
    await supabase.auth.signOut();
    redirect("/admin/login?error=forbidden");
  }
  return { supabase, user: data.user };
}

/** Non-redirecting variant for route handlers. */
export async function getAdminOrNull() {
  const supabase = await getSessionClient();
  if (!supabase) return null;
  const { data } = await supabase.auth.getUser();
  if (!data.user) return null;
  const { data: row } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", data.user.id)
    .maybeSingle();
  return row ? { supabase, user: data.user } : null;
}
