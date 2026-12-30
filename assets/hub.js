// Galery Alcsta48 v5.0 — 720p Local-Cached Lobby × 13-Item Dark Glassmorphism Linktree
// Preserves all backend endpoints (/chat/stream, /chat, /tap, /health)
// + Persistent local device media storage + exact 13-item ordered menu.

const CHRISTY_API_BASE = "https://alcsta48-christy-avatar-chat.hf.space";
const IS_DEBUG = new URLSearchParams(window.location.search).get("debug") === "1";

/**
 * Exact 13-item Linktree order required by user:
 * 1. Web PM
 * 2. Regis PM (bxeureka -> @BxKEurekaabot?start=regis)
 * 3. AlcstaMall (added right below Regis PM)
 * 4. Streaming JKT48 (/streaming)
 * 5. Live Member (IDN / Showroom) (/livemember)
 * 6. Alcsta48 (Game & Lainnya)
 * 7. TikTok Galery Alcsta48
 * 8. Grup Telegram
 * 9. Channel Telegram
 * 10. Rapsonyx (Film 3D Project)
 * 11. Contact Partner / Business
 * --- Divider: "Creator / Kontak Pribadi" ---
 * 12. Telegram Pembuat
 * 13. Instagram Pembuat
 */
const LINKTREE_GROUPS = [
  {
    dividerLabel: null,
    items: [
      {
        id: "web-pm",
        spotlight: true,
        iconType: "webpm",
        accent: "crimson",
        title: "Web PM",
        sub: "Arsip pesan, foto & video member",
        href: "pm/",
        external: false,
      },
      {
        id: "regis-pm",
        iconType: "regis",
        accent: "telegram",
        title: "Regis PM",
        sub: "Daftar akun Web PM via @BxKEurekaabot",
        href: "https://t.me/BxKEurekaabot?start=regis",
        external: true,
      },
      {
        id: "alcstamall",
        iconType: "mall",
        accent: "emerald",
        title: "AlcstaMall",
        sub: "Top up digital & Pasar WTB",
        href: "https://alcstamall.my.id",
        external: true,
      },
      {
        id: "streaming-jkt48",
        iconType: "streaming",
        accent: "rose",
        title: "Streaming JKT48",
        sub: "Theater Hub & arsip replay show",
        href: "/streaming",
        external: false,
      },
      {
        id: "live-member",
        iconType: "live",
        accent: "live",
        title: "Live Member (IDN / Showroom)",
        sub: "Pantau & tonton siaran langsung member",
        href: "/livemember",
        external: false,
      },
      {
        id: "alcsta48-game",
        iconType: "game",
        accent: "violet",
        title: "Alcsta48 (Game & Lainnya)",
        sub: "alcsta48.my.id",
        href: "https://alcsta48.my.id",
        external: true,
      },
      {
        id: "tiktok-alcsta",
        iconType: "tiktok",
        accent: "tiktok",
        title: "TikTok Galery Alcsta48",
        sub: "@galeryalcsta48ofc",
        href: "https://www.tiktok.com/@galeryalcsta48ofc",
        external: true,
      },
      {
        id: "grup-telegram",
        iconType: "tg-group",
        accent: "telegram",
        title: "Grup Telegram",
        sub: "@jkt48_galeryalcsta48",
        href: "https://t.me/jkt48_galeryalcsta48",
        external: true,
      },
      {
        id: "channel-telegram",
        iconType: "tg-channel",
        accent: "telegram",
        title: "Channel Telegram",
        sub: "@jkt48_shirahosifanbase",
        href: "https://t.me/jkt48_shirahosifanbase",
        external: true,
      },
      {
        id: "rapsonyx",
        iconType: "film3d",
        accent: "amber",
        title: "Rapsonyx (Film 3D Project)",
        sub: "rapsonyx.my.id",
        href: "https://rapsonyx.my.id",
        external: true,
      },
      {
        id: "contact-business",
        iconType: "mail",
        accent: "gold",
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
        accent: "telegram",
        title: "Telegram Pembuat",
        sub: "@cexenon",
        href: "https://t.me/cexenon",
        external: true,
      },
      {
        id: "creator-instagram",
        iconType: "instagram",
        accent: "instagram",
        title: "Instagram Pembuat",
        sub: "@cexenon",
        href: "https://www.instagram.com/cexenon",
        external: true,
      },
    ],
  },
];

