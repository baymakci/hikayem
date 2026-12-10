import { ArrowRight, MapPin, Phone, Building2, Mail } from 'lucide-react';
import kizKulesiImg from '../assets/images/kiz_kulesi_istanbul_1796909934475.jpg';
import { EditorialImage } from '../components/EditorialImage';

interface ContactPageProps {
  onGoToAbout?: () => void;
}

export function ContactPage({ onGoToAbout }: ContactPageProps) {
  return (
    <main className="max-w-6xl mx-auto px-6 pt-10 pb-16">
      {/* Page Header */}
      <header className="pb-8 border-b border-zinc-200">
        <p className="text-xs font-medium tracking-widest uppercase text-zinc-500 mb-3">
          Doğrudan Ulaşım · İstanbul
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-zinc-950">
          İletişim
        </h1>
        <p className="mt-3 text-base text-zinc-600 max-w-2xl leading-relaxed">
          Hikayeler, şiirler ve edebiyat çalışmaları hakkında iletişim kurmak için aşağıdaki bilgileri kullanabilirsiniz.
        </p>
      </header>

      {/* Contact Info + Kız Kulesi Split */}
      <section className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left: Contact Information Card */}
        <div className="lg:col-span-5 bg-white border border-zinc-200 rounded-xl p-7 sm:p-8 flex flex-col justify-between">
          <div>
            <h2 className="font-serif text-2xl font-medium text-zinc-950 pb-5 border-b border-zinc-100">
              İletişim Bilgilerim
            </h2>

            <dl className="mt-6 space-y-6">
              <div className="pb-5 border-b border-zinc-100 flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-[#1E3A8A] mt-1 shrink-0" />
                <div>
                  <dt className="text-xs uppercase tracking-widest text-zinc-400">
                    Adresim
                  </dt>
                  <dd className="mt-1 text-base font-medium text-zinc-900 leading-relaxed">
                    Salacak Sahil Yolu Cad. No: 42, Daire: 4, Üsküdar
                  </dd>
                </div>
              </div>

              <div className="pb-5 border-b border-zinc-100 flex items-start gap-3.5">
                <Building2 className="w-4 h-4 text-[#1E3A8A] mt-1 shrink-0" />
                <div>
                  <dt className="text-xs uppercase tracking-widest text-zinc-400">
                    Şehrim
                  </dt>
                  <dd className="mt-1 text-base font-medium text-zinc-900">
                    İstanbul
                  </dd>
                </div>
              </div>

              <div className="pb-5 border-b border-zinc-100 flex items-start gap-3.5">
                <Phone className="w-4 h-4 text-[#1E3A8A] mt-1 shrink-0" />
                <div>
                  <dt className="text-xs uppercase tracking-widest text-zinc-400">
                    Telefon Numaram
                  </dt>
                  <dd className="mt-1 text-base font-medium text-zinc-900 tabular-nums">
                    +90 (216) 555 42 18
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-[#1E3A8A] mt-1 shrink-0" />
                <div>
                  <dt className="text-xs uppercase tracking-widest text-zinc-400">
                    E-posta
                  </dt>
                  <dd className="mt-1 text-base font-medium text-zinc-900">
                    baymakci@gmail.com
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {onGoToAbout && (
            <div className="mt-8 pt-6 border-t border-zinc-100">
              <button
                type="button"
                onClick={onGoToAbout}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-zinc-900 rounded-md hover:bg-[#1E3A8A] transition-colors cursor-pointer"
              >
                <span>Okur Mektubu Gönder</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Right: Kız Kulesi Photograph */}
        <figure className="lg:col-span-7 flex flex-col">
          <div className="flex-1 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 min-h-[300px]">
            <EditorialImage
              src={kizKulesiImg}
              alt="İstanbul Boğazı'nda gün batımında Kız Kulesi"
              titleFallback="Kız Kulesi, İstanbul"
              className="w-full h-full lg:h-full object-cover"
            />
          </div>
          <figcaption className="mt-2.5 text-xs font-serif italic text-zinc-500">
            Fig. — Boğaz’da gün batımında Kız Kulesi, Üsküdar / İstanbul.
          </figcaption>
        </figure>
      </section>
    </main>
  );
}
