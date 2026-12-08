import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { LiteraryWork } from '../data/works';
import { EditorialImage } from '../components/EditorialImage';

interface PoemsPageProps {
  poems: LiteraryWork[];
  onSelectPoem: (poem: LiteraryWork) => void;
  onOpenWriteModal: () => void;
}

const POEM_CATEGORIES = ['Tümü', 'Serbest Ölçü', 'Hece Ölçüsü', 'Kısa Şiir'];

export function PoemsPage({
  poems,
  onSelectPoem,
  onOpenWriteModal,
}: PoemsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('Tümü');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPoems = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase('tr');
    return poems.filter((poem) => {
      const matchesCat =
        selectedCategory === 'Tümü' || poem.category === selectedCategory;
      const matchesQuery =
        !query ||
        poem.title.toLocaleLowerCase('tr').includes(query) ||
        poem.content.join(' ').toLocaleLowerCase('tr').includes(query) ||
        poem.location.toLocaleLowerCase('tr').includes(query);
      return matchesCat && matchesQuery;
    });
  }, [poems, selectedCategory, searchQuery]);

  const leadPoem = filteredPoems[0];
  const restPoems = filteredPoems.slice(1);

  return (
    <main className="max-w-6xl mx-auto px-6 pt-10 pb-16">
      {/* Page Header */}
      <header className="pb-8 border-b border-zinc-200 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-zinc-500 mb-3">
            Şiir Seçkisi · <span className="tabular-nums">{poems.length}</span> Eser
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-zinc-950">
            Şiirlerim
          </h1>
          <p className="mt-3 text-base text-zinc-600 max-w-2xl leading-relaxed">
            Kıyı rüzgârlarına, akşamüstü pencerelerine ve gündelik hayatın sessiz duraklarına eşlik eden dizeler.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenWriteModal}
          className="self-start md:self-auto px-4 py-2 text-sm font-medium text-zinc-800 bg-white border border-zinc-300 rounded-md hover:border-[#1E3A8A] hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Yeni Şiir Ekle
        </button>
      </header>

      {/* Filter Tabs & Search */}
      <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200">
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-100 border border-zinc-200 rounded-lg self-start"
          role="tablist"
          aria-label="Şiir biçimi filtresi"
        >
          {POEM_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-white text-[#1E3A8A] shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Dizelerde ara..."
            aria-label="Dizelerde ara"
            className="w-full pl-9 pr-3.5 py-2 text-sm bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-[#1E3A8A]"
          />
        </div>
      </div>

      {/* Empty State */}
      {filteredPoems.length === 0 ? (
        <div className="py-20 text-center bg-white border border-zinc-200 rounded-xl mt-8 px-6">
          <p className="font-serif text-xl text-zinc-800">
            Bu filtreye uygun bir şiir bulunamadı.
          </p>
          <p className="mt-2 text-sm text-zinc-500">
            Tüm şiirleri görmek için filtreyi temizleyebilirsiniz.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('Tümü');
              setSearchQuery('');
            }}
            className="mt-5 px-4 py-2 text-sm font-medium text-white bg-[#1E3A8A] rounded-md hover:bg-blue-950 transition-colors cursor-pointer"
          >
            Tümünü Göster
          </button>
        </div>
      ) : (
        <div className="mt-10 space-y-10">
          {/* Featured Poem */}
          {leadPoem && (
            <article className="bg-white border border-zinc-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {leadPoem.image && (
                <div className="lg:col-span-5 bg-zinc-100 min-h-[260px]">
                  <EditorialImage
                    src={leadPoem.image}
                    alt={leadPoem.title}
                    titleFallback={leadPoem.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div
                className={`${
                  leadPoem.image ? 'lg:col-span-7' : 'lg:col-span-12'
                } p-7 sm:p-10 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                    <span className="font-medium text-[#1E3A8A] tabular-nums">
                      {leadPoem.indexLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{leadPoem.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadPoem.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadPoem.readTimeOrLength}</span>
                  </div>

                  <h2 className="mt-4 font-serif text-2xl sm:text-3xl font-medium text-zinc-950">
                    {leadPoem.title}
                  </h2>

                  <div className="mt-6 font-serif italic text-base sm:text-lg text-zinc-700 leading-loose space-y-1">
                    {leadPoem.content.slice(0, 4).map((line, idx) => (
                      <p key={idx}>{line || '\u00A0'}</p>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-zinc-100 flex items-center justify-between">
                  <span className="text-xs text-zinc-400">{leadPoem.location}</span>
                  <button
                    type="button"
                    onClick={() => onSelectPoem(leadPoem)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-zinc-900 rounded-md hover:bg-[#1E3A8A] transition-colors cursor-pointer"
                  >
                    <span>Şiirin Tamamını Oku</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Anthology Grid */}
          {restPoems.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {restPoems.map((poem) => (
                <article
                  key={poem.id}
                  className="bg-white border border-zinc-200 rounded-xl p-7 flex flex-col justify-between hover:border-zinc-400 transition-colors duration-150"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                      <span className="font-serif font-semibold text-zinc-900 tabular-nums">
                        {poem.indexLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{poem.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{poem.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{poem.readTimeOrLength}</span>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl font-medium text-zinc-950">
                      {poem.title}
                    </h3>

                    <div className="mt-4 font-serif italic text-sm sm:text-base text-zinc-600 leading-relaxed space-y-0.5">
                      {poem.content.slice(0, 4).map((line, idx) => (
                        <p key={idx}>{line || '\u00A0'}</p>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center justify-between">
                    <span className="text-xs text-zinc-400">{poem.location}</span>
                    <button
                      type="button"
                      onClick={() => onSelectPoem(poem)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A8A] hover:underline underline-offset-4 cursor-pointer"
                    >
                      <span>Şiiri Oku</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </main>
  );
}