const debugState = {
  model: "-",
  state: "idle",
  clip: "01_idle_calm",
  latencyMs: null,
  tps: null,
  rag: [],
};

function updateDebugPill() {
  if (!IS_DEBUG) return;
  const pill = document.getElementById("debugPill");
  if (!pill) return;
  pill.hidden = false;
  const parts = [`model=${debugState.model}`, `state=${debugState.state}`, `clip=${debugState.clip}`];
  if (debugState.latencyMs !== null) parts.push(`lat=${debugState.latencyMs}ms`);
  if (debugState.tps) parts.push(`${debugState.tps}t/s`);
  if (debugState.rag.length) parts.push(`rag=${debugState.rag.join(",")}`);
  pill.textContent = parts.join(" | ");
}

function showToast(msg) {
  const el = document.getElementById("toastLive");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-visible");
  window.clearTimeout(window.__toastTimer);
  window.__toastTimer = window.setTimeout(() => {
    el.classList.remove("is-visible");
  }, 2400);
}

function showTapSpeech(text) {
  const el = document.getElementById("tapSpeech");
  if (!el) return;
  el.textContent = text;
  el.hidden = false;
  window.clearTimeout(window.__tapSpeechTimer);
  window.__tapSpeechTimer = window.setTimeout(() => {
    el.hidden = true;
  }, 5000);
}

function createPlatformIcon(type) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("width", "17");
  svg.setAttribute("height", "17");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  const add = (tag, attrs) => {
    const node = document.createElementNS(ns, tag);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    svg.appendChild(node);
  };

  switch (type) {
    case "webpm":
      add("path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" });
      add("path", { d: "M8 10h8" });
      add("path", { d: "M8 13.5h5" });
      break;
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
      add("line", { x1: "8", y1: "21", x2: "16", y2: "21" });
      add("line", { x1: "12", y1: "18", x2: "12", y2: "21" });
      break;
    case "live":
      add("path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9" });
      add("path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5" });
      add("circle", { cx: "12", cy: "12", r: "2", fill: "currentColor" });
      add("path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5" });
      add("path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19" });
      break;
    case "game":
      add("rect", { x: "2", y: "6", width: "20", height: "12", rx: "4" });
      add("line", { x1: "6", y1: "12", x2: "10", y2: "12" });
      add("line", { x1: "8", y1: "10", x2: "8", y2: "14" });
      add("circle", { cx: "15.5", cy: "13", r: "0.9", fill: "currentColor" });
      add("circle", { cx: "17.5", cy: "11", r: "0.9", fill: "currentColor" });
      break;
    case "tiktok":
      add("path", { d: "M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" });
      break;
    case "tg-group":
      add("path", { d: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" });
      add("circle", { cx: "9", cy: "7", r: "4" });
      add("path", { d: "M23 21v-2a4 4 0 0 0-3-3.87" });
      add("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" });
      break;
    case "tg-channel":
      add("path", { d: "M3 11l18-5v12L3 14v-3z" });
      add("path", { d: "M11.6 16.8a3 3 0 1 1-5.8-1.6" });
      break;
    case "film3d":
      add("path", { d: "M12 2l8.5 5v10L12 22l-8.5-5V7L12 2z" });
      add("polyline", { points: "3.5 7 12 12 20.5 7" });
      add("line", { x1: "12", y1: "12", x2: "12", y2: "22" });
      break;
    case "mail":
      add("rect", { x: "2", y: "4", width: "20", height: "16", rx: "2.5" });
      add("polyline", { points: "22 6 12 13 2 6" });
      break;
    case "instagram":
      add("rect", { x: "2.5", y: "2.5", width: "19", height: "19", rx: "5" });
      add("circle", { cx: "12", cy: "12", r: "4.2" });
      add("circle", { cx: "17.5", cy: "6.5", r: "0.9", fill: "currentColor" });
      break;
    case "telegram":
    default:
      add("line", { x1: "22", y1: "2", x2: "11", y2: "13" });
      add("polygon", { points: "22 2 15 22 11 13 2 9 22 2" });
      break;
  }
  return svg;
}

