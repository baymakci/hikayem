import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Edit3,
  ExternalLink,
  Music,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { loadYouTubeIframeAPI, YTPlayerInstance } from '../lib/youtubePlayer';
import { PoeticAmbientPlayer } from '../lib/backgroundMusic';

const POEM_TEXT_STORAGE_KEY = 'baymakci_dursun_ali_40_yasindasin_v1';
const YOUTUBE_VIDEO_ID = 'pr0vZsI-ttc';
const YOUTUBE_WATCH_URL =
  'https://www.youtube.com/watch?v=pr0vZsI-ttc&list=RDpr0vZsI-ttc&start_radio=1';

interface DursunAliPageProps {
  autoPlaySignal: number;
}

export function DursunAliPage({ autoPlaySignal }: DursunAliPageProps) {
  const [customLines, setCustomLines] = useState<string>(() => {
    try {
      return localStorage.getItem(POEM_TEXT_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [isEditing, setIsEditing] = useState(false);
  const [draftText, setDraftText] = useState(customLines);
  const [savedNotice, setSavedNotice] = useState(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [embedError, setEmbedError] = useState<string | null>(null);
  const [usingFallbackAudio, setUsingFallbackAudio] = useState(false);
  const [volume, setVolume] = useState(0.7);

  const ytContainerRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const fallbackPlayerRef = useRef<PoeticAmbientPlayer | null>(null);

  useEffect(() => {
    let isCancelled = false;

    const setupYouTubePlayer = async () => {
      setEmbedError(null);
      setIsReady(false);

      try {
        const YT = await loadYouTubeIframeAPI();
        if (isCancelled || !ytContainerRef.current) return;

        ytContainerRef.current.innerHTML = '';
        const mountNode = document.createElement('div');
        ytContainerRef.current.appendChild(mountNode);

        const player = new YT.Player(mountNode, {
          videoId: YOUTUBE_VIDEO_ID,
          width: '100%',
          height: '100%',
          playerVars: {
            autoplay: 1,
            loop: 1,
            playlist: YOUTUBE_VIDEO_ID,
            controls: 1,
            modestbranding: 1,
            rel: 0,
            playsinline: 1,
          },
          events: {
            onReady: (event) => {
              if (isCancelled) return;
              setIsReady(true);
              event.target.setVolume(Math.round(volume * 100));
              event.target.playVideo();
            },
            onStateChange: (event) => {
              if (isCancelled) return;
              if (event.data === YT.PlayerState.PLAYING) {
                setIsPlaying(true);
              } else if (
                event.data === YT.PlayerState.PAUSED ||
                event.data === YT.PlayerState.ENDED
              ) {
                setIsPlaying(false);
              }
            },
            onError: () => {
              if (isCancelled) return;
              setEmbedError(
                'YouTube videosu gömülü oynatmaya izin vermiyor veya erişilemiyor.'
              );
              setIsPlaying(false);
            },
          },
        });

        ytPlayerRef.current = player;
      } catch {
        if (!isCancelled) {
          setEmbedError(
            'YouTube oynatıcı yüklenemedi. Dilerseniz YouTube’da açabilir veya alternatif fon müziğini başlatabilirsiniz.'
          );
        }
      }
    };

    setupYouTubePlayer();

    return () => {
      isCancelled = true;
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // ignore destroy errors
        }
        ytPlayerRef.current = null;
      }
      if (fallbackPlayerRef.current) {
        fallbackPlayerRef.current.dispose();
        fallbackPlayerRef.current = null;
      }
      setIsPlaying(false);
    };
  }, [autoPlaySignal]);

  const handleTogglePlay = async () => {
    if (usingFallbackAudio) {
      const fb = fallbackPlayerRef.current;
      if (!fb) return;
      if (isPlaying) {
        fb.stop();
      } else {
        await fb.start();
      }
      return;
    }

    const player = ytPlayerRef.current;
    if (!player || !isReady) return;
    if (isPlaying) {
      player.pauseVideo();
    } else {
      player.unMute();
      player.setVolume(Math.round(volume * 100));
      player.playVideo();
    }
  };

  const handleStartFallbackAudio = async () => {
    setUsingFallbackAudio(true);
    if (ytPlayerRef.current) {
      try {
        ytPlayerRef.current.pauseVideo();
      } catch {
        // ignore
      }
    }
    if (!fallbackPlayerRef.current) {
      fallbackPlayerRef.current = new PoeticAmbientPlayer((playing) => {
        setIsPlaying(playing);
      });
    }
    fallbackPlayerRef.current.setVolume(volume);
    await fallbackPlayerRef.current.start();
  };

  const handleVolumeChange = (nextVol: number) => {
    setVolume(nextVol);
    if (usingFallbackAudio) {
      fallbackPlayerRef.current?.setVolume(nextVol);
      return;
    }
    const player = ytPlayerRef.current;
    if (player && isReady) {
      if (nextVol === 0) {
        player.mute();
      } else {
        player.unMute();
        player.setVolume(Math.round(nextVol * 100));
      }
    }
  };

  const handleSaveText = () => {
    const cleaned = draftText.trim();
    setCustomLines(cleaned);
    try {
      if (cleaned) {
        localStorage.setItem(POEM_TEXT_STORAGE_KEY, cleaned);
      } else {
        localStorage.removeItem(POEM_TEXT_STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
    setIsEditing(false);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleResetText = () => {
    setDraftText('');
    setCustomLines('');
    try {
      localStorage.removeItem(POEM_TEXT_STORAGE_KEY);
    } catch {
      // ignore
    }
    setIsEditing(false);
  };

  const displayLines = customLines ? customLines.split('\n') : null;

  return (
    <main className="max-w-4xl mx-auto px-6 pt-10 pb-16">
      {/* Page Header */}
      <header className="pb-8 border-b border-zinc-200">
        <p className="text-xs font-medium tracking-widest uppercase text-zinc-500 mb-3">
          Özel Seçki · Şiir ve Dinleti
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-zinc-950">
          Dursun Ali Erzincanlı Şiirleri
        </h1>
      </header>

      {/* Background Music Player Bar (YouTube Embedded Audio) */}
      <section
        aria-label="Fon müziği oynatıcısı"
        className="mt-8 bg-white border border-zinc-200 rounded-xl p-5 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            {!usingFallbackAudio && !embedError && (
              <div
                ref={ytContainerRef}
                className="w-24 h-14 rounded-lg overflow-hidden border border-zinc-200 bg-zinc-950 shrink-0"
              />
            )}

            <button
              type="button"
              onClick={handleTogglePlay}
              disabled={!usingFallbackAudio && (!isReady || Boolean(embedError))}
              aria-label={isPlaying ? 'Fon müziğini duraklat' : 'Fon müziğini başlat'}
              className="w-11 h-11 inline-flex items-center justify-center rounded-lg bg-[#1E3A8A] text-white hover:bg-blue-950 transition-colors shrink-0 cursor-pointer disabled:opacity-50"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4 ml-0.5" />
              )}
            </button>

            <div>
              <div className="flex items-center gap-2 text-sm font-medium text-zinc-900">
                <Music className="w-3.5 h-3.5 text-[#1E3A8A]" />
                <span>40 Yaşındasın — Fon Müziği</span>
              </div>
              <p className="text-xs text-zinc-500 mt-0.5">
                {usingFallbackAudio
                  ? isPlaying
                    ? 'Alternatif fon müziği çalıyor'
                    : 'Alternatif fon müziği duraklatıldı'
                  : embedError
                    ? 'Gömülü oynatma kullanılamadı'
                    : isPlaying
                      ? 'YouTube fon müziği arka planda çalıyor'
                      : isReady
                        ? 'Başlatmak için oynat düğmesine tıklayın'
                        : 'YouTube fon müziği hazırlanıyor...'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 self-end sm:self-center">
            <button
              type="button"
              onClick={() => handleVolumeChange(volume > 0 ? 0 : 0.7)}
              aria-label={volume === 0 ? 'Sesi aç' : 'Sesi kapat'}
              className="text-zinc-500 hover:text-zinc-900 cursor-pointer p-1"
            >
              {volume === 0 ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => handleVolumeChange(Number(e.target.value))}
              aria-label="Fon müziği ses seviyesi"
              className="w-28 accent-[#1E3A8A] cursor-pointer"
            />
            <a
              href={YOUTUBE_WATCH_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#1E3A8A] hover:underline whitespace-nowrap shrink-0 ml-2"
            >
              <span>YouTube</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {embedError && !usingFallbackAudio && (
          <div className="p-3.5 bg-zinc-50 border border-zinc-200 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-zinc-600">
            <span>{embedError}</span>
            <button
              type="button"
              onClick={handleStartFallbackAudio}
              className="px-3.5 py-1.5 text-xs font-medium text-white bg-zinc-900 rounded-md hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Alternatif Fon Müziğini Çal
            </button>
          </div>
        )}
      </section>

      {/* Poem Section: 40 Yaşındasın */}
      <article className="mt-10 bg-white border border-zinc-200 rounded-xl p-7 sm:p-12">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-zinc-100">
          <div>
            <div className="flex items-center gap-2 text-xs text-zinc-500">
              <span>Dursun Ali Erzincanlı</span>
              <span aria-hidden="true">·</span>
              <span>Şiir Dinletisi</span>
            </div>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-zinc-950">
              40 Yaşındasın
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setDraftText(customLines);
              setIsEditing((prev) => !prev);
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-zinc-700 bg-zinc-50 border border-zinc-200 rounded-md hover:border-[#1E3A8A] hover:text-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>{isEditing ? 'Düzenlemeyi Kapat' : 'Şiir Sözlerini Düzenle'}</span>
          </button>
        </div>

        {savedNotice && (
          <div className="mt-5 p-3.5 bg-zinc-50 border border-zinc-200 rounded-lg flex items-center gap-2 text-xs text-zinc-700">
            <Check className="w-4 h-4 text-[#1E3A8A]" />
            <span>Şiir metni tarayıcınıza kaydedildi.</span>
          </div>
        )}

        {isEditing ? (
          <div className="mt-6 space-y-4">
            <label
              htmlFor="dursun-ali-poem-editor"
              className="block text-sm font-medium text-zinc-700"
            >
              “40 Yaşındasın” Şiir Sözleri
            </label>
            <textarea
              id="dursun-ali-poem-editor"
              rows={14}
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
              placeholder="Dursun Ali Erzincanlı'nın 40 Yaşındasın şiirinin dizelerini buraya yapıştırıp kaydedebilirsiniz..."
              className="w-full px-4 py-3 font-serif text-base leading-relaxed border border-zinc-300 rounded-lg focus:outline-none focus:border-[#1E3A8A]"
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              {customLines && (
                <button
                  type="button"
                  onClick={handleResetText}
                  className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-900 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Metni Temizle</span>
                </button>
              )}
              <div className="flex items-center gap-3 ml-auto">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 text-sm font-medium text-zinc-700 bg-white border border-zinc-300 rounded-md hover:bg-zinc-50 cursor-pointer"
                >
                  İptal
                </button>
                <button
                  type="button"
                  onClick={handleSaveText}
                  className="px-5 py-2 text-sm font-medium text-white bg-[#1E3A8A] rounded-md hover:bg-blue-950 transition-colors cursor-pointer"
                >
                  Kaydet
                </button>
              </div>
            </div>
          </div>
        ) : displayLines ? (
          <div className="mt-8 max-w-xl mx-auto font-serif text-lg text-zinc-900 leading-[1.95] space-y-1.5">
            {displayLines.map((line, idx) =>
              line.trim() === '' ? (
                <div key={idx} className="h-5" aria-hidden="true" />
              ) : (
                <p key={idx}>{line}</p>
              )
            )}
          </div>
        ) : (
          <div className="mt-8 max-w-2xl space-y-5 text-zinc-700 leading-relaxed">
            <p className="font-serif italic text-xl text-zinc-800">
              “Kırk yaş; ömrün olgunluk eşiği, geriye dönüp muhasebe yapmanın ve yeni bir başlangıca niyet etmenin vaktidir.”
            </p>
            <p className="text-base">
              Dursun Ali Erzincanlı tarafından seslendirilen <strong className="font-medium text-zinc-900">40 Yaşındasın</strong> şiiri; insan ömrünün kırkıncı yılına erişmesini, gençlik yıllarının hızla geçişini ve manevi bir uyanışı anlatan tanınmış eserlerinden biridir.
            </p>
            <div className="p-5 bg-zinc-50 border border-zinc-200 rounded-lg text-sm text-zinc-600 space-y-3">
              <p>
                Telif hakları nedeniyle eserin tam sözleri otomatik olarak sayfaya eklenmemiştir. Arzu ederseniz elinizdeki şiir metnini yukarıdaki{' '}
                <strong className="font-medium text-zinc-900">Şiir Sözlerini Düzenle</strong>{' '}
                düğmesinden ekleyerek fon müziği eşliğinde bu sayfada kalıcı olarak görüntüleyebilirsiniz.
              </p>
              <button
                type="button"
                onClick={() => {
                  setDraftText(customLines);
                  setIsEditing(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-zinc-900 rounded-md hover:bg-[#1E3A8A] transition-colors cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Şiir Metnini Ekle</span>
              </button>
            </div>
          </div>
        )}
      </article>
    </main>
  );
}
