// Alcsta48 GO! (galeryalcsta48.site) v7.0
// - Starfield canvas + adaptive dark/light system theme
// - 2.5x intro video animation -> glide to header -> freeze on ALCSTA48 GO!
// - Zero duplicate buttons + disabled .my.id links (except alcstamall.my.id) -> starry "Segera Hadir" overlay
// - Full-screen Gemini-style Kitty/Christy AI wallpaper tab (lazy-loaded!)

const CHRISTY_API_BASE = "https://alcsta48-christy-avatar-chat.hf.space";
const IS_DEBUG = new URLSearchParams(window.location.search).get("debug") === "1";

const LINKTREE_GROUPS = [
  {
    dividerLabel: null,
    items: [
      {
        id: "web-pm",
        spotlight: "pm",
        iconType: "pmgo-logo",
        title: "PM GO! (Web PM)",
        sub: "Private Message JKT48 super cepat — mulai Rp 4rb",
        href: "pm/",
        external: false,
      },
      {
        id: "chat-christy",
        spotlight: "ai",
        action: "open-chat",
        iconType: "christy-thumb",
        badge: "AI",
        title: "Chat Christy AI",
        sub: "Ngobrol layar penuh bareng avatar Christy & info JKT48",
      },
      {
        id: "regis-pm",
        iconType: "regis",
        title: "Regis PM",
        sub: "Daftar akun PM GO! via @BxKEurekaabot",
        href: "https://t.me/BxKEurekaabot?start=regis",
        external: true,
      },
      {
        id: "alcstamall",
        iconType: "mall",
        title: "AlcstaMall",
        sub: "Top up digital & Pasar WTB (alcstamall.my.id)",
        href: "https://alcstamall.my.id",
        external: true,
      },
      {
        id: "streaming-jkt48",
        iconType: "streaming",
        title: "Streaming JKT48",
        sub: "Theater Hub & arsip replay show",
        href: "/streaming",
        external: false,
      },
      {
        id: "live-member",
        iconType: "live",
        title: "Live Member (IDN / Showroom)",
        sub: "Pantau & tonton siaran langsung member",
        href: "/live-member/",
        external: false,
      },
      {
        id: "alcsta48-game",
        iconType: "game",
        disabledSoon: true,
        badgeSoon: "Segera",
        title: "Alcsta48 (Game & Lainnya)",
        sub: "alcsta48.my.id — Segera Hadir",
      },
      {
        id: "tiktok-alcsta",
        iconType: "tiktok",
        title: "TikTok Galery Alcsta48",
        sub: "@galeryalcsta48ofc",
        href: "https://www.tiktok.com/@galeryalcsta48ofc",
        external: true,
      },
      {
        id: "grup-telegram",
        iconType: "tg-group",
        title: "Grup Telegram",
        sub: "@jkt48_galeryalcsta48",
        href: "https://t.me/jkt48_galeryalcsta48",
        external: true,
      },
      {
        id: "channel-telegram",
        iconType: "tg-channel",
        title: "Channel Telegram",
        sub: "@jkt48_shirahosifanbase",
        href: "https://t.me/jkt48_shirahosifanbase",
        external: true,
      },
      {
        id: "rapsonyx",
        iconType: "film3d",
        disabledSoon: true,
        badgeSoon: "Segera",
        title: "Rapsonyx (Film 3D Project)",
        sub: "rapsonyx.my.id — Segera Hadir",
      },
      {
        id: "contact-business",
        iconType: "mail",
        title: "Contact Partner / Business",
        sub: "galery.alcsta48ofc@gmail.com",
        href: "mailto:galery.alcsta48ofc@gmail.com",
        external: false,
      },
    ],
  },
  {
    dividerLabel: "Creator / Kontak Pribadi",
    items: [
      {
        id: "creator-telegram",
        iconType: "telegram",
        title: "Telegram Pembuat",
        sub: "@cexenon",
        href: "https://t.me/cexenon",
        external: true,
      },
      {
        id: "creator-instagram",
        iconType: "instagram",
        title: "Instagram Pembuat",
        sub: "@cexenon",
        href: "https://www.instagram.com/cexenon",
        external: true,
      },
    ],
  },
];

let avatarInstance = null;
let chatInitialized = false;
let refreshVaultUiFn = () => {};

function isDarkTheme() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function syncThemeAssets() {
  const dark = isDarkTheme();
  const freeze = dark ? "assets/intro/alcsta-intro-dark-end.jpg" : "assets/intro/alcsta-intro-light-end.jpg";
  const heroImg = document.getElementById("heroBrandFreeze");
  const hdrImg = document.getElementById("headerBrandMark");
  if (heroImg) heroImg.src = freeze;
  if (hdrImg) hdrImg.src = freeze;
}

