import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Mail, X } from 'lucide-react';
import type { User } from 'firebase/auth';
import { HERO_IMAGE, LiteraryWork } from '../data/works';
import { EditorialImage } from '../components/EditorialImage';
import {
  getGmailAccessToken,
  initGmailAuth,
  sendReaderLetterEmail,
  signInWithGoogleForGmail,
  signOutGmail,
} from '../lib/gmailAuth';

interface AboutPageProps {
  bookmarkedWorks: LiteraryWork[];
  onSelectWork: (work: LiteraryWork) => void;
}

const TARGET_EMAIL = 'baymakci@gmail.com';

export function AboutPage({ bookmarkedWorks, onSelectWork }: AboutPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState('');

  const [needsAuth, setNeedsAuth] = useState(true);
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    const unsubscribe = initGmailAuth(
      (user, token) => {
        setAuthUser(user);
        setAccessToken(token);
        setNeedsAuth(false);
      },
      () => {
        setAuthUser(null);
        setAccessToken(null);
        setNeedsAuth(true);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleGoogleLogin = async (): Promise<string | null> => {
    setIsLoggingIn(true);
    setFormError('');
    try {
      const result = await signInWithGoogleForGmail();
      setAuthUser(result.user);
      setAccessToken(result.accessToken);
      setNeedsAuth(false);
      return result.accessToken;
    } catch {
      setFormError(
        'Google hesabı ile oturum açılamadı. Lütfen açılan pencereden izin vererek tekrar deneyin.'
      );
      return null;
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleGoogleLogout = async () => {
    await signOutGmail();
    setAuthUser(null);
    setAccessToken(null);
    setNeedsAuth(true);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setFormError('Lütfen adınızı ve mesajınızı yazın.');
      return;
    }
    setFormError('');

    let token = accessToken || (await getGmailAccessToken());
    if (!token) {
      token = await handleGoogleLogin();
      if (!token) return;
    }

    setConfirmOpen(true);
  };

  const handleConfirmSend = async () => {
    const token = accessToken || (await getGmailAccessToken());
    if (!token) {
      setConfirmOpen(false);
      setNeedsAuth(true);
      setFormError('E-posta göndermek için lütfen Google ile giriş yapın.');
      return;
    }

    setIsSending(true);
    setFormError('');
    try {
      await sendReaderLetterEmail({
        to: TARGET_EMAIL,
        senderName: name.trim(),
        replyToEmail: email.trim() || undefined,
        messageBody: message.trim(),
        accessToken: token,
      });
      setConfirmOpen(false);
      setSent(true);
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      setConfirmOpen(false);
      const errMsg =
        err instanceof Error
          ? err.message
          : 'E-posta gönderilirken bir hata oluştu.';
      setFormError(errMsg);
      if (errMsg.includes('Oturum süresi doldu')) {
        setNeedsAuth(true);
        setAccessToken(null);
      }
    } finally {
      setIsSending(false);
    }
  };

  return (
    <main className="max-w-6xl mx-auto px-6 pt-10 pb-16">
      {/* Header */}
      <header className="pb-8 border-b border-zinc-200">
        <p className="text-xs font-medium tracking-widest uppercase text-zinc-500 mb-3">
          Biyografi ve İletişim
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-zinc-950">
          Hakkımda
        </h1>
      </header>

      {/* Bio Grid */}
      <section className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start border-b border-zinc-200">
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 aspect-[3/4]">
            <EditorialImage
              src={HERO_IMAGE}
              alt="baymakci çalışma masası"
              titleFallback="baymakci"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6 text-zinc-700 leading-relaxed text-base">
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-zinc-950">
            baymakci
          </h2>
          <p>
            Edebiyat ve kent kültürü üzerine çalışmalarını sürdüren baymakci, kısa öykülerini, denemelerini ve şiirlerini bu kişisel arşivde bir araya getiriyor.
          </p>
          <p>
            Bu web sitesi, defter kenarlarında biriken satırları, henüz kitaplaşmamış hikayeleri ve akşamüstü dizelerini tek bir sakin okuma alanında paylaşmak amacıyla hazırlandı.
          </p>
          <p>
            Metinlerde genellikle gündelik şehir hayatının sessiz aralıklarına, vapur iskelelerine, eski sahaf raflarına ve mevsim geçişlerinin insan hafızasında bıraktığı izlere odaklanılıyor.
          </p>

          <div className="pt-6 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div>
              <p className="text-xs uppercase tracking-widest text-zinc-400">
                Çalışma Alanları
              </p>
              <p className="mt-1.5 font-medium text-zinc-900">
                Kısa Öykü, Şiir, Edebi Deneme
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-zinc-400">
                İletişim Adresi
              </p>
              <p className="mt-1.5 font-medium text-zinc-900">{TARGET_EMAIL}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Saved Reading List & Contact Form */}
      <section className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Saved Reading List */}
        <div className="lg:col-span-5">
          <h2 className="font-serif text-2xl font-medium text-zinc-950">
            Okuma Listem
          </h2>
          <p className="mt-2 text-sm text-zinc-500">
            Okurken kaydettiğiniz hikaye ve şiirler burada listelenir.
          </p>

          {bookmarkedWorks.length === 0 ? (
            <div className="mt-6 p-6 bg-white border border-zinc-200 rounded-xl text-sm text-zinc-500">
              Henüz kaydedilmiş bir eser yok. Bir hikaye veya şiir okurken sağ üstteki “Kaydet” düğmesine tıklayabilirsiniz.
            </div>
          ) : (
            <div className="mt-6 space-y-3">
              {bookmarkedWorks.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectWork(item)}
                  className="w-full p-4 bg-white border border-zinc-200 rounded-xl text-left hover:border-[#1E3A8A] transition-colors flex items-center justify-between gap-4 cursor-pointer group"
                >
                  <div>
                    <p className="text-xs text-zinc-500">
                      {item.kind === 'story' ? 'Hikaye' : 'Şiir'} · {item.date}
                    </p>
                    <p className="mt-1 font-serif text-base font-medium text-zinc-900 group-hover:text-[#1E3A8A]">
                      {item.title}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-[#1E3A8A] shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Contact / Reader Letter Form */}
        <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-xl p-7 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-zinc-100">
            <div>
              <h2 className="font-serif text-2xl font-medium text-zinc-950">
                Okur Mektubu Gönder
              </h2>
              <p className="mt-1 text-sm text-zinc-600">
                Mesajınız doğrudan <span className="font-medium text-zinc-900">{TARGET_EMAIL}</span> adresine iletilir.
              </p>
            </div>

            {!needsAuth && authUser && (
              <div className="text-left sm:text-right shrink-0">
                <p className="text-xs text-zinc-500 truncate max-w-[200px]">
                  {authUser.email}
                </p>
                <button
                  type="button"
                  onClick={handleGoogleLogout}
                  className="text-xs font-medium text-[#1E3A8A] hover:underline cursor-pointer"
                >
                  Oturumu Kapat
                </button>
              </div>
            )}
          </div>

          {needsAuth && (
            <div className="mt-5 p-4 bg-zinc-50 border border-zinc-200 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-zinc-600 leading-relaxed">
                E-postayı Gmail üzerinden göndermek için Google hesabınızla bağlanın.
              </p>
              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={isLoggingIn}
                className="inline-flex items-center justify-center gap-3 px-4 py-2 bg-white border border-zinc-300 rounded-md text-sm font-medium text-zinc-800 hover:bg-zinc-50 hover:border-zinc-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
              >
                <svg
                  className="w-4 h-4 shrink-0"
                  viewBox="0 0 48 48"
                  aria-hidden="true"
                >
                  <path
                    fill="#EA4335"
                    d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
                  />
                  <path
                    fill="#4285F4"
                    d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
                  />
                  <path
                    fill="#34A853"
                    d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
                  />
                </svg>
                <span>{isLoggingIn ? 'Bağlanılıyor...' : 'Sign in with Google'}</span>
              </button>
            </div>
          )}

          {sent ? (
            <div className="mt-6 p-5 bg-zinc-50 border border-zinc-200 rounded-lg flex items-start gap-3">
              <Check className="w-5 h-5 text-[#1E3A8A] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-zinc-900">
                  Mektubunuz {TARGET_EMAIL} adresine başarıyla gönderildi.
                </p>
                <p className="mt-1 text-sm text-zinc-600">
                  Nazik satırlarınız için teşekkür ederim. En kısa sürede yanıtlayacağım.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-3 text-xs font-medium text-[#1E3A8A] hover:underline cursor-pointer"
                >
                  Yeni bir mesaj yaz
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-zinc-700 mb-1.5"
                  >
                    Adınız
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Örn: Ayşe Yılmaz"
                    className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-md focus:outline-none focus:border-[#1E3A8A]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-zinc-700 mb-1.5"
                  >
                    Yanıt E-postanız (isteğe bağlı)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ornek@eposta.com"
                    className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-md focus:outline-none focus:border-[#1E3A8A]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-zinc-700 mb-1.5"
                >
                  Mesajınız
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Düşüncelerinizi buraya yazabilirsiniz..."
                  className="w-full px-3.5 py-2.5 text-sm border border-zinc-300 rounded-md focus:outline-none focus:border-[#1E3A8A]"
                />
              </div>

              {formError && (
                <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md px-3.5 py-2">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                disabled={isLoggingIn}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-zinc-900 rounded-md hover:bg-[#1E3A8A] transition-colors cursor-pointer disabled:opacity-60"
              >
                <Mail className="w-4 h-4" />
                <span>Mektubu Gönder</span>
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Email Send Confirmation Modal */}
      {confirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-email-title"
        >
          <div className="w-full max-w-md bg-white border border-zinc-200 rounded-xl shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200">
              <h3
                id="confirm-email-title"
                className="font-serif text-lg font-semibold text-zinc-950"
              >
                E-posta Gönderimini Onayla
              </h3>
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                aria-label="Kapat"
                className="w-9 h-9 inline-flex items-center justify-center text-zinc-500 hover:text-zinc-900 rounded-md cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-sm">
              <p className="text-zinc-600">
                Aşağıdaki mektup Gmail hesabınız üzerinden gönderilecektir:
              </p>

              <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-lg space-y-2 text-xs">
                <div className="flex justify-between gap-2">
                  <span className="text-zinc-500">Alıcı:</span>
                  <span className="font-medium text-zinc-900">{TARGET_EMAIL}</span>
                </div>
                {authUser?.email && (
                  <div className="flex justify-between gap-2">
                    <span className="text-zinc-500">Gönderen Hesap:</span>
                    <span className="font-medium text-zinc-900">
                      {authUser.email}
                    </span>
                  </div>
                )}
                <div className="flex justify-between gap-2">
                  <span className="text-zinc-500">Gönderen Adı:</span>
                  <span className="font-medium text-zinc-900">{name.trim()}</span>
                </div>
                <div className="pt-2 border-t border-zinc-200">
                  <span className="block text-zinc-500 mb-1">Mesaj Özeti:</span>
                  <p className="text-zinc-800 whitespace-pre-wrap line-clamp-4">
                    {message.trim()}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setConfirmOpen(false)}
                  disabled={isSending}
                  className="px-4 py-2 text-sm font-medium text-zinc-700 bg-white border border-zinc-300 rounded-md hover:bg-zinc-50 cursor-pointer disabled:opacity-60"
                >
                  İptal
                </button>
                <button
                  type="button"
                  onClick={handleConfirmSend}
                  disabled={isSending}
                  className="px-5 py-2 text-sm font-medium text-white bg-[#1E3A8A] rounded-md hover:bg-blue-950 transition-colors cursor-pointer disabled:opacity-60"
                >
                  {isSending ? 'Gönderiliyor...' : 'Onayla ve Gönder'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
