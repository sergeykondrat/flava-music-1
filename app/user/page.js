export default function UserDashboard() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Registered User Dashboard</h1>
      <section className="card">
        <h2 className="mb-2 text-lg font-semibold">Saved releases</h2>
        <ul className="space-y-2 text-sm text-slate-700">
          <li className="rounded-xl bg-slate-50 p-3">Nova Lights — Midnight Echo</li>
          <li className="rounded-xl bg-slate-50 p-3">AURAN — Neon Road</li>
        </ul>
      </section>
      <section className="card">
        <h2 className="mb-2 text-lg font-semibold">Comment history</h2>
        <ul className="space-y-2 text-sm text-slate-700">
          <li className="rounded-xl bg-slate-50 p-3">&quot;Great track!&quot; on Midnight Echo</li>
          <li className="rounded-xl bg-slate-50 p-3">&quot;Waiting for vinyl release&quot; on Neon Road</li>
        </ul>
      </section>
    </div>
  );
}
