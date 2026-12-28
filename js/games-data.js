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
  glitchPrivacyUrl: "https://voronlabs.github.io/glitchmaster-legal/",
  dungeonPrivacyUrl: "https://voronlabs.github.io/dungeoncrawl-legal/",
  copyPrivacyUrl: "https://voronlabs.github.io/copyandcaos-legal/",
  donerPrivacyUrl: "https://voronlabs.github.io/perfectslice-legal/",
  appAdsUrl: "./app-ads.txt",
  playUrl: "https://play.google.com/store/apps/details?id=com.voronlabs.turinggate",
  batteryPlayUrl: null, // Yayına geçince: "https://play.google.com/store/apps/details?id=com.voronlabs.batterydefender"
  magnetoPlayUrl: null, // Yayına geçince: "https://play.google.com/store/apps/details?id=com.voronlabs.magnetopress"
  glitchPlayUrl: null, // Yayına geçince: "https://play.google.com/store/apps/details?id=com.voronlabs.glitchmaster"
  dungeonPlayUrl: null, // Yayına geçince: "https://play.google.com/store/apps/details?id=com.voronlabs.dungeoncrawl"
  copyPlayUrl: null, // Yayına geçince: "https://play.google.com/store/apps/details?id=com.voronlabs.copyandcaos"
  donerPlayUrl: null, // Yayına geçince: "https://play.google.com/store/apps/details?id=com.voronlabs.perfectslice"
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
    id: "glitch-master",
    featured: true,
    icon: "assets/glitch-icon-256.png",
    name: "Glitch Master",
    status: { tr: "Yakında · Google Play", en: "Coming Soon · Google Play" },
    statusTone: "gold",
    subtitle: {
      tr: "Kahramanı Değil, Oyunun Kendisini Oynadığın Platform Oyunu",
      en: "A Platformer Where You Play the Game Itself",
    },
    description: {
      tr: "Kendini dünyanın en hızlı oyuncusu sanan Sör Vın'ı durdur: basacağı bloğu sil, önüne dişli sandık koy, yerçekimini ters çevir. 4 dünyada 32 bölüm, bitmeyen maraton ve günlük görevler. 21 dil, internetsiz oynanabilir; hesap ve uygulama içi satın alma yok.",
      en: "Stop Sir Zoom, who thinks he is the fastest gamer in the world: erase the block he is about to land on, leave a chest with teeth in his way, and flip gravity. 32 levels across 4 worlds, an endless marathon, and daily tasks. 21 languages, playable offline, no accounts, and no in-app purchases.",
    },
    specs: {
      tr: ["Android (ARM64)", "32 Bölüm & Maraton", "21 Dil (RTL destekli)", "Çevrimdışı Oynanabilir", "Tek Elle Dikey", "Sarsıntı ve Flaş Kapatma", "Hesap & IAP Yok"],
      en: ["Android (ARM64)", "32 Levels & Marathon", "21 Languages (RTL Ready)", "Playable Offline", "One-Handed Portrait", "Shake & Flash Off Switch", "No Accounts or IAP"],
    },
    playUrl: STUDIO.glitchPlayUrl,
    privacyUrl: STUDIO.glitchPrivacyUrl,
  },
  {
    id: "dungeoncrawl",
    featured: true,
    icon: "assets/dungeon-icon-256.png",
    name: "DungeonCrawl",
    status: { tr: "Yakında · Google Play", en: "Coming Soon · Google Play" },
    statusTone: "gold",
    subtitle: {
      tr: "Zindanda Geçen Arcade Pinball Oyunu",
      en: "Arcade Pinball Set in a Dungeon",
    },
    description: {
      tr: "Topunu fırlat, iskeletleri ez, odayı temizle ve her 5. odada İskelet Kral'la yüzleş. 3 yetenek, 6 top, 4 masa teması ve 14 başarım. 21 dil; tamamen internetsiz, reklamsız ve veri toplamayan bir oyun.",
      en: "Launch your ball, smash skeletons, clear the room, and face the Skeleton King in every 5th room. 3 abilities, 6 balls, 4 table themes, and 14 achievements. 21 languages, fully offline, no ads, and no data collection.",
    },
    specs: {
      tr: ["Android (ARM64)", "5 Oda & İskelet Kral", "21 Dil (RTL destekli)", "İnternet İzni Yok", "Reklamsız", "Tek Elle Dikey", "Hesap & IAP Yok"],
      en: ["Android (ARM64)", "5 Rooms & Skeleton King", "21 Languages (RTL Ready)", "No Internet Permission", "No Ads", "One-Handed Portrait", "No Accounts or IAP"],
    },
    playUrl: STUDIO.dungeonPlayUrl,
    privacyUrl: STUDIO.dungeonPrivacyUrl,
  },
  {
    id: "copy-and-chaos",
    featured: true,
    icon: "assets/copy-icon-256.png",
    name: { tr: "Kopya & Kaos", en: "Copy & Chaos" },
    status: { tr: "Yakında · Google Play", en: "Coming Soon · Google Play" },
    statusTone: "gold",
    subtitle: {
      tr: "Sınıfta Geçen Nişan ve Gizlilik Oyunu",
      en: "Classroom Aim & Stealth Game",
    },
    description: {
      tr: "Hoca tahtaya yazarken nişan al, kopyayı arkadaşının sırasına fırlat ve yakalanma. 20 sınav, 4 boss sınavı, 6 sınav sürprizi ve Sonsuz Kaos modu. 21 dil; tamamen internetsiz, reklamsız ve veri toplamayan bir çizgi film komedisi.",
      en: "Aim while the teacher writes on the board, flick the note to your classmate's desk, and don't get caught. 20 exams, 4 boss exams, 6 exam twists, and an Endless Chaos mode. 21 languages: a cartoon comedy that is fully offline, has no ads, and collects no data.",
    },
    specs: {
      tr: ["Android (ARM64)", "20 Sınav & 4 Boss", "21 Dil (RTL destekli)", "İnternet İzni Yok", "Reklamsız", "Renk Körü Modu", "30 / 60 / 120 FPS", "Hesap & IAP Yok"],
      en: ["Android (ARM64)", "20 Exams & 4 Bosses", "21 Languages (RTL Ready)", "No Internet Permission", "No Ads", "Colorblind Mode", "30 / 60 / 120 FPS", "No Accounts or IAP"],
    },
    playUrl: STUDIO.copyPlayUrl,
    privacyUrl: STUDIO.copyPrivacyUrl,
  },
  {
    id: "doner-blade",
    featured: true,
    icon: "assets/doner-icon-256.png",
    name: { tr: "Kusursuz Dilim", en: "Doner Blade" },
    status: { tr: "Yakında · Google Play", en: "Coming Soon · Google Play" },
    statusTone: "gold",
    subtitle: {
      tr: "Tek Parmakla Oynanan Döner Kesme Oyunu",
      en: "One-Finger Doner Slicing Arcade Game",
    },
    description: {
      tr: "Dönen döneri altın rengindeyken kes, uçan kemiklerden kaç, siparişleri süre bitmeden yetiştir. Komboyu büyüt, bıçağını ve ocağını geliştir. 21 dil; tamamen internetsiz, reklamsız ve veri toplamayan bir oyun.",
      en: "Slice the spinning doner while it is golden, dodge the flying bones, and serve every order before time's up. Build your combo and upgrade your knife and grill. 21 languages, fully offline, no ads, and no data collection.",
    },
    specs: {
      tr: ["Android (ARM64)", "Kombo & 3 Yıldız", "21 Dil (RTL destekli)", "İnternet İzni Yok", "Reklamsız", "Tek Elle Dikey", "Hesap & IAP Yok"],
      en: ["Android (ARM64)", "Combos & 3 Stars", "21 Languages (RTL Ready)", "No Internet Permission", "No Ads", "One-Handed Portrait", "No Accounts or IAP"],
    },
    playUrl: STUDIO.donerPlayUrl,
    privacyUrl: STUDIO.donerPrivacyUrl,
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
      tr: "Evet. Bütün VoronLabs oyunları internet bağlantısı olmadan oynanabilir. Çevrimdışı olduğunda reklam istenmez ve cihazdan veri çıkmaz. DungeonCrawl, Kopya & Kaos ve Kusursuz Dilim tamamen reklamsızdır ve internet izni istemez.",
      en: "Yes. All VoronLabs games can be played without an internet connection. While offline, no ads are requested and no data leaves your device. DungeonCrawl, Copy & Chaos, and Doner Blade have no ads at all and do not ask for internet permission.",
    },
  },
  {
    q: {
      tr: "Oyun ilerlemem nerede saklanır?",
      en: "Where is my game progress stored?",
    },
    a: {
      tr: "İlerlemen, ayarların ve açtığın içerikler kendi cihazında, Android yedeklemesi açıksa kendi Google hesabının yedeğinde saklanır; VoronLabs hesap veya kişisel veri tutmaz. Magneto Press'te ayrıca Ayarlar > Kayıt Yedek menüsünden çevrimdışı MP1-... yedek koduyla cihazlar arası aktarım yapabilirsin.",
      en: "Your progress, settings, and unlocks are stored on your device and, if Android backup is on, in your own Google account's backup. VoronLabs operates no user accounts or servers. In Magneto Press, you can also transfer saves offline using an MP1-... backup code under Settings > Save Backup.",
    },
  },
  {
    q: {
      tr: "Reklam ve gizlilik rızası tercihlerimi nasıl değiştirebilirim?",
      en: "How do I update my ad & privacy consent preferences?",
    },
    a: {
      tr: "Reklam gösteren oyunlarımızda (Turing Gate, Magneto Press, Batarya Savunucu ve Glitch Master), yasal olarak gerekli bölgelerde (AEA, Birleşik Krallık, İsviçre vb.) ilk açılışta Google UMP rıza ekranı gösterilir. Tercihlerini istediğin zaman oyun içindeki Ayarlar > Gizlilik / Gizlilik tercihleri menüsünden güncelleyebilirsin.",
      en: "In our games that show ads (Turing Gate, Magneto Press, Battery Defender, and Glitch Master), Google UMP prompts for your consent where required, such as in the EEA, UK, and Switzerland. You can review or change your preferences at any time inside the game via Settings > Privacy / Privacy options.",
    },
  },
  {
    q: {
      tr: "Hangi diller ve erişilebilirlik seçenekleri destekleniyor?",
      en: "Which languages and accessibility options are supported?",
    },
    a: {
      tr: "Bütün oyunlarımız Türkçe ve İngilizce dâhil 21 dildedir (Arapça, Farsça ve İbranice için sağdan sola dizilim dâhil). Oyuna göre renk körü modu, flaş/sarsıntı azaltma, grafik kalitesi ve 30/60/120 hedef FPS seçenekleri de bulunur.",
      en: "All our games support 21 languages, including full RTL layout for Arabic, Persian, and Hebrew. Depending on the game, you will also find colorblind mode, reduced flash and shake, graphics quality, and 30/60/120 target FPS options.",
    },
  },
]);
