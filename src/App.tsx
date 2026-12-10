import { useEffect, useMemo, useState } from 'react';
import { INITIAL_WORKS, LiteraryWork, WorkKind } from './data/works';
import { Navbar, NavTabId } from './components/Navbar';
import { Footer } from './components/Footer';
import { WriteWorkModal } from './components/WriteWorkModal';
import { HomePage } from './pages/HomePage';
import { StoriesPage } from './pages/StoriesPage';
import { PoemsPage } from './pages/PoemsPage';
import { DursunAliPage } from './pages/DursunAliPage';
import { GamesPage } from './pages/GamesPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { WorkDetailPage } from './pages/WorkDetailPage';

type RouteState =
  | { page: 'home' }
  | { page: 'stories' }
  | { page: 'poems' }
  | { page: 'dursunAli' }
  | { page: 'games' }
  | { page: 'about' }
  | { page: 'contact' }
  | { page: 'detail'; kind: WorkKind; id: string };

const STORAGE_WORKS_KEY = 'deniz_karahan_user_works_v1';
const STORAGE_BOOKMARKS_KEY = 'deniz_karahan_bookmarks_v1';

function parseHash(hash: string): RouteState {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { page: 'home' };

  const parts = cleaned.split('/').filter(Boolean);
  if (parts[0] === 'hikayelerim') {
    if (parts[1]) {
      return { page: 'detail', kind: 'story', id: decodeURIComponent(parts[1]) };
    }
    return { page: 'stories' };
  }
  if (parts[0] === 'siirlerim') {
    if (parts[1]) {
      return { page: 'detail', kind: 'poem', id: decodeURIComponent(parts[1]) };
    }
    return { page: 'poems' };
  }
  if (parts[0] === 'dursun-ali-erzincanli') {
    return { page: 'dursunAli' };
  }
  if (parts[0] === 'oyunlar') {
    return { page: 'games' };
  }
  if (parts[0] === 'hakkimda') {
    return { page: 'about' };
  }
  if (parts[0] === 'iletisim') {
    return { page: 'contact' };
  }
  return { page: 'home' };
}

