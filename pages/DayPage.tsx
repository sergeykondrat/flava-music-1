
import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import ReleaseForm from '../components/ReleaseForm';
import { Release, User, SortOption } from '../types';
import { MONTHS_RU } from '../constants';

interface DayPageProps {
  user: User | null;
  releases: Release[];
  onAdd: (r: Release) => void;
  onUpdate: (r: Release) => void;
  onDelete: (id: string) => void;
  toggleTheme: () => void;
  darkMode: boolean;
  onLogout: () => void;
}

const getPlatformIcon = (link: string) => {
  const l = link.toLowerCase();
  if (l.includes('spotify')) return <svg className="w-3.5 h-3.5 text-[#1DB954]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.508 17.302c-.217.357-.681.468-1.038.251-2.848-1.741-6.436-2.13-10.662-1.163-.409.094-.818-.163-.912-.572-.094-.409.163-.818.572-.912 4.63-1.06 8.589-.62 11.776 1.332.357.217.468.681.251 1.038zm1.47-3.256c-.274.444-.852.585-1.296.311-3.259-2.004-8.224-2.585-12.08-1.414-.5-.152-.843-.687-.691-1.187.152-.5.687-.843 1.187-.691 4.414 1.339 9.894.814 13.57 3.08.444.274.585.852.311 1.296zm.127-3.414c-3.91-2.321-10.334-2.533-14.076-1.397-.6.182-1.24-.165-1.422-.765-.182-.6.165-1.24.765-1.422 4.298-1.304 11.393-1.04 15.894 1.631.54.32.716 1.023.396 1.563-.32.54-1.023.716-1.563.396z"/></svg>;
  if (l.includes('apple')) return <svg className="w-3.5 h-3.5 text-pink-500" fill="currentColor" viewBox="0 0 24 24"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.06.75.79 0 1.99-.81 3.46-.73 1.83.12 3.23.79 3.99 1.91-3.51 2.1-2.96 6.64.44 8.04-.64 1.62-1.55 3.08-2.95 3zm-4.71-14.16c-.1.01-.19.01-.29.01-1.92-.15-3.54-1.63-3.45-3.51.01-.1.02-.2.03-.3.1.01.2.02.29.02 1.91.14 3.5 1.63 3.42 3.48-.01.1-.02.2-.03.3z"/></svg>;
  if (l.includes('youtube')) return <svg className="w-3.5 h-3.5 text-red-600" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93 0.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-0.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>;
  return <svg className="w-3.5 h-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>;
};

