import { defaultPlatforms } from '@/lib/mockData';

export default function AdminPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Admin Panel</h1>
      <section className="card grid gap-4 sm:grid-cols-3">
        <Metric label="Total users" value="12,944" />
        <Metric label="Total releases" value="3,010" />
        <Metric label="Top platform" value="Spotify" />
      </section>

      <section className="card space-y-2">
        <h2 className="text-lg font-semibold">User management</h2>
        <div className="flex flex-wrap gap-2">
          <button className="primary-btn">Verify artist</button>
          <button className="rounded-xl border border-red-200 px-4 py-2 text-red-600">Ban user</button>
          <button className="rounded-xl border border-red-200 px-4 py-2 text-red-600">Delete user</button>
        </div>
      </section>

      <section className="card space-y-2">
        <h2 className="text-lg font-semibold">Platform manager</h2>
        <p className="text-sm text-slate-500">Upload logo, set name, and default action text.</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {defaultPlatforms.map((platform) => <div key={platform} className="rounded-xl bg-slate-50 p-3 text-sm">{platform}</div>)}
        </div>
      </section>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div className="rounded-xl bg-slate-50 p-3">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="text-xl font-bold">{value}</p>
    </div>
  );
}
