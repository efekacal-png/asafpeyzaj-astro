export interface ServiceTechnicalGuide {
  eyebrow: string;
  title: string;
  answerFirstSummary: string;
  deepDetails: string[];
  tableTitle: string;
  tableHeaders: [string, string, string, string];
  tableRows: [string, string, string, string][];
  expertQuote: {
    text: string;
    author: string;
  };
  serviceAreasTitle: string;
  serviceAreas: string[];
  galleryTitle?: string;
  gallerySlides?: { image: string; alt: string }[];
}

export const serviceGalleriesBySlug: Record<string, { title: string; slides: { image: string; alt: string }[] }> = {
  "peyzaj-tasarimi-ve-uygulama": {
    title: "Anahtar Teslim Peyzaj Uygulamalarımızdan Kareler",
    slides: [
      { image: "/images/services/hizmet-peyzaj-tasarim-2.jpg", alt: "Modern şehir villasında ahşap deck, adım taşı ve rulo çim uygulaması" },
      { image: "/images/services/hizmet-peyzaj-tasarim-hero.jpg", alt: "Kış bahçesi çevresi kırmızı Japon akçaağacı ve yeşil çim tasarımı" },
      { image: "/images/services/hizmet-bitkilendirme-hero.jpg", alt: "Anıt zeytin ağacı ve doğal agrega yürüyüş yolu peyzajı" },
      { image: "/images/services/hizmet-sert-zemin-hero.jpg", alt: "Terakota kıvrımlı yürüyüş parkuru ve geniş villa bahçesi" },
      { image: "/images/services/hizmet-sus-havuzu-hero.jpg", alt: "Yüzme havuzu çevresi taş teras ve siyah bazalt çakıl drenajı" },
    ],
  },
  "bitkilendirme-ve-anit-agac": {
    title: "Bitkilendirme ve Anıt Ağaç Uygulamalarımızdan Kareler",
    slides: [
      { image: "/images/services/hizmet-bitkilendirme-hero.jpg", alt: "Anıt zeytin ağacı ve top formlu herdemyeşil çalı kompozisyonu" },
      { image: "/images/services/hizmet-bitkilendirme-2.jpg", alt: "Dört mevsim çiçekli çok yıllık (perennial) bahçe bordürü" },
      { image: "/images/services/hizmet-bitkilendirme-3.jpg", alt: "Niwaki / ponpon budamalı odak ağaçlar ve geniş çim alanı" },
      { image: "/images/services/hizmet-peyzaj-tasarim-hero.jpg", alt: "Kırmızı yapraklı Japon akçaağacı ve süs otu adası" },
      { image: "/images/services/hizmet-rulo-cim-2.jpg", alt: "Sago palmiyesi, top şimşir dizilimi ve siyah çakıl bordürü" },
    ],
  },
  "rulo-cim-uygulamasi": {
    title: "Hazır Rulo Çim Uygulamalarımızdan Kareler",
    slides: [
      { image: "/images/services/hizmet-rulo-cim-hero.jpg", alt: "Güneşli modern villa bahçesinde yeni serilmiş yoğun yeşil rulo çim" },
      { image: "/images/services/hizmet-rulo-cim-2.jpg", alt: "Alüminyum sınırlayıcılı keskin kenarlı rulo çim ve çakıl geçişi" },
      { image: "/images/services/services-main-estimate.jpg", alt: "Geniş metrajlı pürüzsüz çim alanı ve terakota yürüyüş yolu" },
      { image: "/images/services/hizmet-sus-havuzu-hero.jpg", alt: "Havuz kenarı rulo çim ve siyah bazalt drenaj bandı" },
      { image: "/images/services/hizmet-ahsap-deck-hero.jpg", alt: "Ahşap deck ve adım taşı çevresinde taze rulo çim uygulaması" },
    ],
  },
  "yuruyus-yollari-ve-sert-zemin": {
    title: "Sert Zemin ve Yürüyüş Yolu Uygulamalarımızdan Kareler",
    slides: [
      { image: "/images/services/hizmet-sert-zemin-hero.jpg", alt: "Terakota rengi kıvrımlı reçine bağlı yürüyüş yolu ve beyaz dolomit bordür" },
      { image: "/images/services/hizmet-sert-zemin-2.jpg", alt: "Siyah bazalt çakıl yatağı içinde geniş antrasit adım taşları" },
      { image: "/images/services/hizmet-sert-zemin-3.jpg", alt: "Krem rengi organik kıvrımlı doğal agrega yürüyüş yolu" },
      { image: "/images/services/services-main-benefits.jpg", alt: "Beyaz dolomit çakıl içinde modern antrasit adım taşı geçişi" },
      { image: "/images/services/hizmet-rulo-cim-2.jpg", alt: "Geometrik siyah bazalt çakıl ve kırmızı malç bordür uygulaması" },
    ],
  },
  "ahsap-deck-ve-yasam-alanlari": {
    title: "Ahşap Deck ve Dış Mekan Uygulamalarımızdan Kareler",
    slides: [
      { image: "/images/services/hizmet-ahsap-deck-hero.jpg", alt: "Gündüz güneşinde ahşap deck oturma platformu ve adım taşı yolu" },
      { image: "/images/services/hizmet-ahsap-deck-2.jpg", alt: "Modern villa girişi, ahşap deck ve beyaz çakıl adım taşları" },
      { image: "/images/services/hizmet-bitkilendirme-hero.jpg", alt: "Kış bahçesi önünde ahşap deck teras ve anıt zeytin manzarası" },
      { image: "/images/services/hizmet-peyzaj-tasarim-hero.jpg", alt: "Ahşap saçaklı kış bahçesi ve bahçe terası bütünlüğü" },
      { image: "/images/services/hizmet-aydinlatma-2.jpg", alt: "Akşam saatinde gizli LED'li ahşap deck ve canlı bitki kemeri" },
    ],
  },
  "peyzaj-aydinlatma": {
    title: "Peyzaj Aydınlatma Uygulamalarımızdan Kareler",
    slides: [
      { image: "/images/services/hizmet-aydinlatma-hero.jpg", alt: "Gece palmiye uplight, küre armatür ve gizli lineer LED sınır ışığı" },
      { image: "/images/services/hizmet-aydinlatma-2.jpg", alt: "Deck altı gizli LED, çit uplight spotları ve canlı kemer aydınlatması" },
      { image: "/images/services/hizmet-sert-zemin-hero.jpg", alt: "Yürüyüş yolu kenarı modern siyah bollard ve küre bahçe armatürleri" },
      { image: "/images/services/hizmet-bitkilendirme-3.jpg", alt: "Bitki adaları içinde dekoratif küre (glop) bahçe lambaları" },
      { image: "/images/services/hizmet-ahsap-deck-hero.jpg", alt: "Gündüz gizli montajlı deck ve bahçe aydınlatma altyapısı" },
    ],
  },
  "sus-havuzu-ve-su-ogeleri": {
    title: "Süs Havuzu ve Havuz Çevresi Uygulamalarımızdan Kareler",
    slides: [
      { image: "/images/services/hizmet-sus-havuzu-hero.jpg", alt: "Yüzme havuzu çevresi kaymaz taş teras ve siyah çakıl drenaj bandı" },
      { image: "/images/services/hizmet-sus-havuzu-2.jpg", alt: "Doğal yekpare kaya oyma devirdaimli su çanağı ve dere çakılı" },
      { image: "/images/services/hizmet-sert-zemin-2.jpg", alt: "Havuz kenarına uzanan antrasit adım taşı yürüyüş yolu" },
      { image: "/images/services/hizmet-rulo-cim-hero.jpg", alt: "Havuz çevresi temiz yapraklı egzotik bitkilendirme ve rulo çim" },
      { image: "/images/services/hizmet-peyzaj-tasarim-hero.jpg", alt: "Kış bahçesi önü peyzaj ve su öğesi bütünlüğü" },
    ],
  },
  "otomatik-sulama-sistemleri": {
    title: "Otomatik Sulama ve Damlama Uygulamalarımızdan Kareler",
    slides: [
      { image: "/images/services/hizmet-sulama-hero.jpg", alt: "Bitki adalarında damlama sulama boru hatları ve geniş çim alanı" },
      { image: "/images/services/hizmet-sulama-2.jpg", alt: "Beyaz dolomit çakıl üzerinde basınç dengeleyici damlama sulama hattı" },
      { image: "/images/services/hizmet-rulo-cim-hero.jpg", alt: "Gizli pop-up sprinkler ile dört mevsim canlı rulo çim alanı" },
      { image: "/images/services/services-main-estimate.jpg", alt: "Çok zonlu sulama altyapılı geniş villa bahçesi" },
      { image: "/images/services/hizmet-bitkilendirme-2.jpg", alt: "Damlama sulama ile beslenen yoğun çiçekli çok yıllık bordürler" },
    ],
  },
};

