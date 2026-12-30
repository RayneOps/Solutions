import { Suspense } from "react";
import { DateFilter } from "@/components/admin/DateFilter";
import { requireAdmin } from "@/lib/admin/auth";
import { fetchAll } from "@/lib/admin/fetch-all";
import { parseRange, rangeQuery } from "@/lib/admin/range";

type SP = Promise<Record<string, string | string[] | undefined>>;
type Ev = { event_name: string; path: string | null; session_id: string; created_at: string; properties: Record<string, unknown> };
type Sess = { id: string; source: string | null; medium: string | null; campaign: string | null; referrer_host: string | null; landing_path: string | null; device_type: string | null };

const top = (m: Map<string, number>, n = 8) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);
const inc = (m: Map<string, number>, k: string) => m.set(k, (m.get(k) ?? 0) + 1);

async function Overview({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const { supabase } = await requireAdmin();
  const range = parseRange(sp);

  const events = await fetchAll<Ev>((a, b) => {
    let q = supabase.from("analytics_events").select("event_name,path,session_id,created_at,properties").order("created_at", { ascending: false });
    if (range.from) q = q.gte("created_at", range.from);
    if (range.to) q = q.lte("created_at", range.to);
    return q.range(a, b);
  });
  const sessions = await fetchAll<Sess>((a, b) => {
    let q = supabase.from("analytics_sessions").select("id,source,medium,campaign,referrer_host,landing_path,device_type").order("first_seen", { ascending: false });
    if (range.from) q = q.gte("first_seen", range.from);
    if (range.to) q = q.lte("first_seen", range.to);
    return q.range(a, b);
  });
  const count = async (table: string) => {
    let q = supabase.from(table).select("id", { count: "exact", head: true });
    if (range.from) q = q.gte("created_at", range.from);
    if (range.to) q = q.lte("created_at", range.to);
    return (await q).count ?? 0;
  };
  const [researchCount, betaCount] = await Promise.all([count("research_submissions"), count("beta_applications")]);

  const n = (name: string) => events.rows.filter((e) => e.event_name === name).length;
  const daily = new Map<string, number>();
  const pages = new Map<string, number>();
  const ctas = new Map<string, number>();
  for (const e of events.rows) {
    if (e.event_name === "page_view") {
      inc(daily, e.created_at.slice(0, 10));
      inc(pages, e.path ?? "(unknown)");
    } else if (e.event_name === "cta_click") {
      inc(ctas, `${String(e.properties?.cta ?? "?")} · ${String(e.properties?.location ?? "?")}`);
    }
  }
  const sources = new Map<string, number>();
  const campaigns = new Map<string, number>();
  const devices = new Map<string, number>();
  for (const s of sessions.rows) {
    inc(sources, s.source ? `${s.source}${s.medium ? ` / ${s.medium}` : ""}` : s.referrer_host ?? "Direct / none");
    if (s.campaign) inc(campaigns, s.campaign);
    inc(devices, s.device_type ?? "unknown");
  }
  const days = [...daily.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  const maxDay = Math.max(1, ...days.map((d) => d[1]));
  const rq = rangeQuery(range, sp).toString();
  const rStart = n("research_start"), rDone = n("research_complete"), bStart = n("beta_start"), bDone = n("beta_submit");

  const kpis: [string, string | number, string?][] = [
    ["Sessions", sessions.rows.length, "consented visitors"],
    ["Page views", n("page_view")],
    ["CTA clicks", n("cta_click")],
    ["Research submissions", researchCount, `${rStart} started · ${rDone} completed (tracked)`],
    ["Beta applications", betaCount, `${bStart} started · ${bDone} submitted (tracked)`],
    ["Guide messages", n("guide_message"), `${n("guide_open")} guide opens`],
  ];

  return (
    <>
      <header className="admin-head">
        <div><h1>Overview</h1><p>{range.label}</p></div>
        <div className="admin-actions">
          <DateFilter range={range} />
          <a className="admin-btn" href={`/api/admin/export?dataset=events&${rq}`}>Export events CSV</a>
        </div>
      </header>
      {(events.error || sessions.error) && <p className="form-error" role="alert">Query error: {events.error ?? sessions.error}. Has the migration been applied?</p>}
      {(events.truncated || sessions.truncated) && <p className="admin-note">Showing the most recent 20,000 rows only; narrow the date range for exact totals.</p>}
      <p className="admin-note">Analytics only record visitors who accepted the consent banner, so traffic figures are a lower bound. Submission counts are exact.</p>

      <div className="kpis">
        {kpis.map(([l, v, s]) => (
          <div className="kpi" key={l}><span>{l}</span><strong>{v}</strong>{s && <small>{s}</small>}</div>
        ))}
      </div>

      <section className="panel">
        <h2>Page views per day</h2>
        {days.length === 0 ? <p className="empty">No page views in this range.</p> : (
          <div className="bars" role="img" aria-label="Daily page views">
            {days.map(([d, v]) => (
              <div className="bar" key={d} title={`${d}: ${v}`}><i style={{ height: `${(v / maxDay) * 100}%` }} /><span>{d.slice(5)}</span></div>
            ))}
          </div>
        )}
      </section>

      <div className="grid-2">
        <Table title="Traffic sources (sessions)" rows={top(sources)} />
        <Table title="UTM campaigns (sessions)" rows={top(campaigns)} empty="No campaign-tagged traffic." />
        <Table title="Top pages (views)" rows={top(pages)} />
        <Table title="CTA interactions (clicks)" rows={top(ctas, 12)} empty="No CTA clicks recorded." />
        <Table title="Devices (sessions)" rows={top(devices)} />
        <section className="panel">
          <h2>Funnels (tracked events)</h2>
          <dl className="funnel">
            <dt>Research started → completed</dt><dd>{rStart} → {rDone}{rStart ? ` (${Math.round((rDone / rStart) * 100)}%)` : ""}</dd>
            <dt>Beta started → submitted</dt><dd>{bStart} → {bDone}{bStart ? ` (${Math.round((bDone / bStart) * 100)}%)` : ""}</dd>
          </dl>
        </section>
      </div>
    </>
  );
}

function Table({ title, rows, empty = "No data in this range." }: { title: string; rows: [string, number][]; empty?: string }) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      {rows.length === 0 ? <p className="empty">{empty}</p> : (
        <table><tbody>{rows.map(([k, v]) => <tr key={k}><td>{k}</td><td className="num">{v}</td></tr>)}</tbody></table>
      )}
    </section>
  );
}

export default function AdminOverview(props: { searchParams: SP }) {
  return <Suspense fallback={<p className="admin-note">Loading…</p>}><Overview searchParams={props.searchParams} /></Suspense>;
}