function renderLinktreeAndDrawer() {
  const stack = document.getElementById("linktreeStack");
  const drawerList = document.getElementById("drawerLinksList");

  if (stack) stack.textContent = "";
  if (drawerList) drawerList.textContent = "";

  for (const group of LINKTREE_GROUPS) {
    if (stack && group.dividerLabel) {
      const divider = document.createElement("div");
      divider.className = "lt-divider";
      divider.setAttribute("role", "separator");
      const span = document.createElement("span");
      span.textContent = group.dividerLabel;
      divider.appendChild(span);
      stack.appendChild(divider);
    }

    if (drawerList && group.dividerLabel) {
      const liDiv = document.createElement("li");
      liDiv.className = "drawer-sub-divider";
      liDiv.textContent = group.dividerLabel;
      drawerList.appendChild(liDiv);
    }

    for (const item of group.items) {
      if (stack) {
        const a = document.createElement("a");
        a.className = "lt-btn" + (item.spotlight ? " is-spotlight" : "");
        a.href = item.href;
        if (item.external) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }

        const ico = document.createElement("span");
        ico.className = `lt-btn-ico accent-${item.accent || "default"}`;
        ico.appendChild(createPlatformIcon(item.iconType));

        const center = document.createElement("span");
        center.className = "lt-btn-center";

        const t = document.createElement("span");
        t.className = "lt-btn-title";
        t.textContent = item.title;

        const s = document.createElement("span");
        s.className = "lt-btn-sub";
        s.textContent = item.sub;

        center.appendChild(t);
        center.appendChild(s);

        const arrow = document.createElement("span");
        arrow.className = "lt-btn-arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = item.external ? "↗" : "›";

        a.appendChild(ico);
        a.appendChild(center);
        a.appendChild(arrow);
        stack.appendChild(a);
      }

      if (drawerList) {
        const li = document.createElement("li");
        const da = document.createElement("a");
        da.className = "drawer-link-item";
        da.href = item.href;
        if (item.external) {
          da.target = "_blank";
          da.rel = "noopener noreferrer";
        }
        const label = document.createElement("span");
        label.textContent = item.title;
        const ext = document.createElement("span");
        ext.setAttribute("aria-hidden", "true");
        ext.textContent = item.external ? "↗" : "›";
        da.appendChild(label);
        da.appendChild(ext);
        li.appendChild(da);
        drawerList.appendChild(li);
      }
    }
  }
}

function setLobbyMode(mode) {
  const isChat = mode === "chat";
  document.body.dataset.mode = isChat ? "chat" : "lobby";

  const ltPanel = document.getElementById("linktreePanel");
  const chatPanel = document.getElementById("chatPanel");
  const chipsRow = document.getElementById("promptChipsRow");
  const tabLobby = document.getElementById("tabLobbyBtn");
  const tabChat = document.getElementById("tabChatBtn");

  if (ltPanel) ltPanel.hidden = isChat;
  if (chatPanel) chatPanel.hidden = !isChat;
  if (chipsRow) chipsRow.hidden = isChat;

  if (tabLobby) {
    tabLobby.classList.toggle("is-active", !isChat);
    tabLobby.setAttribute("aria-selected", !isChat ? "true" : "false");
  }
  if (tabChat) {
    tabChat.classList.toggle("is-active", isChat);
    tabChat.setAttribute("aria-selected", isChat ? "true" : "false");
  }
}

