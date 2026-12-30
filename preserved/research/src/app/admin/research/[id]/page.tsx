import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/admin/auth";
import { researchForm } from "@/lib/forms/research";
import { describeAnswers } from "@/lib/forms/summary";

const UUID = /^[0-9a-f-]{36}$/i;

async function Detail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!UUID.test(id)) notFound();
  const { supabase } = await requireAdmin();
  const { data: r } = await supabase.from("research_submissions").select("*").eq("id", id).maybeSingle();
  if (!r) notFound();
  const rows = describeAnswers(researchForm, {
    agencyName: r.agency_name, website: r.website ?? undefined, emirate: r.emirate, role: r.respondent_role,
    agencySize: r.agency_size, contactEmail: r.contact_email ?? undefined, consent: r.consent, ...r.answers,
  });
  return (
    <>
      <header className="admin-head"><div><Link href="/admin/research" className="back">← All submissions</Link><h1>{r.agency_name}</h1>
        <p>Submitted {new Date(r.created_at).toLocaleString("en-GB")}</p></div></header>
      <div className="grid-2 detail">
        <section className="panel"><h2>Answers</h2>
          <dl className="answers">{rows.map((x) => <div key={x.label}><dt>{x.label}</dt><dd>{x.value}</dd></div>)}</dl></section>
        <section className="panel"><h2>Attribution</h2>
          <dl className="answers">
            {([["Source", r.source], ["Medium", r.medium], ["Campaign", r.campaign], ["Referrer", r.referrer_host], ["Landing page", r.landing_path], ["Session", r.session_id]] as const)
              .map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v ?? "—"}</dd></div>)}
          </dl></section>
      </div>
    </>
  );
}

export default function Page(props: { params: Promise<{ id: string }> }) {
  return <Suspense fallback={<p className="admin-note">Loading…</p>}><Detail params={props.params} /></Suspense>;
}
