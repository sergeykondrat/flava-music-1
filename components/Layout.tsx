
import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Release } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  releases: Release[];
  onLogout: () => void;
  toggleTheme: () => void;
  darkMode: boolean;
  onTodayClick?: () => void;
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

const getReleaseWord = (count: number): string => {
  const lastDigit = count % 10;
  const lastTwoDigits = count % 100;
  if (lastTwoDigits >= 11 && lastTwoDigits <= 19) return 'релизов';
  if (lastDigit === 1) return 'релиз';
  if (lastDigit >= 2 && lastDigit <= 4) return 'релиза';
  return 'релизов';
};

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  user, 
  releases, 
  onLogout, 
  toggleTheme, 
  darkMode,
  onTodayClick 
}) => {
  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(releases, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href",     dataStr);
    downloadAnchorNode.setAttribute("download", "flava_releases.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  const totalCount = releases.length;

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-gray-100 dark:border-slate-800 px-4 h-[72px] sm:px-8 flex items-center">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-3 group logo-animate-in">
              <LogoSVG className="w-8 h-8" />
              <span className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                Flava Music
              </span>
            </Link>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 bg-gray-100/50 dark:bg-slate-800/50 text-[10px] font-semibold uppercase tracking-wider rounded-full text-gray-500 dark:text-gray-400">
              <span className="w-1 h-1 bg-blue-500 rounded-full"></span>
              {totalCount} {getReleaseWord(totalCount)}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {onTodayClick && (
              <button 
                onClick={onTodayClick}
                className="flex items-center gap-2 px-3 btn-height text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-unified transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                Сегодня
              </button>
            )}
            <button 
              onClick={toggleTheme}
              className="p-1.5 sm:px-3 btn-height text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-unified transition-all flex items-center gap-2"
            >
              {darkMode ? (
                <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" /></svg>
              ) : (
                <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" /></svg>
              )}
              <span className="hidden sm:inline">{darkMode ? 'Светлая' : 'Темная'}</span>
            </button>
            <button 
              onClick={handleExport}
              className="hidden sm:flex items-center gap-2 px-3 btn-height text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-unified transition-all"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
              Экспорт
            </button>
            {user && (
              <button 
                onClick={onLogout}
                className="flex items-center gap-2 px-3 btn-height text-sm font-medium bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-900/10 dark:text-red-400 dark:hover:bg-red-900/20 rounded-unified transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                <span className="hidden sm:inline">Выйти</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto p-6 sm:p-10">
        {children}
      </main>

      <footer className="py-10 text-center text-xs text-gray-400 dark:text-gray-500 border-t border-gray-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-medium">&copy; {new Date().getFullYear()} Flava Music. Все права защищены.</p>
          <div className="flex items-center gap-4">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
            <span className="font-semibold uppercase tracking-widest text-[9px]">Status: Active</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
