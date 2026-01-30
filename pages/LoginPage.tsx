
import React, { useState } from 'react';
import { ADMIN_CREDENTIALS } from '../constants';
import { User } from '../types';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

const LogoSVG = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 99.99 100"
    className={`logo-svg ${className}`}
    aria-label="Flava Music Logo"
  >
    <path
      className="logo-bg"
      d="M99.95,36.49c-.2-15.19-1.27-23.74-6.98-29.47C85.94,0,74.63,0,52,0h-4
      C25.37,0,14.06,0,7.03,7.03,.21,13.85,0,24.7,0,46v6
      c0,22.63,0,33.94,7.03,40.97,6.72,6.72,17.35,7.02,38.03,7.03h9.88
      c12.15,0,20.84-.11,27.29-1.56,4.42-1.02,7.78-2.69,10.5-5.41
      7.03-7.03,7.03-18.34,7.03-40.97v-4c0-4.21,0-8.03-.05-11.5z"
    />
    <rect className="logo-bars" x="45.22" y="28.04" width="9.39" height="43.92" rx="4.69"/>
    <rect className="logo-bars" x="61.74" y="33.83" width="9.39" height="32.34" rx="4.69"/>
    <rect className="logo-bars" x="28.77" y="33.83" width="9.39" height="32.34" rx="4.69"/>
  </svg>
);

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (login === ADMIN_CREDENTIALS.login && password === ADMIN_CREDENTIALS.password) {
      onLogin({ username: login, isAdmin: true });
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gray-50 dark:bg-slate-950">
      <div className="w-full max-w-sm bg-white dark:bg-slate-800 rounded-unified shadow-unified p-10 border border-gray-100 dark:border-slate-700">
        <div className="text-center mb-10">
          <div className="mx-auto mb-6 flex justify-center logo-animate-in">
             <LogoSVG className="w-12 h-12" />
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-white mb-1">Flava Music</h1>
          <p className="text-gray-400 dark:text-gray-500 text-[10px] font-bold tracking-[0.2em] uppercase">Авторизация</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 px-1">Логин</label>
            <input 
              type="text" 
              value={login}
              onChange={(e) => {setLogin(e.target.value); setError(false);}}
              className="w-full bg-gray-50/50 dark:bg-slate-900 border border-gray-100 dark:border-slate-700 rounded-unified px-4 input-height focus:ring-1 focus:ring-blue-500 outline-none transition font-medium text-sm"
              placeholder="Имя пользователя"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 px-1">Пароль</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => {setPassword(e.target.value); setError(false);}}
              className="w-full bg-gray-50/50 dark:bg-slate-900 border border-gray-100 dark:border-slate-700 rounded-unified px-4 input-height focus:ring-1 focus:ring-blue-500 outline-none transition font-medium text-sm"
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <div className="text-red-500 text-[11px] font-bold text-center animate-shake py-1">
              Неверный логин или пароль
            </div>
          )}

          <button 
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold btn-height rounded-unified shadow-unified transition-all active:scale-95 text-[11px] uppercase tracking-widest"
          >
            Войти
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
