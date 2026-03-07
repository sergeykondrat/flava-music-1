import Link from 'next/link';
import NavBar from '@/components/NavBar';

export default function HomePage() {
  return (
    <div>
      <NavBar />
      <section className="card flex flex-col gap-4">
        <p className="w-fit rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">Music Smart-Link Platform</p>
        <h1 className="text-3xl font-bold tracking-tight">One link for every release.</h1>
        <p className="max-w-2xl text-slate-600">
          Help artists distribute a release across Spotify, Apple Music, VK Music, YouTube, TikTok, and more.
          Includes role-based dashboards, analytics, moderation, and OpenGraph-ready public pages.
        </p>
        <div className="flex flex-wrap gap-2">
          <Link href="/artist-release" className="primary-btn">Open demo smart link</Link>
          <Link href="/artist" className="rounded-xl border border-slate-200 px-4 py-2 font-semibold">Artist dashboard</Link>
          <Link href="/admin" className="rounded-xl border border-slate-200 px-4 py-2 font-semibold">Admin panel</Link>
        </div>
      </section>
    </div>
  );
}