const defaultAreas = [
  "Çankaya",
  "Alacaatlı",
  "Ümitköy",
  "Çayyolu",
  "İncek",
  "Beysukent",
  "Yaşamkent",
  "Gölbaşı",
  "Oran",
  "Tüm Türkiye",
];

export const serviceGuidesBySlug: Record<string, ServiceTechnicalGuide> = {
  "peyzaj-tasarimi-ve-uygulama": {
    eyebrow: "TEKNİK REHBER & UYGULAMA STANDARTLARI",
    title: "Anahtar Teslim Peyzaj ve 3D Modelleme Süreci Nasıl İşler?",
    answerFirstSummary:
      "Anahtar teslim peyzaj uygulaması; yerinde arazi ölçümü, 6 aşamalı interaktif 3D modelleme, altyapı (drenaj, sulama, aydınlatma), sert zemin ve iklime uyumlu bitkilendirme adımlarının tek elden yönetilmesiyle ortalama 2 ila 6 haftada tamamlanır.",
    deepDetails: [
      "Ankara'nın gece-gündüz sıcaklık farkı yüksek karasal ikliminde uzun ömürlü bir bahçe, yalnızca estetik görünümle değil doğru alt temel, drenaj eğimi ve USDA 5–6 don kuşaklarına uyumlu bitki seçimiyle mümkündür.",
      "ASAF Peyzaj ve Tasarım olarak 15 yıllık saha deneyimimizle her projeyi uygulamaya başlamadan önce 3D ortamda gündüz ve gece ışık senaryolarıyla onayınıza sunuyor, şantiye sürecinde sürpriz maliyetlerin önüne geçiyoruz.",
    ],
    tableTitle: "Proje Ölçeğine Göre Uygulama ve Süre Karşılaştırması",
    tableHeaders: ["Proje Türü", "Kapsam & Başlıca Kalemler", "Ortalama Süre", "Teslim Standardı"],
    tableRows: [
      [
        "Kompakt Şehir Villası (100–250 m²)",
        "3D tasarım, ahşap deck, adım taşı, rulo çim, mahremiyet çiti, LED aydınlatma",
        "1 – 2 Hafta",
        "Anahtar teslim + sulama & ışık testi",
      ],
      [
        "Müstakil Villa Bahçesi (250–800 m²)",
        "3D modelleme, sert zemin yollar, havuz çevresi / süs havuzu, otomatik sulama, anıt ağaç",
        "3 – 5 Hafta",
        "Anahtar teslim + 4 mevsim bakım rehberi",
      ],
      [
        "Geniş Villa & Büyük Arazi (800+ m²)",
        "Arboretum bitkilendirme, kıvrımlı agrega parkurlar, çok zonlu sulama ve drenaj",
        "5 – 8 Hafta",
        "Etaplı teslim + sezonluk teknik kontrol",
      ],
      [
        "Sadece 3D Peyzaj Projelendirme",
        "Arazi ölçümü, konsept plan, 3D fotogerçekçi render ve uygulama metraj listesi",
        "5 – 10 İş Günü",
        "Dijital sunum + revizyon hakkı",
      ],
    ],
    expertQuote: {
      text: "Bahçede en pahalı hata, altyapı ve 3D kot planlaması yapılmadan doğrudan bitki veya taş döşemeye geçmektir. Önce 3D'de tüm aksları netleştirmek hem bütçeyi korur hem de 10 yıl sonra bile formunu kaybetmeyen bahçeler ortaya çıkarır.",
      author: "ASAF Peyzaj ve Tasarım — 15 Yıllık Saha ve Uygulama Ekibi (Çankaya, Ankara)",
    },
    serviceAreasTitle: "Anahtar Teslim Peyzaj Hizmet Bölgelerimiz",
    serviceAreas: defaultAreas,
  },

  "bitkilendirme-ve-anit-agac": {
    eyebrow: "TEKNİK REHBER & BOTANİK STANDARTLAR",
    title: "İklime Uygun Bitkilendirme ve Anıt Ağaç Seçimi Nasıl Yapılır?",
    answerFirstSummary:
      "Başarılı bir bitkilendirme; arazinin güneşlenme süresi, rüzgar koridoru, toprak pH değeri ve kış don kuşağı (Ankara için -18°C / -22°C dayanımı) analiz edilerek, iklime uyumlu seçkin bitki kataloğumuzdan konteynerli 1. sınıf fidanların katmanlı dikilmesiyle sağlanır.",
    deepDetails: [
      "Tek tip çalı dizilimi yerine; arka planda herdemyeşil mahremiyet çitleri (mazı, leylandi), orta katmanda soliter anıt ağaçlar (zeytin, mavi ladin, Japon akçaağacı) ve ön planda dört mevsim renk değiştiren çok yıllık (perennial) çiçek bordürleri kullanıyoruz.",
      "Tüm dikim çukurlarında kök yastığı, organik torf-gübre karışımı ve nem koruyucu ağaç kabuğu malç veya dolomit çakıl uygulayarak ilk yıldaki tutunma oranını maksimuma çıkarıyoruz.",
    ],
    tableTitle: "Bitki Gruplarına Göre Kullanım ve İklim Dayanımı",
    tableHeaders: ["Bitki Grubu", "Öne Çıkan Türler", "İdeal Kullanım", "Kış & Bakım Özelliği"],
    tableRows: [
      [
        "Anıt & Soliter Ağaçlar",
        "Zeytin, Mavi Ladin, Japon Akçaağacı, Palmiye",
        "Bahçe odak noktası ve giriş vurgusu",
        "Mikroiklim kontrollü, düşük-orta bakım",
      ],
      [
        "Mahremiyet Çit Bitkileri",
        "Batı Mazısı (Smaragd), Leylandi, Alev Çalısı",
        "Bahçe sınırı, rüzgar ve gürültü perdesi",
        "Dört mevsim yeşil, yılda 1–2 form budaması",
      ],
      [
        "Çok Yıllık (Perennial) Bordür",
        "Lavanta, Agapanthus, Kelebek Çalısı, Süs Otları",
        "Yürüyüş yolu kenarı ve çiçek adaları",
        "Düşük su ihtiyacı, 3 mevsim renkli görünüm",
      ],
      [
        "Topiary & Niwaki Formlar",
        "Küre Şimşir, Taflan, Bulut Budamalı İbreliler",
        "Modern mimari giriş ve geometrik bahçeler",
        "Keskin mimari form, düzenli hafif budama",
      ],
    ],
    expertQuote: {
      text: "Her bitki her cephede aynı performansı vermez. Kuzey rüzgarına açık bir İncek veya Alacaatlı bahçesinde don dayanımı yüksek ibreliler ve kserik çok yıllıklar seçmek, her bahar yeniden bitki dikme maliyetini sıfırlar.",
      author: "ASAF Peyzaj ve Tasarım — Botanik & Fidanlık Uzman Ekibi",
    },
    serviceAreasTitle: "Bitkilendirme ve Fidanlık Sevkiyat Bölgelerimiz",
    serviceAreas: defaultAreas,
  },

  "rulo-cim-uygulamasi": {
    eyebrow: "TEKNİK REHBER & ÇİM STANDARTLARI",
    title: "Hazır Rulo Çim mi, Tohumlama Çim Ekimi mi Tercih Edilmeli?",
    answerFirstSummary:
      "Hazır rulo çim aynı gün yemyeşil ve yabani otsuz sonuç verirken 14 gün içinde kullanıma hazır hale gelir; tohumlama çim ekimi ise geniş park ve büyük arazilerde daha ekonomik maliyetle 6–8 haftada tam yoğunluğa ulaşır.",
    deepDetails: [
      "Her iki yöntemde de uzun ömürlü çimin %70'i zemin hazırlığına bağlıdır. Serim öncesinde killi toprağı dere mili ve organik gübreyle ıslah ediyor, lazer/mastar tesviyesiyle su göllenmesini tamamen engelliyoruz.",
      "Alüminyum veya çelik çim sınırlayıcı (edging) profilleri sayesinde çim alanı çakıl, malç ve yürüyüş yollarına karışmadan jilet gibi keskin hatlarını yıllarca korur.",
    ],
    tableTitle: "Hazır Rulo Çim ile Tohumlama Çim Ekimi Karşılaştırması",
    tableHeaders: ["Özellik", "Hazır Rulo Çim", "Tohumlama Çim Ekimi", "Önerilen Kullanım"],
    tableRows: [
      [
        "Yeşil Görünüm Süresi",
        "Aynı gün (%100 kaplama)",
        "15–21 günde çıkış, 6–8 haftada tam yoğunluk",
        "Hızlı sonuç isteyen villa bahçeleri → Rulo Çim",
      ],
      [
        "Yabani Ot Direnci",
        "Çok yüksek (sık hazır kök dokusu)",
        "İlk 2 ay düzenli kontrol gerektirir",
        "Düşük bakım isteyen konutlar → Rulo Çim",
      ],
      [
        "Uygulama Mevsimi",
        "Mart – Kasım (don olmayan her dönem)",
        "İlkbahar (Nisan–Mayıs) & Sonbahar (Eylül–Ekim)",
        "Yaz ortası uygulamalar → Rulo Çim",
      ],
      [
        "Bütçe & Büyük Metraj",
        "Orta-yüksek metrekare maliyeti",
        "Geniş arazilerde en ekonomik seçenek",
        "1.500+ m² park ve site alanları → Tohumlama",
      ],
    ],
    expertQuote: {
      text: "Rulo çimi sabah tarladan taze kesip aynı gün sermek ve ilk 14 gün köklenme sulamasını aksatmamak, çimin toprağa kaynamasını garanti altına alır.",
      author: "ASAF Peyzaj ve Tasarım — Çim ve Zemin Uygulama Ekibi",
    },
    serviceAreasTitle: "Rulo Çim ve Çim Ekimi Hizmet Bölgelerimiz",
    serviceAreas: defaultAreas,
  },

  "yuruyus-yollari-ve-sert-zemin": {
    eyebrow: "TEKNİK REHBER & SERT ZEMİN STANDARTLARI",
    title: "Bahçe Yürüyüş Yolları ve Sert Zeminde Hangi Malzeme Seçilmeli?",
    answerFirstSummary:
      "Dış mekan yürüyüş yollarında su geçirimli reçine bağlı doğal agrega yollar göllenmeyi önlerken, bazalt ve 2 cm porselen adım taşları çim ve dolomit çakıl içinde modern ve bakım gerektirmeyen geçişler sunar.",
    deepDetails: [
      "Ankara'nın kış donma-çözülme döngüsünde sert zeminlerin çatlamaması için yüzey kaplaması kadar görünmeyen alt temel (sıkıştırılmış stabilize + jeotekstil keçe + drenaj eğimi) kritik rol oynar.",
      "Taş döşeme, beton & taş kaplama, havuz kenarı R11 kaymaz porselen ve karo/mozaik döşeme seçeneklerimizle bina mimarisine birebir uyumlu dış mekan sirkülasyonu kuruyoruz.",
    ],
    tableTitle: "Sert Zemin ve Yürüyüş Yolu Malzemeleri Karşılaştırması",
    tableHeaders: ["Kaplama Türü", "Öne Çıkan Avantaj", "İdeal Alan", "Don & Bakım Direnci"],
    tableRows: [
      [
        "Reçine Bağlı Agrega Yol",
        "Su geçirimli, derzsiz, kıvrımlı organik tasarım",
        "Geniş bahçe yürüyüş parkurları",
        "Yüksek don direnci, sıfır ot çıkışı",
      ],
      [
        "Bazalt / Porselen Adım Taşı",
        "Modern mimari çizgi, çakıl veya çimle kontrast",
        "Giriş yolları, havuz ve deck bağlantıları",
        "R11 kaymaz, leke tutmaz, ömür boyu dayanım",
      ],
      [
        "Doğal Taş & Beton Kaplama",
        "Yüksek taşıma kapasitesi, endüstriyel/doğal doku",
        "Otopark, veranda ve ana yaya aksları",
        "Ağır yüke ve kış tuzuna tam dayanıklı",
      ],
      [
        "Dolomit / Bazalt Çakıl Bandı",
        "Hızlı su drenajı ve keskin kenar kontrastı",
        "Havuz kenarı, bina dibi ve bordür geçişleri",
        "Jeotekstil altıyla sıfır yabani ot",
      ],
    ],
    expertQuote: {
      text: "Sert zemin uygulamasına başlamadan önce tüm sulama geçiş kılıflarını ve aydınlatma kablolarını alt temelden geçirmek, yıllar sonra yapılacak eklemelerde yolu kırma zorunluluğunu tamamen ortadan kaldırır.",
      author: "ASAF Peyzaj ve Tasarım — Yapısal Peyzaj Ekibi",
    },
    serviceAreasTitle: "Sert Zemin ve Yürüyüş Yolu Hizmet Bölgelerimiz",
    serviceAreas: defaultAreas,
  },

  "ahsap-deck-ve-yasam-alanlari": {
    eyebrow: "TEKNİK REHBER & AHŞAP DECK STANDARTLARI",
    title: "Thermowood mu, Kompozit (WPC) Deck mi Daha Uzun Ömürlü?",
    answerFirstSummary:
      "Doğal ahşap sıcaklığı arayanlar için ısıl işlemli Thermowood veya İroko deck yılda bir kez yağ bakımıyla 20+ yıl dayanırken, hiç bakım istemeyen teras ve havuz kenarları için UV korumalı WPC kompozit deck en pratik çözümdür.",
    deepDetails: [
      "Ahşap deck ömrünü belirleyen en önemli unsur, zeminden yükseltilmiş hava sirkülasyonlu karkas altyapısı ve paslanmaz gizli klips montajıdır; doğrudan toprağa temas eden deck hızla nemlenir.",
      "Yükseltilmiş deck kenarlarına entegre ettiğimiz IP67 sıcak lineer LED şeritlerle akşam saatlerinde güvenli yürüyüş ve havada süzülen modern bir teras estetiği elde ediyoruz.",
    ],
    tableTitle: "Dış Mekan Deck Malzemeleri Teknik Karşılaştırması",
    tableHeaders: ["Deck Türü", "Görünüm & Doku", "Bakım İhtiyacı", "İdeal Kullanım Alanı"],
    tableRows: [
      [
        "Thermowood (Çam / Dişbudak)",
        "%100 doğal sıcak ahşap damarı",
        "Yılda 1 kez koruyucu deck yağı",
        "Villa terasları, kış bahçesi ve oturma platformları",
      ],
      [
        "Egzotik İroko / Teak",
        "Yüksek yoğunluklu lüks doğal ahşap",
        "Yılda 1 kez bakım yağı",
        "Prestijli havuz kenarları ve geniş villa terasları",
      ],
      [
        "Kompozit (WPC) Deck",
        "Ahşap dokulu, homojen renk seçenekleri",
        "Sıfır boya / yağ bakımı (sadece yıkama)",
        "Yoğun kullanılan havuz kenarı ve ticari teraslar",
      ],
      [
        "LED Entegreli Deck Platformu",
        "Kenar altı gizli 2700K sıcak ışık çizgisi",
        "IP67 su geçirmez uzun ömürlü LED",
        "Kompakt şehir bahçeleri ve gece oturma köşeleri",
      ],
    ],
    expertQuote: {
      text: "Deck altında suyun serbestçe akmasını sağlayan galvaniz veya emprenyeli karkas ve jeotekstil serimi yapıldığında, Ankara'nın karlı kışlarında bile ahşap platformda şişme veya çürüme yaşanmaz.",
      author: "ASAF Peyzaj ve Tasarım — Dış Mekan Yapıları Ekibi",
    },
    serviceAreasTitle: "Ahşap Deck ve Teras Uygulama Bölgelerimiz",
    serviceAreas: defaultAreas,
  },

  "peyzaj-aydinlatma": {
    eyebrow: "TEKNİK REHBER & AYDINLATMA STANDARTLARI",
    title: "Peyzaj Aydınlatmada Doğru Renk Sıcaklığı ve Koruma Sınıfı Nedir?",
    answerFirstSummary:
      "Profesyonel peyzaj aydınlatmasında bitkilerin doğal yeşilini bozmayan 2700K–3000K sıcak gün ışığı, dış mekan yağmur ve sulamaya tam dayanıklı IP65–IP68 koruma sınıfı ile 12V/24V güvenli düşük voltaj altyapısı standarttır.",
    deepDetails: [
      "Tek bir projektörle tüm bahçeyi parlatmak yerine; ağaçlarda dar açılı uplight spotlar, yürüyüş yollarında göz kamaştırmayan bollard/glop armatürler ve deck/çim sınırlarında gizli lineer LED'lerle katmanlı ışık tasarımı yapıyoruz.",
      "Astronomik zaman rölesi veya Wi-Fi akıllı kontrol modülü sayesinde ışıklarınız yıl boyunca gün batımında otomatik yanar ve belirlediğiniz saatte kapanır.",
    ],
    tableTitle: "Peyzaj Aydınlatma Armatür Türleri ve Teknik Değerler",
    tableHeaders: ["Armatür Türü", "Işık Tonu & Güç", "Koruma Sınıfı", "Kullanım Amacı"],
    tableRows: [
      [
        "Ağaç & Çit Uplight Spot",
        "2700K–3000K · 5W–9W LED",
        "IP67 (Su & toz geçirmez)",
        "Palmiye, zeytin, ladin ve çit dikey vurgusu",
      ],
      [
        "Gizli Lineer LED Şerit",
        "2700K–3000K · 12V/24V",
        "IP67 / IP68 Silikonlu",
        "Deck altı, basamak ve çim-çakıl sınırı çizgisi",
      ],
      [
        "Bollard Yol Direği",
        "3000K · 6W–12W Anti-glare",
        "IP65 Elektrostatik Gövde",
        "Kıvrımlı yürüyüş yolları ve giriş güvenliği",
      ],
      [
        "Küre (Glop) & Su Altı LED",
        "2700K–3000K · 12V Güvenli",
        "IP65 (Glop) / IP68 (Havuz)",
        "Bitki adaları ambiyansı ve süs havuzu yansıması",
      ],
    ],
    expertQuote: {
      text: "Dış mekan aydınlatmasında en sık arıza sebebi açıkta bırakılan kablo ekleridir. Tüm yeraltı bağlantılarını jel reçineli IP68 ek kutularıyla ve kaçak akım korumalı panoyla kurarak yıllarca sıfır arıza sağlıyoruz.",
      author: "ASAF Peyzaj ve Tasarım — Peyzaj Aydınlatma Ekibi",
    },
    serviceAreasTitle: "Peyzaj Aydınlatma Hizmet Bölgelerimiz",
    serviceAreas: defaultAreas,
  },

  "sus-havuzu-ve-su-ogeleri": {
    eyebrow: "TEKNİK REHBER & SU ÖĞESİ STANDARTLARI",
    title: "Bahçeye Uygun Süs Havuzu veya Su Çanağı Nasıl Planlanır?",
    answerFirstSummary:
      "Kompakt bahçelerde 1–2 m² alanda kapalı devre doğal kaya su çanağı suyun huzurlu sesini sunarken, geniş villa ve kış bahçesi önlerinde çift kat izolasyonlu, sessiz pompalı ve IP68 su altı ışıklı mimari süs havuzları tercih edilir.",
    deepDetails: [
      "Yüzme havuzu çevresinde klorlu sıçrama suyunu emen siyah bazalt çakıl drenaj kanalları ve yaprak/polen dökerek havuz filtresini tıkamayan herdemyeşil bitkilerle temiz ve konforlu güneşlenme alanları oluşturuyoruz.",
      "Tüm su öğelerimizde kış öncesi tek vanayla kolay su tahliyesi ve yosun önleyici sessiz filtrasyon altyapısı standart olarak yer alır.",
    ],
    tableTitle: "Su Öğesi Seçenekleri ve Alan Gereksinimi",
    tableHeaders: ["Su Öğesi Türü", "Gerekli Alan", "Mekanik & Su Tüketimi", "Öne Çıkan Etki"],
    tableRows: [
      [
        "Doğal Kaya Su Çanağı",
        "1 – 3 m² (Kompakt bahçe)",
        "Gizli hazne, kapalı devre çok düşük tüketim",
        "Çocuk dostu, dinlendirici su sesi",
      ],
      [
        "Mimari Süs Havuzu (Yıldız / Modern)",
        "6 – 25 m² (Avlu & kış bahçesi)",
        "Sessiz sirkülasyon + UV filtre + IP68 LED",
        "Gece ayna yansıması ve prestij odağı",
      ],
      [
        "Duvar Şelalesi & Su Perdesi",
        "Duvar hattı (2 – 5 m en)",
        "Kapalı devre pompa + paslanmaz savak",
        "Dar bahçelerde dikey hareket ve ses yalıtımı",
      ],
      [
        "Yüzme Havuzu Çevresi Peyzajı",
        "Havuz etrafı 1,5 – 4 m bant",
        "R11 kaymaz taş + çakıl drenaj + temiz bitki",
        "Tatil köyü konforu, sıfır yaprak kirliliği",
      ],
    ],
    expertQuote: {
      text: "İyi tasarlanmış bir su öğesinde suyun akış sesi şehir gürültüsünü maskelerken, gizli hazne ve kaliteli izolasyon sayesinde kullanıcıya neredeyse hiç bakım yükü bırakmaz.",
      author: "ASAF Peyzaj ve Tasarım — Su Öğeleri & Havuz Peyzajı Ekibi",
    },
    serviceAreasTitle: "Süs Havuzu ve Havuz Çevresi Hizmet Bölgelerimiz",
    serviceAreas: defaultAreas,
  },

  "otomatik-sulama-sistemleri": {
    eyebrow: "TEKNİK REHBER & SULAMA / DRENAJ STANDARTLARI",
    title: "Otomatik Sulama ve Drenaj Sistemi Nasıl Tasarlanır?",
    answerFirstSummary:
      "Profesyonel bir sulama sistemi; su debisi ve basıncı ölçülerek çim alanlar için gizli pop-up sprinkler, bitki adaları ve çit dipleri için ayrı damlama zonları kurularak elle sulamaya göre %30–40 su tasarrufu sağlar.",
    deepDetails: [
      "Yağmur sensörü ve Wi-Fi kontrol ünitesiyle sistem yağışlı günlerde sulamayı otomatik erteler; siz tatildeyken bile bahçeniz gece veya sabah serinliğinde homojen biçimde sulanır.",
      "Aşırı yağış ve eğimli arazilerde kök çürümesini ve erozyonu önlemek için yeraltı delikli drenaj boruları, yağmur suyu toplama havuzları ve yüzey drenaj kanallarını sulama altyapısıyla birlikte çözüyoruz.",
    ],
    tableTitle: "Sulama ve Drenaj Bileşenleri Teknik Karşılaştırması",
    tableHeaders: ["Sistem Bileşeni", "Çalışma Prensibi", "Su Tasarrufu & Fayda", "Uygulama Alanı"],
    tableRows: [
      [
        "Gizli Pop-Up Sprinkler / MP Rotator",
        "Basınçla yerden çıkar, bitince çime gizlenir",
        "%100 homojen dağılım, rüzgarda minimum kayıp",
        "Tüm hazır rulo çim ve tohumlama alanları",
      ],
      [
        "Basınç Dengeleyici Damlama Hattı",
        "Doğrudan bitki kök bölgesine yavaş damlatma",
        "%40'a varan su tasarrufu, mantar riskini azaltır",
        "Ağaç dipleri, çiçek bordürleri ve çit hatları",
      ],
      [
        "Wi-Fi Kontrolör & Yağmur Sensörü",
        "Mobil uygulama + hava durumuna duyarlı program",
        "Yağışta otomatik durma, uzaktan yönetim",
        "Villa, site ve ticari peyzaj alanları",
      ],
      [
        "Yeraltı & Yüzey Drenaj Sistemi",
        "Jeotekstilli delikli boru + yağmur suyu tahliyesi",
        "Göllenme, kök çürümesi ve erozyonu önler",
        "Killi topraklar, eğimli araziler ve bina çevresi",
      ],
    ],
    expertQuote: {
      text: "Ankara'nın yaz sıcağında sağlıklı çimin ve sıfır kuruma kaybının tek garantisi, hidrolik hesapla zonlanmış pop-up + damlama hibrit sulama ve sonbaharda kompresörle yapılan kışlık hat tahliyesidir.",
      author: "ASAF Peyzaj ve Tasarım — Sulama & Drenaj Mühendislik Ekibi",
    },
    serviceAreasTitle: "Otomatik Sulama ve Drenaj Hizmet Bölgelerimiz",
    serviceAreas: defaultAreas,
  },
};
