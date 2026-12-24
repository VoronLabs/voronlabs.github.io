/* ==========================================================================
   VoronLabs Modular Data Catalog
   Add future games to GAMES[] to extend the studio portfolio automatically.
   ========================================================================== */

export const STUDIO = Object.freeze({
  name: "VoronLabs",
  email: "voronlabs1@gmail.com",
  siteUrl: "https://voronlabs.github.io/",
  privacyUrl: "https://voronlabs.github.io/turinggate-legal/",
  magnetoPrivacyUrl: "https://voronlabs.github.io/magnetopress-legal/",
  batteryPrivacyUrl: "https://voronlabs.github.io/batterydefender-legal/",
  appAdsUrl: "./app-ads.txt",
  playUrl: "https://play.google.com/store/apps/details?id=com.voronlabs.turinggate",
  batteryPlayUrl: null, // Yayına geçince: "https://play.google.com/store/apps/details?id=com.voronlabs.batterydefender"
  magnetoPlayUrl: null, // Yayına geçince: "https://play.google.com/store/apps/details?id=com.voronlabs.magnetopress"
  year: 2026,
});

export const STATS = Object.freeze([
  { value: "21", label: { tr: "Desteklenen Dil", en: "Supported Languages" } },
  { value: "8", label: { tr: "Özgün Elebaşı Düellosu", en: "Unique Boss Duels" } },
  { value: "10", label: { tr: "Farklı Hikâye Sonu", en: "Story Endings" } },
  { value: "100%", label: { tr: "Çevrimdışı Oynanabilir", en: "Playable Offline" } },
]);

export const PILLARS = Object.freeze([
  {
    id: "inspect",
    accent: "cyan",
    icon: "scan",
    title: {
      tr: "3 Kanallı Tarama & UV Mercek",
      en: "3-Channel Scan & UV Lens",
    },
    desc: {
      tr: "X-Ray, EKG ve nöral taramayla biyometrik izleri incele; UV mercekle 10 tür gizli AI işaretini yakala ve evrak masasında vize, mühür, göz bebeği ile sağlık raporunu çapraz kontrol et.",
      en: "Analyze suspects through X-Ray, ECG, and neural scans, reveal 10 hidden synthetic marks with the UV lens, and cross-check visas, seals, pupil response, and health reports on the document desk.",
    },
  },
  {
    id: "interrogate",
    accent: "uv",
    icon: "chat",
    title: {
      tr: "Turing Sorgusu & Zırh Bypass",
      en: "Turing Interrogation & Bypass",
    },
    desc: {
      tr: "Her şüpheliye yalnızca şüpheye uyan soruyla yalanı yakala. Kanıt bırakmayan zırhlı kopyaların savunmasını devre, sıra ya da kilit mini oyunlarıyla kır.",
      en: "Expose lies by choosing the exact interrogation question matching your suspicion. Crack armored copies with three rapid bypass mini-games: circuit, sequence, or lock.",
    },
  },
  {
    id: "bosses",
    accent: "gold",
    icon: "shield",
    title: {
      tr: "8 Elebaşı & Değişen Vardiya Kuralları",
      en: "8 Boss Duels & Daily Rules",
    },
    desc: {
      tr: "Yasaklı sektörler ve nabız sınırları her gün değişir. Her 5 günde bir özel mini oyunuyla gelen 8 elebaşıyla yüzleş; Gün 40 maratonu, sonsuz mod ve 30 saniyelik Siber Hücum'a gir.",
      en: "Banned sectors, ID rules, and pulse limits shift every day. Confront 8 bosses with unique mini-games, survive the Day 40 gauntlet, and test your speed in Cyber Rush.",
    },
  },
  {
    id: "story",
    accent: "emerald",
    icon: "branch",
    title: {
      tr: "Sonuçları Olan Hikâye & 10 Son",
      en: "Branching Story & 10 Endings",
    },
    desc: {
      tr: "Rüşvet teklifleri, diplomatlar, ikizler ve sığınmacılar arasında karar ver. Gazete küpürleri ve gizli dosyalar eşliğinde üç fraksiyonun dengesini değiştir, 10 sondan birine ulaş.",
      en: "Navigate bribes, diplomats, twins, and refugees. Shape three competing factions across newspaper clippings and secret files to unlock 10 distinct endings.",
    },
  },
]);

