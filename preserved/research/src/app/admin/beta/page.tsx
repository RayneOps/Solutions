import Link from "next/link";
import { Suspense } from "react";
import { DateFilter } from "@/components/admin/DateFilter";
import { requireAdmin } from "@/lib/admin/auth";
import { BETA_STATUSES } from "@/lib/admin/beta-status";
import { parseRange, rangeQuery } from "@/lib/admin/range";

type SP = Promise<Record<string, string | string[] | undefined>>;
const PAGE = 50;

async function List({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const range = parseRange(sp);
  const status = typeof sp.status === "string" && (BETA_STATUSES as readonly string[]).includes(sp.status) ? sp.status : "";
  const page = Math.max(1, Number(typeof sp.page === "string" ? sp.page : 1) || 1);
  let q = supabase.from("beta_applications")
    .select("id,created_at,status,agency_name,emirate,agency_size,contact_name,email,source", { count: "exact" })
    .order("created_at", { ascending: false });
  if (range.from) q = q.gte("created_at", range.from);
  if (range.to) q = q.lte("created_at", range.to);
  if (status) q = q.eq("status", status);
  const { data, count, error } = await q.range((page - 1) * PAGE, page * PAGE - 1);
  const base = Object.fromEntries(rangeQuery(range, sp));
  const rq = new URLSearchParams(status ? { ...base, status } : base);
  const pager = (p: number) => `?${new URLSearchParams({ ...Object.fromEntries(rq), page: String(p) })}`;

  return (
    <>
      <header className="admin-head">
        <div><h1>Beta applications</h1><p>{count ?? 0} in range · {range.label}</p></div>
        <div className="admin-actions">
          <DateFilter range={range} extra={status ? { status } : undefined} />
          <a className="admin-btn" href={`/api/admin/export?dataset=beta&${rq}`}>Export CSV</a>
        </div>
      </header>
      <nav className="chips" aria-label="Filter by status">
        <Link href={`?${new URLSearchParams(base)}`} aria-current={!status ? "true" : undefined}>All</Link>
        {BETA_STATUSES.map((s) => (
          <Link key={s} href={`?${new URLSearchParams({ ...base, status: s })}`} aria-current={status === s ? "true" : undefined}>{s}</Link>
        ))}
      </nav>
      {error && <p className="form-error" role="alert">Query error: {error.message}</p>}
      <div className="table-wrap">
        <table className="data">
          <thead><tr><th>Submitted</th><th>Agency</th><th>Contact</th><th>Emirate</th><th>Size</th><th>Status</th><th>Source</th><th /></tr></thead>
          <tbody>
            {(data ?? []).map((r) => (
              <tr key={r.id}>
                <td>{new Date(r.created_at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</td>
                <td><strong>{r.agency_name}</strong></td>
                <td>{r.contact_name}<br /><small>{r.email}</small></td>
                <td>{r.emirate}</td><td>{r.agency_size}</td>
                <td><span className={`status s-${r.status}`}>{r.status}</span></td>
                <td>{r.source ?? "—"}</td>
                <td><Link href={`/admin/beta/${r.id}`}>Review →</Link></td>
              </tr>
            ))}
            {!data?.length && <tr><td colSpan={8} className="empty">No applications match.</td></tr>}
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

export default function BetaAdmin(props: { searchParams: SP }) {
  return <Suspense fallback={<p className="admin-note">Loading…</p>}><List searchParams={props.searchParams} /></Suspense>;
}
