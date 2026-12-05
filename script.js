/* ═══════════════════════════════════════════════════════════
   CARBON · SCRIPT
   ═══════════════════════════════════════════════════════════ */

(function () {
  "use strict";

  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function safeGet(key) { try { return localStorage.getItem(key); } catch (e) { return null; } }
  function safeSet(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }

  /* ═══════════ 02. THEME ═══════════ */
  (function initTheme() {
    const KEY = "carbon-theme";
    const btn = $("#theme-toggle");
    const meta = document.querySelector('meta[name="theme-color"]');
    const mq = window.matchMedia("(prefers-color-scheme: dark)");

    function syncLabel(theme) {
      if (!btn) return;
      btn.setAttribute("aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }
    function apply(theme, persist) {
      root.setAttribute("data-theme", theme);
      syncLabel(theme);
      if (meta) meta.setAttribute("content", theme === "dark" ? "#08080a" : "#ffffff");
      if (persist) safeSet(KEY, theme);
    }

    apply(root.getAttribute("data-theme") || "light", false);
    if (btn) {
      btn.addEventListener("click", function () {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        apply(next, true);
      });
    }
    if (mq && typeof mq.addEventListener === "function") {
      mq.addEventListener("change", function (e) {
        if (!safeGet(KEY)) apply(e.matches ? "dark" : "light", false);
      });
    }
  })();

  /* ═══════════ 03. LANGUAGE ═══════════ */
  const I18N = {
    en: {
      skip: "Skip to content",
      nav_docs: "Docs", nav_gallery: "Gallery", nav_time: "Time", nav_contact: "Contact",
      nav_back: "Stable Night",
      eyebrow: "A Stable Night project",
      lede: "A simple way to connect with us — one clean page that gathers every doc, social, and update Carbon has, and points you straight back to our domain. No hunting. No dead ends.",
      cta_browse: "Browse links", cta_main: "Visit Stable Night",
      tag_docs: "start here", link_docs: "Read the documentation",
      gallery_eyebrow: "The collection", gallery_title: "Everything Carbon",
      gallery_hint: "A little map of where to find us.",
      link_instagram: "Instagram", link_facebook: "Facebook", link_bsky: "Bluesky",
      link_youtube: "YouTube", link_anime: "Anime.com",
      link_goodreads: "Goodreads", link_webnovel: "Webnovel",
      tag_email: "say hi", contact_title: "Get in touch",
      copy_email: "Copy email", copied: "Copied!",
      tag_time: "Live · US Eastern", time_back: "stablenight.com",
      footer_tagline: "Built for the night shift. A Stable Night project.",
      footer: "© 2026 Stable Night — built for the night shift.",
      footer_made: "Made with care.",
      footer_connect: "Connect",
      newsletter_eyebrow: "Newsletter",
      newsletter_title: "Be the first to know.",
      newsletter_text: "New docs, drops, and projects — no noise.",
      newsletter_label: "Email address",
      newsletter_placeholder: "you@example.com",
      newsletter_cta: "Subscribe",
      newsletter_success: "You're in. Welcome to the night shift.",
      newsletter_invalid: "Please enter a valid email address.",
      back_top: "Back to top ↑",
      back_main: "Visit stablenight.com"
    },
    id: {
      skip: "Langsung ke konten",
      nav_docs: "Dokumentasi", nav_gallery: "Galeri", nav_time: "Waktu", nav_contact: "Kontak",
      nav_back: "Stable Night",
      eyebrow: "Sebuah proyek Stable Night",
      lede: "Cara sederhana untuk terhubung dengan kami — satu halaman rapi yang mengumpulkan setiap dokumen, sosial, dan pembaruan Carbon, lalu mengarahkanmu langsung ke domain kami. Tanpa mencari. Tanpa jalan buntu.",
      cta_browse: "Jelajahi tautan", cta_main: "Kunjungi Stable Night",
      tag_docs: "mulai di sini", link_docs: "Baca dokumentasi",
      gallery_eyebrow: "Koleksi", gallery_title: "Semua tentang Carbon",
      gallery_hint: "Peta kecil untuk menemukan kami.",
      link_instagram: "Instagram", link_facebook: "Facebook", link_bsky: "Bluesky",
      link_youtube: "YouTube", link_anime: "Anime.com",
      link_goodreads: "Goodreads", link_webnovel: "Webnovel",
      tag_email: "sapa kami", contact_title: "Hubungi kami",
      copy_email: "Salin email", copied: "Tersalin!",
      tag_time: "Langsung · Waktu AS", time_back: "stablenight.com",
      footer_tagline: "Dibuat untuk shift malam. Sebuah proyek Stable Night.",
      footer: "© 2026 Stable Night — dibuat untuk shift malam.",
      footer_made: "Dibuat dengan teliti.",
      footer_connect: "Terhubung",
      newsletter_eyebrow: "Buletin",
      newsletter_title: "Jadilah yang pertama tahu.",
      newsletter_text: "Dokumen, rilis, dan proyek baru — tanpa gangguan.",
      newsletter_label: "Alamat email",
      newsletter_placeholder: "kamu@contoh.com",
      newsletter_cta: "Berlangganan",
      newsletter_success: "Berhasil. Selamat datang di shift malam.",
      newsletter_invalid: "Masukkan alamat email yang valid.",
      back_top: "Kembali ke atas ↑",
      back_main: "Kunjungi stablenight.com"
    },
    ja: {
      skip: "コンテンツへスキップ",
      nav_docs: "ドキュメント", nav_gallery: "ギャラリー", nav_time: "時間", nav_contact: "お問い合わせ",
      nav_back: "Stable Night",
      eyebrow: "Stable Night のプロジェクト",
      lede: "私たちとつながるシンプルな方法 — Carbon のドキュメント・ソーシャル・更新情報をひとつの整ったページに集約し、あなたを私たちのドメインへまっすぐ導きます。探し回る必要はなく、行き止まりもありません。",
      cta_browse: "リンクを探す", cta_main: "Stable Night を見る",
      tag_docs: "ここから", link_docs: "ドキュメントを読む",
      gallery_eyebrow: "コレクション", gallery_title: "Carbon のすべて",
      gallery_hint: "私たちを見つけるための地図。",
      link_instagram: "Instagram", link_facebook: "Facebook", link_bsky: "Bluesky",
      link_youtube: "YouTube", link_anime: "Anime.com",
      link_goodreads: "Goodreads", link_webnovel: "Webnovel",
      tag_email: "連絡先", contact_title: "お問い合わせ",
      copy_email: "メールをコピー", copied: "コピーしました",
      tag_time: "ライブ · US 東部時間", time_back: "stablenight.com",
      footer_tagline: "夜勤のために。Stable Night のプロジェクト。",
      footer: "© 2026 Stable Night — 夜勤のために。",
      footer_made: "心を込めて。",
      footer_connect: "つながる",
      newsletter_eyebrow: "ニュースレター",
      newsletter_title: "誰よりも早く知る。",
      newsletter_text: "新しいドキュメント・リリース・プロジェクトを — ノイズなしで。",
      newsletter_label: "メールアドレス",
      newsletter_placeholder: "you@example.com",
      newsletter_cta: "購読する",
      newsletter_success: "登録しました。夜勤へようこそ。",
      newsletter_invalid: "有効なメールアドレスを入力してください。",
      back_top: "トップへ戻る ↑",
      back_main: "stablenight.com を見る"
    }
  };

  let currentLang = (function () {
    const KEY = "carbon-lang";
    const saved = safeGet(KEY);
    if (saved && I18N[saved]) return saved;
    const browser = (navigator.language || "en").slice(0, 2).toLowerCase();
    return I18N[browser] ? browser : "en";
  })();

  function applyLang(lang) {
    if (!I18N[lang]) lang = "en";
    currentLang = lang;
    root.setAttribute("lang", lang);
    $$("[data-i18n]").forEach(function (el) {
      const text = I18N[lang][el.dataset.i18n];
      if (text != null) el.textContent = text;
    });
    $$("[data-i18n-placeholder]").forEach(function (el) {
      const text = I18N[lang][el.dataset.i18nPlaceholder];
      if (text != null) el.setAttribute("placeholder", text);
    });
    $$(".lang__btn").forEach(function (btn) {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    const copyBtn = document.getElementById("copy-card");
    if (copyBtn) copyBtn.classList.remove("is-copied");
    safeSet("carbon-lang", lang);
  }

  $$(".lang__btn").forEach(function (btn) {
    btn.addEventListener("click", function () { applyLang(btn.dataset.lang); });
  });
  applyLang(currentLang);

  /* ═══════════ 04. TYPEWRITER HERO ═══════════ */
  (function initTypewriter() {
    const mainEl = document.getElementById("typed-main");
    const subEl  = document.getElementById("typed-sub");
    const dotEl  = document.getElementById("hero-dot");
    if (!mainEl || !subEl || !dotEl) return;

    const MAIN = "carbon", URL = "stablenight.com";
    const PHRASE_1 = "New way to connect";
    const PROFILES = ["instagram", "bsky", "anime", "x", "webnovel", "And more.", "try now!"];
    const PHRASE_2 = "Only for you,";

    if (reduceMotion) { mainEl.textContent = MAIN; return; }
    const wait = (ms) => new Promise(r => setTimeout(r, ms));

    function typeInto(el, text, baseSpeed) {
      return new Promise(function (resolve) {
        let i = 0;
        (function step() {
          if (i >= text.length) return resolve();
          el.textContent += text[i++];
          setTimeout(step, baseSpeed + Math.random() * baseSpeed * 0.4);
        })();
      });
    }
    function deleteFrom(el, baseSpeed) {
      return new Promise(function (resolve) {
        (function step() {
          if (!el.textContent.length) return resolve();
          el.textContent = el.textContent.slice(0, -1);
          setTimeout(step, baseSpeed);
        })();
      });
    }

    (async function run() {
      await wait(500);
      while (true) {
        await typeInto(mainEl, MAIN, 150);
        await typeInto(subEl, URL, 80);
        await wait(1400);
        await deleteFrom(subEl, 45);
        await wait(350);
        dotEl.classList.add("is-slash");
        await wait(500);
        await typeInto(subEl, PHRASE_1, 70);
        await wait(1200);
        await deleteFrom(subEl, 35);
        await wait(250);
        for (let i = 0; i < PROFILES.length; i++) {
          await typeInto(subEl, PROFILES[i], 65);
          await wait(400);
          await deleteFrom(subEl, 30);
          await wait(180);
        }
        await typeInto(subEl, PHRASE_2, 100);
        await wait(1400);
        await deleteFrom(subEl, 45);
        await wait(350);
        dotEl.classList.remove("is-slash");
        await wait(500);
        await deleteFrom(mainEl, 65);
        await wait(800);
      }
    })();
  })();

  /* ═══════════ 05. SCROLL PROGRESS ═══════════ */
  (function initProgress() {
    const bar = document.getElementById("scroll-progress");
    if (!bar) return;
    let queued = false;
    function update() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
      queued = false;
    }
    window.addEventListener("scroll", function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    }, { passive: true });
    update();
  })();

  /* ═══════════ 06. NAV SCROLL SPY ═══════════ */
  (function initScrollSpy() {
    const links = $$(".nav__link");
    if (!links.length || !("IntersectionObserver" in window)) return;
    const sections = $$("section[id]").filter(s =>
      links.some(l => l.getAttribute("href") === "#" + s.id));
    if (!sections.length) return;

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.forEach(function (link) {
          const active = link.getAttribute("href") === "#" + id;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });

    sections.forEach(s => observer.observe(s));
  })();

  /* ═══════════ 07. LINK-MAP GRAVITY DROP ═══════════ */
  (function initLinkMap() {
    const map = document.getElementById("link-map");
    if (!map) return;
    const cards = $$(".g-card", map);
    if (!cards.length) return;

    if (reduceMotion || !("IntersectionObserver" in window)) return;

    cards.forEach(function (card, i) {
      card.style.setProperty("--card-index", i);
      card.classList.add("is-pending");
    });

    const io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const card = entry.target;
        card.classList.remove("is-pending");
        card.classList.add("is-in");
        card.addEventListener("animationend", function handler() {
          card.classList.remove("is-in");
          card.style.removeProperty("--card-index");
          card.removeEventListener("animationend", handler);
        });
        obs.unobserve(card);
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -60px 0px" });

    cards.forEach(c => io.observe(c));
  })();

  /* ═══════════ 08. LIVE US CLOCK ═══════════ */
  (function initClock() {
    const clockEl = document.getElementById("clock");
    const dateEl  = document.getElementById("date");
    if (!clockEl) return;
    const TZ = "America/New_York";
    const timeFmt = new Intl.DateTimeFormat("en-US", {
      timeZone: TZ, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true
    });
    const dateFmt = new Intl.DateTimeFormat("en-US", {
      timeZone: TZ, weekday: "short", month: "short", day: "numeric"
    });
    function tick() {
      const now = new Date();
      clockEl.textContent = timeFmt.format(now);
      if (dateEl) dateEl.textContent = dateFmt.format(now);
    }
    tick();
    setInterval(tick, 1000);
  })();

  /* ═══════════ 09. COPY EMAIL ═══════════ */
  (function initCopy() {
    const btn = document.getElementById("copy-card");
    const status = document.getElementById("copy-status");
    if (!btn) return;
    const EMAIL = "carbon@stablenight.com";
    const label = btn.querySelector(".contact-card__copy-label");
    let timer = null;

    function legacyCopy(text) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:-1000px;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      ta.remove();
    }

    function showCopied() {
      btn.classList.add("is-copied");
      if (label) label.textContent = I18N[currentLang].copied;
      if (status) status.textContent = I18N[currentLang].copied + " " + EMAIL;
      clearTimeout(timer);
      timer = setTimeout(function () {
        btn.classList.remove("is-copied");
        if (label) label.textContent = I18N[currentLang].copy_email;
      }, 1800);
    }

    btn.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(EMAIL).then(showCopied).catch(function () {
          legacyCopy(EMAIL); showCopied();
        });
      } else {
        legacyCopy(EMAIL); showCopied();
      }
    });
  })();

  /* ═══════════ 10. NEWSLETTER (dynamic) ═══════════ */
  (function initNewsletter() {
    const form = document.getElementById("newsletter-form");
    if (!form) return;

    const input  = document.getElementById("newsletter-email");
    const status = document.getElementById("newsletter-status");
    const btn    = form.querySelector(".newsletter-card__btn");
    const btnLabel = form.querySelector(".newsletter-card__btn-label");
    const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let resetTimer = null;

    function setStatus(text, kind) {
      if (!status) return;
      status.textContent = text;
      status.classList.remove("is-success", "is-error");
      if (kind) status.classList.add("is-" + kind);
      clearTimeout(resetTimer);
      resetTimer = setTimeout(function () {
        status.textContent = "";
        status.classList.remove("is-success", "is-error");
      }, 5000);
    }

    function successLabel() {
      const base = I18N[currentLang].newsletter_cta;
      if (base === "Subscribe")    return "Subscribed";
      if (base === "Berlangganan") return "Terdaftar";
      return "登録済み";
    }

    function setBtnState(state) {
      if (!btn) return;
      btn.setAttribute("data-state", state);
      if (btnLabel) {
        btnLabel.textContent = state === "success"
          ? successLabel()
          : I18N[currentLang].newsletter_cta;
      }
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const value = (input && input.value || "").trim();
      const t = I18N[currentLang];

      if (!EMAIL_RE.test(value)) {
        setStatus(t.newsletter_invalid, "error");
        if (input) input.focus();
        return;
      }

      // TODO: replace this with a real POST to your newsletter API.
      setStatus(t.newsletter_success, "success");
      setBtnState("success");
      form.reset();

      setTimeout(function () { setBtnState("idle"); }, 3000);
    });
  })();

})();
/* ═══════════ 11. TYPED SEARCHLINE ═══════════ */
(function initSearchline() {
  const mainEl = document.getElementById("searchline-main");
  const slashEl = document.getElementById("searchline-slash");
  const tailEl = document.getElementById("searchline-tail");
  if (!mainEl || !slashEl || !tailEl) return;
  
  const INTRO = "How to find Stable Night ?";
  const DOMAIN = "carbon.stablenight.com";
  const TAILS = [
    "type where you want to go.",
    "if you want to go instagram.",
    "instagram",
    "then ?",
    "imagine going to goodreads, everyone loves to read books.",
    "type",
    "goodreads",
    "just type where you want to go"
  ];
  
  /* Reduced-motion: show a single static, sensible state */
  if (reduceMotion) {
    mainEl.textContent = DOMAIN;
    slashEl.classList.add("is-visible");
    tailEl.textContent = "just type where you want to go";
    return;
  }
  
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  
  function typeInto(el, text, baseSpeed) {
    return new Promise(function(resolve) {
      let i = 0;
      (function step() {
        if (i >= text.length) return resolve();
        el.textContent += text[i++];
        setTimeout(step, baseSpeed + Math.random() * baseSpeed * 0.4);
      })();
    });
  }
  
  function deleteFrom(el, baseSpeed) {
    return new Promise(function(resolve) {
      (function step() {
        if (!el.textContent.length) return resolve();
        el.textContent = el.textContent.slice(0, -1);
        setTimeout(step, baseSpeed);
      })();
    });
  }
  
  (async function run() {
    await wait(600);
    
    while (true) {
      /* ── Phase 1 · intro phrase ── */
      await typeInto(mainEl, INTRO, 65);
      await wait(1500);
      await deleteFrom(mainEl, 28);
      await wait(320);
      
      /* ── Phase 2 · type the domain (stays solid) ── */
      await typeInto(mainEl, DOMAIN, 55);
      await wait(550);
      
      /* ── Phase 3 · pink "/" appears after .com ── */
      slashEl.classList.add("is-visible");
      await wait(650);
      
      /* ── Phase 4 · swap through the tail phrases ── */
      for (let i = 0; i < TAILS.length; i++) {
        await typeInto(tailEl, TAILS[i], 45);
        await wait(1500);
        await deleteFrom(tailEl, 24);
        await wait(280);
      }
      
      /* ── Phase 5 · reset back to the intro ── */
      slashEl.classList.remove("is-visible");
      await wait(450);
      await deleteFrom(mainEl, 40);
      await wait(800);
    }
  })();
})();