import { defaultPlatforms } from '@/lib/mockData';

export default function ArtistDashboard() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Artist Dashboard</h1>
      <section className="card space-y-3">
        <h2 className="text-lg font-semibold">Create Release</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <input className="rounded-xl border border-slate-200 px-3 py-2" placeholder="Artist name" />
          <input className="rounded-xl border border-slate-200 px-3 py-2" placeholder="Display artist name" />
          <input className="rounded-xl border border-slate-200 px-3 py-2" placeholder="Release title" />
          <input className="rounded-xl border border-slate-200 px-3 py-2" type="date" />
          <input className="rounded-xl border border-slate-200 px-3 py-2" type="file" />
          <select className="rounded-xl border border-slate-200 px-3 py-2"><option>Minimal Light</option></select>
        </div>
      </section>

      <section className="card space-y-3">
        <h2 className="text-lg font-semibold">Platform Links</h2>
        {defaultPlatforms.slice(0, 6).map((platform) => (
          <div key={platform} className="grid gap-2 sm:grid-cols-3">
            <select className="rounded-xl border border-slate-200 px-3 py-2 sm:col-span-1"><option>{platform}</option></select>
            <input className="rounded-xl border border-slate-200 px-3 py-2 sm:col-span-2" placeholder={`${platform} URL`} />
          </div>
        ))}
      </section>

      <section className="card grid gap-4 sm:grid-cols-4">
        <Metric label="Total Visits" value="15,202" />
        <Metric label="Platform Clicks" value="9,887" />
        <Metric label="Likes" value="1,821" />
        <Metric label="Comments" value="203" />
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
