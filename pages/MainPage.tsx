
import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import ReleaseCard from '../components/ReleaseCard';
import { Release, User } from '../types';
import { MONTHS_RU } from '../constants';

interface MainPageProps {
  user: User | null;
  releases: Release[];
  toggleTheme: () => void;
  darkMode: boolean;
  onLogout: () => void;
}

const MainPage: React.FC<MainPageProps> = ({ user, releases, toggleTheme, darkMode, onLogout }) => {
  const navigate = useNavigate();
  const [searchArtist, setSearchArtist] = useState('');
  const [searchLabel, setSearchLabel] = useState('');

  const filteredReleases = useMemo(() => {
    return releases.filter(r => 
      r.artist.toLowerCase().includes(searchArtist.toLowerCase()) &&
      r.label.toLowerCase().includes(searchLabel.toLowerCase())
    );
  }, [releases, searchArtist, searchLabel]);

  const upcomingReleases = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return [...filteredReleases]
      .filter(r => {
        const [year, month, day] = r.date.split('-').map(Number);
        const releaseDate = new Date(year, month - 1, day);
        return releaseDate >= today;
      })
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [filteredReleases]);

  const handleTodayClick = () => {
    const today = new Date();
    navigate(`/day/${today.getFullYear()}/${today.getMonth() + 1}/${today.getDate()}`);
  };

  const getReleaseCountForMonth = (monthIndex: number) => {
    const currentYear = new Date().getFullYear();
    return filteredReleases.filter(r => {
      const [year, month] = r.date.split('-').map(Number);
      return year === currentYear && (month - 1) === monthIndex;
    }).length;
  };

  return (
    <Layout 
      user={user} 
      releases={releases} 
      onLogout={onLogout} 
      toggleTheme={toggleTheme} 
      darkMode={darkMode}
      onTodayClick={handleTodayClick}
    >
      <div className="space-y-12">
        {/* Search Bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </div>
            <input 
              type="text"
              value={searchArtist}
              onChange={(e) => setSearchArtist(e.target.value)}
              placeholder="Поиск по исполнителю..."
              className="w-full bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-unified pl-12 pr-4 input-height shadow-unified focus:ring-1 focus:ring-blue-500 outline-none transition-all font-medium text-sm"
            />
          </div>
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
            </div>
            <input 
              type="text"
              value={searchLabel}
              onChange={(e) => setSearchLabel(e.target.value)}
              placeholder="По лейблу..."
              className="w-full bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-unified pl-12 pr-4 input-height shadow-unified focus:ring-1 focus:ring-blue-500 outline-none transition-all font-medium text-sm"
            />
          </div>
        </div>

        {/* Upcoming Block */}
        <section>
          <div className="flex items-center gap-4 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Ближайшие релизы</h2>
            <span className="text-[10px] font-bold bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded-md uppercase tracking-wider">{upcomingReleases.length}</span>
          </div>
          
          {upcomingReleases.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {upcomingReleases.slice(0, 8).map(release => (
                <ReleaseCard key={release.id} release={release} user={user} />
              ))}
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-800 rounded-unified p-16 text-center border border-dashed border-gray-200 dark:border-slate-700 shadow-unified">
              <p className="text-gray-400 dark:text-gray-500 text-sm font-medium">Нет запланированных релизов по вашему запросу</p>
            </div>
          )}
        </section>

        {/* Monthly Grid */}
        <section>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Выберите месяц</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {MONTHS_RU.map((month, idx) => {
              const count = getReleaseCountForMonth(idx);
              const currentYear = new Date().getFullYear();
              return (
                <div 
                  key={month}
                  onClick={() => navigate(`/month/${currentYear}/${idx + 1}`)}
                  className={`
                    group p-5 bg-white dark:bg-slate-800 rounded-unified border border-gray-100 dark:border-slate-700 
                    shadow-unified shadow-unified-hover transition-all duration-300 cursor-pointer relative
                    ${count > 0 ? 'ring-1 ring-blue-500/20' : ''}
                  `}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{month}</h3>
                    {count > 0 && <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>}
                  </div>
                  <div className="flex items-center gap-2 mt-auto">
                    <span className={`w-1.5 h-1.5 rounded-full ${count > 0 ? 'bg-blue-500 animate-pulse' : 'bg-gray-200 dark:bg-slate-600'}`}></span>
                    <span className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">{count} релизов</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default MainPage;
