
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Release, User } from '../types';

interface ReleaseCardProps {
  release: Release;
  user: User | null;
  onEdit?: (r: Release) => void;
  onDelete?: (id: string) => void;
}

const ReleaseCard: React.FC<ReleaseCardProps> = ({ release, user, onEdit }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    const [year, month, day] = release.date.split('-').map(Number);
    navigate(`/day/${year}/${month}/${day}`);
  };

  const formattedDate = new Date(release.date).toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit'
  });

  return (
    <div 
      className="group bg-white dark:bg-slate-800 rounded-unified overflow-hidden border border-gray-100 dark:border-slate-700 shadow-unified shadow-unified-hover transition-all duration-300 cursor-pointer flex flex-col h-full"
      onClick={handleCardClick}
    >
      <div className="aspect-square w-full overflow-hidden bg-gray-100 dark:bg-slate-900 relative">
        <img 
          src={release.coverUrl || 'https://picsum.photos/seed/placeholder/600/600'} 
          alt={release.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-2.5 py-1.5 rounded-lg text-[10px] text-gray-900 dark:text-white font-bold tracking-tight shadow-sm flex items-center gap-1.5 group-hover:bg-blue-600 group-hover:text-white transition-all">
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
          {formattedDate}
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-base font-semibold truncate text-gray-900 dark:text-white leading-tight mb-1">
          {release.artist}
        </h3>
        <p className="text-sm font-medium text-gray-400 dark:text-gray-500 truncate mb-4">
          {release.title}
        </p>
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50 dark:border-slate-700/50">
          <span className="flex items-center gap-1.5 text-[9px] uppercase font-bold tracking-widest text-blue-500/80 bg-blue-50/50 dark:bg-blue-900/20 px-2 py-0.5 rounded-md">
            {release.label || 'Indie'}
          </span>
          
          {user?.isAdmin && onEdit && (
            <div className="flex gap-2" onClick={e => e.stopPropagation()}>
              <button 
                onClick={() => onEdit(release)}
                className="p-1.5 bg-gray-50 dark:bg-slate-700 hover:bg-blue-600 text-gray-400 hover:text-white rounded-md transition-all"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReleaseCard;
