export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-md card space-y-4">
      <h1 className="text-2xl font-bold">Create account</h1>
      <form className="space-y-3">
        <input className="w-full rounded-xl border border-slate-200 px-3 py-2" type="email" placeholder="Email" />
        <input className="w-full rounded-xl border border-slate-200 px-3 py-2" type="password" placeholder="Password" />
        <select className="w-full rounded-xl border border-slate-200 px-3 py-2">
          <option value="user">Registered user</option>
          <option value="artist">Artist</option>
        </select>
        <button className="primary-btn w-full" type="submit">Create account</button>
      </form>
    </div>
  );
}
