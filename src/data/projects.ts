export interface ProjectPhoto {
  image: string;
  alt: string;
}

export interface ProjectSpecRow {
  area: string;
  material: string;
  standard: string;
  benefit: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  category: string;
  location: string;
  areaSize: string;
  duration: string;
  scope: string;
  summary: string;
  answerFirstSummary: string;
  coverImage: string;
  storyTitle: string;
  challengeTitle: string;
  challengeText: string;
  solutionTitle: string;
  solutionParagraphs: string[];
  specTableTitle: string;
  specRows: ProjectSpecRow[];
  highlights: string[];
  expertNote: {
    text: string;
    author: string;
  };
  servicesUsed: { label: string; href: string }[];
  catalogLinks: { name: string; href: string }[];
  faq: { question: string; answer: string }[];
  photos: ProjectPhoto[];
}

export const projectsData: ProjectItem[] = [
  {
    slug: "havuzlu-modern-villa-bahcesi",
    title: "Modern Havuzlu Villa Bahçesi & Gece Aydınlatma",
    seoTitle: "Modern Havuzlu Villa Bahçesi Peyzaj Projesi (Ankara) — ASAF Peyzaj",
    seoDescription:
      "Ankara'da tamamlanan modern havuzlu villa bahçesi projesi: siyah bazalt çakıl drenaj bandı, antrasit adım taşları, 1. sınıf rulo çim, temiz havuz bitkileri ve 2700K gece LED aydınlatma.",
    category: "HAVUZLU VİLLA",
    location: "Çankaya / Ankara",
    areaSize: "480 m²",
    duration: "3 Hafta",
    scope: "Havuz Çevresi, Rulo Çim, Adım Taşı, 2700K Aydınlatma",
    summary:
      "Keskin geometrik hatlar, yüzme havuzu çevresi siyah bazalt drenaj bandı, antrasit adım taşı yürüyüş yolu, egzotik soliter bitkiler ve güçlü 2700K gece aydınlatması.",
    answerFirstSummary:
      "Bu 480 m²'lik modern havuzlu villa bahçesi projesinde; yüzme havuzu çevresi R11 kaymaz taş teras, klorlu sıçrama suyunu süzen siyah bazalt çakıl drenaj bandı, antrasit adım taşları, alüminyum sınırlayıcılı hazır rulo çim ve 12V IP67 2700K gece aydınlatması 3 haftada anahtar teslim tamamlandı.",
    coverImage: "/images/services/hizmet-sus-havuzu-hero.jpg",
    storyTitle: "Gündüz Ferah Havuz Keyfi, Gece Büyüleyici Işık Atmosferi",
    challengeTitle: "Arazideki Temel Zorluklar ve İhtiyaç Analizi",
    challengeText:
      "Mevcut villa arazisinde yüzme havuzu ile bahçe kotu arasında keskin bir geçiş bulunuyordu. Havuzdan sıçrayan klorlu suyun doğrudan çim köklerine akarak sararma yapma riski, komşu parsellerden gelen görüş açısı ve akşam saatlerinde bahçenin tamamen karanlık kalması çözülmesi gereken 3 ana teknik problemdi.",
    solutionTitle: "ASAF Peyzaj Mühendislik ve Tasarım Çözümü",
    solutionParagraphs: [
      "İlk aşamada ağır killi zemin dere mili ve organik gübreyle ıslah edilerek bina ve havuz kenarından dışa doğru %1,5 drenaj eğimiyle lazer tesviye yapıldı. Havuzun geniş format R11 kaymaz taş bordürü ile hazır rulo çim alanı arasına, altında jeotekstil yabani ot bariyeri ve delikli drenaj bulunan 40 cm genişliğinde siyah bazalt çakıl drenaj bandı yerleştirildi.",
      "Yürüyüş sirkülasyonu için siyah bazalt çakıl yatağı içine merkezden merkeze 62 cm ergonomik adım aralığıyla geniş antrasit bazalt adım taşları döşendi. Tüm çim-çakıl geçişleri alüminyum sınırlayıcı (edging) profillerle kilitlenerek çim biçme makinesinin sıfır hatayla çalışması sağlandı.",
      "Bitkilendirmede havuz filtresini tıkayacak yaprak ve polen döken türlerden tamamen kaçınıldı; çift gövdeli palmiye, Sago palmiyesi (Cycas), top formlu şimşir dizilimi ve sınır boyunca yoğun herdemyeşil Batı Mazısı mahremiyet çiti dikildi. Gece kullanımında ise palmiye uplight spotları, küre (glop) bahçe armatürü, bollard yol lambaları ve çim-çakıl sınırını takip eden IP67 2700K gizli lineer LED hattı devreye alındı.",
    ],
    specTableTitle: "Projede Uygulanan Teknik Kalemler ve Malzeme Standartları",
    specRows: [
      {
        area: "Havuz Kenarı Drenaj Bandı",
        material: "Yıkanmış Siyah Bazalt Çakıl + Jeotekstil",
        standard: "40 cm genişlik, alüminyum edging sınırlama",
        benefit: "Klorlu sıçrama suyunu süzer, çim sararmasını önler",
      },
      {
        area: "Yürüyüş Yolu Geçişi",
        material: "Geniş Format Antrasit Bazalt Adım Taşı",
        standard: "62 cm ergonomik adım aralığı, mıcır yataklama",
        benefit: "Kaymaz, oynamayan ve çamursuz havuz erişimi",
      },
      {
        area: "Yeşil Alan & Çim",
        material: "1. Sınıf 4'lü Karışım Hazır Rulo Çim",
        standard: "Dere mili + organik üst toprak + pop-up sulama",
        benefit: "Aynı gün %100 yeşil, basılmaya yüksek dayanım",
      },
      {
        area: "Bitkilendirme & Çit",
        material: "Palmiye, Cycas, Top Şimşir, Batı Mazısı",
        standard: "Yaprak dökmeyen temiz türler + damlama sulama",
        benefit: "Havuzu kirletmeyen dört mevsim yeşil mahremiyet",
      },
      {
        area: "Gece Aydınlatması",
        material: "2700K Uplight Spot, Glop, Bollard & Lineer LED",
        standard: "12V/24V düşük voltaj, IP67/IP68 + zaman rölesi",
        benefit: "Islak zeminde %100 güvenli, düşük tüketimli atmosfer",
      },
    ],
    highlights: [
      "Yüzme havuzu çevresi kaymaz taş teras ve siyah bazalt çakıl drenaj bandı",
      "Siyah çakıl yatağı içinde geniş format antrasit adım taşı yürüyüş yolu",
      "Alüminyum çim sınırlayıcılı 1. sınıf hazır rulo çim ve taş bahçe heykeli",
      "Palmiye uplight spotları, küre (glop) armatür, bollard direkler ve çim sınırı gizli lineer LED",
      "Çift gövdeli palmiye, Cycas, top şimşir dizilimi, kırmızı ağaç kabuğu malç ve yoğun yeşil mahremiyet çiti",
    ],
    expertNote: {
      text: "Havuzlu villalarda peyzajın en kritik detayı havuz ile çim arasındaki siyah bazalt drenaj bandı ve yaprak dökmeyen bitki seçimidir. Doğru altyapı sayesinde hem havuz suyu yaz boyu berrak kalır hem de çim kenarları keskin formunu korur.",
      author: "ASAF Peyzaj ve Tasarım — 15 Yıllık Saha Uygulama Ekibi",
    },
    servicesUsed: [
      { label: "Süs Havuzu & Havuz Çevresi", href: "/services/sus-havuzu-ve-su-ogeleri" },
      { label: "Peyzaj Aydınlatma", href: "/services/peyzaj-aydinlatma" },
      { label: "Çim Ekimi ve Rulo Çim", href: "/services/rulo-cim-uygulamasi" },
      { label: "Sert Zemin & Adım Taşı", href: "/services/yuruyus-yollari-ve-sert-zemin" },
    ],
    catalogLinks: [
      { name: "Alev Çalısı 'Espalyer'", href: "/bitki-katalogu/alev-calisi-espalyer" },
      { name: "Ladin 'Aurea'", href: "/bitki-katalogu/ladin-aurea" },
      { name: "Seçkin Bitki Kataloğu", href: "/bitki-katalogu" },
    ],
    faq: [
      { question: "Havuz kenarındaki siyah bazalt çakıl bandı ne işe yarar?", answer: "Havuzdan sıçrayan klorlu suyun doğrudan çim köklerine inmesini engeller, suyu alt drenaj hattına süzer ve modern bir renk kontrastı oluşturur." },
      { question: "Çim-çakıl sınırındaki gizli lineer LED sulamadan etkilenir mi?", answer: "Hayır. IP67/IP68 tam su geçirmez silikon kaplı 12V/24V düşük voltajlı LED şeritler kullanıldığı için yağmur, kar ve otomatik sulamada tamamen güvenlidir." },
      { question: "Bu ölçekte havuzlu bir villa bahçesi kaç haftada tamamlanır?", answer: "Zemin tesviyesi, drenaj, otomatik sulama, aydınlatma, adım taşları, rulo çim ve bitkilendirme dahil ortalama 2,5 ila 3 haftada anahtar teslim tamamlanır." },
      { question: "Havuz kenarındaki bitkiler suyu kirletiyor mu?", answer: "Hayır. Projede yalnızca yaprak ve polen dökmeyen herdemyeşil türler (palmiye, cycas, şimşir, mazı) seçildiği için havuz filtresinde kirlilik oluşmaz." },
    ],
    photos: [
      { image: "/images/projects/proje-1/p1-06.jpg", alt: "Yüzme havuzu çevresi taş teras, siyah bazalt çakıl drenaj ve rulo çim" },
      { image: "/images/projects/proje-1/p1-08.jpg", alt: "Siyah çakıl yatağı içinde havuza uzanan antrasit adım taşları" },
      { image: "/images/projects/proje-1/p1-02.jpg", alt: "Gece palmiye uplight, küre armatür ve gizli lineer LED sınır aydınlatması" },
      { image: "/images/projects/proje-1/p1-01.jpg", alt: "Gece bahçe aydınlatması, çit spotları ve bollard yol armatürleri" },
      { image: "/images/projects/proje-1/p1-04.jpg", alt: "Güneşli taze rulo çim, taş bahçe heykeli ve mahremiyet çiti" },
      { image: "/images/projects/proje-1/p1-05.jpg", alt: "Rulo çim alanı, dekoratif taş obje ve çit bitkilendirmesi" },
      { image: "/images/projects/proje-1/p1-09.jpg", alt: "Sago palmiyesi, top şimşir dizilimi, siyah çakıl ve kırmızı malç detayı" },
      { image: "/images/projects/proje-1/p1-07.jpg", alt: "Havuz kenarı geniş çim perspektifi ve mahremiyet çiti" },
      { image: "/images/projects/proje-1/p1-10.jpg", alt: "Havuz terası, bollard aydınlatma ve yan cephe bitkilendirme" },
      { image: "/images/projects/proje-1/p1-11.jpg", alt: "Modern villa cephesi, havuz çevresi ve rulo çim bütünlüğü" },
      { image: "/images/projects/proje-1/p1-03.jpg", alt: "Gece palmiye ve çit aydınlatması genel görünüm" },
    ],
  },

  {
    slug: "kis-bahceli-dogalistik-villa-peyzaji",
    title: "Kış Bahçeli Akdeniz & Doğalistik Villa Peyzajı",
    seoTitle: "Kış Bahçeli Doğalistik Villa Peyzajı ve Süs Havuzu (Ankara) — ASAF Peyzaj",
    seoDescription:
      "Modern cam kış bahçesi çevresinde anıt zeytin ağacı, kırmızı Japon akçaağacı, çok yıllık çiçek bordürleri, krem agrega yürüyüş yolu, ahşap deck ve yıldız formlu süs havuzu projesi.",
    category: "BOTANİK & KIŞ BAHÇESİ",
    location: "Çankaya / Ankara",
    areaSize: "620 m²",
    duration: "4 Hafta",
    scope: "Anıt Ağaç, Çok Yıllık Bordür, Ahşap Deck, Süs Havuzu",
    summary:
      "Modern cam kış bahçesi çevresinde anıt zeytin ağacı, kırmızı Japon akçaağacı, dört mevsim çiçekli çok yıllık bordürler, krem agrega yol ve yıldız formlu ışıklı süs havuzu.",
    answerFirstSummary:
      "620 m²'lik bu kış bahçeli villa projesinde; güney cephe mikroiklimine konumlandırılan yaşlı anıt zeytin ağacı, kırmızı Japon akçaağacı, dört mevsim çiçekli çok yıllık (perennial) bordürler, krem doğal agrega yürüyüş yolu, Thermowood ahşap deck ve yıldız geometrili ışıklı süs havuzu 4 haftada anahtar teslim tamamlandı.",
    coverImage: "/images/services/services-main-hero.jpg",
    storyTitle: "Dört Mevsim Renk Değiştiren Botanik Zenginlik ve Mimari Su Odağı",
    challengeTitle: "Arazideki Temel Zorluklar ve İhtiyaç Analizi",
    challengeText:
      "Modern cam cepheli kış bahçesi dört mevsim kullanıldığı için, içeriden bakıldığında hem yazın renkli çiçek dokusu hem de kışın çıplak kalmayan heykelsi bir bahçe silueti isteniyordu. Ayrıca yüksek bakım ve her yıl mevsimlik çiçek yenileme maliyeti oluşturmayacak sürdürülebilir bir botanik kurgu gerekiyordu.",
    solutionTitle: "ASAF Peyzaj Mühendislik ve Tasarım Çözümü",
    solutionParagraphs: [
      "Kış bahçesinin tam görüş aksına vinçli profesyonel dikim ve derin çakıl drenaj yatağıyla yaşlı bir anıt zeytin ağacı (Olea europaea) ve kırmızı yapraklı Japon akçaağacı (Acer palmatum) yerleştirildi. Bu iki güçlü soliterin etrafı top budamalı herdemyeşil çalılarla dengelenerek kış aylarında bile formunu koruyan mimari bir iskelet kuruldu.",
      "Krem/bej tonlarında su geçirimli organik kıvrımlı doğal agrega yürüyüş yolunun iki yanına; lavanta, agapanthus, kelebek çalısı (Buddleja), adaçayı ve rüzgarda hareket eden süs otlarından (Stipa, Festuca, Pennisetum) oluşan çok yıllık (perennial) doğalistik bordürler dikildi.",
      "Kış bahçesinin önüne sıcak tonlu Thermowood ahşap deck teras kaplandı ve tam orta aksa su içi IP68 LED aydınlatmalı, doğal taş bordürlü yıldız formlu özel tasarım mimari süs havuzu inşa edildi. Tüm bitki adaları damlama sulama, çim alanı ise gizli pop-up sprinkler zonlarına ayrıldı.",
    ],
    specTableTitle: "Projede Uygulanan Teknik Kalemler ve Malzeme Standartları",
    specRows: [
      {
        area: "Soliter Odak Ağaçları",
        material: "Yaşlı Anıt Zeytin & Kırmızı Japon Akçaağacı",
        standard: "30 cm çakıl drenaj yatağı + güney cephe mikroiklim",
        benefit: "İlk günden olgun, prestijli ve heykelsi bahçe odağı",
      },
      {
        area: "Çok Yıllık Çiçek Bordürleri",
        material: "Lavanta, Agapanthus, Buddleja, Süs Otları",
        standard: "Katmanlı yükseklik planı + damlama sulama hattı",
        benefit: "Her yıl sökülmeden 3 mevsim renk ve düşük su tüketimi",
      },
      {
        area: "Yürüyüş Yolu",
        material: "Krem/Bej Doğal Agrega Yürüyüş Yolu",
        standard: "Stabilize alt temel + gizli metal bordür profili",
        benefit: "Yağmur suyunu geçiren, çamursuz organik sirkülasyon",
      },
      {
        area: "Teras & Su Öğesi",
        material: "Thermowood Ahşap Deck + Yıldız Süs Havuzu",
        standard: "Gizli klipsli karkas + çift kat izolasyon + IP68 LED",
        benefit: "Kış bahçesiyle bütünleşen gece-gündüz yaşam alanı",
      },
    ],
    highlights: [
      "Odak noktası yaşlı anıt zeytin ağacı (Olea europaea) ve top formlu herdemyeşil çalılar",
      "Kırmızı yapraklı Japon akçaağacı (Acer palmatum) ve dört mevsim çiçekli çok yıllık (perennial) bordürler",
      "Krem/bej tonlarında organik kıvrımlı su geçirimli doğal agrega yürüyüş yolları",
      "Kış bahçesi önünde sıcak tonlu dış mekan ahşap deck teras",
      "Yıldız geometrili, su içi aydınlatmalı özel tasarım mimari süs havuzu",
    ],
    expertNote: {
      text: "Doğalistik (perennial) bahçelerde sırrımız, herdemyeşil anıt ağaç ve top çalılarla 12 ay yeşil kalan bir omurga kurup, aralarına ilkbahardan sonbahara sırayla açan çok yıllık çiçekler ve süs otları yerleştirmektir.",
      author: "ASAF Peyzaj ve Tasarım — Botanik & Tasarım Ekibi",
    },
    servicesUsed: [
      { label: "Anahtar Teslim Peyzaj Tasarımı", href: "/services/peyzaj-tasarimi-ve-uygulama" },
      { label: "Bitkilendirme & Anıt Ağaç", href: "/services/bitkilendirme-ve-anit-agac" },
      { label: "Süs Havuzu & Su Öğeleri", href: "/services/sus-havuzu-ve-su-ogeleri" },
      { label: "Ahşap Deck & Teras", href: "/services/ahsap-deck-ve-yasam-alanlari" },
    ],
    catalogLinks: [
      { name: "Zeytin Ağacı", href: "/bitki-katalogu/zeytin-agaci-ll33" },
      { name: "Japon Akçaağacı", href: "/bitki-katalogu/japon-akcaagaci" },
      { name: "Kelebek Çalısı 'Adonis Blue'", href: "/bitki-katalogu/kizilagac-argentea-adonis-blue" },
      { name: "Adaçayı 'Blue Armor'", href: "/bitki-katalogu/adacayi-blue-armor" },
    ],
    faq: [
      { question: "Çok yıllık (perennial) çiçek bordürleri her yıl yeniden mi dikilir?", answer: "Hayır. Mevsimlik çiçeklerin aksine çok yıllık türler kökleri toprakta kalarak her bahar kendiliğinden çok daha gür biçimde yeniden açar." },
      { question: "Yıldız formlu süs havuzunda sivrisinek veya yosun oluşur mu?", answer: "Hayır. Kapalı devre sessiz sirkülasyon pompası suyu sürekli hareket halinde tutar ve filtrasyon ünitesi suyu berrak korur." },
      { question: "Krem rengi agrega yürüyüş yolu yağmurda çamurlanır mı?", answer: "Hayır. Altındaki sıkıştırılmış stabilize temel ve jeotekstil katman sayesinde yağmur suyu anında süzülür, yüzey kuru ve temiz kalır." },
      { question: "Kış bahçesi önündeki Thermowood deck ne kadar bakım ister?", answer: "Yılda yalnızca bir kez ilkbaharda koruyucu UV deck yağı sürülmesi ahşabın sıcak rengini ve 20+ yıllık ömrünü korur." },
    ],
    photos: [
      { image: "/images/services/services-main-hero.jpg", alt: "Renkli çok yıllık çiçek bordürleri, yeşil çim, ahşap deck ve kış bahçesi 16:9 görünüm" },
      { image: "/images/services/hizmet-peyzaj-tasarim-hero.jpg", alt: "Kırmızı Japon akçaağacı ve cam cepheli kış bahçesi 16:9 panoramik görünüm" },
      { image: "/images/projects/proje-2/p2-14.jpg", alt: "Gece aydınlatmalı yıldız formlu mimari süs havuzu ve kış bahçesi" },
      { image: "/images/projects/proje-2/p2-01.jpg", alt: "Anıt zeytin ağacı, top formlu çalılar, krem agrega yol ve ahşap deck" },
      { image: "/images/projects/proje-2/p2-05.jpg", alt: "Sarı ve mor çok yıllık çiçeklerle zenginleştirilmiş güneşli bahçe bordürü" },
      { image: "/images/projects/proje-2/p2-09.jpg", alt: "Krem rengi kıvrımlı doğal agrega yürüyüş yolu ve süs otları" },
      { image: "/images/projects/proje-2/p2-10.jpg", alt: "Ahşap deck kenarı renkli çiçek adası ve geniş çim alanı" },
      { image: "/images/projects/proje-2/p2-04.jpg", alt: "Agapanthus ve kırmızı çalı bordürlü yeşil çim hattı" },
      { image: "/images/projects/proje-2/p2-06.jpg", alt: "Anıt zeytin ağacı etrafından kıvrılan agrega yürüyüş yolu" },
      { image: "/images/projects/proje-2/p2-08.jpg", alt: "Süs otları ve sarı-kırmızı çok yıllık bitki kompozisyonu" },
      { image: "/images/projects/proje-2/p2-12.jpg", alt: "Kelebek çalısı (Buddleja) ve alacalı çalı detay görünümü" },
      { image: "/images/projects/proje-2/p2-07.jpg", alt: "Kış bahçesi köşesi ve kırmızı Japon akçaağacı soliter vurgusu" },
    ],
  },

  {
    slug: "terakota-yuruyus-parkurlu-genis-villa-bahcesi",
    title: "Terakota Yürüyüş Parkurlu Geniş Villa Bahçesi",
    seoTitle: "Terakota Yürüyüş Yolu ve Geniş Villa Bahçesi Peyzajı (Ankara) — ASAF Peyzaj",
    seoDescription:
      "Geniş villa bahçesinde terakota reçine bağlı yürüyüş parkuru, beyaz dolomit çakıl bordürler, mavi ladin ve niwaki ağaçlar, damlama sulama ve geniş rulo çim projesi.",
    category: "SERT ZEMİN & PARKUR",
    location: "Çankaya / Ankara",
    areaSize: "1.100 m²",
    duration: "5 Hafta",
    scope: "Terakota Reçine Yol, İbreli Koleksiyon, Damlama Sulama",
    summary:
      "Bahçe boyunca uzanan terakota rengi reçine bağlı yürüyüş parkuru, beyaz dolomit bordürler, mavi ladin & niwaki ağaçlar, damlama sulama altyapısı ve geniş çim alanlar.",
    answerFirstSummary:
      "1.100 m²'lik bu geniş villa bahçesinde; arazi boyunca organik kıvrımlarla uzanan su geçirimli terakota reçine bağlı yürüyüş parkuru, beyaz dolomit bordürler, -30°C'ye dayanıklı mavi ladin ve niwaki ağaç koleksiyonu, çok zonlu pop-up + damlama sulama sistemi ve bollard aydınlatma 5 haftada anahtar teslim tamamlandı.",
    coverImage: "/images/services/hizmet-sert-zemin-hero.jpg",
    storyTitle: "Geniş Ölçekli Arazide Kesintisiz Yürüyüş Parkuru ve Zengin İbreli Koleksiyonu",
    challengeTitle: "Arazideki Temel Zorluklar ve İhtiyaç Analizi",
    challengeText:
      "1.100 m²'lik büyük parselde tekdüze bir çim denizinden kaçınarak araziyi dört mevsim yürüyüş yapılabilen, su tüketimi kontrollü, yüksek çevre duvarlarını yumuşatan ve Ankara'nın sert rüzgarlarına sıfır kayıpla dayanan kalıcı bir peyzaj kurgusu oluşturmak gerekiyordu.",
    solutionTitle: "ASAF Peyzaj Mühendislik ve Tasarım Çözümü",
    solutionParagraphs: [
      "Bahçenin tamamını dolaşan sıcak terakota (kiremit) rengi UV dayanımlı reçine bağlı (resin-bound) yürüyüş yolu sıkıştırılmış stabilize temel üzerine kesintisiz döküldü. Yolun her iki yanına jeotekstil keçe üzerine beyaz dolomit çakıl bordür bantları çekilerek hem yağmur suyu drenajı hem de yüksek görsel kontrast sağlandı.",
      "Yüksek çevre sınırları boyunca gümüş-mavi iğneli Mavi Ladin (Picea pungens), kırmızı yapraklı süs ağaçları, ponpon/bulut budamalı (niwaki) odak ağaçlar ve çok katmanlı süs otu adaları kurgulandı. Tüm türler -20°C / -35°C kış soğuklarına tam dayanıklı seçilerek kış koruması ihtiyacı sıfırlandı.",
      "Altyapıda geniş rulo çim alanları güneş/gölge durumuna göre ayrı gizli pop-up sprinkler zonlarına, tüm bitki adaları ve beyaz çakıl bordürleri ise basınç dengeleyici damlama sulama hatlarına bağlandı. Gece yürüyüş güvenliği için kıvrımlı yol boyunca modern siyah bollard direkler ve küre (glop) bahçe lambaları monte edildi.",
    ],
    specTableTitle: "Projede Uygulanan Teknik Kalemler ve Malzeme Standartları",
    specRows: [
      {
        area: "Ana Yürüyüş Parkuru",
        material: "Terakota Renkli Reçine Bağlı Doğal Agrega",
        standard: "15 cm stabilize temel + UV poliüretan bağlayıcı",
        benefit: "Su geçirimli, kaymaz, derzsiz ve don dayanımlı yol",
      },
      {
        area: "Yol Kenarı Bordür",
        material: "Beyaz Dolomit Çakıl + Jeotekstil Keçe",
        standard: "Gizli alüminyum ayırıcı profil ile sabitleme",
        benefit: "Sıfır yabani ot, keskin terakota-beyaz-yeşil kontrastı",
      },
      {
        area: "İbreli & Soliter Ağaçlar",
        material: "Mavi Ladin, Niwaki Budamalı Ağaçlar, Süs Otları",
        standard: "USDA 4–5 (-30°C) dayanımlı konteynerli fidanlar",
        benefit: "Ankara kışında sıfır kayıp ve 4 mevsim dolgun siluet",
      },
      {
        area: "Sulama & Aydınlatma",
        material: "Pop-Up Sprinkler + Damlama Hattı + Siyah Bollard",
        standard: "Hidrolik zonlama + yağmur sensörü + IP65 armatür",
        benefit: "%35–40 su tasarrufu ve güvenli gece yürüyüş parkuru",
      },
    ],
    highlights: [
      "Organik kıvrımlı terakota rengi reçine bağlı (resin-bound) yürüyüş yolu ve beyaz dolomit bordürler",
      "Büyük boy mavi ladin, kırmızı yapraklı ağaçlar ve niwaki (bulut budamalı) odak formlar",
      "Bitki adaları boyunca döşenmiş basınç dengeleyici damlama sulama ve geniş çim için otomatik sulama",
      "Büyük metrajlı 1. sınıf hazır rulo çim alanları",
      "Modern siyah bollard yol direkleri, küre (glop) armatürler ve dekoratif bahçe objeleri",
    ],
    expertNote: {
      text: "1.000 m² üzeri geniş villa bahçelerinde en önemli başarı kriteri, organik kıvrımlı bir yürüyüş parkuruyla mekanı bölümlere ayırmak ve çim ile bitki sulama zonlarını hidrolik hesapla tamamen ayırmaktır.",
      author: "ASAF Peyzaj ve Tasarım — Büyük Arazi & Altyapı Ekibi",
    },
    servicesUsed: [
      { label: "Sert Zemin & Yürüyüş Yolları", href: "/services/yuruyus-yollari-ve-sert-zemin" },
      { label: "Otomatik Sulama & Damlama", href: "/services/otomatik-sulama-sistemleri" },
      { label: "Bitkilendirme & Anıt Ağaç", href: "/services/bitkilendirme-ve-anit-agac" },
      { label: "Çim Ekimi ve Rulo Çim", href: "/services/rulo-cim-uygulamasi" },
    ],
    catalogLinks: [
      { name: "Ladin 'Aurea'", href: "/bitki-katalogu/ladin-aurea" },
      { name: "Ardıç 'Chandler'", href: "/bitki-katalogu/ardic-chandler" },
      { name: "Leylandi (x Cupressocyparis)", href: "/bitki-katalogu/alic-servisi-x-cupressocyparis-leylandii-blue-jeans" },
      { name: "Seçkin Bitki Kataloğu", href: "/bitki-katalogu" },
    ],
    faq: [
      { question: "Terakota renkli reçine bağlı yol kışın karda ve donda çatlar mı?", answer: "Hayır. Esnek ve su geçirimli poliüretan reçine yapısı sayesinde su yüzeyde donmaz ve Ankara'nın sert kışlarına yüksek direnç gösterir." },
      { question: "Beyaz dolomit çakıllar üzerindeki damlama boruları neden tercih edildi?", answer: "Basınç dengeleyici damlama hatları her bitkinin köküne eşit ve yavaş su vererek buharlaşmayı ve yabani ot büyümesini minimuma indirir." },
      { question: "Niwaki (ponpon/bulut budamalı) ağaçların bakımı zor mudur?", answer: "Hayır. Yılda 1–2 kez ilkbahar ve sonbaharda yapılan hafif form düzeltmesiyle bulut formları onlarca yıl keskinliğini korur." },
      { question: "1.100 m² bir bahçenin otomatik sulama sistemi kaç zondan oluşur?", answer: "Şebeke debisine bağlı olarak genellikle 4–6 çim pop-up zonu ve 2–3 bitki damlama zonu olmak üzere 6–9 bağımsız elektrikli vana ile yönetilir." },
    ],
    photos: [
      { image: "/images/services/hizmet-sert-zemin-hero.jpg", alt: "Terakota kıvrımlı yürüyüş parkuru, beyaz dolomit çakıl ve geniş çim 16:9 görünüm" },
      { image: "/images/projects/proje-3/p3-02.jpg", alt: "Ponpon/niwaki budamalı odak ağaç, küre aydınlatmalar ve rulo çim" },
      { image: "/images/projects/proje-3/p3-03.jpg", alt: "Kırmızı yapraklı ağaç, ibreliler ve terakota yürüyüş yolu aksı" },
      { image: "/images/projects/proje-3/p3-05.jpg", alt: "Mavi ladin, kıvrımlı terakota parkur ve geniş çim alanı" },
      { image: "/images/projects/proje-3/p3-06.jpg", alt: "Bina yan cephesi terakota yürüyüş yolu, bollard armatür ve süs otları" },
      { image: "/images/projects/proje-3/p3-07.jpg", alt: "Büyük boy mavi ladin ve katmanlı çalı bordürü" },
      { image: "/images/projects/proje-3/p3-09.jpg", alt: "Beyaz dolomit çakıl üzerinde damlama sulama hattı ve dekoratif leylek figürü" },
      { image: "/images/projects/proje-3/p3-10.jpg", alt: "Geniş bahçe damlama sulama hatları ve kıvrımlı yürüyüş yolu" },
      { image: "/images/projects/proje-3/p3-08.jpg", alt: "Geniş rulo çim alanı ve yüksek çevre perdeleme bitkilendirmesi" },
    ],
  },

  {
    slug: "kompakt-sehir-villasi-butik-bahce-donusumu",
    title: "Kompakt Şehir Villası Butik Bahçe Dönüşümü",
    seoTitle: "Kompakt Şehir Villası Ahşap Deck ve Kaya Su Çanağı Projesi (Ankara) — ASAF Peyzaj",
    seoDescription:
      "Modern tuğla cepheli şehir villasında altı gizli LED aydınlatmalı ahşap deck platformu, beyaz çakıl içi antrasit adım taşları, doğal kaya su çanağı ve canlı bitki kemeri projesi.",
    category: "BUTİK VİLLA & DECK",
    location: "Çankaya / Ankara",
    areaSize: "160 m²",
    duration: "10 İş Günü",
    scope: "LED'li Ahşap Deck, Adım Taşı, Kaya Su Çanağı, Canlı Kemer",
    summary:
      "Kompakt şehir villası bahçesinde altı gizli LED'li ahşap deck oturma platformu, beyaz çakıl içi adım taşları, doğal kaya oyma su çanağı ve canlı bitki kemeri.",
    answerFirstSummary:
      "160 m²'lik bu kompakt şehir villası bahçesi; altı 2700K gizli LED aydınlatmalı Thermowood ahşap deck oturma platformu, beyaz dolomit çakıl içi antrasit adım taşları, gizli hazneli doğal kaya oyma su çanağı, canlı bitki kemeri (tak) ve yoğun mahremiyet çitiyle 10 iş gününde baştan aşağı yenilendi.",
    coverImage: "/images/services/hizmet-ahsap-deck-hero.jpg",
    storyTitle: "Kompakt Alanda Maksimum Yaşam Konforu ve Butik Otel Atmosferi",
    challengeTitle: "Arazideki Temel Zorluklar ve İhtiyaç Analizi",
    challengeText:
      "Şehir içindeki bitişik/ikiz tuğla villalarda en büyük iki sorun, sınırlı metrekarenin verimsiz kullanımı ve komşu binalardan gelen yakın görüş mesafesidir. Ayrıca şehir gürültüsünü yumuşatacak, çocuk ve evcil hayvanlar için güvenli bir su öğesi ile akşamları keyifle oturulacak sıcak bir platform talep ediliyordu.",
    solutionTitle: "ASAF Peyzaj Mühendislik ve Tasarım Çözümü",
    solutionParagraphs: [
      "Bahçe akıllı bir zonlamayla 3 fonksiyonel alana ayrıldı: giriş bağlantısı, yükseltilmiş ahşap deck salonu ve ferah yeşil oyun/dinlenme alanı. Bina girişinden bahçeye uzanan hatta jeotekstil keçe üzerine beyaz dolomit çakıl serilerek antrasit adım taşlarıyla temiz bir karşılama yolu kuruldu.",
      "Oturma köşesinde hava alan yükseltilmiş karkas üzerine paslanmaz gizli klipsli Thermowood ahşap deck platformu inşa edildi; platformun tüm alt kenarlarına alüminyum difüzör profilli IP67 2700K sıcak lineer LED entegre edilerek gece havada süzülen modern bir görünüm elde edildi.",
      "Komşu sınırları 200+ cm boyunda yoğun Batı Mazısı ve Leylandi çitleriyle kapatıldı, bahçe arka geçişine tırmanıcı bitkilerle kaplı canlı yeşil kemer (tak) eklendi. Köşeye yerleştirilen yeraltı gizli hazneli, yuvarlak dere çakıllı doğal yekpare kaya oyma su çanağı ise sıfır derinlik riskiyle ortama dingin bir su sesi kazandırdı.",
    ],
    specTableTitle: "Projede Uygulanan Teknik Kalemler ve Malzeme Standartları",
    specRows: [
      {
        area: "Oturma Platformu",
        material: "Thermowood Ahşap Deck + Gizli Klips",
        standard: "Yükseltilmiş hava alan karkas + kenar altı IP67 LED",
        benefit: "Kuru, sıcak, çıplak ayak dostu açık hava salonu",
      },
      {
        area: "Giriş Geçiş Yolu",
        material: "Antrasit Bazalt Adım Taşı + Beyaz Dolomit Çakıl",
        standard: "Jeotekstil yabani ot bariyeri + alüminyum kenar profili",
        benefit: "Tuğla cepheyle yüksek kontrastlı, çamursuz geçiş",
      },
      {
        area: "Kompakt Su Öğesi",
        material: "Yekpare Doğal Kaya Oyma Su Çanağı + Dere Çakılı",
        standard: "Yeraltı kapalı devre hazne + 20W sessiz pompa",
        benefit: "%100 çocuk güvenliği, şehir sesini maskeleyen akustik",
      },
      {
        area: "Mahremiyet & Kemer",
        material: "200+ cm Mazı/Leylandi Çit + Canlı Bitki Kemeri",
        standard: "Damlama sulama hattı + çit dibi 2700K uplight spot",
        benefit: "İlk günden tam mahremiyet ve derin gece perspektifi",
      },
    ],
    highlights: [
      "Alt kenarları IP67 sıcak 2700K gizli LED aydınlatmalı yükseltilmiş ahşap deck oturma platformu",
      "Beyaz dolomit çakıl yatağı içinde modern antrasit adım taşı yürüyüş yolu",
      "Doğal yekpare kaya oyma devirdaimli su çanağı ve yuvarlak dere çakılı yatağı",
      "Tırmanıcı bitkilerle kaplı canlı bahçe geçiş kemeri (tak) ve yüksek mazı/leylandi mahremiyet çiti",
      "Çit dipleri boyunca sıcak uplight spotlar ve taze hazır rulo çim",
    ],
    expertNote: {
      text: "Küçük şehir bahçelerini olduğundan 2 kat ferah göstermenin sırrı; orta çim alanını açık bırakıp oturma deck'ini, adım taşlarını ve su çanağını kenar akslara milimetrik yerleştirmektir.",
      author: "ASAF Peyzaj ve Tasarım — Butik Villa Peyzaj Ekibi",
    },
    servicesUsed: [
      { label: "Ahşap Deck & Teras", href: "/services/ahsap-deck-ve-yasam-alanlari" },
      { label: "Süs Havuzu & Kaya Su Çanağı", href: "/services/sus-havuzu-ve-su-ogeleri" },
      { label: "Peyzaj Aydınlatma", href: "/services/peyzaj-aydinlatma" },
      { label: "Sert Zemin & Adım Taşı", href: "/services/yuruyus-yollari-ve-sert-zemin" },
    ],
    catalogLinks: [
      { name: "Leylandi (x Cupressocyparis)", href: "/bitki-katalogu/alic-servisi-x-cupressocyparis-leylandii-blue-jeans" },
      { name: "Alev Çalısı 'Espalyer'", href: "/bitki-katalogu/alev-calisi-espalyer" },
      { name: "Seçkin Bitki Kataloğu", href: "/bitki-katalogu" },
    ],
    faq: [
      { question: "160 m²'lik kompakt bir bahçenin dönüşümü kaç gün sürer?", answer: "Altyapı, ahşap deck, adım taşları, doğal kaya su çanağı, mahremiyet çiti, rulo çim ve LED aydınlatma dahil ortalama 8 ila 10 iş gününde tamamlanır." },
      { question: "Doğal kaya su çanağı çocuklar ve evcil hayvanlar için güvenli midir?", answer: "Evet. Su haznesi yer altında ızgara ve dere çakıllarının altında gizli olduğundan açık derin su birikintisi oluşmaz; %100 güvenlidir." },
      { question: "Ahşap deck altındaki LED şeritler sulama veya yağmurda arıza yapar mı?", answer: "Hayır. IP67 tam su geçirmez silikonlu LED şeritler, alüminyum profiller ve 12V güvenli düşük voltajlı trafolar kullanıldığı için 4 mevsim sorunsuz çalışır." },
      { question: "Canlı bitki kemeri (tak) hangi tırmanıcılarla kaplanır?", answer: "Ankara iklimine dayanıklı yıldız yasemini (korunaklı), hanımeli, Amerikan sarmaşığı veya tırmanıcı güllerle dört mevsim estetik bir yeşil kemer elde edilir." },
    ],
    photos: [
      { image: "/images/projects/proje-4/p4-04.jpg", alt: "Güneşli modern tuğla villa bahçesinde ahşap deck, beyaz çakıl ve antrasit adım taşları" },
      { image: "/images/services/hizmet-sus-havuzu-2.jpg", alt: "Doğal yekpare kaya oyma su çanağı, dere çakılı ve ahşap deck 16:9 görünüm" },
      { image: "/images/projects/proje-4/p4-03.jpg", alt: "Akşamüstü altı gizli LED aydınlatmalı ahşap deck platformu ve adım taşları" },
      { image: "/images/projects/proje-4/p4-01.jpg", alt: "Gece deck altı LED, çit uplight spotları ve canlı bitki kemeri (tak)" },
      { image: "/images/projects/proje-4/p4-05.jpg", alt: "Villa girişinden deck platformuna uzanan beyaz çakıl içi adım taşı geçişi" },
      { image: "/images/projects/proje-4/p4-07.jpg", alt: "Salıncaklı ahşap deck oturma köşesi, rulo çim ve mahremiyet çiti" },
      { image: "/images/projects/proje-4/p4-08.jpg", alt: "Canlı tırmanıcı bitki kemeri (tak) ve yoğun yeşil perdeleme çiti" },
      { image: "/images/projects/proje-4/p4-09.jpg", alt: "Altın saatte ahşap deck, LED kenar ışığı ve bahçe genel görünümü" },
      { image: "/images/projects/proje-4/p4-10.jpg", alt: "Kompakt şehir villası bahçesinde deck, çim ve adım taşı zonlaması" },
    ],
  },
];

export const projectsBySlug: Record<string, ProjectItem> = Object.fromEntries(
  projectsData.map((p) => [p.slug, p])
);
