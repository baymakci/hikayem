import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, Trash2 } from 'lucide-react';
import { LiteraryWork } from '../data/works';
import { EditorialImage } from '../components/EditorialImage';

interface WorkDetailPageProps {
  work: LiteraryWork;
  relatedList: LiteraryWork[];
  isBookmarked: boolean;
  onToggleBookmark: (id: string) => void;
  onDeleteWork?: (id: string) => void;
  onBack: () => void;
  onSelectWork: (work: LiteraryWork) => void;
}

type FontScale = 'sm' | 'md' | 'lg';

export function WorkDetailPage({
  work,
  relatedList,
  isBookmarked,
  onToggleBookmark,
  onDeleteWork,
  onBack,
  onSelectWork,
}: WorkDetailPageProps) {
  const [fontScale, setFontScale] = useState<FontScale>('md');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [work.id]);

  const currentIndex = relatedList.findIndex((item) => item.id === work.id);
  const prevWork = currentIndex > 0 ? relatedList[currentIndex - 1] : null;
  const nextWork =
    currentIndex >= 0 && currentIndex < relatedList.length - 1
      ? relatedList[currentIndex + 1]
      : null;

  const backLabel =
    work.kind === 'story' ? 'Hikayelerim Sayfasına Dön' : 'Şiirlerim Sayfasına Dön';

  const storyTextClass =
    fontScale === 'sm'
      ? 'text-[15px] leading-[1.8]'
      : fontScale === 'lg'
        ? 'text-[19px] leading-[1.9]'
        : 'text-[17px] leading-[1.85]';

  const poemTextClass =
    fontScale === 'sm'
      ? 'text-base leading-[1.9]'
      : fontScale === 'lg'
        ? 'text-xl leading-[2.05]'
        : 'text-lg leading-[1.95]';

  return (
    <main className="relative pb-16">
      {/* Reading Progress Indicator */}
      <div
        aria-hidden="true"
        className="fixed top-16 left-0 right-0 h-[2px] bg-transparent z-30 pointer-events-none"
      >
        <div
          className="h-full bg-[#1E3A8A] transition-transform duration-75 origin-left"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>

      {/* Top Reading Toolbar */}
      <div className="max-w-4xl mx-auto px-6 pt-8 pb-6 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-[#1E3A8A] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{backLabel}</span>
        </button>

        <div className="flex items-center gap-3">
          {/* Font Scale Switcher */}
          <div
            className="inline-flex items-center p-0.5 bg-zinc-100 border border-zinc-200 rounded-md"
            role="group"
            aria-label="Yazı boyutu"
          >
            {(
              [
                { id: 'sm', label: 'A-' },
                { id: 'md', label: 'A' },
                { id: 'lg', label: 'A+' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFontScale(opt.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                  fontScale === opt.id
                    ? 'bg-white text-zinc-950 shadow-sm'
                    : 'text-zinc-500 hover:text-zinc-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Bookmark Toggle */}
          <button
            type="button"
            onClick={() => onToggleBookmark(work.id)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
              isBookmarked
                ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                : 'bg-white text-zinc-700 border-zinc-200 hover:border-zinc-400'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>{isBookmarked ? 'Kaydedildi' : 'Kaydet'}</span>
          </button>

          {/* Delete User-Created Work */}
          {work.isUserCreated && onDeleteWork && (
            <button
              type="button"
              onClick={() => onDeleteWork(work.id)}
              aria-label="Eseri sil"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-red-700 bg-white border border-red-200 rounded-md hover:bg-red-50 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Sil</span>
            </button>
          )}
        </div>
      </div>

      {/* Monograph Article Container */}
      <article className="max-w-3xl mx-auto px-6 pt-12">
        <header className={work.kind === 'poem' ? 'text-center' : ''}>
          <div
            className={`flex flex-wrap items-center gap-2 text-xs text-zinc-500 ${
              work.kind === 'poem' ? 'justify-center' : ''
            }`}
          >
            <span className="font-medium text-[#1E3A8A]">
              {work.kind === 'story' ? 'Hikaye' : 'Şiir'} {work.indexLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span>{work.category}</span>
            <span aria-hidden="true">·</span>
            <span>{work.date}</span>
            <span aria-hidden="true">·</span>
            <span>{work.location}</span>
            <span aria-hidden="true">·</span>
            <span>{work.readTimeOrLength}</span>
          </div>

          <h1 className="mt-4 font-serif text-3xl sm:text-5xl font-medium tracking-tight text-zinc-950 leading-[1.15]">
            {work.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl mx-auto">
            {work.subtitle}
          </p>
        </header>

        {/* Optional Epigraph */}
        {work.epigraph && (
          <div className="my-8 py-5 border-y border-zinc-200 text-center">
            <p className="font-serif italic text-base text-zinc-600">
              “{work.epigraph}”
            </p>
          </div>
        )}

        {/* Optional Editorial Figure */}
        {work.image && (
          <figure className="my-9">
            <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 aspect-[16/10]">
              <EditorialImage
                src={work.image}
                alt={work.title}
                titleFallback={work.title}
                className="w-full h-full object-cover"
              />
            </div>
            {work.imageCaption && (
              <figcaption className="mt-2.5 text-xs font-serif italic text-zinc-500">
                {work.imageCaption}
              </figcaption>
            )}
          </figure>
        )}

        {/* Reading Body */}
        {work.kind === 'story' ? (
          <div className="mt-10 max-w-2xl mx-auto space-y-6 text-zinc-800">
            {work.content.map((paragraph, index) => (
              <p
                key={index}
                className={`${storyTextClass} ${
                  index === 0 ? 'editorial-dropcap' : ''
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        ) : (
          <div className="mt-12 max-w-xl mx-auto bg-white border border-zinc-200 rounded-xl px-8 py-12 sm:px-14 sm:py-16">
            <div className={`font-serif text-zinc-900 space-y-1.5 ${poemTextClass}`}>
              {work.content.map((line, index) =>
                line.trim() === '' ? (
                  <div key={index} className="h-5" aria-hidden="true" />
                ) : (
                  <p key={index}>{line}</p>
                )
              )}
            </div>

            <div className="mt-10 pt-6 border-t border-zinc-100 flex items-center justify-between text-xs text-zinc-500">
              <span>Deniz Karahan</span>
              <span>
                {work.location}, {work.date}
              </span>
            </div>
          </div>
        )}

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Eserler arası geçiş"
          className="mt-16 pt-8 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {prevWork ? (
            <button
              type="button"
              onClick={() => onSelectWork(prevWork)}
              className="p-5 bg-white border border-zinc-200 rounded-xl text-left hover:border-[#1E3A8A] transition-colors group cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500">
                <ArrowLeft className="w-3.5 h-3.5" />
                Önceki {work.kind === 'story' ? 'Hikaye' : 'Şiir'}
              </span>
              <p className="mt-1.5 font-serif text-lg font-medium text-zinc-900 group-hover:text-[#1E3A8A] transition-colors">
                {prevWork.title}
              </p>
            </button>
          ) : (
            <div />
          )}

          {nextWork ? (
            <button
              type="button"
              onClick={() => onSelectWork(nextWork)}
              className="p-5 bg-white border border-zinc-200 rounded-xl text-right hover:border-[#1E3A8A] transition-colors group cursor-pointer"
            >
              <span className="inline-flex items-center justify-end gap-1.5 text-xs text-zinc-500 w-full">
                Sonraki {work.kind === 'story' ? 'Hikaye' : 'Şiir'}
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
              <p className="mt-1.5 font-serif text-lg font-medium text-zinc-900 group-hover:text-[#1E3A8A] transition-colors">
                {nextWork.title}
              </p>
            </button>
          ) : (
            <div />
          )}
        </nav>
      </article>
    </main>
  );
}
