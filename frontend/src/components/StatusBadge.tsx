type BadgeState = "ok" | "error" | "loading";

const styles: Record<BadgeState, string> = {
  ok: "bg-emerald-500/15 text-emerald-300 ring-emerald-500/30",
  error: "bg-rose-500/15 text-rose-300 ring-rose-500/30",
  loading: "bg-slate-500/15 text-slate-300 ring-slate-500/30",
};

const labels: Record<BadgeState, string> = {
  ok: "Healthy",
  error: "Down",
  loading: "Checking…",
};

export default function StatusBadge({ state }: { state: BadgeState }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${styles[state]}`}
    >
      {labels[state]}
    </span>
  );
}
