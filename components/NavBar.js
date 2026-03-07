import Link from 'next/link';

export default function NavBar() {
  return (
    <nav className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
      <Link href="/" className="text-lg font-bold text-slate-900">
        MusicLink
      </Link>
      <div className="flex flex-wrap gap-2 text-sm">
        <Link href="/login" className="primary-btn">
          Login
        </Link>
        <Link href="/register" className="rounded-xl border border-slate-200 px-4 py-2 font-semibold">
          Register
        </Link>
      </div>
    </nav>
  );
}
