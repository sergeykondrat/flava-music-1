export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md card space-y-4">
      <h1 className="text-2xl font-bold">Login</h1>
      <form className="space-y-3">
        <input className="w-full rounded-xl border border-slate-200 px-3 py-2" type="email" placeholder="Email" />
        <input className="w-full rounded-xl border border-slate-200 px-3 py-2" type="password" placeholder="Password" />
        <button className="primary-btn w-full" type="submit">Sign in</button>
      </form>
      <div className="grid grid-cols-1 gap-2 text-sm">
        <button className="rounded-xl border border-slate-200 px-3 py-2">Continue with Google</button>
        <button className="rounded-xl border border-slate-200 px-3 py-2">Continue with Apple</button>
      </div>
    </div>
  );
}
