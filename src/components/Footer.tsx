interface FooterProps {
  onNavigate: (tab: 'home' | 'stories' | 'poems' | 'about') => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-zinc-200 bg-white mt-24">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-serif text-base font-medium text-zinc-900">
            Deniz Karahan
          </p>
          <p className="text-xs text-zinc-500 mt-1">
            © 2026 Deniz Karahan · Tüm hakları saklıdır.
          </p>
        </div>

        <nav aria-label="Alt menü" className="flex flex-wrap items-center gap-6 text-sm text-zinc-600">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap cursor-pointer"
          >
            Ana Sayfa
          </button>
          <button
            type="button"
            onClick={() => onNavigate('stories')}
            className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap cursor-pointer"
          >
            Hikayelerim
          </button>
          <button
            type="button"
            onClick={() => onNavigate('poems')}
            className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap cursor-pointer"
          >
            Şiirlerim
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap cursor-pointer"
          >
            Hakkımda
          </button>
        </nav>
      </div>
    </footer>
  );
}