export const SCREENSHOTS = Object.freeze([
  {
    id: "uv",
    title: {
      tr: "UV Mercek & Tarama",
      en: "UV Lens & Biometric Scan",
    },
    caption: {
      tr: "Gizli devre izini mühürle, X-Ray ve çanta kontrolüyle kanıtı doğrula.",
      en: "Lock hidden matrix marks under UV light and verify X-Ray & bag scans.",
    },
  },
  {
    id: "interrogation",
    title: {
      tr: "Turing Sorgusu",
      en: "Turing Interrogation",
    },
    caption: {
      tr: "Üç soru türünden şüpheye uyanı seç ve çelişkiyi yakala.",
      en: "Pick the question matching your suspicion to expose synthetic tells.",
    },
  },
  {
    id: "desk",
    title: {
      tr: "Evrak Masası",
      en: "Document Desk",
    },
    caption: {
      tr: "Vize, mühür, sağlık raporu ve göz bebeği tepkisini tek masada incele.",
      en: "Inspect visa validity, hidden seals, health reports, and pupil delay.",
    },
  },
  {
    id: "duel",
    title: {
      tr: "Elebaşı Düellosu",
      en: "Boss Duel",
    },
    caption: {
      tr: "Kara Dul'un Yalan Ağı dâhil 8 elebaşına özel yüksek tempolu mini oyunlar.",
      en: "High-stakes bespoke mini-games for all 8 bosses, including Dark Widow.",
    },
  },
]);

export const GAMES = Object.freeze([
  {
    id: "turing-gate",
    featured: true,
    icon: "assets/icon-256.png",
    name: "Turing Gate",
    status: { tr: "Android · Google Play", en: "Android · Google Play" },
    statusTone: "emerald",
    subtitle: {
      tr: "Siberpunk Sınır Güvenliği & Dedektiflik Oyunu",
      en: "Cyberpunk Border Security & Deduction Game",
    },
    description: {
      tr: "Tek elle dikey oynanış için tasarlanmış, 21 dil destekli, tamamen çevrimdışı oynanabilir taktiksel inceleme ve hikâye oyunu. Hesap açma ve uygulama içi satın alma yok.",
      en: "Designed for one-handed portrait play across 21 languages and fully playable offline. No accounts, no sign-in, and no in-app purchases.",
    },
    specs: {
      tr: [
        "Android (ARM64)",
        "21 Dil (RTL destekli)",
        "Çevrimdışı Oynanabilir",
        "Tek Elle Dikey",
        "Renk Körü Modu",
        "30 / 60 / 120 FPS",
        "Hesap & IAP Yok",
      ],
      en: [
        "Android (ARM64)",
        "21 Languages (RTL Ready)",
        "Playable Offline",
        "One-Handed Portrait",
        "Colorblind Mode",
        "30 / 60 / 120 FPS",
        "No Accounts or IAP",
      ],
    },
    playUrl: STUDIO.playUrl,
    privacyUrl: STUDIO.privacyUrl,
  },
  {
    id: "magneto-press",
    featured: true,
    icon: "assets/magneto-icon-256.png",
    name: "Magneto Press",
    status: { tr: "Yakında · Google Play", en: "Coming Soon · Google Play" },
    statusTone: "gold",
    subtitle: {
      tr: "Tek Elle Manyetik Hurda Presi & Arcade Oyunu",
      en: "One-Hand Magnetic Scrap Crusher & Arcade Game",
    },
    description: {
      tr: "Mıknatıs girdabıyla uçan hurdaları iki kızgın dişlinin arasına çek, 30 bölüm ve 5 dev boss'u ez, atölyeni ve kalıcı Yetenek Ağacını geliştir. 21 dil, %100 çevrimdışı oynanabilir, hesap ve IAP yok.",
      en: "Pull flying scrap into twin molten gears with a magnetic vortex, crush 30 levels and 5 giant bosses, and upgrade your Workshop and permanent Talent Tree. 21 languages, 100% playable offline, no accounts or IAP.",
    },
    specs: {
      tr: [
        "Android (ARM64)",
        "30 Bölüm & 5 Dev Boss",
        "21 Dil (RTL destekli)",
        "Çevrimdışı Oynanabilir",
        "Tek Elle Dikey",
        "Renk Körü Modu",
        "30 / 60 / 120 FPS",
        "Hesap & IAP Yok",
      ],
      en: [
        "Android (ARM64)",
        "30 Levels & 5 Giant Bosses",
        "21 Languages (RTL Ready)",
        "Playable Offline",
        "One-Handed Portrait",
        "Colorblind Mode",
        "30 / 60 / 120 FPS",
        "No Accounts or IAP",
      ],
    },
    playUrl: STUDIO.magnetoPlayUrl,
    privacyUrl: STUDIO.magnetoPrivacyUrl,
  },
  {
    id: "battery-defender",
    featured: true,
    icon: "assets/battery-icon-256.png",
    name: { tr: "Batarya Savunucu", en: "Battery Defender" },
    status: { tr: "Yakında · Google Play", en: "Coming Soon · Google Play" },
    statusTone: "gold",
    subtitle: {
      tr: "Telefonun İçinde Geçen Arcade Savunma Oyunu",
      en: "Arcade Defense Game Set Inside a Phone",
    },
    description: {
      tr: "Siber böcekleri ez, tuzak hata pencerelerini kapat ve 90 saniye boyunca bataryayı koru. Her biri ayrı yöntemle yenilen 4 boss, günlük görevler ve 3 mod. 21 dil, internetsiz oynanabilir; hesap ve uygulama içi satın alma yok.",
      en: "Smash cyber bugs, close trap error windows, and keep the battery alive for 90 seconds. 4 bosses that each fall in their own way, daily quests, and 3 modes. 21 languages, playable offline, no accounts, and no in-app purchases.",
    },
    specs: {
      tr: ["Android (ARM64)", "4 Boss & 3 Mod", "21 Dil (RTL destekli)", "Çevrimdışı Oynanabilir", "Tek Elle Dikey", "Renk Körü Modu", "30 / 60 / 120 FPS", "Hesap & IAP Yok"],
      en: ["Android (ARM64)", "4 Bosses & 3 Modes", "21 Languages (RTL Ready)", "Playable Offline", "One-Handed Portrait", "Colorblind Mode", "30 / 60 / 120 FPS", "No Accounts or IAP"],
    },
    playUrl: STUDIO.batteryPlayUrl,
    privacyUrl: STUDIO.batteryPrivacyUrl,
  },
  {
    id: "next-project",
    featured: false,
    name: { tr: "Sıradaki VoronLabs Projesi", en: "Next VoronLabs Title" },
    status: { tr: "Ar-Ge Aşamasında", en: "In R&D" },
    statusTone: "cyan",
    subtitle: {
      tr: "Yeni taktiksel ve arcade mobil deneyimler",
      en: "New tactical and arcade mobile experiences",
    },
    description: {
      tr: "VoronLabs; çevrimdışı çalışabilen, gizliliğe saygılı, sade ama derin mekanikli mobil oyunlar geliştirmeye odaklanır. Yeni projeler hazır oldukça bu katalogda yerini alacak.",
      en: "VoronLabs builds focused, offline-capable, privacy-respecting mobile games with deep loops. Upcoming releases will appear right here in the studio catalog.",
    },
    specs: {
      tr: ["Çevrimdışı Öncelikli", "Gizlilik Odaklı", "Mobil Yerel"],
      en: ["Offline-First", "Privacy-First", "Mobile Native"],
    },
  },
]);