function initStarfield() {
  const canvas = document.getElementById("starfieldCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = 0, h = 0;
  const stars = [];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars.length = 0;
    const count = Math.min(95, Math.max(40, Math.floor((w * h) / 15000)));
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.4 + 0.4,
        a: Math.random() * Math.PI * 2,
        s: Math.random() * 0.015 + 0.005,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const dark = isDarkTheme();
    for (const st of stars) {
      if (!reduced) st.a += st.s;
      const alpha = (Math.sin(st.a) * 0.4 + 0.55) * (dark ? 0.72 : 0.28);
      ctx.fillStyle = dark ? `rgba(226, 232, 240, ${alpha})` : `rgba(30, 41, 59, ${alpha})`;
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      ctx.fill();
    }
    if (!reduced) requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize);
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    syncThemeAssets();
    if (reduced) draw();
  });
  draw();
}

function playIntroSplashOnce() {
  const overlay = document.getElementById("introOverlay");
  const vid = document.getElementById("introVideo");
  const skipBtn = document.getElementById("btnSkipIntro");
  if (!overlay || !vid) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || window.location.hash === "#chat") {
    overlay.remove();
    return;
  }

  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    overlay.classList.add("is-gliding");
    setTimeout(() => {
      try { vid.pause(); vid.removeAttribute("src"); } catch (_) {}
      overlay.hidden = true;
      overlay.remove();
    }, 460);
  };

  vid.muted = true;
  vid.defaultMuted = true;
  vid.playsInline = true;
  vid.autoplay = true;
  vid.src = (isDarkTheme() ? "assets/intro/alcsta-intro-dark.mp4" : "assets/intro/alcsta-intro-light.mp4") + "?v=7.3";
  overlay.hidden = false;
  vid.onended = finish;
  vid.onerror = finish;
  skipBtn?.addEventListener("click", finish, { once: true });

  const startPlay = () => {
    const p = vid.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        // Retry once muted if mobile browser deferred initial play
        vid.muted = true;
        vid.play().catch(finish);
      });
    }
  };
  vid.addEventListener("loadeddata", startPlay, { once: true });
  vid.load();
  startPlay();
  setTimeout(finish, 4600);
}

function openComingSoon(title) {
  const dlg = document.getElementById("comingSoonDialog");
  const t = document.getElementById("comingSoonTitle");
  const s = document.getElementById("comingSoonSub");
  if (t) t.textContent = "Segera Hadir";
  if (s) s.textContent = `${title} sedang dalam tahap persiapan dan akan segera hadir di Alcsta48 GO!.`;
  dlg?.showModal();
}

function showToast(msg) {
  const el = document.getElementById("toastLive");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-visible");
  clearTimeout(window.__hubToast);
  window.__hubToast = setTimeout(() => el.classList.remove("is-visible"), 2400);
}

function createIcon(type) {
  if (type === "pmgo-logo") {
    const img = document.createElement("img");
    img.src = "pm/pm-go-logo.png";
    img.alt = "PM GO!";
    img.className = "lt-btn-thumb";
    return img;
  }
  if (type === "christy-thumb") {
    const img = document.createElement("img");
    img.src = "assets/avatar-720p/poster-720p.jpg";
    img.alt = "Christy AI";
    img.className = "lt-btn-thumb";
    img.onerror = () => { img.src = "pm/skin/ANGELINA_CHRISTY_MYTH.jpg"; };
    return img;
  }
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("width", "19");
  svg.setAttribute("height", "19");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  const add = (tag, attrs) => {
    const n = document.createElementNS(ns, tag);
    Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
    svg.appendChild(n);
  };
  switch (type) {
    case "regis":
      add("circle", { cx: "7.5", cy: "15.5", r: "5.5" });
      add("path", { d: "M21 2l-9.6 9.6" });
      add("path", { d: "M15.5 7.5l3 3L22 7l-3-3" });
      break;
    case "mall":
      add("path", { d: "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" });
      add("line", { x1: "3", y1: "6", x2: "21", y2: "6" });
      add("path", { d: "M16 10a4 4 0 0 1-8 0" });
      break;
    case "streaming":
      add("rect", { x: "2", y: "4", width: "20", height: "14", rx: "2.5" });
      add("polygon", { points: "10 8.5 15.5 11 10 13.5 10 8.5", fill: "currentColor" });
      break;
    case "live":
      add("path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9" });
      add("circle", { cx: "12", cy: "12", r: "2.2", fill: "currentColor" });
      add("path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19" });
      break;
    case "game":
      add("rect", { x: "2", y: "6", width: "20", height: "12", rx: "4" });
      add("line", { x1: "6", y1: "12", x2: "10", y2: "12" });
      add("line", { x1: "8", y1: "10", x2: "8", y2: "14" });
      break;
    case "tiktok":
      add("path", { d: "M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" });
      break;
    case "tg-group":
      add("path", { d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" });
      add("circle", { cx: "9", cy: "7", r: "4" });
      break;
    case "tg-channel":
      add("path", { d: "M3 11l18-5v12L3 14v-3z" });
      break;
    case "film3d":
      add("path", { d: "M12 2l8.5 5v10L12 22l-8.5-5V7L12 2z" });
      break;
    case "mail":
      add("rect", { x: "2", y: "4", width: "20", height: "16", rx: "2.5" });
      add("polyline", { points: "22 6 12 13 2 6" });
      break;
    case "instagram":
      add("rect", { x: "2.5", y: "2.5", width: "19", height: "19", rx: "5" });
      add("circle", { cx: "12", cy: "12", r: "4.2" });
      break;
    default:
      add("line", { x1: "22", y1: "2", x2: "11", y2: "13" });
      add("polygon", { points: "22 2 15 22 11 13 2 9 22 2" });
      break;
  }
  return svg;
}

