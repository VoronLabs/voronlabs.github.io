/* ==========================================================================
   VoronLabs Studio Portal — Modular Application Controller
   ========================================================================== */

import { STUDIO, STATS, PILLARS, SCREENSHOTS, GAMES, FAQS } from "./games-data.js";
import { LANGS, detectLang, resolveInitialLang, rememberLang, loadLang, pick, getText } from "./i18n.js";

const SVG_NS = "http://www.w3.org/2000/svg";

const ICONS = Object.freeze({
  scan: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35M11 8v6M8 11h6"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.2-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11.5h7M8.5 14.5h4.5"/>',
  shield: '<path d="M12 3l7 3v6c0 4.5-3 7.7-7 9-4-1.3-7-4.5-7-9V6l7-3z"/><path d="M9.5 12.2l1.8 1.8 3.6-3.8"/>',
  branch: '<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="8" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M6 8.5v7M8.5 6h3.5a3.5 3.5 0 0 1 3.5 3.5v0"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  play: '<path d="M6 4l13 8-13 8V4z"/>',
  external: '<path d="M14 4h6v6M10 14L20 4M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
});

const state = {
  lang: "en",
  theme: document.documentElement.dataset.theme === "light" ? "light" : "dark",
  lightboxIndex: -1,
  lastFocused: null,
  toastTimer: null,
};

function createIcon(name, size = 20, className = "") {
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", String(size));
  svg.setAttribute("height", String(size));
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.9");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  if (className) svg.setAttribute("class", className);
  svg.innerHTML = ICONS[name] || "";
  return svg;
}

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, val] of Object.entries(attrs)) {
    if (val === null || val === undefined) continue;
    if (key === "className") node.className = val;
    else if (key === "text") node.textContent = val;
    else if (key.startsWith("on") && typeof val === "function") {
      node.addEventListener(key.slice(2).toLowerCase(), val);
    } else {
      node.setAttribute(key, String(val));
    }
  }
  for (const child of children) {
    if (child === null || child === undefined) continue;
    node.append(typeof child === "string" ? document.createTextNode(child) : child);
  }
  return node;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("visible");
  window.clearTimeout(state.toastTimer);
  state.toastTimer = window.setTimeout(() => {
    toast.classList.remove("visible");
  }, 2600);
}

/* ---- Renderers ---- */

function renderStats(lang) {
  const grid = document.getElementById("stats-grid");
  if (!grid) return;
  grid.replaceChildren(
    ...STATS.map((item) =>
      el("div", { className: "stat-card" }, [
        el("div", { className: "stat-value", text: item.value }),
        el("div", { className: "stat-label", text: pick(item.label, lang) }),
      ])
    )
  );
}

function renderPillars(lang) {
  const grid = document.getElementById("pillars-grid");
  if (!grid) return;
  grid.replaceChildren(
    ...PILLARS.map((item) =>
      el("article", { className: "pillar-card" }, [
        el("div", { className: "pillar-head" }, [
          el("span", { className: `pillar-icon pillar-icon--${item.accent}` }, [
            createIcon(item.icon, 22),
          ]),
          el("h3", { text: pick(item.title, lang) }),
        ]),
        el("p", { text: pick(item.desc, lang) }),
      ])
    )
  );
}

function renderGallery(lang) {
  const grid = document.getElementById("gallery-grid");
  if (!grid) return;
  const zoomText = getText(lang, "gallery.zoomLabel");

  grid.replaceChildren(
    ...SCREENSHOTS.map((shot, idx) => {
      const title = pick(shot.title, lang);
      const caption = pick(shot.caption, lang);
      const src = `assets/shot-${shot.id}-${lang}.webp`;

      return el(
        "button",
        {
          type: "button",
          className: "shot-card",
          "aria-label": `${title} — ${zoomText}`,
          onClick: (e) => openLightbox(idx, e.currentTarget),
        },
        [
          el("div", { className: "shot-media" }, [
            el("img", {
              src,
              alt: `${title} — Turing Gate`,
              width: 540,
              height: 960,
              loading: "lazy",
              decoding: "async",
            }),
            el("span", { className: "shot-badge", text: zoomText }),
          ]),
          el("div", { className: "shot-meta" }, [
            el("div", { className: "shot-title", text: title }),
            el("div", { className: "shot-caption", text: caption }),
          ]),
        ]
      );
    })
  );
}

