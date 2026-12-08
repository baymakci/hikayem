export type WorkKind = 'story' | 'poem';

export interface LiteraryWork {
  id: string;
  kind: WorkKind;
  indexLabel: string;
  title: string;
  subtitle: string;
  category: string;
  date: string;
  location: string;
  readTimeOrLength: string;
  excerpt: string;
  image?: string;
  imageCaption?: string;
  epigraph?: string;
  content: string[];
  isUserCreated?: boolean;
}

export const HERO_IMAGE = '/src/assets/images/hero_writer_desk_1796752006754.jpg';

export const INITIAL_WORKS: LiteraryWork[] = [
  {
    id: 'sisli-iskelenin-saatleri',
    kind: 'story',
    indexLabel: '01',
    title: 'Sisli İskelenin Saatleri',
    subtitle: 'Sabahın ilk vapurunu bekleyenlerin yarım kalmış cümleleri üzerine bir öykü.',
    category: 'Kısa Öykü',
    date: 'Kasım 2026',
    location: 'Karaköy',
    readTimeOrLength: '6 dk okuma',
    excerpt:
      'İskelenin demir parmaklıklarına vuran su sesi, şehrin henüz uyanmamış uğultusundan daha eski bir zamana aitti. Saat tam altı buçukta, bilet gişesinin camı arkasında yalnız bir çay bardağı buğulanırdı.',
    image: '/src/assets/images/story_bosphorus_ferry_1796752006612.jpg',
    imageCaption: 'Fig. 1 — Sabahın ilk saatlerinde boğaz sisi ve iskele hattı.',
    epigraph: 'Zaman, yalnızca bekleyenlerin kolunda ağırlaşır.',
    content: [
      'İskelenin demir parmaklıklarına vuran su sesi, şehrin henüz uyanmamış uğultusundan daha eski bir zamana aitti. Saat tam altı buçukta, bilet gişesinin camı arkasında yalnız bir çay bardağı buğulanır, martılar ise henüz rüzgârın yönüne karar vermemiş olurdu.',
      'Salih Usta kırk yıldır aynı bankın sol köşesine otururdu. Cebinde kurmalı bir cep saati taşırdı; oysa iskelenin tepesindeki büyük saat yıllar önce durmuştu. Yine de Salih Usta başını kaldırıp durmuş akrep ile yelkovana bakmadan yerinden kalkmazdı. "Bazen," derdi yanına oturan gençlere, "bir saatin durduğu anı bilmek, doğru zamanı bilmekten daha kıymetlidir."',
      'O sabah sis, karşı kıyıdaki minarelerin yarısını yutmuştu. Deniz ile gökyüzü arasında ince, gümüşi bir çizgiden başka sınır kalmamıştı. Elinde kahverengi deri çantasıyla genç bir kadın turnikelerden geçti; paltosunun yakasını kaldırmış, adımlarını su birikintilerinden sakınarak ahşap bekleme salonunun kapısında durdu.',
      'Vapurun düdüğü uzaktan, sanki kalın bir kadife perdenin arkasından duyuldu. Su önce hafifçe çekildi, ardından beton rıhtıma ağır bir nefes gibi çarptı. Bekleyen üç beş kişi paltolarına biraz daha sarındı; kimse konuşmuyordu ama herkes aynı sese doğru hafifçe eğilmişti.',
      'Genç kadın çantasından küçük bir defter çıkardı, kapağının arasına sıkıştırdığı kurşun kalemi alıp ayakta bir satır yazdı. Yazdığı kelimeyi kimse görmedi; defter hemen kapandı. Tam o sırada beyaz gövdesiyle vapur sisin içinden sıyrıldı. Halatlar atıldı, demir iskele gıcırdadı ve herkes kendi kıyısına doğru yola koyuldu.'
    ]
  },
  {
    id: 'sahafin-arka-odasi',
    kind: 'story',
    indexLabel: '02',
    title: 'Sahafın Arka Odası',
    subtitle: 'Eski bir şiir kitabının kenar boşluklarında bulunan unutulmuş notların izinde.',
    category: 'Anlatı',
    date: 'Ekim 2026',
    location: 'Beyoğlu',
    readTimeOrLength: '8 dk okuma',
    excerpt:
      'Merdivenlerden inerken kâğıt ve sedir ağacı kokusu insanı karşılar, sokaktaki tramvay zili bir anda çok uzak bir yüzyılda kalmış gibi duyulurdu.',
    image: '/src/assets/images/story_old_library_1796752006819.jpg',
    imageCaption: 'Fig. 2 — Arka odadaki ceviz raflar ve öğleden sonra ışığı.',
    epigraph: 'Her ikinci el kitap, önceki sahibinin sessiz bir parmak izini taşır.',
    content: [
      'Merdivenlerden inerken kâğıt ve sedir ağacı kokusu insanı karşılar, sokaktaki tramvay zili bir anda çok uzak bir yüzyılda kalmış gibi duyulurdu. Hüseyin Bey dükkânın ön kısmını müşterilere bırakır, kendisi arka odadaki dar masada ciltsiz kitapları onarırdı.',
      'Yağmurlu bir perşembe öğleden sonrası, üst raflardan indirdiği 1968 baskısı bir antolojinin sayfalarını çevirirken parmakları kurumuş bir çınar yaprağına değdi. Yaprağın hemen yanında, ince uçlu mavi bir dolma kalemle düşülmüş üç satırlık bir tarih ve bir isim vardı: "14 Kasım, pencere önünde okundu."',
      'İnsan bazen hiç tanımadığı birinin aynı dizenin altını çizmiş olmasına şaşırır; sanki aradan elli sekiz yıl değil de yalnızca bir akşamüstü geçmiş gibi. Hüseyin Bey gözlüğünü burnunun ucuna doğru indirdi ve o mavi mürekkebin solgun izine uzun uzun baktı.',
      'Arka odanın yüksek penceresinden düşen ışık, toz zerrelerini ağır bir dansa kaldırmıştı. Masa lambasını yakmaya gerek duymadı. Kitabı onarılacaklar yığınından ayırıp camlı dolabın en göz hizasındaki rafına yerleştirdi. Bazı kitapların fiyatı etiketle ölçülmezdi; onlar bir sonraki dikkatli okurunu beklerdi.'
    ]
  },
  {
    id: 'kuzey-penceresinde-sonbahar',
    kind: 'story',
    indexLabel: '03',
    title: 'Kuzey Penceresinde Sonbahar',
    subtitle: 'Ekim sonu adada kalmaya karar veren bir yazara postalanmamış mektuplar.',
    category: 'Kısa Öykü',
    date: 'Eylül 2026',
    location: 'Büyükada',
    readTimeOrLength: '5 dk okuma',
    excerpt:
      'Yazlıkçıların son valizleri de iskeleden ayrıldığında, çam ağaçlarının arasındaki rüzgâr kendi gerçek sesine kavuşurdu.',
    content: [
      'Yazlıkçıların son valizleri de iskeleden ayrıldığında, çam ağaçlarının arasındaki rüzgâr kendi gerçek sesine kavuşurdu. Bahçe kapısının mandalı artık yalnızca rüzgâr estiğinde tıkırdardı.',
      'Evin kuzey cephesindeki küçük çalışma odasında masa hep aynı yerde dururdu. Pencereden bakınca görünen tek şey iki yaşlı servi ağacı ve arkalarında kurşuni bir deniz parçasıydı. Güneş öğleden sonra karşı yamaca çekildiğinde oda serinler, sobanın üstündeki su güğümü hafifçe şarkı söylemeye başlardı.',
      'Üç hafta boyunca kimseye tek bir satır yazmadım; yalnız her akşam çekmeceden boş bir zarf çıkarıp üzerine tanıdık bir adres yazdım, sonra pul yapıştırmadan tekrar yerine koydum. İnsan bazen söyleyeceklerini bir kâğıda emanet ettiğinde, karşı tarafın onları okumasından çok kendi içinde duyulmasını ister.'
    ]
  },
  {
    id: 'tas-merdivenli-sokak',
    kind: 'story',
    indexLabel: '04',
    title: 'Taş Merdivenli Sokak',
    subtitle: 'İncir ağaçlarının gölgesinde uzayan yaz ikindileri ve eski radyo yayınları.',
    category: 'Anlatı',
    date: 'Temmuz 2026',
    location: 'İzmir',
    readTimeOrLength: '7 dk okuma',
    excerpt:
      'Basamakların arasından fışkıran kekikler, öğle sıcağı çekilmeye başladığında bütün sokağa keskin bir koku yayardı.',
    content: [
      'Basamakların arasından fışkıran kekikler, öğle sıcağı çekilmeye başladığında bütün sokağa keskin bir koku yayardı. Seksen dört basamaklı dar yokuş, yukarıdaki fırından aşağıdaki küçük meydana kadar kıvrıla kıvrıla inerdi.',
      'Saat beşe doğru pencerelerin tahta panjurları birer ikişer aralanırdı. İkinci kattaki terzi evinden hafif bir ud taksimi sokağa taşar, kapı önlerine çıkarılan hasır sandalyelerde akşamın ilk sohbetleri kurulurdu.',
      'Yıllar sonra o yokuşu tekrar çıktığımda basamakların taşları hâlâ aynı yerindeydi; yalnızca adımlarım çocukluğumdakinden daha yavaştı ve artık her basamağı saymadan geçebiliyordum.'
    ]
  },
  {
    id: 'yagmurun-tuzlu-hafizasi',
    kind: 'poem',
    indexLabel: '01',
    title: 'Yağmurun Tuzlu Hafızası',
    subtitle: 'Camın ardında bekleyen akşamüstü ve kıyı çizgisi.',
    category: 'Serbest Ölçü',
    date: 'Aralık 2026',
    location: 'Moda',
    readTimeOrLength: '14 dize',
    excerpt:
      'Camda yürüyen damlalar bir harita çizer / kimsenin gitmediği limanlara doğru...',
    image: '/src/assets/images/poem_coastal_rain_1796752007561.jpg',
    imageCaption: 'Fig. 3 — Akşamüstü yağmurunda pencere ve deniz ufku.',
    epigraph: 'Kıyıya vuran her dalga yarım kalan bir cümleyi tamamlar.',
    content: [
      'Camda yürüyen damlalar bir harita çizer',
      'kimsenin gitmediği limanlara doğru,',
      'masada soğumuş bir fincanın kenarında',
      'bekler eski bir günün yarım kalmış sorusu.',
      '',
      'Deniz kendi rengini unutur akşamüstü,',
      'kurşuni bir sessizlik iner taş duvarlara;',
      'uzakta bir fener göz kırpar usulca,',
      'sanki hatırlatır unutulan bütün adları.',
      '',
      'Ne çok şey saklar suyun tuzlu hafızası,',
      'ne çok ayak izi silinir kumdan bir gecede.',
      'Bizse yalnızca pencereyi biraz aralarız,',
      'içeri dolsun diye yağmurun serin nefesi',
      've yarın söylenecek kelimelerin ilk hecesi.'
    ]
  },
  {
    id: 'ikindi-vakti-sessizlik',
    kind: 'poem',
    indexLabel: '02',
    title: 'İkindi Vakti Sessizlik',
    subtitle: 'Gölgenin odada uzadığı o sakin eşik üzerine.',
    category: 'Serbest Ölçü',
    date: 'Ekim 2026',
    location: 'Ankara',
    readTimeOrLength: '16 dize',
    excerpt:
      'Perde hafifçe kıpırdar odanın bir ucunda / saatlerin tik takları bile çekilir kenara...',
    content: [
      'Perde hafifçe kıpırdar odanın bir ucunda,',
      'saatlerin tik takları bile çekilir kenara;',
      'gölge, kitap sırtlarının üzerinden yürür',
      'bir cümleden ötekine geçer gibi ağırbaşlı.',
      '',
      'Sokakta çocuk sesleri azalmıştır çoktan,',
      'duvarın sıvasında ikindi güneşinin izi.',
      'İnsan bu saatte daha iyi anlar',
      'söylenmemiş sözlerin neden ağır olduğunu.',
      '',
      'Bir kâğıt açılır boş masanın ortasında,',
      'mürekkep bekler parmakların kararını.',
      'Bazen hiçbir şey yazmamak da',
      'en uzun şiiridir yaşanmış bir sonbaharın.'
    ]
  },
  {
    id: 'kasim-mektubu',
    kind: 'poem',
    indexLabel: '03',
    title: 'Kasım Mektubu',
    subtitle: 'Dörtlükler halinde, mevsim dönüşüne dair kısa bir sesleniş.',
    category: 'Hece Ölçüsü',
    date: 'Kasım 2026',
    location: 'Bursa',
    readTimeOrLength: '12 dize',
    excerpt:
      'Güz rüzgârı esti yine bağlardan / Sarı yaprak düştü taş avlulara...',
    content: [
      'Güz rüzgârı esti yine bağlardan,',
      'Sarı yaprak düştü taş avlulara.',
      'Haber gelir diye uzak dağlardan,',
      'Gözümüz takıldı boz bulutlara.',
      '',
      'Akşam erken iner eski evlere,',
      'Bir ince dumanlar tüter bacadan.',
      'Yollar uzar gider sessiz göllere,',
      'İzler kalır dünden, eski çağlardan.',
      '',
      'Bir mektup yazdım ki zarfı açılmaz,',
      'Sözleri sığmadı beyaz kâğıda.',
      'Giden mevsim geri dönüp bakılmaz,',
      'Adın kaldı yalnız sonbaharlarda.'
    ]
  },
  {
    id: 'cam-kenari-notlari',
    kind: 'poem',
    indexLabel: '04',
    title: 'Cam Kenarı Notları',
    subtitle: 'Gece treninde uykusuzluk ve geçen istasyon ışıkları.',
    category: 'Kısa Şiir',
    date: 'Ağustos 2026',
    location: 'Eskişehir',
    readTimeOrLength: '9 dize',
    excerpt:
      'Rayların ritminde dağılır düşünceler / her küçük istasyon başka bir ömür gibi...',
    content: [
      'Rayların ritminde dağılır düşünceler,',
      'her küçük istasyon başka bir ömür gibi',
      'yanıp söner karanlığın içinde.',
      '',
      'Cama yaslanan alnımda serin bir demir tadı,',
      'çantamda yarısı okunmuş bir roman;',
      'gece ne kadar uzun sürerse sürsün',
      'sabah mutlaka bir ovaya açılır,',
      'güneş henüz uyanmamış tarlaların üstüne',
      'altın bir çizgi gibi bırakır kendini.'
    ]
  },
  {
    id: 'gece-yarisi-sozlugu',
    kind: 'poem',
    indexLabel: '05',
    title: 'Gece Yarısı Sözlüğü',
    subtitle: 'Gündüz unutulan kelimelerin gece geri dönüşü.',
    category: 'Serbest Ölçü',
    date: 'Haziran 2026',
    location: 'İstanbul',
    readTimeOrLength: '14 dize',
    excerpt:
      'Gündüz kalabalıkta düşürdüğümüz kelimeler / gece kapının altından sızar odaya...',
    content: [
      'Gündüz kalabalıkta düşürdüğümüz kelimeler',
      'gece kapının altından sızar odaya;',
      'biri "sabır" der alçak sesle,',
      'öteki "bekle" diye fısıldar tavana.',
      '',
      'Sözlüklerin sayfalarında yer bulamayan',
      'en kırılgan anlamlar uyanır birden.',
      'Bir bardak suyun içindeki ışık kadar sade,',
      'bir eski şarkının nakaratı kadar tanıdık.',
      '',
      'Sabaha karşı hepsi yerli yerine çekilir,',
      'kalem susar, defter kapanır.',
      'Ama ertesi gün konuştuğumuz her cümlede',
      'o geceden kalma küçük bir yankı saklıdır.'
    ]
  }
];