const DayPage: React.FC<DayPageProps> = ({ 
  user, releases, onAdd, onUpdate, onDelete, toggleTheme, darkMode, onLogout 
}) => {
  const { year, month, day } = useParams();
  const navigate = useNavigate();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingRelease, setEditingRelease] = useState<Release | undefined>();
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortOption>('newest');

  const y = parseInt(year || '2024');
  const m = parseInt(month || '1') - 1;
  const d = parseInt(day || '1');
  const pageDateFormatted = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

  const dayReleases = useMemo(() => {
    return releases.filter(r => {
      const [ry, rm, rd] = r.date.split('-').map(Number);
      return ry === y && (rm - 1) === m && rd === d;
    });
  }, [releases, y, m, d]);

  const filteredAndSorted = useMemo(() => {
    let result = [...dayReleases].filter(r => 
      r.artist.toLowerCase().includes(search.toLowerCase()) ||
      r.title.toLowerCase().includes(search.toLowerCase()) ||
      r.label.toLowerCase().includes(search.toLowerCase())
    );
    if (sort === 'artist-az') result.sort((a, b) => a.artist.localeCompare(b.artist));
    else if (sort === 'title-az') result.sort((a, b) => a.title.localeCompare(b.title));
    else if (sort === 'newest') result.reverse();
    return result;
  }, [dayReleases, search, sort]);

  const handleSave = (release: Release) => {
    if (editingRelease) onUpdate(release);
    else onAdd(release);
    setIsFormOpen(false);
    setEditingRelease(undefined);
  };

  return (
    <Layout user={user} releases={releases} onLogout={onLogout} toggleTheme={toggleTheme} darkMode={darkMode}>
      <div className="space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{d} {MONTHS_RU[m]} {y}</h1>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigate(`/month/${y}/${m + 1}`)}
                className="group text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-2 transition-colors"
              >
                <svg className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                К месяцу
              </button>
              <button 
                onClick={() => navigate('/')}
                className="group text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-2 transition-colors"
              >
                <svg className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                Главная
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              </div>
              <input 
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Поиск..."
                className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-unified pl-10 pr-4 h-[40px] text-xs font-medium shadow-unified focus:ring-1 focus:ring-blue-500 outline-none w-full sm:w-48 transition-all"
              />
            </div>
            <div className="relative">
               <select 
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded-unified px-4 h-[40px] text-[10px] font-bold uppercase tracking-wider text-gray-400 shadow-unified focus:ring-1 focus:ring-blue-500 outline-none cursor-pointer transition-all appearance-none pr-10"
              >
                <option value="newest">Новые</option>
                <option value="artist-az">Артист</option>
                <option value="title-az">Название</option>
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
            {user?.isAdmin && (
              <button 
                onClick={() => { setEditingRelease(undefined); setIsFormOpen(true); }}
                className="flex items-center gap-2 px-6 h-[40px] bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold uppercase tracking-wider rounded-unified shadow-unified transition-all active:scale-95"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" /></svg>
                Добавить
              </button>
            )}
          </div>
        </div>

        {filteredAndSorted.length > 0 ? (
          <div className="grid grid-cols-1 gap-6">
            {filteredAndSorted.map(release => (
              <div 
                key={release.id}
                className="group bg-white dark:bg-slate-800 rounded-unified border border-gray-100 dark:border-slate-700 p-6 sm:p-8 shadow-unified transition-all duration-300 flex flex-col md:flex-row gap-8 items-start relative overflow-hidden"
              >
                <div className="w-full md:w-44 aspect-square rounded-unified overflow-hidden bg-gray-50 dark:bg-slate-900 shadow-inner flex-shrink-0">
                  <img src={release.coverUrl || 'https://picsum.photos/seed/placeholder/600/600'} alt={release.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                
                <div className="flex-1 space-y-5 w-full">
                  <div className="space-y-1">
                    <h2 className="text-2xl font-semibold text-gray-900 dark:text-white leading-tight">{release.artist}</h2>
                    <p className="text-base text-gray-400 dark:text-gray-500 font-medium">{release.title}</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      <div className="px-2 py-0.5 bg-gray-100 dark:bg-slate-900 rounded-md text-[9px] font-bold text-gray-400 uppercase tracking-widest">{release.label || 'Independent'}</div>
                      {release.promoBudget > 0 && <span className="px-2 py-0.5 bg-green-50 dark:bg-green-900/10 text-green-600 dark:text-green-500 rounded-md text-[9px] font-bold uppercase tracking-wider">{release.promoBudget.toLocaleString()} ₽</span>}
                    </div>
                  </div>

                  <div className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed font-medium bg-gray-50/50 dark:bg-slate-900/30 p-4 rounded-unified italic border border-gray-100 dark:border-slate-700/50">
                    {release.notes || 'Заметок к релизу пока нет'}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {release.links.length > 0 ? release.links.map((link, idx) => (
                      <a 
                        key={idx}
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-gray-100 dark:bg-slate-700 hover:bg-white dark:hover:bg-slate-600 text-gray-500 dark:text-gray-300 text-[10px] font-bold uppercase tracking-wider rounded-md transition-all border border-transparent hover:border-blue-500/20 flex items-center gap-2"
                      >
                        {getPlatformIcon(link)}
                        Слушать
                      </a>
                    )) : <span className="text-[10px] font-bold uppercase tracking-widest text-gray-300 dark:text-slate-600">Ссылки не добавлены</span>}
                  </div>
                </div>

                {user?.isAdmin && (
                  <div className="flex md:flex-col gap-2 w-full md:w-auto mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0 border-gray-100 dark:border-slate-700">
                    <button 
                      onClick={() => { setEditingRelease(release); setIsFormOpen(true); }}
                      className="flex-1 md:p-3 h-[40px] md:h-auto flex items-center justify-center bg-gray-50 dark:bg-slate-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-gray-400 hover:text-blue-500 rounded-unified transition-all"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                    </button>
                    <button 
                      onClick={() => onDelete(release.id)}
                      className="flex-1 md:p-3 h-[40px] md:h-auto flex items-center justify-center bg-gray-50 dark:bg-slate-700 hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-500 rounded-unified transition-all"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-800 rounded-unified p-24 text-center border border-dashed border-gray-200 dark:border-slate-700 shadow-unified">
            <p className="text-gray-300 dark:text-slate-600 text-sm font-medium">Релизов нет</p>
          </div>
        )}

        {isFormOpen && (
          <ReleaseForm 
            initialData={editingRelease}
            defaultDate={pageDateFormatted}
            onSubmit={handleSave}
            onCancel={() => { setIsFormOpen(false); setEditingRelease(undefined); }}
          />
        )}
      </div>
    </Layout>
  );
};

export default DayPage;