function renderGames(lang) {
  const grid = document.getElementById("games-grid");
  if (!grid) return;
  const playLabel = getText(lang, "studio.btnPlay");
  const privacyLabel = getText(lang, "studio.btnPrivacy");

  grid.replaceChildren(
    ...GAMES.map((game) => {
      const title = typeof game.name === "string" ? game.name : pick(game.name, lang);
      const status = pick(game.status, lang);
      const subtitle = pick(game.subtitle, lang);
      const desc = pick(game.description, lang);
      const specs = pick(game.specs, lang);

      const topChildren = [];
      if (game.icon) {
        topChildren.push(
          el("img", {
            src: game.icon,
            alt: `${title} icon`,
            width: 64,
            height: 64,
            className: "game-icon",
            loading: "lazy",
          })
        );
      }
      topChildren.push(
        el("div", {}, [
          el("span", { className: `chip chip--${game.statusTone}`, text: status }),
          el("h3", { text: title, style: "margin-top:8px" }),
          el("p", { className: "game-subtitle", text: subtitle }),
        ])
      );

      const specList = el(
        "ul",
        { className: "spec-list" },
        specs.map((spec) => el("li", { className: "chip", text: spec }))
      );

      const body = el("div", { style: "display:grid;gap:14px" }, [
        el("div", { className: "game-card-top" }, topChildren),
        el("p", { style: "color:var(--fg-soft);font-size:0.95rem", text: desc }),
        specList,
      ]);

      const cardChildren = [body];
      if (game.playUrl || game.privacyUrl) {
        const actions = [];
        if (game.playUrl) {
          actions.push(
            el(
              "a",
              {
                href: game.playUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "btn btn-primary",
              },
              [createIcon("play", 16), playLabel]
            )
          );
        }
        if (game.privacyUrl) {
          actions.push(
            el(
              "a",
              {
                href: `${game.privacyUrl}#${lang}`,
                className: "btn btn-secondary",
              },
              [privacyLabel, createIcon("external", 15)]
            )
          );
        }
        cardChildren.push(el("div", { className: "game-card-actions" }, actions));
      }

      return el(
        "article",
        {
          className: `game-card ${game.featured ? "game-card--featured" : "game-card--upcoming"}`,
        },
        cardChildren
      );
    })
  );
}

function renderPrivacyPoints(lang) {
  const list = document.getElementById("privacy-points");
  if (!list) return;
  const points = getText(lang, "privacy.points");
  list.replaceChildren(
    ...points.map((line) =>
      el("li", {}, [createIcon("check", 18, "privacy-check"), el("span", { text: line })])
    )
  );
}

function renderFaqs(lang) {
  const list = document.getElementById("faq-list");
  if (!list) return;
  list.replaceChildren(
    ...FAQS.map((item, idx) =>
      el("details", { className: "faq-item", open: idx === 0 ? "" : null }, [
        el("summary", {}, [
          el("span", { text: pick(item.q, lang) }),
          createIcon("chevron", 18, "faq-chevron"),
        ]),
        el("div", { className: "faq-answer", text: pick(item.a, lang) }),
      ])
    )
  );
}

/* ---- Lightbox ---- */

function syncLightboxContent() {
  if (state.lightboxIndex < 0) return;
  const shot = SCREENSHOTS[state.lightboxIndex];
  const img = document.getElementById("lightbox-img");
  const titleEl = document.getElementById("lightbox-title");
  const captionEl = document.getElementById("lightbox-caption");
  const counterEl = document.getElementById("lightbox-counter");
  if (!shot || !img || !titleEl || !captionEl || !counterEl) return;

  const title = pick(shot.title, state.lang);
  const caption = pick(shot.caption, state.lang);
  img.src = `assets/shot-${shot.id}-${state.lang}.webp`;
  img.alt = `${title} — Turing Gate`;
  titleEl.textContent = title;
  captionEl.textContent = caption;
  counterEl.textContent = `0${state.lightboxIndex + 1} / 0${SCREENSHOTS.length}`;
}

function openLightbox(index, trigger) {
  const modal = document.getElementById("lightbox");
  const closeBtn = document.getElementById("lightbox-close");
  if (!modal) return;
  state.lightboxIndex = index;
  state.lastFocused = trigger || document.activeElement;
  syncLightboxContent();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  if (closeBtn) closeBtn.focus();
}

function closeLightbox() {
  const modal = document.getElementById("lightbox");
  if (!modal || !modal.classList.contains("open")) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  state.lightboxIndex = -1;
  if (state.lastFocused && typeof state.lastFocused.focus === "function") {
    state.lastFocused.focus();
  }
}

function stepLightbox(delta) {
  if (state.lightboxIndex < 0) return;
  state.lightboxIndex = (state.lightboxIndex + delta + SCREENSHOTS.length) % SCREENSHOTS.length;
  syncLightboxContent();
}

