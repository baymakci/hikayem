import { ArrowRight, Gamepad2 } from 'lucide-react';

export function GamesPage() {
  const dosyaUzantiUrl = `${import.meta.env.BASE_URL}dosyauzanti.html`;

  return (
    <main className="max-w-6xl mx-auto px-6 pt-10 pb-16">
      {/* Page Header */}
      <header className="pb-8 border-b border-zinc-200">
        <p className="text-xs font-medium tracking-widest uppercase text-zinc-500 mb-3">
          Etkileşimli Köşe · 01 Oyun
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-zinc-950">
          Oyunlar
        </h1>
        <p className="mt-3 text-base text-zinc-600 max-w-2xl leading-relaxed">
          Kısa molalar ve öğrenme pratikleri için hazırlanan etkileşimli mini oyunlar.
        </p>
      </header>

      {/* Games Grid */}
      <section className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <a
          href={dosyaUzantiUrl}
          className="bg-white border border-zinc-200 rounded-xl p-7 flex flex-col justify-between hover:border-[#1E3A8A] transition-colors duration-150 group"
        >
          <div>
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <span className="font-serif font-semibold text-zinc-900 tabular-nums">
                  01
                </span>
                <span aria-hidden="true">·</span>
                <span>Eğitsel Oyun</span>
                <span aria-hidden="true">·</span>
                <span>dosyauzanti.html</span>
              </div>
              <Gamepad2 className="w-4 h-4 text-zinc-400 group-hover:text-[#1E3A8A] transition-colors shrink-0" />
            </div>

            <h2 className="mt-4 font-serif text-2xl font-medium text-zinc-950 group-hover:text-[#1E3A8A] transition-colors">
              Dosya uzantıları
            </h2>

            <p className="mt-3 text-sm text-zinc-600 leading-relaxed">
              Belge, görsel, ses, web ve arşiv uzantılarının hangi dosya türlerine ait olduğunu test eden etkileşimli eşleştirme oyunu.
            </p>
          </div>

          <div className="mt-8 pt-4 border-t border-zinc-100 flex items-center justify-between text-sm font-medium text-[#1E3A8A]">
            <span>Oyunu Aç</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
          </div>
        </a>
      </section>
    </main>
  );
}