function renderLinktree(onOpenChat) {
  const stack = document.getElementById("linktreeStack");
  const drawerList = document.getElementById("drawerLinksList");
  if (stack) stack.textContent = "";
  if (drawerList) drawerList.textContent = "";

  for (const group of LINKTREE_GROUPS) {
    if (stack && group.dividerLabel) {
      const div = document.createElement("div");
      div.className = "lt-divider";
      div.textContent = group.dividerLabel;
      stack.appendChild(div);
    }
    if (drawerList && group.dividerLabel) {
      const li = document.createElement("li");
      li.className = "drawer-sub-divider";
      li.textContent = group.dividerLabel;
      drawerList.appendChild(li);
    }
    for (const item of group.items) {
      if (stack) {
        const isBtn = Boolean(item.action || item.disabledSoon);
        const el = document.createElement(isBtn ? "button" : "a");
        el.className =
          "lt-btn" +
          (item.spotlight === "pm" ? " is-spotlight-pm" : "") +
          (item.spotlight === "ai" ? " is-spotlight-ai" : "") +
          (item.disabledSoon ? " is-disabled-soon" : "");

        if (item.action === "open-chat") {
          el.type = "button";
          el.addEventListener("click", onOpenChat);
        } else if (item.disabledSoon) {
          el.type = "button";
          el.addEventListener("click", () => openComingSoon(item.title));
        } else {
          el.href = item.href;
          if (item.external) {
            el.target = "_blank";
            el.rel = "noopener noreferrer";
          }
        }

        const ico = document.createElement("span");
        ico.className = "lt-btn-ico";
        ico.appendChild(createIcon(item.iconType));

        const center = document.createElement("span");
        center.className = "lt-btn-center";
        const trow = document.createElement("span");
        trow.className = "lt-btn-title-row";
        const title = document.createElement("span");
        title.className = "lt-btn-title";
        title.textContent = item.title;
        trow.appendChild(title);
        if (item.badge) {
          const b = document.createElement("span");
          b.className = "lt-badge";
          b.textContent = item.badge;
          trow.appendChild(b);
        }
        if (item.badgeSoon) {
          const b = document.createElement("span");
          b.className = "lt-badge is-soon";
          b.textContent = item.badgeSoon;
          trow.appendChild(b);
        }
        const sub = document.createElement("span");
        sub.className = "lt-btn-sub";
        sub.textContent = item.sub;
        center.append(trow, sub);

        const arrow = document.createElement("span");
        arrow.className = "lt-btn-arrow";
        arrow.textContent = item.disabledSoon ? "•" : item.action ? "→" : item.external ? "↗" : "›";

        el.append(ico, center, arrow);
        stack.appendChild(el);
      }

      if (drawerList && !item.action) {
        const li = document.createElement("li");
        const da = document.createElement(item.disabledSoon ? "button" : "a");
        da.className = "drawer-link-item";
        if (item.disabledSoon) {
          da.type = "button";
          da.addEventListener("click", () => {
            document.getElementById("navDrawer")?.close();
            openComingSoon(item.title);
          });
        } else {
          da.href = item.href;
          if (item.external) { da.target = "_blank"; da.rel = "noopener noreferrer"; }
        }
        da.innerHTML = `<span>${item.title}</span><span>${item.disabledSoon ? "Segera" : item.external ? "↗" : "›"}</span>`;
        li.appendChild(da);
        drawerList.appendChild(li);
      }
    }
  }
}

