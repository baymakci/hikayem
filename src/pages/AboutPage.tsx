import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { HERO_IMAGE, LiteraryWork } from '../data/works';
import { EditorialImage } from '../components/EditorialImage';

interface AboutPageProps {
  bookmarkedWorks: LiteraryWork[];
  onSelectWork: (work: LiteraryWork) => void;
}

export function AboutPage({ bookmarkedWorks, onSelectWork }: AboutPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setFormError('Lütfen adınızı ve mesajınızı yazın.');
      return;
    }
    setFormError('');
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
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
              alt="Deniz Karahan çalışma masası"
              titleFallback="Deniz Karahan"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6 text-zinc-700 leading-relaxed text-base">
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-zinc-950">
            Deniz Karahan
          </h2>
          <p>
            1994 yılında İzmir’de doğdu. Edebiyat ve kent kültürü üzerine çalışmalarını İstanbul’da sürdürüyor. 2021 yılından bu yana çeşitli bağımsız edebiyat dergilerinde kısa öyküleri, denemeleri ve şiirleri yayımlandı.
          </p>
          <p>
            Bu kişisel web sitesi, basılı dergilerde yer almış metinlerin yanı sıra defter kenarlarında kalmış, henüz kitaplaşmamış hikayeleri ve şiirleri tek bir sakin okuma alanında toplamak amacıyla hazırlandı.
          </p>
          <p>
            Metinlerinde genellikle gündelik şehir hayatının sessiz aralıklarına, vapur iskelelerine, eski sahaf raflarına ve mevsim geçişlerinin insan hafızasında bıraktığı izlere odaklanıyor.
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
                Bulunduğu Şehir
              </p>
              <p className="mt-1.5 font-medium text-zinc-900">
                Kadıköy, İstanbul
              </p>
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
          <h2 className="font-serif text-2xl font-medium text-zinc-950">
            Okur Mektubu Gönder
          </h2>
          <p className="mt-2 text-sm text-zinc-600">
            Hikayeler, şiirler veya ortak edebiyat projeleri hakkında düşüncelerinizi paylaşabilirsiniz.
          </p>

          {sent ? (
            <div className="mt-6 p-5 bg-zinc-50 border border-zinc-200 rounded-lg flex items-start gap-3">
              <Check className="w-5 h-5 text-[#1E3A8A] shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-zinc-900">
                  Mesajınız iletildi.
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
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
                    E-posta (isteğe bağlı)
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
                className="px-6 py-2.5 text-sm font-medium text-white bg-zinc-900 rounded-md hover:bg-[#1E3A8A] transition-colors cursor-pointer"
              >
                Mektubu Gönder
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
