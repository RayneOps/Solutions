import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/admin/auth";
import { BETA_STATUSES } from "@/lib/admin/beta-status";
import { betaForm } from "@/lib/forms/beta";
import { describeAnswers } from "@/lib/forms/summary";
import { updateApplication } from "./actions";

const UUID = /^[0-9a-f-]{36}$/i;
type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string; error?: string }> };

async function Detail({ params, searchParams }: Props) {
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  if (!UUID.test(id)) notFound();
  const { supabase } = await requireAdmin();
  const { data: r } = await supabase.from("beta_applications").select("*").eq("id", id).maybeSingle();
  if (!r) notFound();
  const rows = describeAnswers(betaForm, {
    agencyName: r.agency_name, website: r.website ?? undefined, emirate: r.emirate, agencySize: r.agency_size,
    contactName: r.contact_name, contactRole: r.contact_role ?? undefined, email: r.email, consent: r.consent, ...r.answers,
  });
  return (
    <>
      <header className="admin-head"><div><Link href="/admin/beta" className="back">← All applications</Link><h1>{r.agency_name}</h1>
        <p>Submitted {new Date(r.created_at).toLocaleString("en-GB")} · <span className={`status s-${r.status}`}>{r.status}</span></p></div></header>
      {sp.saved && <p className="admin-ok" role="status">Saved.</p>}
      {sp.error && <p className="form-error" role="alert">Could not save changes.</p>}
      <div className="grid-2 detail">
        <section className="panel"><h2>Application</h2>
          <dl className="answers">{rows.map((x) => <div key={x.label}><dt>{x.label}</dt><dd>{x.value}</dd></div>)}</dl></section>
        <div className="stack">
          <section className="panel"><h2>Review</h2>
            <form action={updateApplication} className="review">
              <input type="hidden" name="id" value={r.id} />
              <label>Status
                <select name="status" defaultValue={r.status}>{BETA_STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
              </label>
              <label>Internal notes (never shown to applicants)
                <textarea name="notes" rows={6} maxLength={4000} defaultValue={r.admin_notes ?? ""} />
              </label>
              <button className="admin-btn primary" type="submit">Save</button>
              {r.reviewed_at && <small>Last reviewed {new Date(r.reviewed_at).toLocaleString("en-GB")}</small>}
            </form>
          </section>
          <section className="panel"><h2>Attribution</h2>
            <dl className="answers">
              {([["Source", r.source], ["Medium", r.medium], ["Campaign", r.campaign], ["Referrer", r.referrer_host], ["Landing page", r.landing_path]] as const)
                .map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v ?? "—"}</dd></div>)}
            </dl></section>
        </div>
      </div>
    </>
  );
}

export default function Page(props: Props) {
  return <Suspense fallback={<p className="admin-note">Loading…</p>}><Detail {...props} /></Suspense>;
}
