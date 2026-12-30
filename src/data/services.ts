export interface ServiceTab {
  id: string;
  label: string;
  description: string;
  cta: { label: string; href: string };
  bullets: string[];
}

export interface ServiceMoreItem {
  title: string;
  description: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceDetail {
  slug: string;
  shortTitle: string;
  cardDescription: string;
  cardImage: string;
  seoTitle: string;
  seoDescription: string;
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    cta: { label: string; href: string };
    image: string;
    imageAlt: string;
  };
  whatWeDo: {
    eyebrow: string;
    title: string;
    description: string;
    tabs: ServiceTab[];
  };
  moreServices: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ServiceMoreItem[];
  };
  whyChoose: {
    eyebrow: string;
    title: string;
    description: string;
    bullets: string[];
    image: string;
    imageAlt: string;
  };
  faqSection: {
    eyebrow: string;
    title: string;
    items: ServiceFaqItem[];
    reviewsCard: {
      potIcon: string;
      eyebrow: string;
      title: string;
      ratingScore: string;
      ratingLabel: string;
      image: string;
      cta: { label: string; href: string };
    };
  };
  estimate: {
    eyebrow: string;
    title: string;
    leftNote: string;
    rightNote: string;
    image: string;
  };
}

const sharedReviewsCard = {
  potIcon: "/images/gardering-pot-icon.svg",
  eyebrow: "MÜŞTERİ MEMNUNİYETİ",
  title: "Müşterilerimiz Ne Diyor?",
  ratingScore: "4.3",
  ratingLabel: "35 Google Yorumu",
  image: "/images/services/services-main-why.jpg",
  cta: { label: "Yorumları İncele", href: "/#reviews" },
};