function setActiveView(view) {
  const isChat = view === "chat";
  document.body.dataset.view = isChat ? "chat" : "menu";
  document.getElementById("menuView").hidden = isChat;
  document.getElementById("chatView").hidden = !isChat;
  document.getElementById("tabMenuBtn").classList.toggle("is-active", !isChat);
  document.getElementById("tabChatBtn").classList.toggle("is-active", isChat);
  document.getElementById("tabMenuBtn").setAttribute("aria-selected", String(!isChat));
  document.getElementById("tabChatBtn").setAttribute("aria-selected", String(isChat));
  history.replaceState(null, "", isChat ? "#chat" : window.location.pathname + window.location.search);
  if (isChat) ensureChatReady();
}

async function checkAiHealth() {
  const chip = document.getElementById("aiStatusChip");
  const txt = document.getElementById("aiStatusText");
  try {
    const r = await fetch(`${CHRISTY_API_BASE}/health`);
    const h = await r.json();
    const ok = Boolean(h.status === "ok" && h.model && h.model.loaded);
    chip?.classList.toggle("is-online", ok);
    if (txt) txt.textContent = ok ? "Christy AI • Online" : "Christy AI • Memuat...";
  } catch {
    chip?.classList.remove("is-online");
    if (txt) txt.textContent = "Christy AI • Standby";
  }
}

function showTapSpeech(text) {
  const el = document.getElementById("tapSpeech");
  if (!el) return;
  el.textContent = text;
  el.hidden = false;
  clearTimeout(window.__tapSpeechT);
  window.__tapSpeechT = setTimeout(() => { el.hidden = true; }, 4200);
}

function ensureChatReady() {
  if (chatInitialized) return;
  chatInitialized = true;
  checkAiHealth();

  const avatarBox = document.getElementById("christyAvatarBox");
  const messagesEl = document.getElementById("chatMessages");
  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatInput");
  const sendBtn = document.getElementById("chatSendBtn");
  const history = [];
  let sending = false;

  const syncBtn = () => { sendBtn.disabled = sending || !input.value.trim(); };
  const scrollBottom = () => { messagesEl.scrollTop = messagesEl.scrollHeight; };

  function addBot(text = "", typing = false) {
    const art = document.createElement("article");
    art.className = "msg-bot";
    const dots = document.createElement("div");
    dots.className = "typing-dots";
    dots.innerHTML = "<span></span><span></span><span></span>";
    dots.hidden = !typing;
    const p = document.createElement("p");
    p.className = "msg-bot-text";
    p.textContent = text;
    if (typing && !text) p.hidden = true;
    art.append(dots, p);
    messagesEl.appendChild(art);
    scrollBottom();
    return { dots, p };
  }

  async function doTap() {
    if (!avatarInstance) return;
    try {
      const d = await avatarInstance.tap();
      if (d?.reply) showTapSpeech(d.reply);
    } catch {
      showTapSpeech("Eh kaget! Hai, mau ngobrol apa nih?");
    }
  }

  avatarInstance = new window.ChristyAvatarController(avatarBox, {
    apiBase: CHRISTY_API_BASE,
    cdnBase: `${CHRISTY_API_BASE}/avatar`,
    localClipsBase: "assets/avatar-720p",
    localPosterUrl: "assets/avatar-720p/poster-720p.jpg",
    fallbackPoster: "pm/skin/ANGELINA_CHRISTY_MYTH.jpg",
    objectPosition: "center 14%",
    onTap: doTap,
    onCacheUpdate: () => refreshVaultUiFn(),
  });

  addBot("Hai! Aku Christy AI. Mau tanya soal JKT48 atau ngobrol santai nih?");

  async function sendText(raw) {
    const text = raw.trim();
    if (!text || sending) return;
    sending = true;
    input.value = "";
    syncBtn();
    const u = document.createElement("div");
    u.className = "msg-user";
    u.textContent = text;
    messagesEl.appendChild(u);
    const b = addBot("", true);

    try {
      const data = await avatarInstance.sendChatStream(text, history, {
        onDelta: (_d, full) => {
          if (full) {
            b.dots.hidden = true;
            b.p.hidden = false;
            b.p.textContent = full;
            scrollBottom();
          }
        },
      });
      b.dots.hidden = true;
      b.p.hidden = false;
      b.p.textContent = data.reply;
      history.push({ role: "user", content: text });
      history.push({ role: "assistant", content: JSON.stringify({ reply: data.reply, yap: data.yap, react: data.react }) });
      if (history.length > 6) history.splice(0, history.length - 6);
    } catch {
      b.dots.hidden = true;
      b.p.hidden = false;
      b.p.textContent = "Server AI lagi sibuk sebentar, coba kirim lagi ya.";
    } finally {
      sending = false;
      syncBtn();
      scrollBottom();
    }
  }

  input.addEventListener("input", () => {
    syncBtn();
    avatarInstance.onUserTyping(input.value.trim().length > 0);
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!sendBtn.disabled) form.requestSubmit();
    }
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    sendText(input.value);
  });
  document.querySelectorAll(".quick-chip").forEach((c) => c.addEventListener("click", () => sendText(c.dataset.prompt || "")));
  document.getElementById("btnResetChat")?.addEventListener("click", () => {
    history.length = 0;
    messagesEl.textContent = "";
    avatarInstance.setState("idle", { urgent: true });
    addBot("Obrolan baru dimulai! Mau bahas apa nih?");
  });

  refreshVaultUiFn();
}

