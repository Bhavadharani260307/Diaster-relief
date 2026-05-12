function StatusBadge({ status }) {
  const normalized = String(status || "").toLowerCase();
  const base = "inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]";
  if (normalized === "completed" || normalized === "approved") {
    return <span className={`${base} bg-emerald-500/15 text-emerald-300`}>{status}</span>;
  }
  if (normalized === "pending") {
    return <span className={`${base} bg-amber-500/15 text-amber-300`}>{status}</span>;
  }
  if (normalized === "assigned") {
    return <span className={`${base} bg-sky-500/15 text-sky-300`}>{status}</span>;
  }
  if (normalized === "in progress") {
    return <span className={`${base} bg-indigo-500/15 text-indigo-300`}>{status}</span>;
  }
  return <span className={`${base} bg-slate-700 text-slate-200`}>{status}</span>;
}

export default StatusBadge;
