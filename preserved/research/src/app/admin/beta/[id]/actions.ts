"use server";

import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { BETA_STATUSES, type BetaStatus } from "@/lib/admin/beta-status";

const UUID = /^[0-9a-f-]{36}$/i;

export async function updateApplication(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = String(formData.get("status") ?? "") as BetaStatus;
  const notes = String(formData.get("notes") ?? "").slice(0, 4000);
  if (!UUID.test(id) || !BETA_STATUSES.includes(status)) redirect("/admin/beta");

  const { error } = await supabase
    .from("beta_applications")
    .update({ status, admin_notes: notes || null, reviewed_at: new Date().toISOString() })
    .eq("id", id);
  redirect(`/admin/beta/${id}?${error ? "error=1" : "saved=1"}`);
}