function setupMobileMenuToggle() {
  const btn = document.getElementById("btnMobileToggleMenu");
  const label = document.getElementById("mobileToggleText");
  const dock = document.getElementById("floatingDock");
  if (!btn || !label || !dock) return;

  btn.addEventListener("click", () => {
    const collapsed = dock.classList.toggle("is-menu-collapsed");
    btn.setAttribute("aria-expanded", collapsed ? "false" : "true");
    label.textContent = collapsed ? "Tampilkan Menu (13)" : "Sembunyikan Menu";
  });
}

function setupDrawer() {
  const drawer = document.getElementById("navDrawer");
  const openBtn = document.getElementById("drawerOpen");
  const closeBtn = document.getElementById("drawerClose");
  if (!drawer || !openBtn || !closeBtn) return { openDrawer: () => {}, closeDrawer: () => {} };

  const scroller = drawer.querySelector(".Drawer-scroller");
  const sheet = drawer.querySelector(".Drawer-sheet");

  async function openDrawer() {
    if (drawer.open) return;
    drawer.showModal();
    if (!CSS.supports("scroll-initial-target", "nearest")) {
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: "instant" });
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    }
    scroller.scrollTo({ left: 0, behavior: "auto" });
  }

  function closeDrawer() {
    if (!drawer.open) return;
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: "auto" });
  }

  if (!CSS.supports("animation-timeline: scroll()")) {
    scroller.addEventListener(
      "scroll",
      () => {
        const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / Math.max(1, sheet.offsetWidth)));
        drawer.style.setProperty("--drawer-backdrop", String(ratio));
      },
      { passive: true },
    );
  }

  const visibleThreshold = 1 / Math.max(320, window.innerWidth);
  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[entries.length - 1];
      if (!drawer.open) return;
      if (entry.intersectionRatio < visibleThreshold) {
        drawer.close();
        openBtn.setAttribute("aria-expanded", "false");
      } else if (entry.intersectionRatio >= 0.99) {
        openBtn.setAttribute("aria-expanded", "true");
      }
    },
    { root: drawer, threshold: [visibleThreshold, 1] },
  );
  observer.observe(sheet);

  openBtn.addEventListener("click", openDrawer);
  closeBtn.addEventListener("click", closeDrawer);
  drawer.addEventListener("click", (event) => {
    if (!sheet.contains(event.target)) closeDrawer();
  });
  drawer.addEventListener("cancel", (event) => {
    if (event.cancelable) {
      event.preventDefault();
      closeDrawer();
    }
  });

  return { openDrawer, closeDrawer };
}

async function checkBackendHealth(attempt = 0) {
  const chip = document.getElementById("aiStatusChip");
  const text = document.getElementById("aiStatusText");
  try {
    const r = await fetch(`${CHRISTY_API_BASE}/health`);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const h = await r.json();
    const loaded = Boolean(h.status === "ok" && h.model && h.model.loaded);
    if (chip) chip.classList.toggle("is-online", loaded);
    if (text) text.textContent = loaded ? "Online" : "Memuat...";
    if (h.model && h.model.filename) {
      debugState.model = h.model.filename;
      updateDebugPill();
    }
    if (!loaded && attempt < 6) {
      window.setTimeout(() => checkBackendHealth(attempt + 1), 8000);
    }
  } catch {
    if (chip) chip.classList.remove("is-online");
    if (text) text.textContent = "Standby";
    if (attempt < 6) {
      window.setTimeout(() => checkBackendHealth(attempt + 1), 10000);
    }
  }
}

