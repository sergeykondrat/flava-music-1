
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import { Release, User } from '../types';
import { MONTHS_RU } from '../constants';

interface MonthPageProps {
  user: User | null;
  releases: Release[];
  toggleTheme: () => void;
  darkMode: boolean;
  onLogout: () => void;
}

const MonthPage: React.FC<MonthPageProps> = ({ user, releases, toggleTheme, darkMode, onLogout }) => {
  const { year, month } = useParams();
  const navigate = useNavigate();
  const y = parseInt(year || '2024');
  const m = parseInt(month || '1') - 1;

  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const monthName = MONTHS_RU[m];

  const getDayReleases = (day: number) => {
    return releases.filter(r => {
      const [ry, rm, rd] = r.date.split('-').map(Number);
      return ry === y && (rm - 1) === m && rd === day;
    });
  };

  const today = new Date();
  const isToday = (day: number) => 
    today.getFullYear() === y && today.getMonth() === m && today.getDate() === day;

  return (
    <Layout user={user} releases={releases} onLogout={onLogout} toggleTheme={toggleTheme} darkMode={darkMode}>
      <div className="space-y-10">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{monthName} {y}</h1>
          <button 
            onClick={() => navigate('/')}
            className="group text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-2 transition-colors"
          >
            <svg className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            На главную
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4">
          {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
            const dayReleases = getDayReleases(day);
            const active = dayReleases.length > 0;
            const current = isToday(day);

            return (
              <div 
                key={day}
                onClick={() => navigate(`/day/${y}/${m + 1}/${day}`)}
                className={`
                  group aspect-square p-4 bg-white dark:bg-slate-800 rounded-unified border border-gray-100 dark:border-slate-700 
                  shadow-unified shadow-unified-hover transition-all duration-300 cursor-pointer flex flex-col items-center justify-center relative
                  ${active ? 'ring-1 ring-blue-500/20' : ''}
                  ${current ? 'bg-blue-600 text-white ring-0 shadow-lg shadow-blue-600/20' : ''}
                `}
              >
                <span className={`text-xl font-semibold mb-1 ${current ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                  {day}
                </span>
                {active && (
                  <span className={`text-[9px] font-bold uppercase tracking-tighter ${current ? 'text-blue-100' : 'text-blue-600 dark:text-blue-400'}`}>
                    {dayReleases.length} рел.
                  </span>
                )}
                {!current && active && <div className="absolute top-3 right-3 w-1.5 h-1.5 bg-red-500 rounded-full"></div>}
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
};

export default MonthPage;