/* ---- Theme & Language ---- */

function applyTheme(theme) {
  state.theme = theme === "light" ? "light" : "dark";
  document.documentElement.dataset.theme = state.theme;
  try {
    window.localStorage.setItem("voronlabs_theme", state.theme);
  } catch (_) {}

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", state.theme === "light" ? "#f6f9fc" : "#070d19");
  }

  const btn = document.getElementById("theme-toggle");
  if (btn) {
    const labelKey = state.theme === "light" ? "nav.themeToDark" : "nav.themeToLight";
    const label = getText(state.lang, labelKey);
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
    btn.replaceChildren(createIcon(state.theme === "light" ? "moon" : "sun", 18));
  }
}

let languageRequest = 0;

async function applyLanguage(wanted) {
  const request = ++languageRequest;
  const lang = await loadLang(wanted);
  if (request !== languageRequest) return; // a newer choice was made while this one was loading
  state.lang = lang;
  document.documentElement.lang = LANGS[lang].tag || lang;
  document.documentElement.dir = LANGS[lang].dir || "ltr";

  document.title = getText(state.lang, "pageTitle");
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) descMeta.setAttribute("content", getText(state.lang, "pageDescription"));

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const val = getText(state.lang, node.dataset.i18n);
    if (val) node.textContent = val;
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
    const val = getText(state.lang, node.dataset.i18nAria);
    if (val) node.setAttribute("aria-label", val);
  });

  document.querySelectorAll("a[data-policy]").forEach((link) => {
    link.setAttribute("href", `${STUDIO.privacyUrl}#${state.lang}`);
  });

  const langSelect = document.getElementById("lang-select");
  if (langSelect) langSelect.value = state.lang;

  renderStats(state.lang);
  renderPillars(state.lang);
  renderGallery(state.lang);
  renderGames(state.lang);
  renderPrivacyPoints(state.lang);
  renderFaqs(state.lang);
  syncLightboxContent();
  applyTheme(state.theme);
}

/* ---- Clipboard ---- */

async function copySupportEmail() {
  const email = STUDIO.email;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(email);
      showToast(getText(state.lang, "support.copiedToast"));
      return;
    }
  } catch (_) {}

  try {
    const tmp = document.createElement("textarea");
    tmp.value = email;
    tmp.setAttribute("readonly", "");
    tmp.style.position = "fixed";
    tmp.style.opacity = "0";
    document.body.append(tmp);
    tmp.select();
    const ok = document.execCommand("copy");
    tmp.remove();
    showToast(getText(state.lang, ok ? "support.copiedToast" : "support.copyFailToast"));
  } catch (_) {
    showToast(getText(state.lang, "support.copyFailToast"));
  }
}

/** As on the privacy pages: the detected language comes first, the rest are in alphabetical order. */
function buildLanguageMenu(select) {
  const detected = detectLang();
  const others = Object.keys(LANGS)
    .filter((code) => code !== detected)
    .sort((a, b) => LANGS[a].name.localeCompare(LANGS[b].name, detected, { sensitivity: "base" }));
  select.replaceChildren(
    ...[detected, ...others].map((code) =>
      el("option", { value: code, lang: LANGS[code].tag || code, text: LANGS[code].name })
    )
  );
}

/* ---- Bootstrap ---- */

function init() {
  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = String(STUDIO.year);

  const langSelect = document.getElementById("lang-select");
  if (langSelect) {
    buildLanguageMenu(langSelect);
    langSelect.addEventListener("change", () => {
      rememberLang(langSelect.value);
      applyLanguage(langSelect.value);
    });
  }

  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () =>
      applyTheme(state.theme === "dark" ? "light" : "dark")
    );
  }

  const menuBtn = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    const closeMenu = () => {
      drawer.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    };
    menuBtn.addEventListener("click", () => {
      const next = !drawer.classList.contains("open");
      drawer.classList.toggle("open", next);
      menuBtn.setAttribute("aria-expanded", String(next));
    });
    drawer.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) closeMenu();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) copyBtn.addEventListener("click", copySupportEmail);

  const lightbox = document.getElementById("lightbox");
  const lbClose = document.getElementById("lightbox-close");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", () => stepLightbox(-1));
  if (lbNext) lbNext.addEventListener("click", () => stepLightbox(1));
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (state.lightboxIndex < 0) return;
    if (e.key === "Escape") closeLightbox();
    const forward = document.documentElement.dir === "rtl" ? "ArrowLeft" : "ArrowRight";
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") stepLightbox(e.key === forward ? 1 : -1);
  });

  applyLanguage(resolveInitialLang());
}

init();
