import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type NavTabId =
  | 'home'
  | 'stories'
  | 'poems'
  | 'dursunAli'
  | 'games'
  | 'about'
  | 'contact';

interface NavbarProps {
  activeTab: NavTabId;
  onNavigate: (tab: NavTabId) => void;
  onOpenWriteModal: () => void;
}

const NAV_ITEMS: Array<{ id: NavTabId; label: string }> = [
  { id: 'home', label: 'Ana Sayfa' },
  { id: 'stories', label: 'Hikayelerim' },
  { id: 'poems', label: 'Şiirlerim' },
  { id: 'dursunAli', label: 'Dursun Ali Erzincanlı Şiirleri' },
  { id: 'games', label: 'Oyunlar' },
  { id: 'about', label: 'Hakkımda' },
  { id: 'contact', label: 'İletişim' },
];

export function Navbar({ activeTab, onNavigate, onOpenWriteModal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (tab: NavTabId) => {
    onNavigate(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAFA]/95 backdrop-blur-sm border-b border-zinc-200">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-serif text-xl font-semibold tracking-tight text-zinc-900 hover:text-[#1E3A8A] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
        >
          baymakci
        </button>

        {/* Zone 2: Single-line Nav Tabs */}
        <nav
          aria-label="Ana gezinme"
          className="hidden lg:flex items-center gap-4 xl:gap-5"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-[13px] xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A] ${
                  isActive
                    ? 'text-[#1E3A8A]'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-[#1E3A8A]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenWriteModal}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-zinc-900 rounded-md hover:bg-[#1E3A8A] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
          >
            Yeni Eser Ekle
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-zinc-700 hover:text-zinc-950 rounded-md border border-zinc-200 bg-white cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-zinc-200 bg-white px-6 py-4 space-y-2">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full text-left px-3 py-3 text-base font-medium rounded-md transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#1E3A8A] bg-zinc-50'
                    : 'text-zinc-700 hover:text-zinc-950 hover:bg-zinc-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-2 border-t border-zinc-100 sm:hidden">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenWriteModal();
              }}
              className="w-full py-3 px-4 text-sm font-medium text-white bg-zinc-900 rounded-md hover:bg-[#1E3A8A] transition-colors cursor-pointer"
            >
              Yeni Eser Ekle
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
