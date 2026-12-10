import { NavTabId } from './Navbar';

interface FooterProps {
  onNavigate: (tab: NavTabId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-zinc-200 bg-white mt-24">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-serif text-base font-medium text-zinc-900">
            baymakci
          </p>
          <p className="text-xs text-zinc-500 mt-1">
            © 2026 baymakci · Tüm hakları saklıdır.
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
            onClick={() => onNavigate('dursunAli')}
            className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap cursor-pointer"
          >
            Dursun Ali Erzincanlı Şiirleri
          </button>
          <button
            type="button"
            onClick={() => onNavigate('games')}
            className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap cursor-pointer"
          >
            Oyunlar
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap cursor-pointer"
          >
            Hakkımda
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap cursor-pointer"
          >
            İletişim
          </button>
          <a
            href="https://gemini.google.com/share/8d8952a27f1352b8805f735c944e5e1e?skid=ac491157-7a9a-48b9-a1ea-fbd482df7a83"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Eğitim haberleri
          </a>
        </nav>
      </div>
    </footer>
  );
}
