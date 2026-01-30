
import React, { useState, useRef } from 'react';
import { Release } from '../types';

interface ReleaseFormProps {
  initialData?: Release;
  defaultDate?: string;
  onSubmit: (release: Release) => void;
  onCancel: () => void;
}

const ReleaseForm: React.FC<ReleaseFormProps> = ({ initialData, defaultDate, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<Partial<Release>>({
    artist: '',
    title: '',
    date: initialData?.date || defaultDate || new Date().toISOString().split('T')[0],
    label: '',
    promoBudget: 0,
    links: [],
    coverUrl: '',
    notes: '',
    ...initialData
  });

  const [linksText, setLinksText] = useState(formData.links?.join('\n') || '');
  const [imageError, setImageError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ 
      ...prev, 
      [name]: name === 'promoBudget' ? Number(value) : value 
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageError(null);

    const reader = new FileReader();
    reader.onload = (event) => {
      // Simply set the base64 string as the cover URL, no dimension checks required.
      setFormData(prev => ({ ...prev, coverUrl: event.target?.result as string }));
    };
    reader.onerror = () => {
      setImageError("Ошибка при чтении файла.");
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.artist || !formData.title) return;
    if (imageError) return;

    const processedLinks = linksText.split('\n').map(l => l.trim()).filter(l => l.length > 0);
    onSubmit({
      ...formData,
      id: formData.id || Math.random().toString(36).substr(2, 9),
      links: processedLinks,
    } as Release);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-800 rounded-unified w-full max-w-xl max-h-[90vh] overflow-y-auto p-8 sm:p-10 shadow-unified border border-gray-100 dark:border-slate-700 custom-scrollbar">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white tracking-tight">
            {initialData ? 'Редактировать релиз' : 'Новый релиз'}
          </h2>
          <button onClick={onCancel} className="p-2 text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 px-1">Артист *</label>
              <input 
                name="artist"
                value={formData.artist}
                onChange={handleChange}
                required
                className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-700 rounded-unified px-4 input-height focus:ring-1 focus:ring-blue-500 outline-none transition font-medium text-sm"
                placeholder="Имя артиста"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 px-1">Название *</label>
              <input 
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-700 rounded-unified px-4 input-height focus:ring-1 focus:ring-blue-500 outline-none transition font-medium text-sm"
                placeholder="Название альбома/сингла"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 px-1">Дата релиза</label>
              <input 
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-700 rounded-unified px-4 input-height focus:ring-1 focus:ring-blue-500 outline-none transition font-medium text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 px-1">Лейбл</label>
              <input 
                name="label"
                value={formData.label}
                onChange={handleChange}
                className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-700 rounded-unified px-4 input-height focus:ring-1 focus:ring-blue-500 outline-none transition font-medium text-sm"
                placeholder="Название лейбла"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 px-1">Обложка</label>
            <div className="flex gap-4 items-center">
              <div 
                className="w-16 h-16 bg-gray-50 dark:bg-slate-900 rounded-unified border border-dashed border-gray-200 dark:border-slate-700 flex items-center justify-center overflow-hidden flex-shrink-0 cursor-pointer hover:border-blue-500 transition-colors"
                onClick={() => fileInputRef.current?.click()}
              >
                {formData.coverUrl ? (
                  <img src={formData.coverUrl} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                )}
              </div>
              <div className="flex-1">
                <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
                <input 
                  name="coverUrl"
                  value={formData.coverUrl?.startsWith('data:') ? 'Файл выбран' : formData.coverUrl}
                  onChange={handleChange}
                  readOnly={formData.coverUrl?.startsWith('data:')}
                  className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-700 rounded-unified px-4 input-height focus:ring-1 focus:ring-blue-500 outline-none transition font-medium text-sm"
                  placeholder="URL обложки"
                />
              </div>
            </div>
            {imageError && <p className="text-[10px] text-red-500 font-bold uppercase mt-1 px-1">{imageError}</p>}
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 px-1">Рекламный бюджет (₽) & Ссылки</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <input 
                name="promoBudget"
                type="number"
                value={formData.promoBudget}
                onChange={handleChange}
                className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-700 rounded-unified px-4 input-height focus:ring-1 focus:ring-blue-500 outline-none transition font-medium text-sm"
              />
              <textarea 
                value={linksText}
                onChange={(e) => setLinksText(e.target.value)}
                rows={1}
                className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-700 rounded-unified px-4 py-3 focus:ring-1 focus:ring-blue-500 outline-none transition font-medium text-sm min-h-[48px]"
                placeholder="Ссылки (по одной на строку)"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold uppercase tracking-widest text-gray-400 dark:text-gray-500 px-1">Заметки</label>
            <textarea 
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              rows={2}
              className="w-full bg-gray-50 dark:bg-slate-900 border border-gray-100 dark:border-slate-700 rounded-unified px-4 py-3 focus:ring-1 focus:ring-blue-500 outline-none transition font-medium text-sm"
              placeholder="Дополнительно"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold text-[10px] uppercase tracking-widest btn-height rounded-unified shadow-unified transition-all">
              Сохранить
            </button>
            <button type="button" onClick={onCancel} className="flex-1 bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600 text-gray-500 dark:text-gray-300 font-bold text-[10px] uppercase tracking-widest btn-height rounded-unified transition-all">
              Отмена
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ReleaseForm;