export const servicesData: ServiceDetail[] = [
  {
    slug: "peyzaj-tasarimi-ve-uygulama",
    shortTitle: "Anahtar Teslim Peyzaj Tasarımı ve Uygulama",
    cardDescription:
      "Villa, rezidans ve ticari alanlar için 3D modellemeden altyapıya, sert zeminden bitkilendirmeye uçtan uca anahtar teslim peyzaj mimarlığı.",
    cardImage: "/images/services/hizmet-peyzaj-tasarim-hero.jpg",
    seoTitle: "Anahtar Teslim Peyzaj Tasarımı, 3D Modelleme ve Uygulama — ASAF Peyzaj",
    seoDescription:
      "15 yıllık deneyimle Ankara Çankaya merkezli ASAF Peyzaj: 6 adımlı interaktif 3D peyzaj modelleme, villa bahçe tasarımı ve anahtar teslim uygulama.",
    hero: {
      eyebrow: "HİZMETLERİMİZ",
      title: "Anahtar Teslim Peyzaj Tasarımı ve Uygulama",
      description:
        "15 yıllık sektörel deneyimle Ankara Çankaya'dan tüm Türkiye'ye; mekanlarınıza doğal bir nefes katan, 3D modelleme ile uygulama öncesinde interaktif olarak inceleyebileceğiniz anahtar teslim peyzaj projeleri üretiyoruz.",
      cta: { label: "Ücretsiz Keşif İste", href: "/#quote" },
      image: "/images/services/hizmet-peyzaj-tasarim-hero.jpg",
      imageAlt: "Asaf Peyzaj anahtar teslim villa bahçesi ve süs havuzu uygulaması",
    },
    whatWeDo: {
      eyebrow: "NELER YAPIYORUZ",
      title: "3D Tasarımdan\nAnahtar Teslim Uygulamaya",
      description:
        "Her arazi ve mimari yapı kendine özgü bir karakter taşır. Yerinde keşif ve ölçümle başlayan sürecimizde, bahçenizi uygulama öncesinde 3D görselleştirme ile birebir görmenizi sağlıyoruz.\nSert zemin, ahşap deck, otomatik sulama, aydınlatma, su öğeleri ve bitkilendirme ekiplerimizi tek bir iş programında yöneterek sürprizsiz ve zamanında teslimat sunuyoruz.",
      tabs: [
        {
          id: "3d-projelendirme",
          label: "6 Adımlı 3D Modelleme",
          description:
            "Peyzaj projelerinizi gerçeğe dönüştürmeden önce net ve interaktif bir önizleme sunuyoruz. 6 aşamalı 3D tasarım sürecimizle tüm açıları, renkleri ve gece-gündüz aydınlatmasını önceden deneyimlersiniz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Tasarımın belirlenmesi ve arazi/yapı veri toplama",
            "Profesyonel 3D yazılımlarla dijital model oluşturma",
            "Bitki seçimi, renk, doku ve gerçekçi aydınlatma simülasyonu",
            "Farklı açılardan değiştirilebilir interaktif müşteri sunumu",
          ],
        },
        {
          id: "altyapi",
          label: "Altyapı & Zemin Hazırlığı",
          description:
            "Uzun ömürlü bir bahçenin temeli doğru altyapıdır. Drenaj, toprak ıslahı, elektrik ve sulama hatlarını görünmez biçimde zemine entegre ediyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Yağmur suyu drenaj hatları ve eğim düzenlemesi",
            "Otomatik sulama ve aydınlatma kablolama altyapısı",
            "Yabani ot temizliği ve bitkisel üst toprak serimi",
            "Sert zemin ve deck için sağlam karkas/alt temel hazırlığı",
          ],
        },
        {
          id: "uygulama",
          label: "Sert Zemin & Bitkilendirme",
          description:
            "Onaylanan 3D projeyi yürüyüş yolları, ahşap deck, su öğeleri, rulo çim ve seçkin fidanlık bitkileriyle birebir sahaya aktarıyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Reçine bağlı yollar, adım taşı ve havuz çevresi kaplama",
            "Thermowood deck platformları ve dış mekan yaşam alanları",
            "Anıt ağaç, çok yıllık bordür ve rulo çim uygulaması",
            "Gece peyzaj aydınlatma ve su öğesi montajı",
          ],
        },
        {
          id: "teslim",
          label: "Teslim & Bakım Desteği",
          description:
            "Tüm sulama zonlarını ve aydınlatma senaryolarını test ederek bahçenizi eksiksiz teslim ediyor, mevsimsel bakım rehberiyle yanınızda oluyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Sulama basınç ve zamanlayıcı programlama testleri",
            "Gece aydınlatma odak ve açı ayarları",
            "Bitkilere özel mevsimsel bakım ve gübreleme takvimi",
            "Uygulama sonrası teknik destek ve garanti",
          ],
        },
      ],
    },
    moreServices: {
      eyebrow: "PROJE KAPSAMI",
      title: "Her Ölçekte Yaşam Alanına\nÖzel Peyzaj Çözümleri",
      subtitle: "Anahtar teslim uygulama kapsamımız:",
      items: [
        {
          title: "Geniş Villa & Müstakil Bahçeler",
          description:
            "Geniş çim alanlar, yürüyüş parkurları, havuz çevresi ve anıt ağaçlarla prestijli villa bahçeleri tasarlıyoruz.",
        },
        {
          title: "Kompakt Şehir Bahçeleri",
          description:
            "İkiz ve sıra villalarda akıllı zonlama, deck platformu ve yeşil perdeleme ile maksimum kullanım alanı yaratıyoruz.",
        },
        {
          title: "Kış Bahçesi & Veranda Çevresi",
          description:
            "Cam cepheli yaşam alanlarını doğalistik çiçek bordürleri, ahşap teraslar ve süs havuzlarıyla bütünleştiriyoruz.",
        },
        {
          title: "Site & Ticari Alan Peyzajı",
          description:
            "Rezidans, otel ve kurumsal kampüsler için düşük bakım maliyetli, yüksek estetikli uzun ömürlü peyzaj projeleri üretiyoruz.",
        },
      ],
    },
    whyChoose: {
      eyebrow: "NEDEN ASAF PEYZAJ",
      title: "Tek Elden Koordinasyon,\nSıfır Sürpriz Teslimat",
      description:
        "Farklı taşeronlarla uğraşmadan; tasarım, fidanlık temini, sert zemin, sulama ve aydınlatmayı tek bir uzman ekiple yönetiyoruz.",
      bullets: [
        "Uygulama öncesi 3D modelleme ile net sonuç garantisi",
        "iklime uyumlu seçkin bitki kataloğumuzdan doğru bitki seçimi",
        "İklim ve don dayanımına (USDA) uygun mühendislik yaklaşımı",
        "Ankara merkezli, tüm Türkiye geneline anahtar teslim uygulama",
      ],
      image: "/images/services/hizmet-peyzaj-tasarim-2.jpg",
      imageAlt: "Modern şehir villasında anahtar teslim deck, adım taşı ve rulo çim uygulaması",
    },
    faqSection: {
      eyebrow: "SIKÇA SORULAN SORULAR",
      title: "Peyzaj Tasarımı\nHakkında Merak Edilenler",
      items: [
        {
          question: "3D peyzaj modelleme süreci nasıl işliyor?",
          answer:
            "Öncelikle arazinizde ücretsiz keşif ve ölçüm yapıyoruz. Mimari yapınız, güneş yönü ve kullanım alışkanlıklarınıza göre 3D modeli hazırlayıp onayınıza sunuyoruz. Revizyonlar tamamlandıktan sonra birebir bu projeye sadık kalarak sahada uygulamaya geçiyoruz.",
        },
        {
          question: "Anahtar teslim bir villa bahçesi ortalama ne kadar sürede tamamlanır?",
          answer:
            "Alanın metrekaresine ve yapısal kalemlerin (deck, süs havuzu, yürüyüş yolu vb.) yoğunluğuna bağlı olarak kompakt bahçeler 1–2 haftada, geniş ölçekli villa projeleri ise 3–6 haftada anahtar teslim tamamlanır.",
        },
        {
          question: "Sadece proje çizimi veya sadece uygulama hizmeti veriyor musunuz?",
          answer:
            "Evet. İsterseniz yalnızca 3D peyzaj projelendirme hizmeti alabilir, isterseniz tasarım + anahtar teslim uygulama paketimizle tüm süreci tek elden bize emanet edebilirsiniz.",
        },
        {
          question: "Ankara dışındaki şehirlerde de uygulama yapıyor musunuz?",
          answer:
            "Evet, merkezimiz Ankara olmakla birlikte Türkiye genelinde villa, rezidans ve ticari peyzaj projelerinde tasarım, bitki sevkiyatı ve anahtar teslim uygulama hizmeti veriyoruz.",
        },
        {
          question: "Peyzaj tasarımı ve uygulama maliyeti nasıl hesaplanır?",
          answer:
            "Maliyet; arazinin metrekaresi, zemin tesviye/drenaj ihtiyacı, seçilen sert zemin malzemeleri (deck, adım taşı, agrega yol), bitki boyları ve otomatik sulama/aydınlatma kapsamına göre belirlenir. Keşif sonrası tüm kalemleri tek tek gösteren şeffaf teklif sunuyoruz.",
        },
        {
          question: "Mevcut, eski bir bahçeyi tamamen yenileyebiliyor musunuz?",
          answer:
            "Evet. Eskimiş çim, taş ve sulama altyapısını sökerek, korunacak sağlıklı ağaçlarınızı koruma altına alıyor ve bahçenizi modern bir 3D tasarımla baştan aşağı yeniliyoruz.",
        },
        {
          question: "Uygulama bittikten sonra bakım ve garanti desteği veriyor musunuz?",
          answer:
            "Teslimat sırasında tüm sulama zonlarını ve aydınlatma hatlarını test ediyor, mevsime özel bakım takvimi paylaşıyoruz. Ayrıca kurduğumuz altyapı sistemleri ve bitkiler için teknik destek sunuyoruz.",
        },
      ],
      reviewsCard: sharedReviewsCard,
    },
    estimate: {
      eyebrow: "ÜCRETSİZ KEŞİF",
      title: "Bahçenizi Birlikte Tasarlayalım",
      leftNote: "Yerinde keşif ve 3D proje\nplanlaması için randevu alın",
      rightNote: "Şeffaf metraj ve bütçeyle\nhayalinizdeki bahçeye kavuşun.",
      image: "/images/services/services-main-estimate.jpg",
    },
  },

  {
    slug: "bitkilendirme-ve-anit-agac",
    shortTitle: "Bitkilendirme, Anıt Ağaç ve Çit Perdeleme",
    cardDescription:
      "Anıt zeytin, palmiye, Japon akçaağacı, ibreliler ve dört mevsim çiçekli çok yıllık bordürlerle iklime uyumlu, karakterli bitkisel peyzaj.",
    cardImage: "/images/services/hizmet-bitkilendirme-hero.jpg",
    seoTitle: "Bitkilendirme, Anıt Ağaç ve Çit Perdeleme — Asaf Peyzaj",
    seoDescription:
      "iklime uyumlu seçkin bitki kataloğumuzla anıt zeytin, palmiye, mavi ladin, çok yıllık çiçek bordürleri ve mahremiyet çiti uygulamaları.",
    hero: {
      eyebrow: "HİZMETLERİMİZ",
      title: "Bitkilendirme, Anıt Ağaç ve Çit Perdeleme",
      description:
        "iklime uyumlu seçkin bitki kataloğumuz ve iklim/toprak mühendisliğimizle, bahçenize ilk günden olgun, dengeli ve dört mevsim yaşayan bir yeşil doku kazandırıyoruz.",
      cta: { label: "Bitki & Teklif İste", href: "/#quote" },
      image: "/images/services/hizmet-bitkilendirme-hero.jpg",
      imageAlt: "Anıt zeytin ağacı ve top formlu çalılarla doğalistik villa bahçesi",
    },
    whatWeDo: {
      eyebrow: "NELER YAPIYORUZ",
      title: "İklime Uyumlu\nBotanik Tasarım & Dikim",
      description:
        "Doğru bitkiyi doğru noktaya dikmek, bahçenizin yıllar boyunca zahmetsizce gelişmesini sağlar. Don dayanımı, güneş-gölge ihtiyacı ve olgunlaşma boyutlarını hesaplayarak katmanlı bitkilendirme planları oluşturuyoruz.\nAnıt zeytinlerden mavi ladinlere, kırmızı yapraklı Japon akçaağaçlarından kokulu lavanta bordürlerine kadar tüm fidanları sağlıklı kök yapısıyla sahaya getirip profesyonelce dikiyoruz.",
      tabs: [
        {
          id: "anit-agac",
          label: "Anıt & Soliter Ağaçlar",
          description:
            "Bahçenizin odak noktasını belirleyen yaşlı zeytin, palmiye, Japon akçaağacı ve mavi ladinleri vinçli profesyonel dikim teknikleriyle konumlandırıyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Yaşlı anıt zeytin (Olea europaea) ve çift gövdeli palmiyeler",
            "Kırmızı yapraklı Japon akçaağacı (Acer palmatum) vurguları",
            "Mavi ladin (Picea pungens) ve seçkin konifer türleri",
            "Kök yastığı, drenaj çakılı ve rüzgar sabitleme uygulaması",
          ],
        },
        {
          id: "perennial",
          label: "Çok Yıllık Çiçek Bordürleri",
          description:
            "Her mevsim farklı renk ve doku sunan çok yıllık (perennial) çiçekler ve süs otlarıyla doğalistik bitki adaları kuruyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Lavanta, agapanthus, kelebek çalısı ve kokulu türler",
            "Pennisetum, Festuca ve Miscanthus gibi hareketli süs otları",
            "Yükseklik ve çiçeklenme takvimine göre katmanlı dizilim",
            "Ağaç kabuğu malç ve dolomit çakıl ile nem koruma",
          ],
        },
        {
          id: "cit-perdeleme",
          label: "Mahremiyet Çiti & Kemer",
          description:
            "Bahçe sınırlarında dört mevsim yeşil kalan yoğun çit bitkileri ve tırmanıcı bitkilerle kaplı canlı geçiş kemerleri oluşturuyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Mazı (Thuja), leylandi ve alev çalısı ile yoğun perdeleme",
            "Rüzgar ve gürültü kırıcı çok sıralı sınır bitkilendirmesi",
            "Tırmanıcı sarmaşık ve güllerle canlı bahçe kemeri (tak)",
            "Damlama sulama entegreli sağlıklı çit hattı",
          ],
        },
        {
          id: "topiary",
          label: "Topiary & Formlu Budama",
          description:
            "Modern mimari hatları destekleyen küre şimşir dizilimleri ve ponpon/bulut budamalı (niwaki) sanatsal ağaç formları uyguluyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Küre formlu şimşir, taflan ve ateş dikeni grupları",
            "Ponpon / bulut budamalı (niwaki & bonsai) odak ağaçlar",
            "Geometrik çim ve çakıl sınırlarıyla keskin form uyumu",
            "Form koruyucu periyodik budama programı",
          ],
        },
      ],
    },
    moreServices: {
      eyebrow: "BOTANİK ÇÖZÜMLERİMİZ",
      title: "Seçkin Bitki Kataloğuyla\nDört Mevsim Yaşayan Bahçeler",
      subtitle: "Bitkisel peyzaj alt hizmetlerimiz:",
      items: [
        {
          title: "Fidanlık & Bitki Temini",
          description:
            "Kendi botanik kataloğumuzdaki tüm ağaç, ibreli, çalı ve yer örtücü türlerini doğrudan sahaya temin ediyoruz.",
        },
        {
          title: "Toprak Islahı & Malçlama",
          description:
            "Bitki köklerinin hızla tutunması için organik gübre, torf ve dekoratif kırmızı ağaç kabuğu malç uyguluyoruz.",
        },
        {
          title: "Kurakçıl (Kserik) Peyzaj",
          description:
            "Düşük su tüketimli, sıcak ve dona dayanıklı türlerle bakım maliyetini düşüren sürdürülebilir bahçeler kuruyoruz.",
        },
        {
          title: "Mevsimsel Renk Yenileme",
          description:
            "İlkbahar ve sonbahar dönemlerinde çiçeklik ve saksı alanlarınızı mevsimine uygun taze bitkilerle yeniliyoruz.",
        },
      ],
    },
    whyChoose: {
      eyebrow: "NEDEN ASAF PEYZAJ",
      title: "Doğru Tür Seçimi,\nYüksek Tutunma Oranı",
      description:
        "Bölgenizin kış don değerlerine (USDA) ve güneşlenme süresine uygun olmayan hiçbir bitkiyi önermiyoruz.",
      bullets: [
        "İklime ve toprağa göre filtrelenebilir seçkin bitki kataloğu",
        "Saksılı (konteyner) ve sağlıklı kök yapılı 1. sınıf fidanlar",
        "Dört mevsim renk ve doku dengesini koruyan tasarım",
        "Dikim sonrası ilk sulama, gübreleme ve bakım yönlendirmesi",
      ],
      image: "/images/services/hizmet-bitkilendirme-2.jpg",
      imageAlt: "Çok yıllık çiçekler ve süs otlarıyla zenginleştirilmiş bahçe bordürü",
    },
    faqSection: {
      eyebrow: "SIKÇA SORULAN SORULAR",
      title: "Bitkilendirme\nHakkında Merak Edilenler",
      items: [
        {
          question: "Büyük boy anıt ağaçlar her mevsim dikilebilir mi?",
          answer:
            "Konteynerde (saksıda) yetişmiş anıt zeytin, ibreli ve süs ağaçları toprak donu olmadığı sürece yılın büyük bölümünde güvenle dikilebilir. Repikajlı (topraklı) büyük ağaçlar için ise en ideal dönem sonbahar–ilkbahar arasıdır.",
        },
        {
          question: "Mahremiyet için en hızlı kapanan çit bitkisi hangisidir?",
          answer:
            "İklim ve güneş durumuna göre Leylandi (Cupressocyparis leylandii), Batı Mazısı (Thuja occidentalis 'Smaragd') ve Alev Çalısı (Photinia) dört mevsim yeşil kalan ve en hızlı perdeleme sağlayan türlerdir.",
        },
        {
          question: "Ankara ve İç Anadolu soğuklarına dayanıklı palmiye veya zeytin yetişir mi?",
          answer:
            "Bölgenin mikroiklimine ve korunaklı konumuna göre -12°C / -15°C'ye dayanıklı özel türler (ör. Trachycarpus fortunei) seçiliyor ve kış koruma önlemleriyle destekleniyor. Her proje için iklime en uyumlu türleri öneriyoruz.",
        },
        {
          question: "Katalogdaki bitkileri önceden inceleyebilir miyim?",
          answer:
            "Evet! Web sitemizdeki Bitki Kataloğu bölümünden 600'den fazla türün güneş, su, boy ve don dayanım özelliklerini inceleyip beğendiklerinizi bizimle paylaşabilirsiniz.",
        },
        {
          question: "Bahçede dört mevsim yeşil kalan bitki kombinasyonu nasıl kurulur?",
          answer:
            "İbreliler (mavi ladin, mazı, ardıç) ve herdemyeşil çalılarla (şimşir, alev çalısı, taflan) iskeleti kurup aralarına mevsimsel renk veren çok yıllık çiçekler ve sonbahar renkli yapraklı ağaçlar ekleyerek yıl boyu canlı bir görünüm sağlıyoruz.",
        },
        {
          question: "Evcil hayvanlar ve çocuklar için zararsız bitkiler seçebiliyor musunuz?",
          answer:
            "Evet. Katalogumuzda toksik olmayan (evcil hayvan dostu) türler ayrı piktogramla işaretlidir; talebinize göre bahçenizin tamamını çocuk ve evcil hayvanlar için güvenli bitkilerle tasarlayabiliyoruz.",
        },
        {
          question: "Dikilen büyük ağaçların rüzgarda devrilmemesi için ne yapılıyor?",
          answer:
            "Büyük boy anıt ağaçlar ve ibreliler dikim sırasında üçlü ahşap destek kazığı veya yeraltı kök sabitleme (rootball anchoring) sistemiyle sabitlenerek kuvvetli rüzgarlara karşı güvenceye alınır.",
        },
      ],
      reviewsCard: sharedReviewsCard,
    },
    estimate: {
      eyebrow: "ÜCRETSİZ KEŞİF",
      title: "Bahçenize En Uygun Bitkileri Seçelim",
      leftNote: "Toprak ve iklim analiziyle\nuzun ömürlü bitki listesi",
      rightNote: "İlk günden olgun ve göz alıcı\nbir bahçe dokusuna kavuşun.",
      image: "/images/services/hizmet-bitkilendirme-3.jpg",
    },
  },

  {
    slug: "rulo-cim-uygulamasi",
    shortTitle: "Çim Ekimi ve Hazır Rulo Çim Uygulaması",
    cardDescription:
      "Doğru zemin tesviyesi, tohumlama çim ekimi, 1. sınıf hazır rulo çim serimi ve keskin kenar sınırlamasıyla dört mevsim canlı yeşil alanlar.",
    cardImage: "/images/services/hizmet-rulo-cim-hero.jpg",
    seoTitle: "Çim Ekimi ve Hazır Rulo Çim Uygulaması — ASAF Peyzaj",
    seoDescription:
      "Ankara Çankaya merkezli ASAF Peyzaj: tohumlama çim ekimi, 1. sınıf hazır rulo çim temini, zemin tesviyesi ve alüminyum çim sınırlayıcı (edging).",
    hero: {
      eyebrow: "HİZMETLERİMİZ",
      title: "Çim Ekimi ve Hazır Rulo Çim Uygulaması",
      description:
        "Peyzajın yeşil ve canlı yüzünü oluşturan çim ekimi (tohumlama) ve 1. sınıf hazır rulo çim uygulamalarıyla, Ankara ve İç Anadolu iklimine dayanıklı sık dokulu bahçeler kuruyoruz.",
      cta: { label: "Metrekare Fiyatı Al", href: "/#quote" },
      image: "/images/services/hizmet-rulo-cim-hero.jpg",
      imageAlt: "Güneşli modern villa bahçesinde yeni serilmiş yoğun yeşil rulo çim",
    },
    whatWeDo: {
      eyebrow: "NELER YAPIYORUZ",
      title: "Tek Günde Yemyeşil,\nPürüzsüz Çim Alanlar",
      description:
        "Hazır rulo çimin yıllarca canlı ve dalgasız kalması, serim öncesi zemin hazırlığına bağlıdır. Mevcut toprağı analiz edip yabani otlardan arındırıyor, mil-torf karışımlı verimli üst tabaka ile ince tesviye yapıyoruz.\nTaze kesilmiş rulo çimleri aynı gün sahaya ulaştırıp derzsiz biçimde seriyor, silindirleme ve ilk can suyu ile köklenme sürecini güvenle başlatıyoruz.",
      tabs: [
        {
          id: "tesviye",
          label: "Zemin Tesviyesi & Toprak",
          description:
            "Çim altında su göllenmesini önleyen doğru eğim ve köklerin hızla tutunacağı geçirgen, besin değeri yüksek üst toprak hazırlığı yapıyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Yabani ot, taş ve inşaat atıklarının tamamen temizlenmesi",
            "Elenmiş bahçe toprağı, dere mili ve organik gübre karışımı",
            "Lazer ve mastar ile pürüzsüz ince tesviye",
            "Kök geliştirici (starter) taban gübresi uygulaması",
          ],
        },
        {
          id: "sinirlama",
          label: "Çim Sınırlama (Edging)",
          description:
            "Çim alanların çakıl, malç veya yürüyüş yollarına karışmasını engelleyen alüminyum ve çelik sınırlayıcılarla mimari netlik sağlıyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Keskin düz veya organik kıvrımlı metal çim ayırıcı montajı",
            "Çim biçme makinesi tekerleğine uygun kot hizalaması",
            "Siyah/beyaz çakıl ve ağaç kabuğu bantlarıyla temiz geçiş",
            "Uzun yıllar paslanmayan ve formunu koruyan profil seçimi",
          ],
        },
        {
          id: "serim",
          label: "Rulo Çim Serimi & Silindir",
          description:
            "Üretim çiftliğinden taze kesilerek gelen 1. sınıf rulo çimleri şaşırtmalı (tuğla örgü) teknikle boşluksuz seriyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Güneş ve yarı gölge alanlara özel 4'lü/5'li çim karışımı",
            "Aralıksız, sıkı ve şaşırtmalı rulo döşeme tekniği",
            "Ağır silindir ile toprağa tam kök teması sağlama",
            "Kenar ve bitki adası etraflarında hassas kesim",
          ],
        },
        {
          id: "bakim",
          label: "İlk Biçim & Bakım Rehberi",
          description:
            "Serim sonrası ilk 15 gün kritik köklenme dönemidir. Sulama sıklığı, ilk biçim zamanı ve mevsimsel gübreleme planını sizinle paylaşıyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Köklenme dönemine özel günlük sulama programı",
            "10–14. günde ideal yükseklikte ilk çim biçimi",
            "Mevsimsel yavaş salınımlı çim gübrelemesi",
            "Mevcut yıpranmış çim alanlarda ara ekim ve yenileme",
          ],
        },
      ],
    },
    moreServices: {
      eyebrow: "ÇİM ÇÖZÜMLERİMİZ",
      title: "Dayanıklı, Sık Dokulu ve\nUzun Ömürlü Yeşil Alanlar",
      subtitle: "Çim uygulama ve yenileme hizmetlerimiz:",
      items: [
        {
          title: "Villa & Bahçe Rulo Çimi",
          description:
            "Çocukların ve evcil hayvanların güvenle oynayabileceği, basılmaya dayanıklı yumuşak dokulu villa çimleri.",
        },
        {
          title: "Tohumlama Çim Ekimi",
          description:
            "Büyük bahçeler, parklar ve geniş yeşil alanlar için iklime uygun seçkin tohum karışımlarıyla ekonomik ve doğal çim ekimi.",
        },
        {
          title: "Gölge Alan Çim Çözümleri",
          description:
            "Ağaç altı ve bina gölgesinde kalan bölgeler için yüksek gölge toleransına sahip özel karışım rulo çimler.",
        },
        {
          title: "Mevcut Çim Rehabilitasyonu",
          description:
            "Sararan, seyrekleşen veya yabani ot basan çim alanları havalandırma, kumlama ve rulo yamayla yeniliyoruz.",
        },
      ],
    },
    whyChoose: {
      eyebrow: "NEDEN ASAF PEYZAJ",
      title: "Taze Kesim, Kusursuz\nZemin ve Temiz İşçilik",
      description:
        "Rulo çim bekletilmez; sabah tarladan kesilen taze çimleri aynı gün hazırlanmış zemininize seriyoruz.",
      bullets: [
        "Yabani otsuz, sık kök dokulu 1. sınıf sertifikalı rulo çim",
        "Dalgasız ve su biriktirmeyen hassas zemin tesviyesi",
        "Otomatik sulama sistemiyle tam uyumlu uygulama",
        "Serim sonrası temiz şantiye teslimi ve bakım rehberi",
      ],
      image: "/images/services/hizmet-rulo-cim-2.jpg",
      imageAlt: "Keskin metal sınırlayıcı, siyah çakıl ve rulo çim geçiş detayı",
    },
    faqSection: {
      eyebrow: "SIKÇA SORULAN SORULAR",
      title: "Hazır Rulo Çim\nHakkında Merak Edilenler",
      items: [
        {
          question: "Hazır rulo çim hangi aylarda serilebilir?",
          answer:
            "Toprağın donmadığı ve aşırı sıcak dalgasının olmadığı dönemlerde, yani Mart ayından Kasım sonuna kadar güvenle rulo çim uygulaması yapılabilir. Yaz sıcağında sulama sıklığı artırılarak sorunsuz tutunma sağlanır.",
        },
        {
          question: "Rulo çim serildikten kaç gün sonra üzerine basılabilir?",
          answer:
            "İlk 10–14 gün köklerin alt toprağa tamamen tutunması için yoğun kullanımdan kaçınılması önerilir. İlk biçimden (yaklaşık 2 hafta) sonra bahçenizi normal şekilde kullanabilirsiniz.",
        },
        {
          question: "Otomatik sulama olmadan rulo çim sağlıklı kalır mı?",
          answer:
            "Düzenli ve homojen elle sulama ile bakılabilir ancak özellikle yaz aylarında her noktaya eşit su verilmesi zordur. Uzun ömürlü ve ekonomik kullanım için otomatik sulama ile birlikte uygulanmasını öneriyoruz.",
        },
        {
          question: "Rulo çim fiyatı metrekareye göre nasıl belirlenir?",
          answer:
            "Metrekare büyüklüğü, mevcut zeminin tesviye ve toprak ihtiyacı, nakliye mesafesi ve kenar sınırlayıcı (edging) talebine göre keşif sonrası net fiyat çıkarılır.",
        },
        {
          question: "Gölgeli bahçelerde rulo çim sararır mı?",
          answer:
            "Standart güneş çimi yoğun gölgede zayıflar; bu nedenle ağaç altı ve bina gölgesinde kalan alanlarda gölge toleransı yüksek özel karışım rulo çim türlerini kullanarak canlılığı koruyoruz.",
        },
        {
          question: "Çim kenarlarına alüminyum sınırlayıcı (edging) takmak şart mı?",
          answer:
            "Zorunlu değildir ancak çim köklerinin çakıl ve çiçek adalarına taşmasını engellemek, biçim sırasında keskin hatları korumak için en temiz ve uzun ömürlü çözümdür.",
        },
        {
          question: "Tohumlama çim ekimi ile rulo çim arasında ne fark vardır?",
          answer:
            "Rulo çim aynı gün yemyeşil ve yabani otsuz sonuç verir. Tohumlama çim ekimi ise özellikle 1.000 m² üzeri geniş alanlarda daha ekonomiktir ve 6–8 haftada tam yoğunluğa ulaşır.",
        },
      ],
      reviewsCard: sharedReviewsCard,
    },
    estimate: {
      eyebrow: "ÜCRETSİZ KEŞİF",
      title: "Bahçenizi Tek Günde Yeşillendirelim",
      leftNote: "Metrekare ölçümü ve zemin\nkontrolü için hemen ulaşın",
      rightNote: "Taze kesim 1. sınıf rulo çimle\nkusursuz yeşil alanlar.",
      image: "/images/services/hizmet-rulo-cim-hero.jpg",
    },
  },

  {
    slug: "yuruyus-yollari-ve-sert-zemin",
    shortTitle: "Sert Zemin, Yürüyüş Yolları ve Adım Taşı",
    cardDescription:
      "Reçine bağlı kıvrımlı yürüyüş yolları, antrasit adım taşları ve siyah/beyaz dolomit çakıl drenaj bantlarıyla uzun ömürlü bahçe sirkülasyonu.",
    cardImage: "/images/services/hizmet-sert-zemin-hero.jpg",
    seoTitle: "Sert Zemin, Yürüyüş Yolları ve Adım Taşı — Asaf Peyzaj",
    seoDescription:
      "Reçine bağlı (resin-bound) doğal agrega yürüyüş yolları, bazalt adım taşları, dolomit çakıl drenaj bantları ve havuz çevresi taş kaplama.",
    hero: {
      eyebrow: "HİZMETLERİMİZ",
      title: "Sert Zemin, Yürüyüş Yolları ve Adım Taşı",
      description:
        "Yağmur suyunu geçiren organik kıvrımlı agrega yollardan modern antrasit adım taşlarına kadar, bahçenizin her köşesini estetik ve konforla birbirine bağlıyoruz.",
      cta: { label: "Keşif & Teklif Al", href: "/#quote" },
      image: "/images/services/hizmet-sert-zemin-hero.jpg",
      imageAlt: "Siyah bazalt çakıl yatağı içinde geniş antrasit adım taşı yürüyüş yolu",
    },
    whatWeDo: {
      eyebrow: "NELER YAPIYORUZ",
      title: "Estetik, Kaymaz ve\nDört Mevsim Dayanıklı Yollar",
      description:
        "Doğru kurgulanmış sert zeminler bahçenizin mimari iskeletini oluşturur. Kışın çamurlanmayan, yazın aşırı ısınmayan ve yağmur suyunu güvenle drene eden malzemeler seçiyoruz.\nKrem ve terakota tonlarındaki reçine bağlı yürüyüş yollarından, siyah veya beyaz dolomit çakıl içine yerleştirilmiş modern adım taşlarına kadar her detayı milimetrik işçilikle uyguluyoruz.",
      tabs: [
        {
          id: "recine-yol",
          label: "Reçine Bağlı Agrega Yollar",
          description:
            "Doğal çakıl agregalarının UV dayanımlı reçineyle bağlandığı, derzsiz, su geçirimli ve organik kıvrımlı yürüyüş parkurları oluşturuyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Krem, bej, gri ve terakota (kiremit) doğal taş renk seçenekleri",
            "Su geçirimli yapı sayesinde göllenme ve buzlanmayı önler",
            "İki kenarda beyaz/siyah dolomit çakıl bordür bantları",
            "Çökme yapmayan sıkıştırılmış alt temel hazırlığı",
          ],
        },
        {
          id: "adim-tasi",
          label: "Adım Taşı (Stepping Stone)",
          description:
            "Çim veya dekoratif çakıl yatağı içinde ergonomik adım aralığıyla yerleştirilen geniş format bazalt ve porselen adım taşları döşüyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Antrasit bazalt, traverten ve 2 cm dış mekan porselen plakalar",
            "Doğal yürüyüş ritmine uygun (60–65 cm) adım aralığı",
            "Siyah bazalt veya beyaz dolomit çakıl yataklama",
            "Alt katmanda yabani ot önleyici jeotekstil keçe serimi",
          ],
        },
        {
          id: "cakil-drenaj",
          label: "Dekoratif Çakıl & Drenaj",
          description:
            "Havuz kenarları, bina dipleri ve bitki bordürlerinde hem estetik kontrast hem de hızlı su tahliyesi sağlayan çakıl bantları kuruyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Yıkanmış siyah bazalt, beyaz dolomit ve dere çakılı",
            "Alüminyum/çelik bordür profilleriyle keskin hat ayırımı",
            "Havuz sıçrama suyunu emen kenar drenaj kanalları",
            "Yabani ot bariyeri ile sıfır bakım gerektiren temiz görünüm",
          ],
        },
        {
          id: "havuz-teras",
          label: "Taş, Beton & Karo Kaplama",
          description:
            "Modern ve endüstriyel estetikten doğal taş dokusuna kadar; otopark, yaya yolu, teras ve havuz kenarlarında kaymaz taş, beton ve seramik/mozaik karo döşeme uyguluyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Doğal taş döşeme ve R11 kaymaz dış mekan porselen kaplama",
            "Otopark ve yürüyüş yolları için modern beton & taş kaplama",
            "Havuz kenarları için renkli seramik ve mozaik karo döşeme",
            "Don ve ısı farkına dayanıklı alt temel ve yüzey suyu tahliyesi",
          ],
        },
      ],
    },
    moreServices: {
      eyebrow: "SERT ZEMİN ÇÖZÜMLERİ",
      title: "Bahçenizin Mimari Çizgilerini\nÖne Çıkaran Uygulamalar",
      subtitle: "Yapısal peyzaj alt kalemlerimiz:",
      items: [
        {
          title: "Terakota & Krem Agrega Yollar",
          description:
            "Geniş bahçelerde doğayla bütünleşen, kıvrımlı ve kesintisiz yürüyüş parkurları.",
        },
        {
          title: "Bazalt & Doğal Taş Döşeme",
          description:
            "Giriş yolları, otopark ve veranda çevrelerinde yüksek yük dayanımlı doğal taş kaplamalar.",
        },
        {
          title: "Bordür & Kot Sınırlama",
          description:
            "Çim, yol ve bitki adaları arasında temiz geçiş sağlayan metal, bazalt veya beton bordürler.",
        },
        {
          title: "Bahçe Heykeli & Taş Objeler",
          description:
            "Yol akslarını ve yeşil alanları zenginleştiren modern doğal taş heykel ve odak objeleri.",
        },
      ],
    },
    whyChoose: {
      eyebrow: "NEDEN ASAF PEYZAJ",
      title: "Alt Temelden Yüzeye\nUzun Ömürlü İşçilik",
      description:
        "Sert zeminlerde çatlama ve çökmeyi önleyen en kritik aşama görünmeyen alt temel ve drenaj katmanıdır.",
      bullets: [
        "Sıkıştırılmış stabilize alt temel ve jeotekstil keçe standardı",
        "Don, yağmur ve UV ışınlarına dayanıklı 1. sınıf dış mekan taşları",
        "Yeşil alan ve aydınlatma hatlarıyla eşzamanlı entegrasyon",
        "Keskin kenar detayları ve temiz şantiye teslimi",
      ],
      image: "/images/services/hizmet-sert-zemin-2.jpg",
      imageAlt: "Terakota rengi kıvrımlı yürüyüş yolu ve beyaz dolomit çakıl bordürü",
    },
    faqSection: {
      eyebrow: "SIKÇA SORULAN SORULAR",
      title: "Yürüyüş Yolları ve Sert Zemin\nHakkında Merak Edilenler",
      items: [
        {
          question: "Reçine bağlı (resin-bound) yürüyüş yolları kışın don ve karda çatlar mı?",
          answer:
            "Hayır. Doğru sıkıştırılmış alt temel üzerine uygulanan UV dayanımlı poliüretan reçine ve doğal agrega karışımı esnek ve su geçirimli olduğu için donma-çözülme döngülerine yüksek direnç gösterir.",
        },
        {
          question: "Dekoratif çakıl alanların altından yabani ot çıkar mı?",
          answer:
            "Tüm çakıl ve adım taşı yataklarının altına yüksek yoğunluklu jeotekstil yabani ot bariyeri seriyoruz. Bu sayede alttan ot çıkışı engellenir ve çakıllar toprağa batmaz.",
        },
        {
          question: "Adım taşları zamanla oynar veya eğilir mi?",
          answer:
            "Taşları doğrudan toprağa değil, tesviye edilmiş mıcır/harç yatağına oturtarak sabitliyoruz. Bu nedenle basıldığında oynama, çökme veya eğilme yapmaz.",
        },
        {
          question: "Yürüyüş yolu yaparken elektrik ve sulama borularını alttan geçirebilir miyiz?",
          answer:
            "Evet. Sert zemin dökümü öncesinde tüm sulama geçiş kılıflarını ve aydınlatma kablolarını yol altından koruma borularıyla geçirerek ileride kırım yapılmasını önlüyoruz.",
        },
        {
          question: "Havuz kenarı taş kaplamada kayma riski nasıl önlenir?",
          answer:
            "Yüzme havuzu ve ıslak teras çevrelerinde mutlaka R11 kaymazlık sınıfına sahip doğal taş veya 2 cm dış mekan porselen plakalar kullanıyor, su birikmesini önleyen eğim veriyoruz.",
        },
        {
          question: "Bahçe yürüyüş yollarında renk ve desen seçeneği var mı?",
          answer:
            "Evet. Reçine bağlı yollarda krem, bej, gri ve terakota tonları; adım taşlarında antrasit bazalt, traverten ve porselen; çakıl bantlarında ise siyah bazalt ve beyaz dolomit seçenekleri sunuyoruz.",
        },
        {
          question: "Araç girişi ve otopark alanı için hangi sert zemin uygundur?",
          answer:
            "Araç yükü taşıyacak otopark ve giriş yollarında yüksek mukavemetli beton alt temel üzerine kalın doğal taş, bazalt küp taş veya özel dış mekan beton/taş kaplama uyguluyoruz.",
        },
      ],
      reviewsCard: sharedReviewsCard,
    },
    estimate: {
      eyebrow: "ÜCRETSİZ KEŞİF",
      title: "Bahçenize Estetik Yollar Kuralım",
      leftNote: "Renk, taş ve malzeme\nnumuneleriyle yerinde keşif",
      rightNote: "Dört mevsim çamursuz ve şık\nbir bahçe sirkülasyonu.",
      image: "/images/services/hizmet-sert-zemin-3.jpg",
    },
  },

  {
    slug: "ahsap-deck-ve-yasam-alanlari",
    shortTitle: "Ahşap Deck, Teras ve Dış Mekan Yaşam Alanları",
    cardDescription:
      "Suya ve güneşe dayanıklı thermowood/kompozit ahşap deck platformları, LED alt aydınlatmalı teraslar ve bahçe oturma köşeleri.",
    cardImage: "/images/services/hizmet-ahsap-deck-hero.jpg",
    seoTitle: "Ahşap Deck, Teras ve Dış Mekan Yaşam Alanları — Asaf Peyzaj",
    seoDescription:
      "Thermowood ve kompozit ahşap deck teras kaplama, LED aydınlatmalı bahçe oturma platformları, kış bahçesi terasları ve pergola çözümleri.",
    hero: {
      eyebrow: "HİZMETLERİMİZ",
      title: "Ahşap Deck, Teras ve Dış Mekan Yaşam Alanları",
      description:
        "Doğal ahşabın sıcaklığını dış mekan dayanıklılığıyla birleştirerek bahçenizde dört mevsim keyifle vakit geçireceğiniz yükseltilmiş deck platformları ve oturma alanları kuruyoruz.",
      cta: { label: "Deck Teklifi Al", href: "/#quote" },
      image: "/images/services/hizmet-ahsap-deck-hero.jpg",
      imageAlt: "Altı gizli LED aydınlatmalı ahşap deck platformu ve bahçe salıncağı",
    },
    whatWeDo: {
      eyebrow: "NELER YAPIYORUZ",
      title: "Bahçenizde Sıcak ve\nKonforlu Yaşam Alanları",
      description:
        "Ahşap deck platformları, bahçenizi yalnızca izlenen bir yeşil alandan çıkarıp her gün kullanılan açık hava salonuna dönüştürür. Çıplak ayakla yürünebilen pürüzsüz yüzeyler ve gizli klipsli montaj teknikleri kullanıyoruz.\nKış bahçesi önü teraslardan kompakt şehir villalarındaki LED ışıklı dinlenme köşelerine kadar her projeye özel karkas ve malzeme mühendisliği sunuyoruz.",
      tabs: [
        {
          id: "thermowood",
          label: "Thermowood & Ahşap Deck",
          description:
            "Isıl işlemle suya, çürümeye ve böceklenmeye karşı güçlendirilmiş doğal thermowood ve egzotik (iroko, teak) deck uygulamaları yapıyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Paslanmaz çelik gizli klipsli, vidasız pürüzsüz yüzey",
            "Galvaniz veya emprenyeli yüksek mukavemetli karkas altyapı",
            "Suya, kara ve yoğun güneşe dayanıklı dış mekan yağ koruması",
            "Kıymıklanma yapmayan, çıplak ayak dostu zımparalı bitiş",
          ],
        },
        {
          id: "led-deck",
          label: "LED Işıklı Deck Platformu",
          description:
            "Yükseltilmiş deck kenarlarının altına gömülen IP67 su geçirmez sıcak lineer LED şeritlerle platforma havada süzülen modern bir görünüm kazandırıyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Alüminyum difüzör profilli kesintisiz sıcak gün ışığı LED",
            "Gece yürüyüş güvenliği sağlayan basamak ve kenar vurgusu",
            "Çim ve adım taşı kotuyla milimetrik hizalama",
            "Düşük voltajlı, yağmur ve sulamaya tam korumalı sistem",
          ],
        },
        {
          id: "kompozit",
          label: "Kompozit (WPC) Deck",
          description:
            "Yağlama ve periyodik bakım gerektirmeyen, ahşap dokulu yeni nesil WPC kompozit deck sistemleriyle uzun ömürlü teraslar kuruyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Sıfır boya ve yağ bakımı gerektiren UV korumalı yüzey",
            "Havuz kenarları için yüksek kaymazlık ve leke direnci",
            "Farklı ahşap tonlarında renk ve doku alternatifleri",
            "Çatlama, eğilme ve küflenmeye karşı yüksek direnç",
          ],
        },
        {
          id: "yasam-alani",
          label: "Kış Bahçesi & Pergola Çevresi",
          description:
            "Kış bahçesi, veranda, pergola, ateş çukuru ve salıncak/oturma köşelerini tek bir akıcı dış mekan kurgusunda birleştiriyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Kış bahçesi ve veranda önü kesintisiz teras geçişleri",
            "Oturma grubu, salıncak ve barbekü/fırın alanı planlaması",
            "Canlı bitki kemeri (tak) ve mahremiyet çitiyle çevreleme",
            "Dört mevsim kullanıma uygun gölgelendirme entegrasyonu",
          ],
        },
      ],
    },
    moreServices: {
      eyebrow: "DIŞ MEKAN YAPILARI",
      title: "Doğal Ahşabın Zarafetiyle\nTamamlanan Bahçe Köşeleri",
      subtitle: "Ahşap ve yaşam alanı çözümlerimiz:",
      items: [
        {
          title: "Yükseltilmiş Oturma Platformları",
          description:
            "Çim alan içinde kuru, temiz ve şık bir dinlenme adası oluşturan özel ölçü deck platformları.",
        },
        {
          title: "Havuz Kenarı Ahşap Deck",
          description:
            "Güneşlenme ve şezlong alanları için sıcak dokulu, suya tam dayanıklı havuz çevresi deckleri.",
        },
        {
          title: "Ahşap Pergola & Bahçe Kemeri",
          description:
            "Gölge alan oluşturan modern pergolalar ve tırmanıcı bitkilerle kaplanan bahçe geçiş kemerleri.",
        },
        {
          title: "Deck Yenileme & Yağ Bakımı",
          description:
            "Mevcut ahşap decklerin zımparalanması, renk canlandırma ve yıllık koruyucu yağ bakım hizmeti.",
        },
      ],
    },
    whyChoose: {
      eyebrow: "NEDEN ASAF PEYZAJ",
      title: "Sağlam Karkas, Gizli Montaj\nve Kusursuz Bitiş",
      description:
        "Deck uygulamalarında uzun ömrü belirleyen şey yalnızca üst tahta değil, hava sirkülasyonu sağlayan doğru alt karkas ve su tahliyesidir.",
      bullets: [
        "Su tutmayan ve çürümeyen profesyonel alt karkas mühendisliği",
        "Gizli klips sistemiyle dışarıdan vida görünmeyen estetik yüzey",
        "LED aydınlatma ve peyzaj sınırlarıyla eşzamanlı tasarım",
        "1. sınıf fırınlanmış thermowood, iroko veya WPC seçenekleri",
      ],
      image: "/images/services/hizmet-ahsap-deck-2.jpg",
      imageAlt: "Akşam ışığında ahşap deck teras, gizli LED ve yeşil çit görünümü",
    },
    faqSection: {
      eyebrow: "SIKÇA SORULAN SORULAR",
      title: "Ahşap Deck ve Teras\nHakkında Merak Edilenler",
      items: [
        {
          question: "Thermowood mu yoksa kompozit (WPC) deck mi tercih etmeliyim?",
          answer:
            "Gerçek ahşabın doğal sıcaklığını ve dokusunu isteyenler için Thermowood (veya İroko) idealdir; yılda bir kez koruyucu yağ ile ilk günkü rengini korur. Hiç bakım/yağlama istemeyenler için ise UV korumalı WPC kompozit deck öneriyoruz.",
        },
        {
          question: "Ahşap deck doğrudan toprak veya çim üzerine kurulabilir mi?",
          answer:
            "Doğrudan toprağa temas ettirilmez. Önce zemin tesviyesi, jeotekstil keçe ve beton ayaklar/kaideler üzerine hava alan karkas kurulur; böylece ahşap nemden korunur ve onlarca yıl dayanır.",
        },
        {
          question: "Deck altı LED aydınlatma yağmurda veya sulamada arıza yapar mı?",
          answer:
            "Hayır. Dış mekan projelerimizde IP67/IP68 tam su geçirmez silikon kaplı LED şeritler, alüminyum soğutucu profiller ve 12V/24V güvenli düşük voltajlı trafolar kullanıyoruz.",
        },
        {
          question: "Mevcut beton terasımızın üzerine ahşap deck kaplanabilir mi?",
          answer:
            "Evet. Mevcut beton veya seramik zemin üzerine kot yüksekliğine uygun ince karkas profilleriyle kırım yapmadan ahşap deck kaplama uygulanabilir.",
        },
        {
          question: "Ahşap deck yazın güneş altında çok ısınır mı?",
          answer:
            "Doğal Thermowood ve açık tonlu ahşap deckler seramik veya koyu taşa kıyasla çok daha az ısınır ve yaz aylarında çıplak ayakla konforlu yürüyüş sunar.",
        },
        {
          question: "Deck platformunun kurulumu ne kadar sürer?",
          answer:
            "Ortalama 20–40 m²'lik bir villa oturma platformu, alt karkas, gizli klipsli deck montajı ve kenar altı LED aydınlatma dahil 2 ila 4 iş gününde tamamlanır.",
        },
        {
          question: "Ahşap deckin yıllık bakımı zor mudur?",
          answer:
            "Hayır. Yılda bir kez ilkbaharda suyla yıkanıp fırça/rulo ile UV korumalı dış mekan deck yağı sürülmesi ahşabın rengini ve ömrünü yıllarca korur; WPC kompozitte yağ bakımı hiç gerekmez.",
        },
      ],
      reviewsCard: sharedReviewsCard,
    },
    estimate: {
      eyebrow: "ÜCRETSİZ KEŞİF",
      title: "Bahçenize Özel Deck Tasarlayalım",
      leftNote: "Thermowood ve kompozit\nnumunelerle yerinde ölçüm",
      rightNote: "LED ışıklı, dört mevsim keyifli\nbir teras yaşam alanı.",
      image: "/images/services/hizmet-ahsap-deck-hero.jpg",
    },
  },

  {
    slug: "peyzaj-aydinlatma",
    shortTitle: "Peyzaj Aydınlatma Tasarımı ve Uygulaması",
    cardDescription:
      "Ağaç uplight spotları, deck ve sınır gizli lineer LED şeritleri, küre armatürler ve bollard yol lambalarıyla bahçenize gece de hayat veren aydınlatma.",
    cardImage: "/images/services/hizmet-aydinlatma-hero.jpg",
    seoTitle: "Peyzaj Aydınlatma Tasarımı ve Uygulaması — Asaf Peyzaj",
    seoDescription:
      "Bahçe aydınlatma tasarımı, ağaç uplight spotları, deck altı gizli lineer LED, bollard yol armatürleri ve akıllı zamanlayıcılı sistemler.",
    hero: {
      eyebrow: "HİZMETLERİMİZ",
      title: "Peyzaj Aydınlatma Tasarımı ve Uygulaması",
      description:
        "Doğru ışık açısı ve sıcak renk tonlarıyla bahçenizin mimari hatlarını, anıt ağaçlarını ve yürüyüş yollarını gece saatlerinde büyüleyici bir atmosfere kavuşturuyoruz.",
      cta: { label: "Aydınlatma Teklifi Al", href: "/#quote" },
      image: "/images/services/hizmet-aydinlatma-hero.jpg",
      imageAlt: "Gece palmiye uplight, küre armatür ve gizli lineer LED sınır aydınlatması",
    },
    whatWeDo: {
      eyebrow: "NELER YAPIYORUZ",
      title: "Gündüz Kadar Etkileyici\nGece Bahçe Atmosferi",
      description:
        "Peyzaj aydınlatması yalnızca karanlığı gidermek değil, bahçenize derinlik, dramatik vurgu ve güvenlik kazandırmaktır. Göz kamaştırmayan (anti-glare) sıcak 2700K–3000K ışık senaryoları tasarlıyoruz.\nTüm kablolamaları toprak altı korumalı spiral borularla görünmez biçimde döşüyor, yağmur ve otomatik sulamaya tam dayanıklı IP65–IP68 armatürler kullanıyoruz.",
      tabs: [
        {
          id: "uplight",
          label: "Ağaç & Çit Uplight Spotları",
          description:
            "Palmiye, zeytin, mavi ladin ve mahremiyet çitlerini aşağıdan yukarıya sıcak ışıkla vurgulayarak bahçeye üç boyutlu derinlik kazandırıyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Dar ve geniş açılı IP67 kazıklı / gömme LED spotlar",
            "Göz almayan siperlikli (bal peteği) optik tasarım",
            "Anıt ağaç gövde ve taç yapısına özel açı ayarı",
            "Çit dipleri boyunca ritmik dikey ışık katmanı",
          ],
        },
        {
          id: "lineer-led",
          label: "Gizli Lineer LED Hatları",
          description:
            "Ahşap deck altları, çim-çakıl sınırları, basamaklar ve duvar nişlerinde kesintisiz modern ışık çizgileri oluşturuyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Deck ve basamak altlarında havada süzülen ışık efekti",
            "Çim ve siyah çakıl sınırında keskin geometrik LED hattı",
            "Alüminyum profil içinde homojen, noktasız ışık yayılımı",
            "IP67/IP68 tam su geçirmez dış mekan silikon kaplama",
          ],
        },
        {
          id: "bollard-glop",
          label: "Bollard & Küre Armatürler",
          description:
            "Yürüyüş yollarında güvenli görüş sağlayan modern siyah bollard direkler ve yumuşak ambiyans sunan dekoratif küre (glop) lambalar uyguluyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Kıvrımlı yürüyüş yolları boyunca modern antrasit bollardlar",
            "Bitki adaları içinde dekoratif beyaz küre (glop) armatürler",
            "Korozyona ve darbelere dayanıklı elektrostatik boyalı gövde",
            "Yol yüzeyini aydınlatıp gökyüzüne ışık kirliliği yapmayan tasarım",
          ],
        },
        {
          id: "otomasyon",
          label: "Akıllı Kontrol & Güvenlik",
          description:
            "Gün batımında otomatik yanan, telefonunuzdan kontrol edilebilen ve kaçak akım korumalı güvenli elektrik panoları kuruyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Astronomik zaman rölesi ve fotosel (alacakaranlık) kontrolü",
            "Wi-Fi akıllı anahtar ile mobil uygulama üzerinden açma-kapama",
            "Bölgesel (yol / ağaç / deck) ayrı senaryo gruplaması",
            "Kaçak akım röleli ve düşük voltajlı (12V/24V) yüksek güvenlik",
          ],
        },
      ],
    },
    moreServices: {
      eyebrow: "AYDINLATMA ÇÖZÜMLERİMİZ",
      title: "Güvenli, Tasarruflu ve\nMimari Işık Senaryoları",
      subtitle: "Bahçe aydınlatma uygulama kalemlerimiz:",
      items: [
        {
          title: "Bitki & Heykel Vurgu Işıkları",
          description:
            "Anıt ağaçlar, palmiyeler ve bahçe heykellerini gece odak noktasına dönüştüren spot çözümleri.",
        },
        {
          title: "Yürüyüş Yolu & Adım Taşı Işığı",
          description:
            "Gece yürüyüşlerini güvenli ve keyifli kılan bollard, duvar yıkama ve adım kenarı aydınlatmaları.",
        },
        {
          title: "Su Altı & Süs Havuzu Işığı",
          description:
            "Süs havuzları ve doğal taş su çanakları için IP68 sertifikalı su altı LED armatürleri.",
        },
        {
          title: "Mevcut Bahçeye Sonradan Kurulum",
          description:
            "Mevcut çiminize ve bitkilerinize zarar vermeden ince kanal tekniğiyle sıfırdan aydınlatma entegrasyonu.",
        },
      ],
    },
    whyChoose: {
      eyebrow: "NEDEN ASAF PEYZAJ",
      title: "Karanlıkta Kaybolmayan,\nGüvenli ve Şık Bahçeler",
      description:
        "Kötü yapılmış bir dış mekan elektrik tesisatı ilk yağmurda sigorta attırır. Biz her bağlantıyı jel reçineli su geçirmez ek kutularıyla güvenceye alıyoruz.",
      bullets: [
        "Yüksek verimli, düşük enerji tüketimli uzun ömürlü LED armatürler",
        "Jel reçineli IP68 yeraltı kablo ekleri ve kaçak akım koruması",
        "Göz yormayan 2700K–3000K sıcak mimari ışık tonu",
        "Gece saatinde yerinde ışık açısı ve final ayarı",
      ],
      image: "/images/services/hizmet-aydinlatma-2.jpg",
      imageAlt: "Akşam saatinde deck altı LED, çit uplight ve canlı kemer aydınlatması",
    },
    faqSection: {
      eyebrow: "SIKÇA SORULAN SORULAR",
      title: "Peyzaj Aydınlatma\nHakkında Merak Edilenler",
      items: [
        {
          question: "Mevcut, bitmiş bir bahçeye sonradan aydınlatma kurulabilir mi?",
          answer:
            "Evet. Çimi kesip rulo gibi kaldırarak ince kanal açıyor, korumalı kabloları döşeyip çimi iz bırakmadan geri kapatıyoruz. Bahçenizin düzeni bozulmadan komple aydınlatma kurulabilir.",
        },
        {
          question: "Bahçe aydınlatması elektrik faturasını çok artırır mı?",
          answer:
            "Hayır. Modern LED peyzaj armatürleri (3W–9W arası) son derece düşük enerji tüketir. Ortalama bir villa bahçesinin tüm gece aydınlatması bir ev ampulü kadar elektrik harcar.",
        },
        {
          question: "Otomatik sulama çalışırken aydınlatmalar zarar görür mü?",
          answer:
            "Dış mekan için ürettiğimiz sistemlerde IP65–IP68 su geçirmez armatürler ve düşük voltajlı (12V/24V) besleme kullandığımız için yağmurda, karda ve sulama sırasında tamamen güvenlidir.",
        },
        {
          question: "Işıkları gün batımında otomatik yanacak şekilde ayarlayabilir misiniz?",
          answer:
            "Evet. Panoya eklediğimiz astronomik zaman rölesi veya akıllı Wi-Fi modülü sayesinde ışıklarınız mevsimlere göre gün batımında otomatik yanar ve belirlediğiniz saatte kapanır.",
        },
        {
          question: "Bahçe aydınlatmasında beyaz ışık mı, gün ışığı mı tercih edilmeli?",
          answer:
            "Peyzajda 2700K–3000K sıcak gün ışığı bitkilerin doğal yeşil ve ahşap dokularını en şık biçimde öne çıkarır; soğuk beyaz ışık dış mekanda sert ve yapay bir görüntü oluşturduğu için önerilmez.",
        },
        {
          question: "Ağaç spotları, yol lambaları ve deck LED'lerini ayrı ayrı yakabilir miyiz?",
          answer:
            "Evet. Aydınlatma panosunu bölgesel senaryolara (yol güvenliği, ağaç vurgusu, oturma alanı deck ışığı) ayırarak istediğiniz grubu tek tuşla veya telefondan ayrı kontrol edebilirsiniz.",
        },
        {
          question: "Güneş enerjili (solar) lambalar yerine neden kablolu sistem öneriyorsunuz?",
          answer:
            "Solar lambalar kış aylarında kısa sürede söner ve ışık gücü düşüktür. Düşük voltajlı (12V/24V) kablolu profesyonel LED sistemler ise 4 mevsim sabit parlaklık, uzun ömür ve yüksek güvenilirlik sunar.",
        },
      ],
      reviewsCard: sharedReviewsCard,
    },
    estimate: {
      eyebrow: "ÜCRETSİZ KEŞİF",
      title: "Bahçenizi Gece de Yaşayın",
      leftNote: "Ücretsiz ışık senaryosu ve\narmatür yerleşim planı",
      rightNote: "Güvenli, tasarruflu ve büyüleyici\ngece bahçe atmosferi.",
      image: "/images/services/hizmet-aydinlatma-hero.jpg",
    },
  },

  {
    slug: "sus-havuzu-ve-su-ogeleri",
    shortTitle: "Süs Havuzu, Su Öğeleri ve Havuz Çevresi Peyzajı",
    cardDescription:
      "Yıldız formlu mimari süs havuzları, doğal yekpare kaya su çanakları ve yüzme havuzu çevresi drenaj/bitkilendirme çözümleriyle bahçenizde suyun huzuru.",
    cardImage: "/images/services/hizmet-sus-havuzu-hero.jpg",
    seoTitle: "Süs Havuzu, Su Öğeleri ve Havuz Çevresi Peyzajı — Asaf Peyzaj",
    seoDescription:
      "Özel tasarım mimari süs havuzları, doğal kaya oyma devirdaimli su çanakları, biyolojik göletler ve yüzme havuzu çevresi peyzaj düzenlemesi.",
    hero: {
      eyebrow: "HİZMETLERİMİZ",
      title: "Süs Havuzu, Su Öğeleri ve Havuz Çevresi Peyzajı",
      description:
        "İster yıldız formlu modern bir mimari süs havuzu, ister kompakt bahçeler için doğal kaya oyma devirdaimli bir su çanağı; suyun huzurlu sesini ve yansımasını peyzajınıza entegre ediyoruz.",
      cta: { label: "Su Öğesi Teklifi Al", href: "/#quote" },
      image: "/images/services/hizmet-sus-havuzu-hero.jpg",
      imageAlt: "Modern yüzme havuzu çevresi doğal taş teras, siyah çakıl drenaj ve rulo çim",
    },
    whatWeDo: {
      eyebrow: "NELER YAPIYORUZ",
      title: "Suyun Sesi ve Yansımasıyla\nCanlanan Bahçeler",
      description:
        "Su öğeleri bahçeye anında dinginlik, serinlik ve prestij katar. Alanınızın büyüklüğüne göre yüksek bakım gerektirmeyen kapalı devre devirdaimli sistemler tasarlıyoruz.\nYüzme havuzlarının çevresinde ise yaprak dökerek suyu kirletmeyen özel bitki türleri, kaymaz doğal taş teraslar ve sıçrama suyunu emen çakıl drenaj bantları uyguluyoruz.",
      tabs: [
        {
          id: "sus-havuzu",
          label: "Mimari Süs Havuzları",
          description:
            "Kış bahçesi, giriş avlusu veya oturma alanlarının önünde özel geometrik formlarda (yıldız, dikdörtgen, yansıma havuzu) taş bordürlü süs havuzları inşa ediyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Yıldız, modern geometrik veya klasik yansıma havuzu formları",
            "Çift katmanlı su yalıtımı ve doğal taş küpeşte bordür",
            "Sessiz devirdaim pompası ve fıskiye/şelale nozulları",
            "Gece su yansımasını öne çıkaran IP68 su altı LED ışıklar",
          ],
        },
        {
          id: "kaya-canak",
          label: "Doğal Kaya Su Çanakları",
          description:
            "Kompakt bahçelerde bile suyun rahatlatıcı sesini sunan, yekpare doğal kayadan oyma devirdaimli taş su çanakları ve dere çakılı yatakları kuruyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Yekpare doğal taş oyma modern su çanağı ve kaya çeşmeleri",
            "Yer altı gizli su haznesi ile çocuk ve evcil hayvan dostu yapı",
            "Yuvarlak dere çakılı yatağı ve arka plan süs bitkisi kurgusu",
            "Çok düşük su buharlaşması ve pratik kapalı devre çalışma",
          ],
        },
        {
          id: "havuz-cevresi",
          label: "Yüzme Havuzu Çevresi Peyzajı",
          description:
            "Yüzme havuzunuzun etrafını kaymaz taşlar, siyah çakıl drenaj kanalları ve havuzu kirletmeyen seçkin bitkilerle tatil köyü konforuna taşıyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Yaprak ve polen dökmeyen havuz dostu egzotik/herdemyeşil bitkiler",
            "Havuzla çim arasında klorlu suyu süzen siyah bazalt çakıl bandı",
            "Adım taşı geçişleri ve geniş güneşlenme terasları",
            "Havuz kenarı gece atmosfer aydınlatması",
          ],
        },
        {
          id: "filtrasyon",
          label: "Pompa, Filtrasyon & Bakım",
          description:
            "Suyun her zaman berrak ve kokusuz kalması için sessiz sirkülasyon pompaları, UV yosun önleyiciler ve kolay tahliye sistemleri kuruyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Düşük elektrik tüketimli, ultra sessiz dalgıç pompalar",
            "Yosun oluşumunu önleyen biyolojik/UV filtrasyon üniteleri",
            "Kışlık kolay su tahliye ve bakım vanaları",
            "Otomatik su seviye tamamlama şamandıra sistemi",
          ],
        },
      ],
    },
    moreServices: {
      eyebrow: "SU ÖĞESİ ÇÖZÜMLERİMİZ",
      title: "Her Bahçe Ölçeğine Uygun\nSu ve Havuz Tasarımları",
      subtitle: "Su öğeleri kapsamımız:",
      items: [
        {
          title: "Yıldız & Geometrik Süs Havuzu",
          description:
            "Kış bahçesi ve villa girişlerinde mimari odak noktası oluşturan ışıklı süs havuzları.",
        },
        {
          title: "Kaya Oyma Su Çanağı",
          description:
            "Dar bahçelerde bile az yer kaplayarak huzurlu su sesi sunan doğal taş su çanakları.",
        },
        {
          title: "Duvar Şelalesi & Su Perdesi",
          description:
            "Bahçe duvarlarına entegre edilen modern paslanmaz veya doğal taş su perdeleri.",
        },
        {
          title: "Havuz Kenarı Drenaj & Bitki",
          description:
            "Yüzme havuzunun çevresini temiz, kuru ve estetik tutan profesyonel peyzaj geçişleri.",
        },
      ],
    },
    whyChoose: {
      eyebrow: "NEDEN ASAF PEYZAJ",
      title: "Sızdırmaz Altyapı,\nSessiz ve Berrak Sistemler",
      description:
        "Su öğelerinde doğru izolasyon ve gizli mekanik kurulum sayesinde tek duyduğunuz şey suyun doğal akışı olur.",
      bullets: [
        "Yüksek kaliteli su yalıtımı ve don dayanımlı taş işçiliği",
        "Gizli hazneli, sessiz ve enerji tasarruflu devirdaim pompaları",
        "Havuz kimyasallarına ve sıçramalara dayanıklı doğru bitki seçimi",
        "Gece su altı aydınlatmasıyla büyüleyici yansıma efekti",
      ],
      image: "/images/services/hizmet-sus-havuzu-2.jpg",
      imageAlt: "Doğal yekpare kaya oyma devirdaimli su çanağı ve dere çakılı yatağı",
    },
    faqSection: {
      eyebrow: "SIKÇA SORULAN SORULAR",
      title: "Süs Havuzu ve Su Öğeleri\nHakkında Merak Edilenler",
      items: [
        {
          question: "Doğal kaya su çanağı (devirdaimli taş çeşme) çok su harcar mı?",
          answer:
            "Hayır. Kapalı devre çalıştığı için aynı suyu yer altındaki gizli hazneden sürekli devirdaim ettirir. Yalnızca yazın buharlaşan az miktarda suyun tamamlanması yeterlidir.",
        },
        {
          question: "Süs havuzu kışın donduğunda çatlar mı?",
          answer:
            "Don dayanımlı doğal taşlar ve esnek izolasyon kullanıyoruz. Ayrıca şiddetli kış öncesi tahliye vanası açılarak su boşaltılır ve pompa kolayca korumaya alınır.",
        },
        {
          question: "Yüzme havuzu kenarına hangi bitkiler dikilmemelidir?",
          answer:
            "Yoğun yaprak, meyve veya polen döken, ayrıca arı çeken türler havuz filtresini tıkayabilir. Havuz çevresinde palmiye, cycas, mazı, şimşir ve temiz yapraklı herdemyeşil türleri tercih ediyoruz.",
        },
        {
          question: "Küçük bir şehir bahçesine su öğesi kurulabilir mi?",
          answer:
            "Kesinlikle. 1–1,5 metrekarelik bir köşede dahi doğal kaya su çanağı veya duvar şelalesi ile harika bir odak noktası ve su sesi elde edilebilir.",
        },
        {
          question: "Süs havuzunda sivrisinek veya yosun oluşumu nasıl engellenir?",
          answer:
            "Sivrisinekler yalnızca durgun suda ürer. Sürekli devirdaim yapan sessiz sirkülasyon pompası ve UV/biyolojik filtrasyon sayesinde su hem hareketli hem berrak kalır.",
        },
        {
          question: "Süs havuzunun elektrik tüketimi yüksek midir?",
          answer:
            "Hayır. Yeni nesil yüksek verimli dalgıç pompalar (15W–45W arası) ve 12V LED su altı ışıkları son derece düşük elektrik harcar, zamanlayıcıyla yalnızca kullanım saatlerinde çalıştırılabilir.",
        },
        {
          question: "Doğal kaya su çanağı çocuk ve evcil hayvanlar için güvenli midir?",
          answer:
            "Evet. Su haznesi yer altında ızgara ve yuvarlak dere çakıllarının altında gizli olduğundan açık derin su birikintisi oluşmaz; çocuklar ve evcil hayvanlar için tamamen güvenlidir.",
        },
      ],
      reviewsCard: sharedReviewsCard,
    },
    estimate: {
      eyebrow: "ÜCRETSİZ KEŞİF",
      title: "Bahçenize Suyun Huzurunu Taşıyalım",
      leftNote: "Alanınıza uygun süs havuzu\nveya taş su çanağı önerisi",
      rightNote: "Sessiz, berrak ve dört mevsim\nşık su öğesi çözümleri.",
      image: "/images/services/hizmet-peyzaj-tasarim-hero.jpg",
    },
  },

  {
    slug: "otomatik-sulama-sistemleri",
    shortTitle: "Otomatik Sulama, Damlama ve Drenaj Sistemleri",
    cardDescription:
      "Çim alanlar için gizli pop-up sprinkler, bitki adaları için damlama sulama hatları ve yağmur suyu drenaj altyapısıyla akıllı su yönetimi.",
    cardImage: "/images/services/hizmet-sulama-hero.jpg",
    seoTitle: "Otomatik Sulama, Damlama ve Drenaj Sistemleri — Asaf Peyzaj",
    seoDescription:
      "Gizli pop-up çim sulama, bitki adası damlama sulama hatları, Wi-Fi akıllı kontrol üniteleri ve bahçe drenaj altyapı sistemleri.",
    hero: {
      eyebrow: "HİZMETLERİMİZ",
      title: "Otomatik Sulama, Damlama ve Drenaj Sistemleri",
      description:
        "Her bitki grubunun ve çim alanın su ihtiyacını ayrı zonlarda planlayarak %40'a varan su tasarrufuyla dört mevsim sağlıklı, canlı ve zahmetsiz bahçeler oluşturuyoruz.",
      cta: { label: "Sulama Keşfi İste", href: "/#quote" },
      image: "/images/services/hizmet-sulama-hero.jpg",
      imageAlt: "Bitki adalarında damlama sulama boru hatları ve geniş yeşil çim alan",
    },
    whatWeDo: {
      eyebrow: "NELER YAPIYORUZ",
      title: "Akıllı Su Yönetimi:\nDoğru Miktarda, Doğru Zamanda",
      description:
        "Bahçenizin uzun yıllar yeşil kalmasının sırrı düzenli ve homojen sulama ile fazla yağmur suyunu uzaklaştıran drenaj altyapısıdır. Hidrolik basınç ve debi hesabı yaparak her metrekareye eşit su dağıtan sistemler kuruyoruz.\nSiz tatildeyken bile bahçeniz gece veya sabah serinliğinde otomatik sulanır; yağmur sensörü sayesinde yağışlı günlerde sistem kendini durdurarak su israfını önler.",
      tabs: [
        {
          id: "popup",
          label: "Gizli Pop-Up Çim Sulama",
          description:
            "Yalnızca sulama anında su basıncıyla yerden çıkan, işi bitince çim içine tamamen gizlenen yüksek verimli rotor ve MP rotator başlıklar kuruyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Çim biçme sırasında görünmeyen ve zarar görmeyen gizli başlıklar",
            "Kafa-kafaya örtüşen (head-to-head) %100 homojen su dağılımı",
            "Rüzgarda savrulmayı azaltan çoklu su jetli (MP Rotator) nozullar",
            "Güneşli ve gölgeli çim alanlar için ayrı sulama zonları",
          ],
        },
        {
          id: "damlama",
          label: "Bitki & Çit Damlama Sulama",
          description:
            "Ağaç, çalı, çiçek bordürü ve mahremiyet çitlerinin doğrudan kök bölgesine yavaş ve dengeli su veren basınç dengeleyici damlama hatları döşüyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Yaprakları ıslatmadan doğrudan köke su vererek mantar riskini azaltır",
            "Buharlaşmayı önleyerek yüksek su tasarrufu sağlar",
            "Çakıl ve ağaç kabuğu malç altında estetik gizleme seçeneği",
            "Tıkanmaya karşı filtreli ve basınç düzenleyicili hatlar",
          ],
        },
        {
          id: "akilli-kontrol",
          label: "Akıllı Kontrol & Sensörler",
          description:
            "Wi-Fi destekli kontrol üniteleri ve yağmur/nem sensörleriyle sulama sisteminizi akıllı telefonunuzdan dilediğiniz yerden yönetebilirsiniz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Her zon için ayrı gün, saat ve süre programlama",
            "Yağmur sensörü ile yağışlı havalarda otomatik erteleme",
            "Hava durumuna göre sulama süresini ayarlayan Wi-Fi kontrolör",
            "Hidrofor ve su deposu entegrasyonuyla kesintisiz basınç",
          ],
        },
        {
          id: "drenaj",
          label: "Drenaj & Erozyon Kontrolü",
          description:
            "Aşırı yağış veya sulamanın neden olduğu su birikimini, erozyonu ve bina temeli nemlenmesini önleyen yeraltı drenaj boruları, yüzey drenajı ve yağmur suyu toplama sistemleri kuruyoruz.",
          cta: { label: "Teklif Al", href: "/#quote" },
          bullets: [
            "Yeraltı delikli drenaj boruları, yıkanmış çakıl ve jeotekstil sargı",
            "Yağmur suyu toplama havuzları ve güvenli tahliye hatları",
            "Sert zemin, teras ve eğimli arazilerde erozyon önleyici yüzey drenajı",
            "Bina temelini ve bitki köklerini su hasarından koruyan mühendislik",
          ],
        },
      ],
    },
    moreServices: {
      eyebrow: "SULAMA & ALTYAPI",
      title: "Su Tasarrufu Sağlayan\nProfesyonel Sulama Çözümleri",
      subtitle: "Sulama ve drenaj hizmetlerimiz:",
      items: [
        {
          title: "Rain Bird & Hunter Ekipmanları",
          description:
            "Dünya standardında yedek parça garantili, uzun ömürlü profesyonel vana, başlık ve kontrol üniteleri.",
        },
        {
          title: "Su Deposu & Hidrofor Kurulumu",
          description:
            "Şebeke basıncının yetersiz olduğu villalarda bahçe sulamasına özel depo ve sessiz hidrofor entegrasyonu.",
        },
        {
          title: "Kışlık Hat Tahliyesi (Kompresör)",
          description:
            "Kış donlarında boruların ve vanaların patlamasını önleyen sezon sonu basınçlı hava ile su tahliyesi.",
        },
        {
          title: "Mevcut Sistem Bakım & Revizyon",
          description:
            "Kırık başlık değişimi, vana arızası giderme ve eski sulama sistemlerinin akıllı kontrolle güncellenmesi.",
        },
      ],
    },
    whyChoose: {
      eyebrow: "NEDEN ASAF PEYZAJ",
      title: "Hidrolik Hesapla Kurulan\nSorunsuz Altyapı",
      description:
        "Göz kararı döşenen sulama hatları basıncı düşürür ve bahçenin bir kısmını kuru bırakır. Biz her projeyi debi ve basınç hesabıyla tasarlıyoruz.",
      bullets: [
        "Su tasarrufu sağlayan zonlanmış pop-up + damlama hibrit mimari",
        "Gizli yeşil vana kutuları ve temiz yeraltı borulama",
        "Yağmur sensörü ve akıllı mobil kontrol seçenekleri",
        "Sezon açılış ayarı ve kışlık koruma desteği",
      ],
      image: "/images/services/hizmet-sulama-2.jpg",
      imageAlt: "Beyaz dolomit çakıl ve bitki adası üzerinde damlama sulama hattı detayı",
    },
    faqSection: {
      eyebrow: "SIKÇA SORULAN SORULAR",
      title: "Otomatik Sulama ve Drenaj\nHakkında Merak Edilenler",
      items: [
        {
          question: "Otomatik sulama sistemi su faturasını azaltır mı?",
          answer:
            "Evet. Sistem buharlaşmanın en az olduğu gece veya şafak saatlerinde çalıştığı ve her bölgeye yalnızca ihtiyacı kadar su verdiği için elle sulamaya kıyasla %30–40 oranında su tasarrufu sağlar.",
        },
        {
          question: "Mevcut çimli bahçeme zarar vermeden otomatik sulama kurulabilir mi?",
          answer:
            "Evet. Çimi ince şeritler halinde kaldırarak boruları yerleştiriyor ve aynı gün çimi geri seriyoruz. 1–2 hafta içinde kanal izleri tamamen kaybolur.",
        },
        {
          question: "Kışın sıfırın altındaki havalarda borular donup patlar mı?",
          answer:
            "Sonbahar sonunda sistemi kapatıp kompresörle hat içindeki suyu tahliye ettiğimizde don riski tamamen ortadan kalkar. Kurulumda kolay tahliye bağlantısını standart olarak ekliyoruz.",
        },
        {
          question: "Damlama sulama ile pop-up çim sulama aynı hatta bağlanabilir mi?",
          answer:
            "Hayır, su ihtiyaçları ve basınç gereksinimleri farklıdır. Çim alanlar için pop-up zonları, ağaç ve çiçek adaları için ise basınç düşürücülü ayrı damlama zonları kuruyoruz.",
        },
        {
          question: "Şebeke su basıncı düşükse otomatik sulama çalışır mı?",
          answer:
            "Keşif sırasında su debisini ve basıncını ölçüyoruz. Basınç yetersizse bahçe sulamasına özel su deposu ve sessiz hidrofor entegrasyonu yaparak her başlığın tam performansla çalışmasını sağlıyoruz.",
        },
        {
          question: "Yağmurlu havalarda sistemin gereksiz çalışması nasıl önlenir?",
          answer:
            "Kontrol ünitesine bağlanan yağmur sensörü veya Wi-Fi hava durumu entegrasyonu sayesinde yağış başladığında sistem sulamayı otomatik erteler ve su israfını sıfırlar.",
        },
        {
          question: "Bahçede su göllenmesi varsa drenaj sonradan yapılabilir mi?",
          answer:
            "Evet. Su biriken noktalara ve bina çevresine yeraltı delikli drenaj borusu, yıkanmış çakıl ve jeotekstil keçe sargılı hatlar çekerek fazla suyu güvenli tahliye hattına yönlendiriyoruz.",
        },
      ],
      reviewsCard: sharedReviewsCard,
    },
    estimate: {
      eyebrow: "ÜCRETSİZ KEŞİF",
      title: "Bahçenizi Akıllı Sistemle Koruyalım",
      leftNote: "Su basıncı ölçümü ve\nzonlama projesi için ulaşın",
      rightNote: "Siz tatildeyken bile dört mevsim\nyemyeşil ve bakımlı bahçe.",
      image: "/images/services/hizmet-sulama-hero.jpg",
    },
  },
];

export const servicesBySlug: Record<string, ServiceDetail> = Object.fromEntries(
  servicesData.map((s) => [s.slug, s])
);
