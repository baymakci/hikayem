import React, { useState } from 'react';
import { X } from 'lucide-react';
import { LiteraryWork, WorkKind } from '../data/works';

interface WriteWorkModalProps {
  isOpen: boolean;
  defaultKind: WorkKind;
  onClose: () => void;
  onSave: (work: LiteraryWork) => void;
  nextIndexLabel: (kind: WorkKind) => string;
}

export function WriteWorkModal({
  isOpen,
  defaultKind,
  onClose,
  onSave,
  nextIndexLabel,
}: WriteWorkModalProps) {
  const [kind, setKind] = useState<WorkKind>(defaultKind);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [category, setCategory] = useState(defaultKind === 'story' ? 'Kısa Öykü' : 'Serbest Ölçü');
  const [location, setLocation] = useState('İstanbul');
  const [rawContent, setRawContent] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleKindChange = (newKind: WorkKind) => {
    setKind(newKind);
    setCategory(newKind === 'story' ? 'Kısa Öykü' : 'Serbest Ölçü');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedBody = rawContent.trim();

    if (!trimmedTitle) {
      setError('Lütfen eseriniz için bir başlık girin.');
      return;
    }
    if (!trimmedBody) {
      setError('Lütfen eser metnini boş bırakmayın.');
      return;
    }

    const lines = trimmedBody.split('\n');
    const paragraphs =
      kind === 'story'
        ? trimmedBody
            .split(/\n\s*\n/)
            .map((p) => p.trim())
            .filter(Boolean)
        : lines;

    const wordCount = trimmedBody.split(/\s+/).filter(Boolean).length;
    const readTimeOrLength =
      kind === 'story'
        ? `${Math.max(1, Math.ceil(wordCount / 180))} dk okuma`
        : `${lines.filter((l) => l.trim().length > 0).length} dize`;

    const firstSnippet =
      kind === 'story'
        ? (paragraphs[0] || '').slice(0, 150) + ((paragraphs[0] || '').length > 150 ? '...' : '')
        : lines
            .filter((l) => l.trim().length > 0)
            .slice(0, 2)
            .join(' / ');

    const slug = trimmedTitle
      .toLowerCase()
      .replace(/ğ/g, 'g')
      .replace(/ü/g, 'u')
      .replace(/ş/g, 's')
      .replace(/ı/g, 'i')
      .replace(/ö/g, 'o')
      .replace(/ç/g, 'c')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    const newWork: LiteraryWork = {
      id: `${slug || 'eser'}-${Date.now()}`,
      kind,
      indexLabel: nextIndexLabel(kind),
      title: trimmedTitle,
      subtitle:
        subtitle.trim() ||
        (kind === 'story' ? 'Defterden yeni bir öykü.' : 'Yeni eklenen bir şiir.'),
      category,
      date: 'Aralık 2026',
      location: location.trim() || 'İstanbul',
      readTimeOrLength,
      excerpt: firstSnippet,
      content: paragraphs,
      isUserCreated: true,
    };

    onSave(newWork);
    setTitle('');
    setSubtitle('');
    setRawContent('');
    setError('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="write-modal-title"
    >
      <div className="w-full max-w-2xl bg-white border border-zinc-200 rounded-xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200">
          <h2 id="write-modal-title" className="font-serif text-xl font-semibold text-zinc-900">
            Yeni Eser Ekle
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="w-10 h-10 inline-flex items-center justify-center text-zinc-500 hover:text-zinc-900 rounded-md cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5 overflow-y-auto">
          <div>
            <span className="block text-xs font-medium text-zinc-500 mb-2">Eser Türü</span>
            <div className="inline-flex p-1 bg-zinc-100 rounded-lg border border-zinc-200">
              <button
                type="button"
                onClick={() => handleKindChange('story')}
                className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                  kind === 'story'
                    ? 'bg-white text-[#1E3A8A] shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                Hikaye
              </button>
              <button
                type="button"
                onClick={() => handleKindChange('poem')}
                className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors cursor-pointer ${
                  kind === 'poem'
                    ? 'bg-white text-[#1E3A8A] shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                Şiir
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="work-title" className="block text-sm font-medium text-zinc-700 mb-1.5">
                Başlık
              </label>
              <input
                id="work-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={kind === 'story' ? 'Örn: Akşam Treni' : 'Örn: Penceredeki Rüzgâr'}
                className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-md focus:outline-none focus:border-[#1E3A8A]"
              />
            </div>

            <div>
              <label htmlFor="work-category" className="block text-sm font-medium text-zinc-700 mb-1.5">
                Alt Tür
              </label>
              <select
                id="work-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-md bg-white focus:outline-none focus:border-[#1E3A8A]"
              >
                {kind === 'story' ? (
                  <>
                    <option value="Kısa Öykü">Kısa Öykü</option>
                    <option value="Anlatı">Anlatı</option>
                  </>
                ) : (
                  <>
                    <option value="Serbest Ölçü">Serbest Ölçü</option>
                    <option value="Hece Ölçüsü">Hece Ölçüsü</option>
                    <option value="Kısa Şiir">Kısa Şiir</option>
                  </>
                )}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="work-subtitle" className="block text-sm font-medium text-zinc-700 mb-1.5">
                Kısa Alt Başlık
              </label>
              <input
                id="work-subtitle"
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="Tek cümlelik özet veya ithaf"
                className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-md focus:outline-none focus:border-[#1E3A8A]"
              />
            </div>
            <div>
              <label htmlFor="work-location" className="block text-sm font-medium text-zinc-700 mb-1.5">
                Şehir / Mekan
              </label>
              <input
                id="work-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="İstanbul"
                className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-md focus:outline-none focus:border-[#1E3A8A]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="work-content" className="block text-sm font-medium text-zinc-700 mb-1.5">
              {kind === 'story' ? 'Hikaye Metni (Paragrafları boş satırla ayırın)' : 'Şiir Dizeleri'}
            </label>
            <textarea
              id="work-content"
              rows={8}
              value={rawContent}
              onChange={(e) => setRawContent(e.target.value)}
              placeholder={
                kind === 'story'
                  ? 'İlk paragrafınızı buraya yazın...\n\nİkinci paragraf...'
                  : 'İlk dize...\nİkinci dize...\n\nYeni kıta...'
              }
              className="w-full px-3.5 py-2.5 text-sm leading-relaxed border border-zinc-300 rounded-md focus:outline-none focus:border-[#1E3A8A]"
            />
          </div>

          {error && (
            <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md px-3.5 py-2">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-zinc-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-zinc-700 bg-white border border-zinc-300 rounded-md hover:bg-zinc-50 cursor-pointer"
            >
              İptal
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-medium text-white bg-[#1E3A8A] rounded-md hover:bg-blue-950 transition-colors cursor-pointer"
            >
              Yayımla
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
