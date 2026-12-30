import Link from "next/link";
import { Suspense } from "react";
import { DateFilter } from "@/components/admin/DateFilter";
import { requireAdmin } from "@/lib/admin/auth";
import { parseRange, rangeQuery } from "@/lib/admin/range";
import { researchForm } from "@/lib/forms/research";

type SP = Promise<Record<string, string | string[] | undefined>>;
const PAGE = 50;
const label = (field: string, v: unknown) => {
  const f = researchForm.steps.flatMap((s) => s.fields).find((x) => x.name === field);
  return f && "options" in f ? f.options.find((o) => o.value === v)?.label ?? String(v ?? "—") : String(v ?? "—");
};

async function List({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const range = parseRange(sp);
  const page = Math.max(1, Number(typeof sp.page === "string" ? sp.page : 1) || 1);
  let q = supabase.from("research_submissions")
    .select("id,created_at,agency_name,emirate,respondent_role,agency_size,answers,source", { count: "exact" })
    .order("created_at", { ascending: false });
  if (range.from) q = q.gte("created_at", range.from);
  if (range.to) q = q.lte("created_at", range.to);
  const { data, count, error } = await q.range((page - 1) * PAGE, page * PAGE - 1);
  const rq = rangeQuery(range, sp);
  const pager = (p: number) => `?${new URLSearchParams({ ...Object.fromEntries(rq), page: String(p) })}`;

  return (
    <>
      <header className="admin-head">
        <div><h1>Research submissions</h1><p>{count ?? 0} in range · {range.label}</p></div>
        <div className="admin-actions">
          <DateFilter range={range} />
          <a className="admin-btn" href={`/api/admin/export?dataset=research&${rq}`}>Export CSV</a>
        </div>
      </header>
      {error && <p className="form-error" role="alert">Query error: {error.message}</p>}
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Submitted</th><th>Agency</th><th>Emirate</th><th>Role</th><th>Size</th><th>AI interest</th><th>Source</th><th /></tr></thead>
          <tbody>
            {(data ?? []).map((r) => (
              <tr key={r.id}>
                <td>{new Date(r.created_at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</td>
                <td><strong>{r.agency_name}</strong></td>
                <td>{label("emirate", r.emirate)}</td>
                <td>{label("role", r.respondent_role)}</td>
                <td>{r.agency_size}</td>
                <td>{label("aiInterest", (r.answers as Record<string, unknown>)?.aiInterest)}</td>
                <td>{r.source ?? "—"}</td>
                <td><Link href={`/admin/research/${r.id}`}>Inspect →</Link></td>
              </tr>
            ))}
            {!data?.length && <tr><td colSpan={8} className="empty">No submissions in this range.</td></tr>}
          </tbody>
        </table>
      </div>
      <nav className="pager" aria-label="Pagination">
        {page > 1 && <Link href={pager(page - 1)}>← Newer</Link>}
        {(count ?? 0) > page * PAGE && <Link href={pager(page + 1)}>Older →</Link>}
      </nav>
    </>
  );
}

export default function ResearchAdmin(props: { searchParams: SP }) {
  return <Suspense fallback={<p className="admin-note">Loading…</p>}><List searchParams={props.searchParams} /></Suspense>;
}
