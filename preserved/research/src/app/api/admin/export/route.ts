import { NextResponse } from "next/server";
import { getAdminOrNull } from "@/lib/admin/auth";
import { toCsv } from "@/lib/admin/csv";
import { fetchAll } from "@/lib/admin/fetch-all";
import { parseRange } from "@/lib/admin/range";

const DATASETS = {
  research: {
    table: "research_submissions",
    columns: ["id", "created_at", "agency_name", "website", "emirate", "respondent_role", "agency_size", "contact_email", "consent", "answers", "source", "medium", "campaign", "referrer_host", "landing_path"],
  },
  beta: {
    table: "beta_applications",
    columns: ["id", "created_at", "status", "agency_name", "website", "emirate", "agency_size", "contact_name", "contact_role", "email", "consent", "answers", "admin_notes", "reviewed_at", "source", "medium", "campaign", "referrer_host", "landing_path"],
  },
  events: {
    table: "analytics_events",
    columns: ["id", "created_at", "session_id", "event_name", "path", "properties"],
  },
} as const;

export async function GET(request: Request) {
  // Re-verifies the session AND the admin allow-list; the DB also enforces RLS.
  const admin = await getAdminOrNull();
  if (!admin) return new NextResponse("Unauthorized", { status: 401, headers: { "cache-control": "no-store" } });

  const url = new URL(request.url);
  const key = url.searchParams.get("dataset") as keyof typeof DATASETS;
  const ds = DATASETS[key];
  if (!ds) return new NextResponse("Unknown dataset", { status: 400 });

  const range = parseRange(Object.fromEntries(url.searchParams));
  const status = url.searchParams.get("status");
  const { rows, error } = await fetchAll<Record<string, unknown>>((a, b) => {
    let q = admin.supabase.from(ds.table).select(ds.columns.join(",")).order("created_at", { ascending: false });
    if (range.from) q = q.gte("created_at", range.from);
    if (range.to) q = q.lte("created_at", range.to);
    if (key === "beta" && status) q = q.eq("status", status);
    return q.range(a, b) as unknown as PromiseLike<{ data: Record<string, unknown>[] | null; error: never }>;
  }, 100000);
  if (error) return new NextResponse("Export failed", { status: 500 });

  return new NextResponse("﻿" + toCsv(rows, [...ds.columns]), {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="rayneops-${key}-${new Date().toISOString().slice(0, 10)}.csv"`,
      "cache-control": "no-store",
    },
  });
}
