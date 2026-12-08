import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { LiteraryWork } from '../data/works';
import { EditorialImage } from '../components/EditorialImage';

interface StoriesPageProps {
  stories: LiteraryWork[];
  onSelectStory: (story: LiteraryWork) => void;
  onOpenWriteModal: () => void;
}

const STORY_CATEGORIES = ['Tümü', 'Kısa Öykü', 'Anlatı'];

export function StoriesPage({
  stories,
  onSelectStory,
  onOpenWriteModal,
}: StoriesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('Tümü');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStories = useMemo(() => {
    const query = searchQuery.trim().toLocaleLowerCase('tr');
    return stories.filter((story) => {
      const matchesCat =
        selectedCategory === 'Tümü' || story.category === selectedCategory;
      const matchesQuery =
        !query ||
        story.title.toLocaleLowerCase('tr').includes(query) ||
        story.excerpt.toLocaleLowerCase('tr').includes(query) ||
        story.location.toLocaleLowerCase('tr').includes(query);
      return matchesCat && matchesQuery;
    });
  }, [stories, selectedCategory, searchQuery]);

  const leadStory = filteredStories[0];
  const restStories = filteredStories.slice(1);

  return (
    <main className="max-w-6xl mx-auto px-6 pt-10 pb-16">
      {/* Page Header */}
      <header className="pb-8 border-b border-zinc-200 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-zinc-500 mb-3">
            Düzyazı Arşivi · <span className="tabular-nums">{stories.length}</span> Eser
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-zinc-950">
            Hikayelerim
          </h1>
          <p className="mt-3 text-base text-zinc-600 max-w-2xl leading-relaxed">
            Şehirlerin ara sokaklarından, iskelelerden, eski kitaplardan ve mevsim geçişlerinden süzülen kısa öyküler ve anlatılar.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenWriteModal}
          className="self-start md:self-auto px-4 py-2 text-sm font-medium text-zinc-800 bg-white border border-zinc-300 rounded-md hover:border-[#1E3A8A] hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Yeni Hikaye Yaz
        </button>
      </header>

      {/* Filter Tabs & Search Bar */}
      <div className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200">
        <div
          className="inline-flex items-center gap-1 p-1 bg-zinc-100 border border-zinc-200 rounded-lg self-start"
          role="tablist"
          aria-label="Hikaye türü filtresi"
        >
          {STORY_CATEGORIES.map((category) => {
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
            placeholder="Hikayelerde ara..."
            aria-label="Hikayelerde ara"
            className="w-full pl-9 pr-3.5 py-2 text-sm bg-white border border-zinc-200 rounded-md focus:outline-none focus:border-[#1E3A8A]"
          />
        </div>
      </div>

      {/* Empty State */}
      {filteredStories.length === 0 ? (
        <div className="py-20 text-center bg-white border border-zinc-200 rounded-xl mt-8 px-6">
          <p className="font-serif text-xl text-zinc-800">
            Aramanızla eşleşen bir hikaye bulunamadı.
          </p>
          <p className="mt-2 text-sm text-zinc-500">
            Farklı bir anahtar kelime deneyebilir veya filtreyi sıfırlayabilirsiniz.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('Tümü');
              setSearchQuery('');
            }}
            className="mt-5 px-4 py-2 text-sm font-medium text-white bg-[#1E3A8A] rounded-md hover:bg-blue-950 transition-colors cursor-pointer"
          >
            Filtreyi Temizle
          </button>
        </div>
      ) : (
        <div className="mt-10 space-y-10">
          {/* Tier 1: Lead Story Spotlight */}
          {leadStory && (
            <article className="bg-white border border-zinc-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {leadStory.image && (
                <div className="lg:col-span-6 bg-zinc-100 min-h-[260px]">
                  <EditorialImage
                    src={leadStory.image}
                    alt={leadStory.title}
                    titleFallback={leadStory.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div
                className={`${
                  leadStory.image ? 'lg:col-span-6' : 'lg:col-span-12'
                } p-7 sm:p-10 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                    <span className="font-medium text-[#1E3A8A]">
                      {leadStory.indexLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{leadStory.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadStory.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadStory.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadStory.readTimeOrLength}</span>
                  </div>

                  <h2 className="mt-4 font-serif text-2xl sm:text-3xl font-medium text-zinc-950 leading-snug">
                    {leadStory.title}
                  </h2>

                  <p className="mt-2 text-sm font-medium text-zinc-500">
                    {leadStory.subtitle}
                  </p>

                  <p className="mt-5 text-base text-zinc-700 leading-relaxed">
                    {leadStory.excerpt}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-zinc-100">
                  <button
                    type="button"
                    onClick={() => onSelectStory(leadStory)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-zinc-900 rounded-md hover:bg-[#1E3A8A] transition-colors cursor-pointer"
                  >
                    <span>Hikayeyi Oku</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Tier 2 & 3: Remaining Stories Grid */}
          {restStories.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {restStories.map((story) => (
                <article
                  key={story.id}
                  className="bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-zinc-400 transition-colors duration-150"
                >
                  <div>
                    {story.image && (
                      <div className="aspect-[4/3] bg-zinc-100 border-b border-zinc-200 overflow-hidden">
                        <EditorialImage
                          src={story.image}
                          alt={story.title}
                          titleFallback={story.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    <div className="p-6">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                        <span className="font-serif font-semibold text-zinc-900 tabular-nums">
                          {story.indexLabel}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{story.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{story.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{story.readTimeOrLength}</span>
                      </div>

                      <h3 className="mt-3 font-serif text-xl font-medium text-zinc-950 leading-snug">
                        {story.title}
                      </h3>

                      <p className="mt-2.5 text-sm text-zinc-600 leading-relaxed line-clamp-4">
                        {story.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-zinc-100 flex items-center justify-between">
                    <span className="text-xs text-zinc-400">{story.location}</span>
                    <button
                      type="button"
                      onClick={() => onSelectStory(story)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A8A] hover:underline underline-offset-4 cursor-pointer"
                    >
                      <span>Okumaya Başla</span>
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
