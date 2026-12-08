import { ArrowRight } from 'lucide-react';

export function GamesPage() {
  const dosyaUzantiUrl = `${import.meta.env.BASE_URL}dosyauzanti.html`;
  const dosyaUzantilari2Url = `${import.meta.env.BASE_URL}dosya_uzantilari.html`;

  return (
    <main className="max-w-6xl mx-auto px-6 pt-10 pb-16">
      {/* Page Header */}
      <header className="pb-8 border-b border-zinc-200">
        <p className="text-xs font-medium tracking-widest uppercase text-zinc-500 mb-3">
          Etkileşimli Köşe · 02 Oyun
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-zinc-950">
          Oyunlar
        </h1>
        <p className="mt-3 text-base text-zinc-600 max-w-2xl leading-relaxed">
          Kısa molalar ve öğrenme pratikleri için hazırlanan görsel mini oyunlar.
        </p>
      </header>

      {/* Games Grid */}
      <section className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Game 1: Dosya uzantıları */}
        <a
          href={dosyaUzantiUrl}
          className="bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#1E3A8A] transition-colors duration-150 group"
        >
          <div>
            {/* Visual SVG Preview Banner */}
            <div className="bg-gradient-to-br from-blue-50 via-slate-50 to-indigo-50 border-b border-zinc-200 px-6 py-7 flex items-center justify-center gap-4">
              <div className="w-16 h-20 bg-white border border-sky-200 rounded-lg shadow-xs flex flex-col items-center justify-center p-2 -rotate-3 group-hover:rotate-0 transition-transform duration-150">
                <svg className="w-8 h-8" viewBox="0 0 48 48" fill="none">
                  <rect x="6" y="8" width="36" height="26" rx="4" fill="#E0F2FE" />
                  <circle cx="16" cy="18" r="4" fill="#FACC15" />
                  <path d="M8 31L18 21L26 28L33 22L40 31H8Z" fill="#0284C7" />
                </svg>
                <span className="mt-1 text-[11px] font-bold text-sky-700">.jpg</span>
              </div>

              <div className="w-16 h-20 bg-white border border-rose-200 rounded-lg shadow-xs flex flex-col items-center justify-center p-2 translate-y-1 group-hover:translate-y-0 transition-transform duration-150">
                <svg className="w-8 h-8" viewBox="0 0 48 48" fill="none">
                  <rect x="6" y="10" width="36" height="28" rx="5" fill="#1E293B" />
                  <circle cx="24" cy="24" r="8" fill="#E11D48" />
                  <path d="M22 20L28 24L22 28V20Z" fill="#FFFFFF" />
                </svg>
                <span className="mt-1 text-[11px] font-bold text-rose-700">.mp4</span>
              </div>

              <div className="w-16 h-20 bg-white border border-emerald-200 rounded-lg shadow-xs flex flex-col items-center justify-center p-2 rotate-3 group-hover:rotate-0 transition-transform duration-150">
                <svg className="w-8 h-8" viewBox="0 0 48 48" fill="none">
                  <rect x="8" y="8" width="32" height="32" rx="4" stroke="#16A34A" strokeWidth="2.5" fill="#FFFFFF" />
                  <rect x="8" y="8" width="32" height="9" rx="3" fill="#16A34A" />
                  <path d="M8 25H40M8 33H40M20 17V40M30 17V40" stroke="#BBF7D0" strokeWidth="2" />
                </svg>
                <span className="mt-1 text-[11px] font-bold text-emerald-700">.xlsx</span>
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <span className="font-serif font-semibold text-zinc-900 tabular-nums">
                  01
                </span>
                <span aria-hidden="true">·</span>
                <span>Görsel Eşleştirme</span>
                <span aria-hidden="true">·</span>
                <span>12 Kart</span>
              </div>

              <h2 className="mt-3 font-serif text-2xl font-medium text-zinc-950 group-hover:text-[#1E3A8A] transition-colors">
                Dosya uzantıları
              </h2>

              <p className="mt-2.5 text-sm text-zinc-600 leading-relaxed">
                Özel dosya çizimleri ve görsel seçenek kartlarıyla görsel, ses, video, belge ve arşiv uzantılarını keşfedin.
              </p>
            </div>
          </div>

          <div className="px-6 pb-6 pt-4 border-t border-zinc-100 flex items-center justify-between text-sm font-medium text-[#1E3A8A]">
            <span>Oyunu Aç</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </div>
        </a>

        {/* Game 2: Dosya uzantıları 2 */}
        <a
          href={dosyaUzantilari2Url}
          className="bg-white border border-zinc-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#1E3A8A] transition-colors duration-150 group"
        >
          <div>
            {/* Visual SVG Folder Sorting Preview Banner */}
            <div className="bg-gradient-to-br from-amber-50 via-slate-50 to-blue-50 border-b border-zinc-200 px-6 py-7 flex items-center justify-center gap-4">
              <div className="w-16 h-16 bg-white border border-amber-200 rounded-xl shadow-xs flex flex-col items-center justify-center p-2 -rotate-3 group-hover:rotate-0 transition-transform duration-150">
                <svg className="w-9 h-9" viewBox="0 0 48 48" fill="none">
                  <path d="M6 12C6 9.8 7.8 8 10 8H19L23 12H38C40.2 12 42 13.8 42 16V36C42 38.2 40.2 40 38 40H10C7.8 40 6 38.2 6 36V12Z" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
                  <path d="M18 26H30M24 20V32" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>

              <div className="text-zinc-400 font-bold text-lg">→</div>

              <div className="w-16 h-20 bg-white border border-indigo-200 rounded-lg shadow-xs flex flex-col items-center justify-center p-2 rotate-3 group-hover:rotate-0 transition-transform duration-150">
                <svg className="w-8 h-8" viewBox="0 0 48 48" fill="none">
                  <rect x="8" y="8" width="32" height="32" rx="6" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.5" />
                  <path d="M17 20L12 24L17 28M31 20L36 24L31 28M26 17L22 31" stroke="#4F46E5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="mt-1 text-[11px] font-bold text-indigo-700">.html</span>
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <span className="font-serif font-semibold text-zinc-900 tabular-nums">
                  02
                </span>
                <span aria-hidden="true">·</span>
                <span>Klasöre Sürükle &amp; Bırak</span>
                <span aria-hidden="true">·</span>
                <span>16 Dosya</span>
              </div>

              <h2 className="mt-3 font-serif text-2xl font-medium text-zinc-950 group-hover:text-[#1E3A8A] transition-colors">
                Dosya uzantıları 2
              </h2>

              <p className="mt-2.5 text-sm text-zinc-600 leading-relaxed">
                Karışık dosya kartlarını sürükleyerek veya dokunarak Medya, Ofis, Web ve Arşiv klasörlerine doğru şekilde yerleştirin.
              </p>
            </div>
          </div>

          <div className="px-6 pb-6 pt-4 border-t border-zinc-100 flex items-center justify-between text-sm font-medium text-[#1E3A8A]">
            <span>Oyunu Aç</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </div>
        </a>
      </section>
    </main>
  );
}
