/* ==========================================================================
   VoronLabs UI Dictionary
   Turkish and English live here; the other 19 languages are in js/lang/<code>.js,
   keyed by the English text, and are loaded only when they are needed.
   ========================================================================== */

/** Same list and same native names as the privacy pages. */
export const LANGS = Object.freeze({
  id: { name: "Bahasa Indonesia" },
  de: { name: "Deutsch" },
  en: { name: "English" },
  es: { name: "Español" },
  fr: { name: "Français" },
  it: { name: "Italiano" },
  pl: { name: "Polski" },
  pt: { name: "Português (Brasil)", tag: "pt-BR" },
  vi: { name: "Tiếng Việt" },
  tr: { name: "Türkçe" },
  el: { name: "Ελληνικά" },
  ru: { name: "Русский" },
  uk: { name: "Українська" },
  he: { name: "עברית", dir: "rtl" },
  ar: { name: "العربية", dir: "rtl" },
  fa: { name: "فارسی", dir: "rtl" },
  hi: { name: "हिन्दी" },
  th: { name: "ไทย" },
  ko: { name: "한국어" },
  ja: { name: "日本語" },
  zh: { name: "简体中文", tag: "zh-Hans" },
});

export const STRINGS = Object.freeze({
  tr: {
    pageTitle: "VoronLabs — Turing Gate & Bağımsız Mobil Oyun Stüdyosu",
    pageDescription:
      "VoronLabs resmi web sitesi. Turing Gate, Batarya Savunucu, Glitch Master, Kopya & Kaos ve Kusursuz Dilim: 21 dilde, çevrimdışı oynanabilir bağımsız Android oyunları.",
    skipToContent: "Ana içeriğe geç",
    brandSub: "INDIE MOBILE STUDIO",
    nav: {
      features: "Özellikler",
      gallery: "Ekranlar",
      studio: "Oyunlar",
      privacy: "Gizlilik",
      support: "Destek",
      langLabel: "Dil",
      menuAria: "Gezinme menüsünü aç veya kapat",
      themeToLight: "Açık temaya geç",
      themeToDark: "Koyu temaya geç",
    },
    hero: {
      pill: "VoronLabs · Bağımsız Mobil Stüdyo",
      tagline: "İnsan mı, kopya mı? Gözüne değil, kanıta inan.",
      desc: "Sınır kapısından geçen herkes insan gibi görünüyor. Bazıları değil. X-Ray, EKG, nöral tarama, UV mercek ve Turing sorgusuyla kanıtı bul; tek kaydırmayla kapının kaderini belirle.",
      ctaPlay: "Google Play",
      ctaGallery: "Oynanışı Gör",
      ctaPrivacy: "Gizlilik Politikası",
      chipOffline: "Çevrimdışı",
      chipLangs: "21 Dil",
      chipNoIap: "Hesap / IAP Yok",
      telemetry: "KAPININ MÜFETTİŞİ · ANDROID ARM64",
    },
    features: {
      eyebrow: "Taktiksel İnceleme Sistemi",
      title: "Her aday bir ikilem, her kanıt hayati",
      lead: "Masum bir insanı imha etmek de bir kopyayı içeri almak da sana bir kalkana mal olur. Hızlı düşün, araçlarını birleştir.",
    },
    gallery: {
      eyebrow: "Gerçek Oyun İçi Kareler",
      title: "Kapıdaki vardiyaya yakından bak",
      lead: "Tüm ekran görüntüleri doğrudan Turing Gate'in oyun içi arayüzünden alınmıştır. Büyütmek için herhangi bir kareye dokun.",
      zoomLabel: "Büyüt",
    },
    studio: {
      eyebrow: "VoronLabs Kataloğu",
      title: "Oyunlarımız",
      lead: "Sade, hızlı, çevrimdışı oynanabilir ve oyuncu gizliliğine saygılı mobil oyunlar üretiyoruz.",
      btnPlay: "Google Play'de Aç",
      btnPrivacy: "Gizlilik Politikası",
    },
    privacy: {
      eyebrow: "Şeffaflık & Veri Güvenliği",
      title: "Önce gizlilik, sıfır gizli takip",
      lead: "VoronLabs kendi sunucularında kişisel veri toplamaz, hesap istemez ve kullanıcı verisi satmaz.",
      points: [
        "Hesap açma, oturum açma ve uygulama içi satın alma yoktur.",
        "İnternet bağlantısı olmadan tamamen çevrimdışı oynanabilir.",
        "Çevrimiçi reklamlar yalnızca Google AdMob & UMP rıza tercihlerine göre sunulur (Ayarlar > Gizlilik).",
      ],
      btnPolicy: "Gizlilik Politikasını Oku (21 Dil)",
      btnAppAds: "app-ads.txt Doğrulama Dosyası",
      note: "Yayıncı doğrulama kaydı IAB app-ads.txt standardına uygun olarak kök dizinde yayınlanır.",
    },
    support: {
      eyebrow: "Destek & Sık Sorulanlar",
      title: "Yardıma mı ihtiyacın var?",
      lead: "Oyunla ilgili en sık sorulan soruların yanıtları aşağıda. Hata bildirimi, geri bildirim veya basın iletişimi için bize doğrudan yazabilirsin.",
      contactTitle: "VoronLabs Destek",
      contactDesc: "Geri bildirim, hata raporu veya iş birliği talepleri için e-posta gönderebilirsin. E-postan yalnızca talebini yanıtlamak için kullanılır.",
      btnEmail: "E-posta Gönder",
      btnCopy: "Adresi Kopyala",
      copiedToast: "E-posta adresi kopyalandı: voronlabs1@gmail.com",
      copyFailToast: "Kopyalanamadı, adresi manuel seçebilirsin.",
    },
    lightbox: {
      closeAria: "Önizlemeyi kapat",
      prevAria: "Önceki ekran görüntüsü",
      nextAria: "Sonraki ekran görüntüsü",
    },
    footer: {
      rights: "Tüm hakları saklıdır.",
      backToTop: "Yukarı dön",
    },
  },

  en: {
    pageTitle: "VoronLabs — Turing Gate & Independent Mobile Game Studio",
    pageDescription:
      "Official website of VoronLabs. Turing Gate, Battery Defender, Glitch Master, Copy & Chaos, and Doner Blade: indie Android games in 21 languages, playable offline.",
    skipToContent: "Skip to main content",
    brandSub: "INDIE MOBILE STUDIO",
    nav: {
      features: "Features",
      gallery: "Screenshots",
      studio: "Games",
      privacy: "Privacy",
      support: "Support",
      langLabel: "Language",
      menuAria: "Toggle navigation menu",
      themeToLight: "Switch to light theme",
      themeToDark: "Switch to dark theme",
    },
    hero: {
      pill: "VoronLabs · Independent Mobile Studio",
      tagline: "Human or synthetic copy? Trust the evidence, not your eyes.",
      desc: "Everyone at the border gate looks human. Some of them are not. Combine X-Ray, ECG, neural scans, a UV lens, and Turing interrogations — then make the call with a single swipe.",
      ctaPlay: "Google Play",
      ctaGallery: "See Gameplay",
      ctaPrivacy: "Privacy Policy",
      chipOffline: "Offline Ready",
      chipLangs: "21 Languages",
      chipNoIap: "No Accounts / IAP",
      telemetry: "BORDER INSPECTOR · ANDROID ARM64",
    },
    features: {
      eyebrow: "Tactical Inspection Loop",
      title: "Every suspect is a dilemma, every clue counts",
      lead: "Destroying an innocent human or letting a synthetic copy slip through costs you a shield. Cross-check every channel before you decide.",
    },
    gallery: {
      eyebrow: "In-Game Captures",
      title: "Inside your shift at the gate",
      lead: "All screenshots are captured directly from Turing Gate gameplay. Select any frame to inspect it full-size.",
      zoomLabel: "Inspect",
    },
    studio: {
      eyebrow: "VoronLabs Portfolio",
      title: "Our Games",
      lead: "We craft focused, offline-capable, privacy-respecting mobile experiences with tight tactical mechanics.",
      btnPlay: "Open on Google Play",
      btnPrivacy: "Privacy Policy",
    },
    privacy: {
      eyebrow: "Transparency & Privacy",
      title: "Privacy-first by design",
      lead: "VoronLabs operates no player data servers, requires no sign-in, and never sells personal information.",
      points: [
        "No accounts, no login walls, and no in-app purchases.",
        "Fully playable offline with zero background traffic.",
        "Optional online ads follow Google AdMob & UMP consent choices (Settings > Privacy).",
      ],
      btnPolicy: "Read Privacy Policy (21 Languages)",
      btnAppAds: "View app-ads.txt Verification",
      note: "Authorized seller verification is published at the root domain per the IAB app-ads.txt specification.",
    },
    support: {
      eyebrow: "Support & FAQ",
      title: "Need help or have feedback?",
      lead: "Quick answers to common questions below. For bug reports, feedback, or press inquiries, reach out directly by email.",
      contactTitle: "VoronLabs Support",
      contactDesc: "Send us bug reports, gameplay feedback, or inquiries. Your email is used strictly to reply to your message.",
      btnEmail: "Send Email",
      btnCopy: "Copy Email",
      copiedToast: "Email copied: voronlabs1@gmail.com",
      copyFailToast: "Could not copy automatically — please copy manually.",
    },
    lightbox: {
      closeAria: "Close preview",
      prevAria: "Previous screenshot",
      nextAria: "Next screenshot",
    },
    footer: {
      rights: "All rights reserved.",
      backToTop: "Back to top",
    },
  },
});