function toHash(route: RouteState): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'stories':
      return '#/hikayelerim';
    case 'poems':
      return '#/siirlerim';
    case 'dursunAli':
      return '#/dursun-ali-erzincanli';
    case 'games':
      return '#/oyunlar';
    case 'about':
      return '#/hakkimda';
    case 'contact':
      return '#/iletisim';
    case 'detail':
      return route.kind === 'story'
        ? `#/hikayelerim/${encodeURIComponent(route.id)}`
        : `#/siirlerim/${encodeURIComponent(route.id)}`;
  }
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() =>
    parseHash(window.location.hash)
  );
  const [dursunAliAutoPlaySignal, setDursunAliAutoPlaySignal] = useState(0);

  const [userWorks, setUserWorks] = useState<LiteraryWork[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_WORKS_KEY);
      return saved ? (JSON.parse(saved) as LiteraryWork[]) : [];
    } catch {
      return [];
    }
  });

  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_BOOKMARKS_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [writeModalOpen, setWriteModalOpen] = useState(false);
  const [modalDefaultKind, setModalDefaultKind] = useState<WorkKind>('story');

  const allWorks = useMemo(
    () => [...userWorks, ...INITIAL_WORKS],
    [userWorks]
  );

  const stories = useMemo(
    () => allWorks.filter((w) => w.kind === 'story'),
    [allWorks]
  );

  const poems = useMemo(
    () => allWorks.filter((w) => w.kind === 'poem'),
    [allWorks]
  );

  const bookmarkedWorks = useMemo(
    () => allWorks.filter((w) => bookmarks.includes(w.id)),
    [allWorks, bookmarks]
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_WORKS_KEY, JSON.stringify(userWorks));
    } catch {
      // Ignore storage quota errors
    }
  }, [userWorks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // Ignore storage quota errors
    }
  }, [bookmarks]);

  const activeWork = useMemo(() => {
    if (route.page !== 'detail') return null;
    return allWorks.find((w) => w.id === route.id) || null;
  }, [route, allWorks]);

  useEffect(() => {
    document.title = 'baymakci';
  }, [route, activeWork]);

  const navigateToRoute = (nextRoute: RouteState) => {
    if (nextRoute.page === 'dursunAli') {
      setDursunAliAutoPlaySignal((prev) => prev + 1);
    }
    const targetHash = toHash(nextRoute);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const navigateTab = (tab: NavTabId) => {
    navigateToRoute({ page: tab });
  };

  const openWorkDetail = (work: LiteraryWork) => {
    navigateToRoute({ page: 'detail', kind: work.kind, id: work.id });
  };

  const openWriteModal = (kind?: WorkKind) => {
    const inferredKind =
      kind || (route.page === 'poems' ? 'poem' : 'story');
    setModalDefaultKind(inferredKind);
    setWriteModalOpen(true);
  };

  const handleSaveNewWork = (work: LiteraryWork) => {
    setUserWorks((prev) => [work, ...prev]);
    setWriteModalOpen(false);
    openWorkDetail(work);
  };

  const handleDeleteWork = (id: string) => {
    const target = userWorks.find((w) => w.id === id);
    setUserWorks((prev) => prev.filter((w) => w.id !== id));
    setBookmarks((prev) => prev.filter((b) => b !== id));
    navigateTab(target?.kind === 'poem' ? 'poems' : 'stories');
  };

  const handleToggleBookmark = (id: string) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const nextIndexLabel = (kind: WorkKind) => {
    const count = kind === 'story' ? stories.length + 1 : poems.length + 1;
    return String(count).padStart(2, '0');
  };

  const activeNavTab: NavTabId =
    route.page === 'detail'
      ? route.kind === 'story'
        ? 'stories'
        : 'poems'
      : route.page;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#18181B]">
      <Navbar
        activeTab={activeNavTab}
        onNavigate={navigateTab}
        onOpenWriteModal={() => openWriteModal()}
      />

      <div className="flex-1">
        {route.page === 'home' && (
          <HomePage
            stories={stories}
            poems={poems}
            onNavigate={navigateTab}
            onSelectWork={openWorkDetail}
          />
        )}

        {route.page === 'stories' && (
          <StoriesPage
            stories={stories}
            onSelectStory={openWorkDetail}
            onOpenWriteModal={() => openWriteModal('story')}
          />
        )}

        {route.page === 'poems' && (
          <PoemsPage
            poems={poems}
            onSelectPoem={openWorkDetail}
            onOpenWriteModal={() => openWriteModal('poem')}
          />
        )}

        {route.page === 'dursunAli' && (
          <DursunAliPage autoPlaySignal={dursunAliAutoPlaySignal} />
        )}

        {route.page === 'games' && <GamesPage />}

        {route.page === 'about' && (
          <AboutPage
            bookmarkedWorks={bookmarkedWorks}
            onSelectWork={openWorkDetail}
          />
        )}

        {route.page === 'contact' && (
          <ContactPage onGoToAbout={() => navigateTab('about')} />
        )}

        {route.page === 'detail' && activeWork && (
          <WorkDetailPage
            work={activeWork}
            relatedList={activeWork.kind === 'story' ? stories : poems}
            isBookmarked={bookmarks.includes(activeWork.id)}
            onToggleBookmark={handleToggleBookmark}
            onDeleteWork={handleDeleteWork}
            onBack={() =>
              navigateTab(activeWork.kind === 'story' ? 'stories' : 'poems')
            }
            onSelectWork={openWorkDetail}
          />
        )}

        {route.page === 'detail' && !activeWork && (
          <main className="max-w-3xl mx-auto px-6 py-24 text-center">
            <h1 className="font-serif text-3xl font-medium text-zinc-900">
              Aradığınız eser bulunamadı.
            </h1>
            <p className="mt-3 text-sm text-zinc-600">
              İlgili sayfaya dönerek diğer eserlere göz atabilirsiniz.
            </p>
            <button
              type="button"
              onClick={() =>
                navigateTab(route.kind === 'poem' ? 'poems' : 'stories')
              }
              className="mt-6 px-5 py-2.5 text-sm font-medium text-white bg-[#1E3A8A] rounded-md hover:bg-blue-950 transition-colors cursor-pointer"
            >
              {route.kind === 'poem'
                ? 'Şiirlerim Sayfasına Dön'
                : 'Hikayelerim Sayfasına Dön'}
            </button>
          </main>
        )}
      </div>

      <Footer onNavigate={navigateTab} />

      {writeModalOpen && (
        <WriteWorkModal
          isOpen={writeModalOpen}
          defaultKind={modalDefaultKind}
          onClose={() => setWriteModalOpen(false)}
          onSave={handleSaveNewWork}
          nextIndexLabel={nextIndexLabel}
        />
      )}
    </div>
  );
}