function setupVaultControls() {
  const badge = document.getElementById("vaultCountBadge");
  const fill = document.getElementById("vaultProgressFill");
  const text = document.getElementById("vaultStatusText");
  const btnAll = document.getElementById("btnCacheAllVideos");
  const btnClr = document.getElementById("btnClearVideoCache");

  refreshVaultUiFn = async () => {
    if (!avatarInstance) return;
    const stats = await avatarInstance.getCacheStats();
    const pct = Math.min(100, Math.round((stats.cachedCount / Math.max(1, stats.totalCount)) * 100));
    if (badge) badge.textContent = `${stats.cachedCount}/${stats.totalCount}`;
    if (fill) fill.style.width = `${pct}%`;
    if (text) text.textContent = stats.cachedCount >= stats.totalCount ? "Semua klip 720p tersimpan offline di perangkat." : "Klip 720p tersimpan lokal otomatis saat diputar.";
  };

  btnAll?.addEventListener("click", async () => {
    ensureChatReady();
    btnAll.disabled = true;
    await avatarInstance.prefetchAllClips((done, total) => {
      if (badge) badge.textContent = `${done}/${total}`;
      if (fill) fill.style.width = `${Math.round((done / Math.max(1, total)) * 100)}%`;
    });
    btnAll.disabled = false;
    showToast("Video avatar tersimpan lokal!");
  });

  btnClr?.addEventListener("click", async () => {
    if (avatarInstance) await avatarInstance.clearCache();
    refreshVaultUiFn();
    showToast("Cache video dihapus.");
  });
}

window.addEventListener("DOMContentLoaded", () => {
  syncThemeAssets();
  initStarfield();
  playIntroSplashOnce();
  renderLinktree(() => setActiveView("chat"));
  setupVaultControls();

  const drawer = document.getElementById("navDrawer");
  document.getElementById("drawerOpen")?.addEventListener("click", () => drawer?.showModal());
  document.getElementById("drawerClose")?.addEventListener("click", () => drawer?.close());
  document.getElementById("btnOpenChatDrawer")?.addEventListener("click", () => {
    drawer?.close();
    setActiveView("chat");
  });
  document.getElementById("tabMenuBtn")?.addEventListener("click", () => setActiveView("menu"));
  document.getElementById("tabChatBtn")?.addEventListener("click", () => setActiveView("chat"));
  document.getElementById("brandHomeBtn")?.addEventListener("click", () => setActiveView("menu"));
  document.getElementById("btnCloseComingSoon")?.addEventListener("click", () => document.getElementById("comingSoonDialog")?.close());
  document.getElementById("btnDrawerGuide")?.addEventListener("click", () => {
    drawer?.close();
    document.getElementById("guideDialog")?.showModal();
  });
  document.getElementById("btnCloseDialog")?.addEventListener("click", () => document.getElementById("guideDialog")?.close());

  const shareFn = async () => {
    try {
      await navigator.clipboard.writeText(window.location.origin + "/");
      showToast("Link Alcsta48 GO! disalin!");
    } catch {
      showToast(window.location.origin);
    }
  };
  document.getElementById("btnShareTop")?.addEventListener("click", shareFn);
  document.getElementById("btnDrawerShare")?.addEventListener("click", () => { drawer?.close(); shareFn(); });

  // Light-dismiss fallback for Safari
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    document.querySelectorAll('dialog[closedby="any"]').forEach((d) => {
      d.addEventListener("click", (e) => {
        const r = d.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
      });
    });
  }

  if (window.location.hash === "#chat") setActiveView("chat");
});
