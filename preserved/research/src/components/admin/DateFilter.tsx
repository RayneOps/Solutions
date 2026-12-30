import type { Range } from "@/lib/admin/range";

export function DateFilter({ range, extra }: { range: Range; extra?: Record<string, string> }) {
  const today = new Date().toISOString().slice(0, 10);
  return (
    <form className="date-filter" method="get">
      {Object.entries(extra ?? {}).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <label>
        Range
        <select name="range" defaultValue={range.preset}>
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
          <option value="all">All time</option>
          <option value="custom">Custom…</option>
        </select>
      </label>
      <label>From<input type="date" name="from" max={today} defaultValue={range.preset === "custom" ? range.from?.slice(0, 10) : undefined} /></label>
      <label>To<input type="date" name="to" max={today} defaultValue={range.preset === "custom" ? range.to?.slice(0, 10) : undefined} /></label>
      <button type="submit">Apply</button>
    </form>
  );
}
