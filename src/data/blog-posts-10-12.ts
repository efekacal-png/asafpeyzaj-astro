import type { BlogPost } from "./blog-types";

export const blogPosts10to12: BlogPost[] = [
  {
    slug: "otomatik-sulama-sistemi-su-faturasini-ne-kadar-dusurur",
    title: "Otomatik Sulama Sistemi Su Faturasını Ne Kadar Düşürür? Pop-Up ve Damlama Karşılaştırması",
    seoTitle: "Otomatik Sulama Su Faturasını Ne Kadar Düşürür? — ASAF Peyzaj",
    seoDescription:
      "Gizli pop-up sprinkler ve damlama sulama hibrit sistemiyle %30–40 su tasarrufu, hidrolik zonlama hesabı, MP Rotator avantajı ve kışlık hat tahliyesi rehberi.",
    category: "SULAMA & DRENAJ",
    date: "12 Kasım 2026",
    dateIso: "2026-11-12",
    readTime: "8 dk okuma",
    featuredImage: "/images/blog/blog-10-otomatik-sulama-tasarruf.jpg",
    featuredAlt: "Sabah güneşinde çalışan gizli pop-up çim sulama sistemi ve bitki adası damlama sulama hattı",
    serviceHref: "/services/otomatik-sulama-sistemleri",
    serviceLabel: "Otomatik Sulama, Damlama ve Drenaj Sistemleri",
    intro:
      "Hidrolik basınç hesabıyla zonlanmış otomatik sulama sistemi, buharlaşmanın en düşük olduğu şafak saatlerinde (04:30–06:30) çalıştığı ve yağmur sensörüyle yağışta durduğu için elle hortumla sulamaya kıyasla %30 ila %40 arasında su tasarrufu sağlar; çim ve bitkilerde kuruma kaybını sıfırlar.",
    sections: [
      {
        id: "popup-ve-damlama",
        heading: "Neden Çim İçin Pop-Up, Bitkiler İçin Damlama Sulama Kullanılmalı?",
        paragraphs: [
          "Hortumla veya tek tip fıskiyeyle sulama yapıldığında çim alanların bir bölümü göllenirken köşeler kuru kalır, ağaç ve çiçek yapraklarının sürekli ıslanması ise mantar ve külleme hastalıklarını tetikler. Profesyonel sistemlerde çim ve bitki hatları mutlaka ayrı elektrikli selonoid vanalarla (zonlarla) ayrılır.",
          "Çim alanlarda kullandığımız yeni nesil MP Rotator (çoklu jetli) pop-up başlıklar, klasik sisleme yapan sprey başlıklara göre suyu toprağın emebileceği hızda ve rüzgardan savrulmadan dağıttığı için tek başına %25–30 ek su tasarrufu sunar.",
        ],
        table: {
          title: "Elle Sulama vs. Pop-Up + Damlama Hibrit Sistem Karşılaştırması",
          headers: ["Kriter", "Elle Hortumla Sulama", "Otomatik Pop-Up + Damlama"],
          rows: [
            ["Su Tüketimi", "Yüksek (%35–40 buharlaşma & akış kaybı)", "%30–40 daha az su tüketimi"],
            ["Sulama Homojenliği", "Düzensiz (kuru ve aşırı ıslak yamalar)", "Kafa-kafaya örtüşen %100 eşit dağılım"],
            ["Zaman & Emek", "Yazın günde 45–60 dk emek", "Sıfır emek (tam otomatik & Wi-Fi kontrol)"],
            ["Bitki Sağlığı", "Yaprak ıslanmasına bağlı mantar riski", "Kökten damlama ile sıfır mantar riski"],
            ["Tatil Güvencesi", "Komşu veya bahçıvana bağımlı", "Siz tatildeyken bile kusursuz bakım"],
          ],
        },
      },
      {
        id: "hidrolik-hesap",
        heading: "Hidrolik Hesap ve Zonlama Neden Hayati Önem Taşır?",
        paragraphs: [
          "Göz kararı tek bir boruya 15 sprinkler başlığı bağlamak basıncı düşürür, başlıkların yerden tam çıkmasını engeller ve bahçenin yarısını kuru bırakır. ASAF Peyzaj olarak her projeye şebeke su debisini (litre/dakika) ve dinamik basıncını (bar) ölçerek başlıyoruz.",
        ],
        items: [
          { name: "Güneş ve Gölge Zon Ayrımı", description: "Tam güneş alan güney çimleri ile gölgeli kuzey alanları farklı dakikalarda sulanacak şekilde ayrı vanalara bağlanır." },
          { name: "Yağmur ve Don Sensörü", description: "Yağışlı günlerde sistemi otomatik erteleyerek su israfını ve çim çürümesini önler." },
          { name: "Wi-Fi Akıllı Kontrol Ünitesi", description: "Hava sıcaklığına göre sulama süresini otomatik ayarlar; telefonunuzdan anlık müdahale imkanı sunar." },
          { name: "Su Deposu ve Sessiz Hidrofor Entegrasyonu", description: "Şebeke basıncı 2,5 bar'ın altındaysa bahçe sulamasına özel depo ve hidroforla tam performans sağlanır." },
        ],
      },
      {
        id: "kislik-bakim",
        heading: "Ankara Kışında Don Patlamasını Önleyen Tek Adım: Kompresörlü Tahliye",
        paragraphs: [
          "Ankara'da sıcaklık Kasım sonundan itibaren sıfırın altına düşer ve boru içinde kalan su donarak genleşip vanaları çatlatabilir. Kurulum sırasında ana vana kolektörüne bıraktığımız hızlı tahliye bağlantısından sonbaharda kompresörle basınçlı hava basılarak tüm borulardaki su 15 dakikada boşaltılır; sistem -25°C'de dahi tek bir arıza vermeden kışı atlatır.",
        ],
        quote: {
          text: "Doğru projelendirilmiş bir otomatik sulama sistemi, hem sağladığı su tasarrufu hem de kuruyan rulo çim ve ağaçları yenileme masrafını ortadan kaldırmasıyla kendi maliyetini 2–3 yaz sezonunda amorti eder.",
          author: "ASAF Peyzaj ve Tasarım — Sulama Mühendislik Ekibi",
        },
        cta: { label: "Otomatik Sulama ve Drenaj Hizmetimizi İnceleyin", href: "/services/otomatik-sulama-sistemleri" },
      },
    ],
    faq: [
      { question: "Günün en doğru sulama saati hangisidir?", answer: "Sabah 04:30 ile 06:30 arasıdır. Rüzgar en düşük seviyededir, buharlaşma minimumdur ve güneş doğduğunda yapraklar hızla kuruduğu için mantar oluşmaz." },
      { question: "MP Rotator başlık ile klasik sprey başlık arasındaki fark nedir?", answer: "MP Rotator başlıklar suyu sis gibi savurmak yerine rüzgara dayanıklı çoklu ince jetler halinde toprağın emebileceği hızda verir; klasik spreylere göre %25–30 daha az su harcar." },
      { question: "Şebeke suyu basıncı düşükse sistem çalışır mı?", answer: "Keşifte dinamik basınç ve debiyi ölçüyoruz; yetersizse bahçe sulamasına özel su deposu ve sessiz hidrofor entegre ederek sistemi tam verimle çalıştırıyoruz." },
      { question: "Mevcut çimli bahçeme zarar vermeden otomatik sulama kurulabilir mi?", answer: "Evet. Çimi dar şeritler halinde kaldırarak boruları yerleştirip aynı gün geri seriyoruz; 10–14 gün içinde kanal izleri tamamen kaybolur." },
      { question: "Damlama sulama boruları çakıl veya malç altında gizlenebilir mi?", answer: "Evet. Basınç dengeleyici kahverengi/siyah damlama boruları ağaç kabuğu malç veya dolomit çakıl altında tamamen görünmez biçimde çalışır." },
      { question: "Hangi marka sulama ekipmanlarını kullanıyorsunuz?", answer: "Yedek parça garantili, uzun ömürlü dünya standardı Hunter ve Rain Bird profesyonel vana, başlık ve akıllı kontrol ünitelerini kullanıyoruz." },
    ],
    catalogLinks: [
      { name: "Seçkin Bitki Kataloğu", href: "/bitki-katalogu" },
      { name: "Alev Çalısı 'Espalyer'", href: "/bitki-katalogu/alev-calisi-espalyer" },
      { name: "Adaçayı 'Blue Armor'", href: "/bitki-katalogu/adacayi-blue-armor" },
    ],
    sources: [
      { label: "US EPA WaterSense — Akıllı Peyzaj Sulama Tasarruf Verileri", url: "https://www.epa.gov/watersense/outdoors" },
      { label: "ASAF Peyzaj Otomatik Sulama ve Drenaj Sistemleri", url: "https://asafpeyzaj.com/services/otomatik-sulama-sistemleri" },
    ],
    tags: ["Otomatik Sulama", "Damlama Sulama", "Su Tasarrufu", "Pop-Up Sprinkler", "MP Rotator"],
  },

  {
    slug: "bahcede-su-gollenmesi-ve-drenaj-cozumu",
    title: "Bahçede Su Göllenmesi ve Çim Çürümesi Nasıl Önlenir? Yeraltı Drenaj Sistemi Rehberi",
    seoTitle: "Bahçede Su Göllenmesi ve Yeraltı Drenaj Çözümü — ASAF Peyzaj",
    seoDescription:
      "Killi topraklarda ve eğimli villa bahçelerinde su birikmesini, çim kök çürümesini ve bina temeli nemlenmesini önleyen Fransız drenaj ve yüzey tahliye rehberi.",
    category: "SULAMA & DRENAJ",
    date: "8 Kasım 2026",
    dateIso: "2026-11-08",
    readTime: "7 dk okuma",
    featuredImage: "/images/blog/blog-11-bahce-drenaj-sistemi.jpg",
    featuredAlt: "Modern villa bahçesinde çim ve taş kenarı boyunca temiz çakıl drenaj kanalı",
    serviceHref: "/services/otomatik-sulama-sistemleri",
    serviceLabel: "Otomatik Sulama, Damlama ve Drenaj Sistemleri",
    intro:
      "Yağmurdan 24 saat sonra hâlâ bahçenizde su birikiyor, çimleriniz yosunlaşıp sararıyor veya bina bodrum duvarlarında rutubet oluşuyorsa çözüm yeraltı delikli drenaj (Fransız drenaj), jeotekstil filtre sargılı çakıl hendekler ve yüzey ızgara kanallarının doğru eğimle yağmur suyu hattına bağlanmasıdır.",
    sections: [
      {
        id: "drenaj-yontemleri",
        heading: "Bahçedeki Su Sorununa Göre 4 Temel Drenaj Çözümü",
        paragraphs: [
          "Ankara'nın İncek, Gölbaşı, Alacaatlı ve Çayyolu bölgelerinde sıkça karşılaşılan ağır killi alt toprak, yağmur suyunun yeraltına süzülmesini yavaşlatır. Ayrıca eğimli parsellerde üst komşudan veya yoldan gelen yüzey suları bahçenin alt kotunda ve bina temelinde toplanır.",
        ],
        table: {
          title: "Bahçe Drenaj Sistemleri Karşılaştırma Tablosu",
          headers: ["Drenaj Türü", "Çözdüğü Sorun", "Temel Bileşenler", "Görünüm"],
          rows: [
            ["Yeraltı Fransız Drenajı", "Çim altında su göllenmesi & kök çürümesi", "100'lük delikli boru + 16–32 mm çakıl + jeotekstil", "Tamamen toprak/çim altında gizli"],
            ["Yüzey Izgara Kanalı", "Teras, otopark ve girişte yüzey akışı", "Polimer/paslanmaz ızgaralı drenaj kanalı", "Sert zeminle sıfır kot modern çizgi"],
            ["Bina Çevresi Drenaj", "Bodrum/temel rutubeti ve nemlenme", "Temel çevre drenaj hattı + kontrol rögarı", "Dekoratif çakıl bandı altında gizli"],
            ["Yağmur Suyu Toplama Havuzu", "Aşırı sağanak yükü & erozyon kontrolü", "Yeraltı modüler sızdırma/depolama haznesi", "Görünmez (sulamada tekrar kullanılabilir)"],
          ],
        },
      },
      {
        id: "jeotekstil-neden-sart",
        heading: "Drenaj Borusunun 2 Yılda Tıkanmaması İçin 4 Uygulama Standardı",
        paragraphs: [
          "Çıplak delikli drenaj borusunu doğrudan toprağa gömmek en büyük hatadır; ince kil ve çamur 1–2 kış içinde boru deliklerini tamamen tıkar. Profesyonel drenaj uygulaması şu 4 katmanla ömür boyu çalışır:",
        ],
        items: [
          { name: "1. Minimum %1–2 Cazibe Eğimi", description: "Her 10 metrede en az 10–20 cm düşüş verilerek suyun boru içinde durmadan akması sağlanır." },
          { name: "2. Yüksek Geçirgenlikli Jeotekstil Bohçalama", description: "Hendek önce jeotekstil keçe ile serilir, çakıl ve boru yerleştirildikten sonra üstten tekrar keçe ile sarılarak çamur girişi kesilir." },
          { name: "3. Yıkanmış 16–32 mm Dere Çakılı", description: "Tozlu kırmataş yerine yuvarlak yıkanmış dere çakılı kullanılarak su akış boşlukları maksimum tutulur." },
          { name: "4. Kontrol ve Temizlik Rögarları", description: "Hat dönüş noktalarına konulan gizli yeşil rögar kapakları sayesinde sistem gerektiğinde kolayca kontrol edilir." },
        ],
        quote: {
          text: "Özellikle eğimli İncek, Gölbaşı ve Çayyolu arazilerinde peyzaj uygulamasından önce doğru drenaj hattını kurmak, hem bina temelini rutubetten hem de yeni dikilen ağaçları kök çürümesinden korur.",
          author: "ASAF Peyzaj ve Tasarım — Altyapı ve Drenaj Ekibi",
        },
      },
      {
        id: "erozyon-ve-toprak",
        heading: "Eğimli Bahçelerde Erozyon Önleme ve Yağmur Suyu Yönetimi",
        paragraphs: [
          "Eğimli şevlerde yoğun sağanak yağışlar verimli üst toprağı yürüyüş yollarına ve komşu parsellere sürükler. Bu alanlarda derin köklü yer örtücü bitkiler (yatay ardıç, biberiye, kaya sarmaşığı), doğal taş teraslama ve tepe noktasına çekilen kuşaklama drenaj kanalıyla hem erozyonu durduruyor hem de estetik bir kaya bahçesi kazanıyoruz.",
        ],
        cta: { label: "Otomatik Sulama ve Drenaj Hizmetimizi İnceleyin", href: "/services/otomatik-sulama-sistemleri" },
      },
    ],
    faq: [
      { question: "Drenaj borusu için minimum eğim ne olmalıdır?", answer: "Suyun kendi cazibesiyle tıkanmadan akabilmesi için minimum %1 (her 10 metrede 10 cm düşüş) eğim verilmesi standarttır." },
      { question: "Toplanan drenaj suyu bahçe sulamasında tekrar kullanılabilir mi?", answer: "Evet. Drenaj ve çatı oluk suları yeraltı yağmur suyu toplama deposuna yönlendirilip filtre edilerek bahçe sulamasında ücretsiz değerlendirilebilir." },
      { question: "Çim serilmiş mevcut bir bahçeye sonradan drenaj yapılır mı?", answer: "Evet. Su biriken akslar boyunca dar hendek açılarak drenaj hattı çekilir ve üstü taze toprak + rulo çim yamasıyla birkaç gün içinde iz bırakmadan kapatılır." },
      { question: "Çatılardan inen yağmur olukları bahçeye mi bırakılmalıdır?", answer: "Hayır. Çatı olukları doğrudan çime veya bina dibine bırakıldığında lokal göllenme ve temel nemi yapar; mutlaka yeraltı kapalı boruyla ana drenaj hattına bağlanmalıdır." },
      { question: "Drenaj borusu ne kadar derine gömülmelidir?", answer: "Çim altı Fransız drenajında genellikle 35–50 cm derinlik, bina çevre drenajında ise temel kotuna uygun derinlik uygulanır." },
      { question: "Bahçedeki yosunlaşmanın sebebi drenaj eksikliği midir?", answer: "Çoğunlukla evet. Yetersiz drenaj, aşırı gölge ve sıkışık killi toprak birleştiğinde çim zayıflar ve yerini yosun alır." },
    ],
    catalogLinks: [
      { name: "Ardıç 'Chandler'", href: "/bitki-katalogu/ardic-chandler" },
      { name: "Seçkin Bitki Kataloğu", href: "/bitki-katalogu" },
    ],
    sources: [
      { label: "TMMOB Peyzaj Mimarları Odası — Altyapı ve Drenaj Standartları", url: "https://www.peyzaj.org.tr/" },
      { label: "ASAF Peyzaj Otomatik Sulama ve Drenaj", url: "https://asafpeyzaj.com/services/otomatik-sulama-sistemleri" },
    ],
    tags: ["Bahçe Drenajı", "Fransız Drenaj", "Su Göllenmesi", "Erozyon Kontrolü", "Altyapı"],
  },

  {
    slug: "kucuk-villa-bahceleri-icin-sus-havuzu-ve-kaya-canagi",
    title: "Küçük Villa Bahçeleri İçin Süs Havuzu ve Doğal Kaya Su Çanağı: Bakım ve Güvenlik Rehberi",
    seoTitle: "Küçük Bahçeler İçin Süs Havuzu ve Kaya Su Çanağı Rehberi — ASAF Peyzaj",
    seoDescription:
      "Kompakt şehir villalarında 1–2 m² alanda kurulabilen doğal kaya oyma devirdaimli su çanağı ve modern süs havuzlarının güvenlik, elektrik tüketimi ve kış koruması.",
    category: "HAVUZ & SU ÖĞELERİ",
    date: "4 Kasım 2026",
    dateIso: "2026-11-04",
    readTime: "7 dk okuma",
    featuredImage: "/images/blog/blog-12-dogal-kaya-su-canagi.jpg",
    featuredAlt: "Kompakt villa bahçesinde dere çakılı üzerinde doğal yekpare kaya oyma devirdaimli su çanağı",
    serviceHref: "/services/sus-havuzu-ve-su-ogeleri",
    serviceLabel: "Süs Havuzu, Su Öğeleri ve Havuz Çevresi Peyzajı",
    intro:
      "100–200 m²'lik kompakt şehir villası bahçelerinde dahi yalnızca 1–2 m² alanda kurulabilen gizli hazneli doğal kaya su çanakları (devirdaimli taş çeşme), açık derin su birikintisi oluşturmadığı için çocuklar ve evcil hayvanlar açısından %100 güvenlidir ve şehir gürültüsünü maskeleyen dingin bir su sesi sunar.",
    sections: [
      {
        id: "kompakt-su-ogeleri",
        heading: "Küçük Bahçelerde En Çok Tercih Edilen 4 Su Öğesi",
        paragraphs: [
          "Sıra ve ikiz villa bahçelerinde büyük bir yüzme havuzu için yer olmasa da suyun serinletici ve sakinleştirici etkisini mekana taşımak son derece kolaydır. Kapalı devre devirdaimli sistemler, suyu yer altındaki gizli hazneden sürekli döndürdüğü için şebekeye sürekli bağlı kalmaz ve neredeyse sıfır su tüketir.",
        ],
        table: {
          title: "Kompakt Su Öğeleri — Alan, Güvenlik, Elektrik ve Bakım Tablosu",
          headers: ["Su Öğesi", "Gerekli Alan", "Çocuk Güvenliği", "Pompa Gücü & Bakım"],
          rows: [
            ["Doğal Kaya Oyma Su Çanağı", "1 – 2,5 m²", "%100 güvenli (gizli hazne)", "15W–25W · Çok düşük bakım"],
            ["Duvar Su Perdesi / Şelale", "Duvar hattı (1,5–3 m)", "Yüksek (sığ toplama kanalı)", "25W–45W · Aylık filtre kontrolü"],
            ["Yıldız / Geometrik Süs Havuzu", "4 – 12 m²", "Sığ (30–40 cm) tasarım", "35W–60W · UV filtre + IP68 LED"],
            ["Dere Çakıllı Taş Küre / Monolit", "1 – 1,5 m²", "%100 güvenli (sıfır derinlik)", "15W–20W · Minimum bakım"],
          ],
        },
      },
      {
        id: "kurulum-ve-akustik",
        heading: "Gizli Hazne Kurulumu ve Şehir Gürültüsünü Maskeleyen Su Sesi",
        paragraphs: [
          "Özellikle Çankaya, Çayyolu ve Ümitköy gibi şehir içi yerleşimlerde trafik veya komşu seslerini doğal biçimde yumuşatmanın en zarif yolu ahşap deck oturma alanının 2–3 metre yakınına yerleştirilen bir doğal kaya su çanağıdır. Suyun taştan yuvarlak dere çakıllarına süzülürken çıkardığı doğal akustik ses, bahçede anında bir huzur alanı oluşturur.",
        ],
        items: [
          { name: "Yeraltı Fiberglass / HDPE Gizli Hazne", description: "Sızdırmaz hazne toprak altına gömülür, üzeri paslanmaz taşıyıcı ızgara ve yuvarlak dere çakıllarıyla tamamen gizlenir." },
          { name: "Ultra Sessiz Manyetik Dalgıç Pompa", description: "Su akış hızı vana üzerinden isteğe göre yumuşak şırıltıdan canlı akışa ayarlanabilir." },
          { name: "12V IP68 Su Altı / Taş Vurgu Işığı", description: "Akşam saatlerinde suyun yüzey hareketini ve kaya dokusunu sıcak 2700K ışıkla öne çıkarır." },
        ],
      },
      {
        id: "bakim-ve-kis",
        heading: "Yosunsuz, Sivrisineksiz ve Kışa Dayanıklı Kullanım",
        paragraphs: [
          "Sivrisinekler yalnızca durgun sularda ürer; kapalı devre pompa suyu sürekli hareket halinde tuttuğu için ne sivrisinek ne koku oluşur. Ankara'da Kasım sonunda şiddetli donlar başlamadan önce haznedeki su tek tahliye vanasıyla boşaltılıp pompa kuru ortamda saklandığında taş çanak onlarca yıl çatlamadan dayanır.",
        ],
        quote: {
          text: "Kompakt bir bahçede ahşap deck oturma alanının hemen yanına yerleştirilen dere çakıllı doğal kaya su çanağı ve sıcak bir spot ışık, bahçenin tüm atmosferini tek hamlede butik otel kalitesine taşır.",
          author: "ASAF Peyzaj ve Tasarım — Su Öğeleri Tasarım Ekibi",
        },
        cta: { label: "Süs Havuzu ve Su Öğeleri Hizmetimizi İnceleyin", href: "/services/sus-havuzu-ve-su-ogeleri" },
      },
    ],
    faq: [
      { question: "Kaya su çanağının pompası ses yapar mı?", answer: "Hayır. Yer altındaki izole hazne içinde çalışan yeni nesil manyetik dalgıç pompalar tamamen sessizdir; duyduğunuz tek ses suyun doğal taştan süzülme sesidir." },
      { question: "Su şebekesine sürekli bağlı kalması gerekir mi?", answer: "Gerekmez. Kapalı devre aynı suyu döndürür; yaz sıcağında buharlaşan suyu haftada bir bahçe hortumuyla tamamlamak veya otomatik şamandıra eklemek yeterlidir." },
      { question: "Süs havuzu kışın çalışmaya devam edebilir mi?", answer: "Ankara'da şiddetli don dönemlerinde (-5°C ve altı) donma genleşmesini önlemek için suyun boşaltılıp ilkbaharda tekrar devreye alınmasını öneriyoruz." },
      { question: "Doğal kaya su çanağının kurulumu kaç gün sürer?", answer: "Zemin kazısı, gizli hazne yerleşimi, elektrik bağlantısı, kaya montajı ve çevre dere çakılı/bitkilendirme dahil 1 ila 2 iş gününde tamamlanır." },
      { question: "Suyun yosunlanmaması için kimyasal kullanmak gerekir mi?", answer: "Gölge/yarı gölge konumlandırma ve UV filtreli sirkülasyon yosunu büyük ölçüde önler; gerekirse bitkiler ve kuşlar için zararsız biyolojik su berraklaştırıcılar kullanılabilir." },
      { question: "Süs havuzuna balık (Koi / Japon balığı) konulabilir mi?", answer: "Kaya su çanakları sığ olduğu için balık uygun değildir; balık beslemek isteyen müşterilerimiz için en az 80–100 cm derinlikte biyolojik filtrasyonlu özel süs havuzları tasarlıyoruz." },
    ],
    catalogLinks: [
      { name: "Japon Akçaağacı", href: "/bitki-katalogu/japon-akcaagaci" },
      { name: "Seçkin Bitki Kataloğu", href: "/bitki-katalogu" },
    ],
    sources: [
      { label: "TMMOB Peyzaj Mimarları Odası", url: "https://www.peyzaj.org.tr/" },
      { label: "ASAF Peyzaj Süs Havuzu ve Su Öğeleri", url: "https://asafpeyzaj.com/services/sus-havuzu-ve-su-ogeleri" },
    ],
    tags: ["Kaya Su Çanağı", "Süs Havuzu", "Kompakt Bahçe", "Su Öğeleri", "Taş Çeşme"],
  },
];