function formatBytes(bytes) {
  if (!bytes || bytes < 1024) return "0 KB";
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1048576).toFixed(1)} MB`;
}

function setupLobbyChat(closeDrawerFn) {
  const avatarBox = document.getElementById("christyAvatarBox");
  const messagesEl = document.getElementById("chatMessages");
  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatInput");
  const sendBtn = document.getElementById("chatSendBtn");

  if (!avatarBox || !messagesEl || !form || !input || !sendBtn) return;

  const history = [];
  let isSending = false;
  const supportsFieldSizing = CSS.supports("field-sizing", "content");

  function syncSendState() {
    sendBtn.disabled = isSending || input.value.trim().length === 0;
  }

  function resizeTextarea() {
    if (!supportsFieldSizing) {
      input.style.height = "auto";
      input.style.height = `${Math.min(112, input.scrollHeight)}px`;
    }
    form.classList.toggle("is-multiline", input.scrollHeight > 36 || input.value.includes("\n"));
  }

  function scrollMessages() {
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function appendUserMessage(text) {
    const div = document.createElement("div");
    div.className = "msg-user";
    div.textContent = text;
    messagesEl.appendChild(div);
    scrollMessages();
    return div;
  }

  function appendBotMessage(initialText = "", showTyping = false) {
    const article = document.createElement("article");
    article.className = "msg-bot";

    const typing = document.createElement("div");
    typing.className = "typing-dots";
    typing.setAttribute("aria-label", "Christy sedang mengetik");
    for (let i = 0; i < 3; i += 1) {
      typing.appendChild(document.createElement("span"));
    }
    typing.hidden = !showTyping;

    const p = document.createElement("p");
    p.className = "msg-bot-text";
    p.textContent = initialText;
    if (showTyping && !initialText) p.hidden = true;

    const debugEl = document.createElement("div");
    debugEl.className = "msg-debug-line";
    debugEl.hidden = true;

    article.appendChild(typing);
    article.appendChild(p);
    article.appendChild(debugEl);
    messagesEl.appendChild(article);
    scrollMessages();

    return { article, textEl: p, typingEl: typing, debugEl };
  }

  let refreshVaultUi = () => {};

  async function triggerInstantTap() {
    try {
      const data = await avatar.tap();
      if (!data) return;
      showTapSpeech(data.reply);
      debugState.latencyMs = data.latency_ms;
      debugState.tps = null;
      debugState.rag = [];
      updateDebugPill();
    } catch {
      showTapSpeech("Eh kaget! Coba sapa lagi sebentar ya.");
    }
  }

  const avatar = new window.ChristyAvatarController(avatarBox, {
    apiBase: CHRISTY_API_BASE,
    cdnBase: `${CHRISTY_API_BASE}/avatar`,
    localClipsBase: "assets/avatar-720p",
    localPosterUrl: "assets/avatar-720p/poster-720p.jpg",
    fallbackPoster: "pm/skin/ANGELINA_CHRISTY_LEGEND.jpg",
    objectPosition: "center 16%",
    onStateChange: (st, clip) => {
      debugState.state = st;
      debugState.clip = clip || st;
      updateDebugPill();
    },
    onTap: triggerInstantTap,
    onCacheUpdate: () => refreshVaultUi(),
  });

  // Wire up Local Device Video Vault controls in sidebar Drawer
  const vaultBadge = document.getElementById("vaultCountBadge");
  const vaultText = document.getElementById("vaultStatusText");
  const vaultFill = document.getElementById("vaultProgressFill");
  const btnCacheAll = document.getElementById("btnCacheAllVideos");
  const btnClearCache = document.getElementById("btnClearVideoCache");

  refreshVaultUi = async () => {
    try {
      const stats = await avatar.getCacheStats();
      const pct = Math.min(100, Math.round((stats.cachedCount / Math.max(1, stats.totalCount)) * 100));
      if (vaultBadge) vaultBadge.textContent = `${stats.cachedCount}/${stats.totalCount}`;
      if (vaultFill) vaultFill.style.width = `${pct}%`;
      if (vaultText) {
        if (stats.cachedCount >= stats.totalCount) {
          vaultText.textContent = `100% tersimpan lokal di HP (${formatBytes(stats.totalBytes)}) — 0 KB kuota saat diputar!`;
        } else {
          vaultText.textContent = `${stats.cachedCount} klip tersimpan lokal (${formatBytes(stats.totalBytes)}). Sekali unduh, hemat kuota selamanya.`;
        }
      }
      if (btnCacheAll && !btnCacheAll.dataset.busy) {
        btnCacheAll.disabled = stats.cachedCount >= stats.totalCount;
        btnCacheAll.textContent = stats.cachedCount >= stats.totalCount ? "Sudah Tersimpan Lokal ✓" : "Simpan Semua Offline";
      }
    } catch {
      // Ignore storage estimate failure
    }
  };

  if (btnCacheAll) {
    btnCacheAll.addEventListener("click", async () => {
      btnCacheAll.dataset.busy = "1";
      btnCacheAll.disabled = true;
      try {
        await avatar.cacheAllClips((done, total) => {
          btnCacheAll.textContent = `Menyimpan ${done}/${total}...`;
          if (vaultBadge) vaultBadge.textContent = `${done}/${total}`;
          if (vaultFill) vaultFill.style.width = `${Math.round((done / total) * 100)}%`;
        });
        showToast("Semua 35 klip 720p tersimpan lokal di perangkat!");
      } catch {
        showToast("Sebagian klip gagal diunduh, coba lagi nanti.");
      } finally {
        delete btnCacheAll.dataset.busy;
        refreshVaultUi();
      }
    });
  }

  if (btnClearCache) {
    btnClearCache.addEventListener("click", async () => {
      await avatar.clearLocalCache();
      refreshVaultUi();
      showToast("Cache video lokal dibersihkan");
    });
  }

  refreshVaultUi();

  avatarBox.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      triggerInstantTap();
    }
  });

  async function submitMessage(rawText) {
    const text = rawText.trim();
    if (!text || isSending) return;

    if (document.body.dataset.mode !== "chat") {
      setLobbyMode("chat");
    }

    isSending = true;
    input.value = "";
    resizeTextarea();
    syncSendState();

    appendUserMessage(text);
    const botNode = appendBotMessage("", true);

    try {
      const data = await avatar.sendChatStream(text, history, {
        onDelta: (_delta, fullReply) => {
          if (fullReply) {
            botNode.typingEl.hidden = true;
            botNode.textEl.hidden = false;
            botNode.textEl.textContent = fullReply;
            scrollMessages();
          }
        },
      });

      botNode.typingEl.hidden = true;
      botNode.textEl.hidden = false;
      botNode.textEl.textContent = data.reply;

      history.push({ role: "user", content: text });
      history.push({
        role: "assistant",
        content: JSON.stringify({ reply: data.reply, yap: data.yap, react: data.react }),
      });
      if (history.length > 10) history.splice(0, history.length - 10);

      debugState.latencyMs = data.latency_ms;
      debugState.tps = data.tokens_per_sec || null;
      debugState.rag = (data.rag_cards || []).map((c) => c.id);
      updateDebugPill();

      if (IS_DEBUG) {
        const dbg = [`clip=${data.yap}/${data.react}`, `${data.latency_ms}ms`];
        if (data.tokens_per_sec) dbg.push(`${data.tokens_per_sec} t/s`);
        if (debugState.rag.length) dbg.push(`rag=[${debugState.rag.join(", ")}]`);
        botNode.debugEl.textContent = dbg.join(" • ");
        botNode.debugEl.hidden = false;
      }
      scrollMessages();
    } catch (err) {
      botNode.typingEl.hidden = true;
      botNode.textEl.hidden = false;
      botNode.textEl.textContent = "Maaf server lagi bangun sebentar, coba kirim lagi beberapa detik ya.";
      if (IS_DEBUG) {
        botNode.debugEl.textContent = `error=${err.message}`;
        botNode.debugEl.hidden = false;
      }
    } finally {
      isSending = false;
      syncSendState();
      input.focus();
    }
  }

  function resetChat(returnToLobby = false) {
    history.length = 0;
    messagesEl.textContent = "";
    const tapSpeech = document.getElementById("tapSpeech");
    if (tapSpeech) tapSpeech.hidden = true;
    avatar.setState("idle", { urgent: true });
    if (returnToLobby) {
      setLobbyMode("lobby");
    } else {
      appendBotMessage("Halo! Obrolan baru dimulai ya, mau bahas apa nih?");
    }
    closeDrawerFn();
  }

  let typingTimer;
  input.addEventListener("input", () => {
    resizeTextarea();
    syncSendState();
    avatar.onUserTyping(input.value.trim().length > 0);
    clearTimeout(typingTimer);
    typingTimer = setTimeout(() => avatar.onUserTyping(false), 2600);
  });

  // IME-safe Enter-to-submit
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (event.isComposing || event.keyCode === 229) {
        return;
      }
      if (!sendBtn.disabled) {
        form.requestSubmit();
      }
    }
  });

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    submitMessage(input.value);
  });

  document.querySelectorAll(".quick-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const prompt = chip.getAttribute("data-prompt") || "";
      if (prompt) submitMessage(prompt);
    });
  });

  const tabLobby = document.getElementById("tabLobbyBtn");
  const tabChat = document.getElementById("tabChatBtn");
  const btnBack = document.getElementById("btnBackToMenu");
  const btnReset = document.getElementById("btnResetChat");
  const btnNewDrawer = document.getElementById("btnNewChatDrawer");
  const brandBtn = document.getElementById("brandHomeBtn");

  if (tabLobby) tabLobby.addEventListener("click", () => setLobbyMode("lobby"));
  if (tabChat) {
    tabChat.addEventListener("click", () => {
      if (messagesEl.children.length === 0) {
        appendBotMessage("Hai! Aku Christy, mau tanya soal JKT48 atau ngobrol santai nih?");
      }
      setLobbyMode("chat");
      input.focus();
    });
  }
  if (btnBack) btnBack.addEventListener("click", () => setLobbyMode("lobby"));
  if (btnReset) btnReset.addEventListener("click", () => resetChat(false));
  if (btnNewDrawer) {
    btnNewDrawer.addEventListener("click", () => {
      resetChat(false);
      setLobbyMode("chat");
      input.focus();
    });
  }
  if (brandBtn) {
    const goHome = () => setLobbyMode("lobby");
    brandBtn.addEventListener("click", goHome);
    brandBtn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        goHome();
      }
    });
  }

  syncSendState();
}

function setupActionsAndDialogs(closeDrawerFn) {
  const guideDialog = document.getElementById("guideDialog");
  const btnClose = document.getElementById("btnCloseDialog");
  const openGuideTriggers = [
    document.getElementById("btnDrawerGuide"),
    document.getElementById("btnOpenGuideIcon"),
  ].filter(Boolean);

  const shareTriggers = [
    document.getElementById("btnShareTop"),
    document.getElementById("btnDrawerShare"),
  ].filter(Boolean);

  async function copyLink() {
    closeDrawerFn();
    const url = window.location.origin + "/";
    try {
      await navigator.clipboard.writeText(url);
      showToast("Link galeryalcsta48.site disalin");
    } catch {
      showToast(url);
    }
  }

  shareTriggers.forEach((btn) => btn.addEventListener("click", copyLink));

  if (guideDialog && btnClose) {
    openGuideTriggers.forEach((btn) => {
      btn.addEventListener("click", () => {
        closeDrawerFn();
        guideDialog.showModal();
      });
    });
    btnClose.addEventListener("click", () => guideDialog.close());

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = guideDialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      guideDialog.addEventListener("pointerdown", (e) => {
        pressedOutside = outside(e);
      });
      guideDialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && outside(e)) guideDialog.close();
      });
    }
  }
}

function registerOfflineServiceWorker() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const { closeDrawer } = setupDrawer();
  renderLinktreeAndDrawer();
  setupMobileMenuToggle();
  setupLobbyChat(closeDrawer);
  setupActionsAndDialogs(closeDrawer);
  setLobbyMode("lobby");
  checkBackendHealth();
  updateDebugPill();
  registerOfflineServiceWorker();
});
