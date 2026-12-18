import StatusBadge from "../components/StatusBadge";
import { useHealth, useReadiness } from "../hooks/useHealth";

export default function HomePage() {
  const health = useHealth();
  const readiness = useReadiness();

  const apiState = health.isLoading ? "loading" : health.isError ? "error" : "ok";

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-6 px-4 py-12">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight">FlowForge</h1>
        <p className="mt-1 text-slate-400">
          Distributed workflow automation and execution platform
        </p>
      </header>

      <section className="rounded-xl border border-slate-800 bg-slate-900 p-5">
        <h2 className="mb-4 text-sm font-medium uppercase tracking-wide text-slate-400">
          System status
        </h2>

        <ul className="divide-y divide-slate-800">
          <li className="flex items-center justify-between py-3">
            <span>API</span>
            <StatusBadge state={apiState} />
          </li>

          {readiness.isLoading && (
            <li className="py-3 text-sm text-slate-400">Checking dependencies…</li>
          )}

          {readiness.data &&
            Object.entries(readiness.data.checks).map(([name, status]) => (
              <li key={name} className="flex items-center justify-between py-3">
                <span className="capitalize">{name}</span>
                <StatusBadge state={status} />
              </li>
            ))}
        </ul>

        {health.isError && (
          <p className="mt-4 rounded-md bg-rose-500/10 p-3 text-sm text-rose-300">
            Cannot reach the API. Is the backend running on port 8000?
          </p>
        )}

        {health.data && (
          <p className="mt-4 text-xs text-slate-500">
            {health.data.service} v{health.data.version} · {health.data.environment}
          </p>
        )}
      </section>
    </main>
  );
}
