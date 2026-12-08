import { ArrowRight, BookOpen, Feather } from 'lucide-react';
import { HERO_IMAGE, LiteraryWork } from '../data/works';
import { EditorialImage } from '../components/EditorialImage';

interface HomePageProps {
  stories: LiteraryWork[];
  poems: LiteraryWork[];
  onNavigate: (tab: 'stories' | 'poems' | 'about') => void;
  onSelectWork: (work: LiteraryWork) => void;
}

export function HomePage({
  stories,
  poems,
  onNavigate,
  onSelectWork,
}: HomePageProps) {
  const leadStory = stories[0];
  const leadPoem = poems[0];

  return (
    <main>
      {/* Hero Split Section */}
      <section className="max-w-6xl mx-auto px-6 pt-12 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Introduction */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-widest uppercase text-zinc-500 mb-5">
                Kişisel Edebiyat Defteri · İstanbul
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-tight text-zinc-950 leading-[1.12] max-w-2xl">
                Kelimelerin Kıyısında Biriktirdiklerim
              </h1>

              <p className="mt-6 text-base sm:text-lg text-zinc-600 leading-relaxed max-w-xl">
                Sabah vapurlarından defter kenarlarına düşen kısa hikayeler, yarım kalmış akşamüstü dizeleri ve sessiz odalarda biriken yazı notları.
              </p>

              {/* Primary Entry Tabs / Buttons into Stories & Poems Pages */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('stories')}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium text-white bg-[#1E3A8A] rounded-md hover:bg-blue-950 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                >
                  <BookOpen className="w-4 h-4" strokeWidth={1.75} />
                  <span>Hikayelerim</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('poems')}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium text-zinc-900 bg-white border border-zinc-300 rounded-md hover:border-[#1E3A8A] hover:text-[#1E3A8A] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
                >
                  <Feather className="w-4 h-4" strokeWidth={1.75} />
                  <span>Şiirlerim</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            <div className="mt-12 pt-6 border-t border-zinc-200 flex items-center justify-between gap-4 text-sm text-zinc-500">
              <span>Son güncelleme: Aralık 2026</span>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="text-zinc-700 hover:text-[#1E3A8A] underline underline-offset-4 transition-colors cursor-pointer"
              >
                Yazar Hakkında
              </button>
            </div>
          </div>

          {/* Right Column: Editorial Desk Photograph */}
          <div className="lg:col-span-5">
            <figure className="h-full flex flex-col">
              <div className="flex-1 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 min-h-[340px]">
                <EditorialImage
                  src={HERO_IMAGE}
                  alt="Güneş ışığı alan pencere kenarında ahşap yazı masası, açık defter, dolma kalem ve çay bardağı"
                  titleFallback="Çalışma Masası"
                  className="w-full h-full lg:h-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs font-serif italic text-zinc-500">
                Çalışma masamdan — sabah notları ve el yazması defterler.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width Archive Strip Below Hero Split */}
        <div className="mt-12 pt-8 border-t border-zinc-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-2xl font-serif font-semibold text-zinc-950 tabular-nums">
              {String(stories.length).padStart(2, '0')}
            </p>
            <p className="text-xs text-zinc-500 mt-1">Yayımlanmış Hikaye</p>
          </div>
          <div>
            <p className="text-2xl font-serif font-semibold text-zinc-950 tabular-nums">
              {String(poems.length).padStart(2, '0')}
            </p>
            <p className="text-xs text-zinc-500 mt-1">Özgün Şiir</p>
          </div>
          <div>
            <p className="text-2xl font-serif font-semibold text-zinc-950 tabular-nums">
              2021–2026
            </p>
            <p className="text-xs text-zinc-500 mt-1">Yazı ve Defter Arşivi</p>
          </div>
          <div>
            <p className="text-2xl font-serif font-semibold text-zinc-950">
              İstanbul
            </p>
            <p className="text-xs text-zinc-500 mt-1">Çalışma Atölyesi</p>
          </div>
        </div>
      </section>

      {/* Dual Section Gateway: Hikayelerim & Şiirlerim */}
      <section className="max-w-6xl mx-auto px-6 py-12 border-t border-zinc-200">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Hikayelerim Gateway Card */}
          <div className="bg-white border border-zinc-200 rounded-xl p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-zinc-200">
                <h2 className="font-serif text-2xl font-medium text-zinc-950">
                  Hikayelerim
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate('stories')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A8A] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Sayfayı Aç</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {leadStory && (
                <div className="mt-6">
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <span>{leadStory.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadStory.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadStory.readTimeOrLength}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectWork(leadStory)}
                    className="mt-2 block text-left group cursor-pointer"
                  >
                    <h3 className="font-serif text-xl font-medium text-zinc-900 group-hover:text-[#1E3A8A] transition-colors">
                      {leadStory.title}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-600 leading-relaxed line-clamp-3">
                      {leadStory.excerpt}
                    </p>
                  </button>
                </div>
              )}

              <div className="mt-6 pt-5 border-t border-zinc-100 space-y-3">
                {stories.slice(1, 4).map((story) => (
                  <button
                    key={story.id}
                    type="button"
                    onClick={() => onSelectWork(story)}
                    className="w-full flex items-baseline justify-between gap-4 py-1.5 text-left group cursor-pointer"
                  >
                    <span className="text-sm font-medium text-zinc-800 group-hover:text-[#1E3A8A] transition-colors truncate">
                      <span className="font-serif text-zinc-400 mr-2.5 tabular-nums">
                        {story.indexLabel}.
                      </span>
                      {story.title}
                    </span>
                    <span className="text-xs text-zinc-400 whitespace-nowrap shrink-0">
                      {story.readTimeOrLength}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-zinc-200">
              <button
                type="button"
                onClick={() => onNavigate('stories')}
                className="w-full py-2.5 px-4 text-sm font-medium text-zinc-900 bg-zinc-50 border border-zinc-200 rounded-md hover:border-[#1E3A8A] hover:text-[#1E3A8A] transition-colors cursor-pointer"
              >
                Tüm Hikayeleri Görüntüle ({stories.length})
              </button>
            </div>
          </div>

          {/* Şiirlerim Gateway Card */}
          <div className="bg-white border border-zinc-200 rounded-xl p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-zinc-200">
                <h2 className="font-serif text-2xl font-medium text-zinc-950">
                  Şiirlerim
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate('poems')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A8A] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Sayfayı Aç</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {leadPoem && (
                <div className="mt-6">
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <span>{leadPoem.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadPoem.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadPoem.readTimeOrLength}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectWork(leadPoem)}
                    className="mt-2 block text-left group cursor-pointer"
                  >
                    <h3 className="font-serif text-xl font-medium text-zinc-900 group-hover:text-[#1E3A8A] transition-colors">
                      {leadPoem.title}
                    </h3>
                    <p className="mt-2 font-serif italic text-sm text-zinc-600 leading-relaxed">
                      “{leadPoem.excerpt}”
                    </p>
                  </button>
                </div>
              )}

              <div className="mt-6 pt-5 border-t border-zinc-100 space-y-3">
                {poems.slice(1, 4).map((poem) => (
                  <button
                    key={poem.id}
                    type="button"
                    onClick={() => onSelectWork(poem)}
                    className="w-full flex items-baseline justify-between gap-4 py-1.5 text-left group cursor-pointer"
                  >
                    <span className="text-sm font-medium text-zinc-800 group-hover:text-[#1E3A8A] transition-colors truncate">
                      <span className="font-serif text-zinc-400 mr-2.5 tabular-nums">
                        {poem.indexLabel}.
                      </span>
                      {poem.title}
                    </span>
                    <span className="text-xs text-zinc-400 whitespace-nowrap shrink-0">
                      {poem.readTimeOrLength}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-zinc-200">
              <button
                type="button"
                onClick={() => onNavigate('poems')}
                className="w-full py-2.5 px-4 text-sm font-medium text-zinc-900 bg-zinc-50 border border-zinc-200 rounded-md hover:border-[#1E3A8A] hover:text-[#1E3A8A] transition-colors cursor-pointer"
              >
                Tüm Şiirleri Görüntüle ({poems.length})
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Pull Quote */}
      <section className="max-w-3xl mx-auto px-6 py-12 text-center">
        <div className="border-y border-zinc-200 py-10 px-4">
          <blockquote className="font-serif italic text-xl sm:text-2xl text-zinc-800 leading-relaxed">
            “Yazmak, gündelik hayatın gürültüsü arasında kaybolan küçük ayrıntılara yeniden bir isim vermektir.”
          </blockquote>
          <p className="mt-4 text-xs tracking-widest uppercase text-zinc-500">
            Deniz Karahan · Çalışma Notları
          </p>
        </div>
      </section>
    </main>
  );
}