const STORAGE_KEY = "voronlabs_lang_choice";
const tables = {};

function normalize(raw) {
  const code = String(raw || "").trim().toLowerCase().replace("_", "-").split("-")[0];
  if (code === "iw") return "he";
  if (code === "in") return "id";
  return Object.hasOwn(LANGS, code) ? code : "";
}

/** First supported language in the visitor's browser list; English otherwise. */
export function detectLang() {
  const list = navigator.languages && navigator.languages.length
    ? navigator.languages
    : [navigator.language];
  for (const raw of list) {
    const code = normalize(raw);
    if (code) return code;
  }
  return "en";
}

export function resolveInitialLang() {
  let saved = "";
  try {
    saved = window.localStorage.getItem(STORAGE_KEY);
  } catch (_) {}
  return normalize(new URLSearchParams(window.location.search).get("lang")) || normalize(saved) || detectLang();
}

export function rememberLang(lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch (_) {}
}

/** Fetches the table of a language once. Returns the code that can be shown: English if the file cannot be loaded. */
export async function loadLang(lang) {
  if (lang === "tr" || lang === "en" || tables[lang]) return lang;
  try {
    tables[lang] = (await import(`./lang/${lang}.js`)).default;
    return lang;
  } catch (_) {
    return "en";
  }
}

/** Reads a { tr, en } entry (text or list of texts) in the given language. */
export function pick(entry, lang) {
  if (lang === "tr" || lang === "en") return entry[lang];
  const table = tables[lang] || {};
  const translate = (text) => table[text] || text;
  return Array.isArray(entry.en) ? entry.en.map(translate) : translate(entry.en);
}

export function getText(lang, path) {
  const read = (dict) => path.split(".").reduce((acc, key) => (acc && key in acc ? acc[key] : ""), dict);
  return pick({ tr: read(STRINGS.tr), en: read(STRINGS.en) }, lang);
}