export const FAQS = Object.freeze([
  {
    q: {
      tr: "VoronLabs oyunları internet olmadan oynanabilir mi?",
      en: "Can I play VoronLabs games offline?",
    },
    a: {
      tr: "Evet. Bütün VoronLabs oyunları (Turing Gate, Magneto Press ve Batarya Savunucu) internet bağlantısı olmadan oynanabilir. Çevrimdışı olduğunda reklam istenmez ve cihazdan veri çıkmaz.",
      en: "Yes. All VoronLabs games (Turing Gate, Magneto Press, and Battery Defender) can be played without an internet connection. While offline, no ads are requested and no data leaves your device.",
    },
  },
  {
    q: {
      tr: "Oyun ilerlemem nerede saklanır?",
      en: "Where is my game progress stored?",
    },
    a: {
      tr: "İlerlemen, ayarların ve açtığın içerikler yalnızca kendi cihazında saklanır; VoronLabs sunucularında hesap veya kişisel veri tutulmaz. Magneto Press'te ayrıca Ayarlar > Kayıt Yedek menüsünden çevrimdışı MP1-... yedek koduyla cihazlar arası aktarım yapabilirsin.",
      en: "Your progress, settings, and unlocks are stored locally on your device. VoronLabs operates no user accounts or servers. In Magneto Press, you can also transfer saves offline using an MP1-... backup code under Settings > Save Backup.",
    },
  },
  {
    q: {
      tr: "Reklam ve gizlilik rızası tercihlerimi nasıl değiştirebilirim?",
      en: "How do I update my ad & privacy consent preferences?",
    },
    a: {
      tr: "Yasal olarak gerekli bölgelerde (AEA, Birleşik Krallık, İsviçre vb.) ilk açılışta Google UMP rıza ekranı gösterilir. Tercihlerini istediğin zaman oyun içindeki Ayarlar > Gizlilik / Gizlilik tercihleri menüsünden güncelleyebilirsin.",
      en: "In regions where required (such as the EEA, UK, and Switzerland), Google UMP prompts for your consent. You can review or change your preferences at any time inside the game via Settings > Privacy / Privacy options.",
    },
  },
  {
    q: {
      tr: "Hangi diller ve erişilebilirlik seçenekleri destekleniyor?",
      en: "Which languages and accessibility options are supported?",
    },
    a: {
      tr: "Oyunlarımızda Türkçe ve İngilizce dâhil 21 dil (Arapça, Farsça ve İbranice için sağdan sola dizilim dâhil), renk körü modu, flaş/sarsıntı azaltma seçeneği, grafik kalitesi ve 30/60/120 hedef FPS desteği bulunur.",
      en: "Our games support 21 languages (including full RTL layout for Arabic, Persian, and Hebrew), colorblind mode, reduced-flash/shake options, graphics quality settings, and 30/60/120 target FPS.",
    },
  },
]);
