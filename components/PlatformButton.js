import Image from 'next/image';

export default function PlatformButton({ link }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noreferrer"
      className="flex w-full items-center justify-between rounded-2xl border border-slate-200 p-4 text-left transition hover:border-brand hover:bg-sky-50"
    >
      <div className="flex items-center gap-3">
        <Image src={link.logo_url || '/platform-logos/default.svg'} alt={link.platform_name} width={32} height={32} className="rounded-md" />
        <div>
          <p className="font-semibold">{link.platform_name}</p>
          <p className="text-xs text-slate-500">{link.default_action_text || 'Listen'}</p>
        </div>
      </div>
      <span className="text-sm font-semibold text-brand">Open</span>
    </a>
  );
}
