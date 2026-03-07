import Image from 'next/image';
import PlatformButton from '@/components/PlatformButton';
import { sampleRelease } from '@/lib/mockData';

export async function generateMetadata({ params }) {
  return {
    title: `${params.slug} | MusicLink`,
    description: 'Choose your preferred platform to listen to this release.',
    openGraph: {
      title: `${params.slug} | MusicLink`,
      description: 'Smart link release page',
      images: [sampleRelease.cover_image]
    }
  };
}

export default function PublicReleasePage({ params }) {
  const release = { ...sampleRelease, slug: params.slug };

  return (
    <div className="mx-auto max-w-xl space-y-4 py-6">
      <section className="card flex flex-col items-center text-center">
        <Image src={release.cover_image} alt={release.title} width={250} height={250} className="mb-4 rounded-2xl object-cover" />
        <p className="flex items-center gap-1 text-sm font-semibold text-slate-700">
          {release.display_artist_name}
          {release.verified ? <span className="rounded-full bg-sky-100 px-2 py-0.5 text-xs text-sky-700">✔ Verified</span> : null}
        </p>
        <h1 className="mt-1 text-2xl font-bold">{release.title}</h1>
      </section>

      <section className="card grid grid-cols-3 gap-3 text-center text-sm">
        <button className="rounded-xl border border-slate-200 py-2 font-semibold">👍 {release.likes_count}</button>
        <button className="rounded-xl border border-slate-200 py-2 font-semibold">💬 {release.comments_count}</button>
        <button className="rounded-xl border border-slate-200 py-2 font-semibold">🔁 {release.reposts_count}</button>
        <p className="col-span-3 text-xs text-slate-500">Visitors can view links. Login required to like, comment, and repost.</p>
      </section>

      <section className="card space-y-3">
        <h2 className="text-lg font-semibold">Where to listen</h2>
        {release.platform_links.map((link) => <PlatformButton key={link.platform_name} link={link} />)}
      </section>
    </div>
  );
}
