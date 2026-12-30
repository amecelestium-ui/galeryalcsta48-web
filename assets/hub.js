// Galery Alcsta48 — Room Chat Christy AI (Primary Landing View) + Portal Menu Hub
const CHRISTY_API_BASE = "https://alcsta48-christy-avatar-chat.hf.space";

// Structured Linktree Hub Cards ("Kotak-Kotak Galery Alcsta48")
const HUB_CARDS = [
  {
    id: "room-chat-christy",
    category: "ai",
    featured: true,
    icon: "✨",
    title: "Room Chat Avatar Angelina Christy",
    badge: "AI LIVE • SSE",
    isDraft: false,
    description: "Ngobrol santai atau tanya fakta JKT48 (189 kartu RAG) bareng avatar Christy 4K langsung di web.",
    actionView: "chat",
    href: "#chat",
    external: false,
  },
  {
    id: "web-pm",
    category: "pm",
    featured: false,
    icon: "💬",
    title: "Alcsta Privat Message (Web PM)",
    badge: "UTAMA • REAL-TIME",
    isDraft: false,
    description: "Baca arsip pesan, foto, video & voice note 60+ member langsung dari portal Web PM cepat.",
    href: "pm/",
    external: false,
  },
  {
    id: "bot-order-pm",
    category: "pm",
    featured: false,
    icon: "🛒",
    title: "Order & Langganan PM",
    badge: "@BxKEurekaabot",
    isDraft: false,
    description: "Beli paket 1 Member (3k) sampai All In 62 Member (40k) dengan QRIS verifikasi otomatis.",
    href: "https://t.me/BxKEurekaabot?start=orderpm",
    external: true,
  },
  {
    id: "bot-regis",
    category: "pm",
    featured: false,
    icon: "🔐",
    title: "Daftar Akun Web PM (/regis)",
    badge: "INSTAN",
    isDraft: false,
    description: "Buat ID & Password Web PM dalam 2 detik lewat bot resmi @BxKEurekaabot.",
    href: "https://t.me/BxKEurekaabot?start=regis",
    external: true,
  },
  {
    id: "bot-utama",
    category: "community",
    featured: false,
    icon: "⚡",
    title: "Bot Komunitas & Gacha Alcsta",
    badge: "BOT",
    isDraft: false,
    description: "Gacha member, cek biodata, leaderboard grup, dan info Live JKT48 via @BxKEurekaabot.",
    href: "https://t.me/BxKEurekaabot",
    external: true,
  },
  {
    id: "grup-utama",
    category: "community",
    featured: false,
    icon: "👥",
    title: "Grup / Channel Update Media",
    badge: "SIAP DIISI LINK",
    isDraft: true,
    description: "Kotak tautan grup utama / saluran update foto & video Alcsta (siap disambungkan ke link grup kamu).",
    href: "https://t.me/BxKEurekaabot",
    external: true,
  },
  {
    id: "alcstamall",
    category: "ecosystem",
    featured: false,
    icon: "🛍️",
    title: "AlcstaMall Marketplace & WTB",
    badge: "ECOSYSTEM",
    isDraft: false,
    description: "Top up produk digital otomatis 24 jam, Pasar WTB, & cek daftar hitam di alcstamall.my.id.",
    href: "https://alcstamall.my.id",
    external: true,
  },
  {
    id: "admin-support",
    category: "ecosystem",
    featured: false,
    icon: "🛟",
    title: "Bantuan & Admin Galery Alcsta48",
    badge: "SIAP DIISI LINK",
    isDraft: true,
    description: "Kotak kontak admin atau informasi layanan tambahan (ubah tautan sesuai akun admin aktif).",
    href: "https://t.me/BxKEurekaabot",
    external: true,
  },
];

function createArrowSvg() {
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("width", "16");
  svg.setAttribute("height", "16");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2.4");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(svgNS, "path");
  path.setAttribute("d", "M9 18l6-6-6-6");
  svg.appendChild(path);
  return svg;
}

function showToast(msg) {
  const el = document.getElementById("toastLive");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-visible");
  window.clearTimeout(window.__hubToastTimer);
  window.__hubToastTimer = window.setTimeout(() => {
    el.classList.remove("is-visible");
  }, 2400);
}

function setActiveView(viewName) {
  const isChat = viewName !== "menu";
  const viewChat = document.getElementById("viewChat");
  const viewMenu = document.getElementById("viewMenu");
  if (viewChat) viewChat.hidden = !isChat;
  if (viewMenu) viewMenu.hidden = isChat;

  document.querySelectorAll("[data-switch-view]").forEach((el) => {
    const active = el.getAttribute("data-switch-view") === (isChat ? "chat" : "menu");
    if (el.classList.contains("switch-btn")) {
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-pressed", active ? "true" : "false");
    }
  });
  document.querySelectorAll("[data-drawer-view]").forEach((el) => {
    const active = el.getAttribute("data-drawer-view") === (isChat ? "chat" : "menu");
    el.classList.toggle("is-active", active);
  });
}

function renderCards(filterKey) {
  const grid = document.getElementById("cardsGrid");
  if (!grid) return;
  grid.textContent = "";

  const items = filterKey === "all"
    ? HUB_CARDS
    : HUB_CARDS.filter((c) => c.category === filterKey);

  for (const item of items) {
    const link = document.createElement("a");
    link.href = item.href;
    link.className = "card-link-wrap" + (item.featured && filterKey === "all" ? " is-featured" : "");
    if (item.external) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    if (item.actionView) {
      link.addEventListener("click", (ev) => {
        ev.preventDefault();
        setActiveView(item.actionView);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const article = document.createElement("article");
    article.className = "card";

    const iconWrap = document.createElement("span");
    iconWrap.className = "card-icon";
    iconWrap.setAttribute("aria-hidden", "true");
    iconWrap.textContent = item.icon;

    const body = document.createElement("div");
    body.className = "card-body";

    const titleRow = document.createElement("div");
    titleRow.className = "card-title-row";

    const h3 = document.createElement("h3");
    h3.className = "card-title";
    h3.textContent = item.title;
    titleRow.appendChild(h3);

    if (item.badge) {
      const pill = document.createElement("span");
      pill.className = "card-pill" + (item.isDraft ? " is-draft" : "");
      pill.textContent = item.badge;
      titleRow.appendChild(pill);
    }

    const desc = document.createElement("p");
    desc.className = "card-desc";
    desc.textContent = item.description;

    body.appendChild(titleRow);
    body.appendChild(desc);

    const arrow = document.createElement("span");
    arrow.className = "card-arrow";
    arrow.appendChild(createArrowSvg());

    article.appendChild(iconWrap);
    article.appendChild(body);
    article.appendChild(arrow);
    link.appendChild(article);
    grid.appendChild(link);
  }
}

function setupDrawer() {
  const drawer = document.getElementById("navDrawer");
  const openBtn = document.getElementById("drawerOpen");
  const closeBtn = document.getElementById("drawerClose");
  if (!drawer || !openBtn || !closeBtn) return { closeDrawer: () => {} };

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

  document.querySelectorAll("[data-drawer-view]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const v = btn.getAttribute("data-drawer-view") || "chat";
      setActiveView(v);
      closeDrawer();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  return { openDrawer, closeDrawer };
}

async function refreshBackendStatus() {
  const chip = document.getElementById("aiStatusChip");
  const chipText = document.getElementById("aiStatusText");
  const drawerAi = document.getElementById("drawerAiStatus");
  const drawerCore = document.getElementById("drawerCoreStatus");
  const drawerRag = document.getElementById("drawerRagStatus");
  const subStatus = document.getElementById("chatSubStatus");
  const mediaHint = document.getElementById("avatarMediaHint");

  try {
    const r = await fetch(`${CHRISTY_API_BASE}/health`);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const h = await r.json();
    const ok = h.status === "ok" && h.model && h.model.loaded;
    if (chip) chip.classList.toggle("is-online", ok);
    if (chipText) chipText.textContent = ok ? "Christy Online" : "Loading Model...";
    if (drawerAi) drawerAi.textContent = ok ? "Online (CPU Basic)" : "Starting...";
    if (drawerRag && h.rag && h.rag.total_cards) {
      drawerRag.textContent = `${h.rag.total_cards} kartu JKT48`;
    }
    if (subStatus && ok) {
      subStatus.textContent = `Online • ${h.model.filename} • ${h.rag.total_cards} kartu RAG`;
    }
    if (mediaHint && h.avatar && h.avatar.proxy_enabled && !h.avatar.has_hf_token) {
      mediaHint.textContent = "Portrait Mode";
    }
  } catch {
    if (chipText) chipText.textContent = "Space Waking Up";
    if (drawerAi) drawerAi.textContent = "Waking Up";
  }

  try {
    const r2 = await fetch(`${CHRISTY_API_BASE}/api/ecosystem`);
    if (r2.ok) {
      const eco = await r2.json();
      if (drawerCore) {
        drawerCore.textContent = eco.core_alcsta && eco.core_alcsta.reachable ? "Online" : "Standby";
      }
    }
  } catch {
    if (drawerCore) drawerCore.textContent = "Standby";
  }
}

function setupChatRoom() {
  const avatarBox = document.getElementById("christyAvatarBox");
  const stateBadge = document.getElementById("avatarStateBadge");
  const clipBadge = document.getElementById("avatarClipBadge");
  const mediaHint = document.getElementById("avatarMediaHint");
  const messagesEl = document.getElementById("chatMessages");
  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatInput");
  const sendBtn = document.getElementById("chatSendBtn");
  const tapBtn = document.getElementById("btnQuickTap");
  const resetBtn = document.getElementById("btnResetChat");

  if (!avatarBox || !messagesEl || !form || !input || !sendBtn) return;

  const history = [];
  let isSending = false;

  function appendMessage(role, text, metaText = "") {
    const article = document.createElement("article");
    article.className = "msg " + (role === "user" ? "msg-user" : "msg-bot");

    const bubble = document.createElement("div");
    bubble.className = "msg-bubble";

    const p = document.createElement("p");
    p.className = "msg-text";
    p.textContent = text;
    bubble.appendChild(p);

    const meta = document.createElement("div");
    meta.className = "msg-meta";
    meta.textContent = metaText;

    article.appendChild(bubble);
    article.appendChild(meta);
    messagesEl.appendChild(article);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return { article, textEl: p, metaEl: meta };
  }

  async function triggerInstantTap() {
    try {
      const data = await avatar.tap();
      appendMessage(
        "bot",
        data.reply,
        `Tap instan (${data.latency_ms}ms) • ${data.yap} • ${data.react}`,
      );
    } catch {
      appendMessage(
        "bot",
        "Eh kaget aku! Server Christy lagi bangun bentar yaa, coba colek lagi beberapa detik lagi hehe.",
        "Christy AI • waking up",
      );
    }
  }

  const avatar = new window.ChristyAvatarController(avatarBox, {
    apiBase: CHRISTY_API_BASE,
    cdnBase: `${CHRISTY_API_BASE}/avatar`,
    fallbackPoster: "pm/skin/ANGELINA_CHRISTY_LEGEND.jpg",
    onStateChange: (st, clip) => {
      if (stateBadge) stateBadge.textContent = st;
      if (clipBadge) clipBadge.textContent = clip || st;
    },
    onTap: triggerInstantTap,
    onMediaError: () => {
      if (mediaHint) mediaHint.textContent = "Portrait Mode";
    },
  });

  avatarBox.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      triggerInstantTap();
    }
  });

  if (tapBtn) {
    tapBtn.addEventListener("click", triggerInstantTap);
  }

  async function submitMessage(rawText) {
    const text = rawText.trim();
    if (!text || isSending) return;

    isSending = true;
    sendBtn.disabled = true;
    input.value = "";
    input.style.height = "auto";
    appendMessage("user", text, "Kamu");

    const botNode = appendMessage("bot", "Christy lagi mikir sebentar yaa...", "Menghubungkan SSE...");
    try {
      const data = await avatar.sendChatStream(text, history, {
        onStatus: (st) => {
          if (st.phase === "queued") {
            botNode.metaEl.textContent = "Menunggu antrean CPU...";
          } else if (st.phase === "generating") {
            botNode.metaEl.textContent = "Christy sedang mengetik...";
          }
        },
        onDelta: (_delta, fullReply) => {
          botNode.textEl.textContent = fullReply;
          messagesEl.scrollTop = messagesEl.scrollHeight;
        },
      });

      botNode.textEl.textContent = data.reply;
      history.push({ role: "user", content: text });
      history.push({
        role: "assistant",
        content: JSON.stringify({ reply: data.reply, yap: data.yap, react: data.react }),
      });
      if (history.length > 10) history.splice(0, history.length - 10);

      const parts = [`${data.latency_ms}ms`];
      if (data.tokens_per_sec) parts.push(`${data.tokens_per_sec} t/s`);
      if (data.rag_cards && data.rag_cards.length) {
        parts.push(`RAG: ${data.rag_cards.map((c) => c.title.split("—")[0].trim()).slice(0, 2).join(", ")}`);
      }
      botNode.metaEl.textContent = parts.join(" • ");
    } catch (err) {
      botNode.textEl.textContent =
        "Hehe maaf yaa server Christy lagi bangun/sibuk sebentar. Coba kirim lagi dalam beberapa detik yaa!";
      botNode.metaEl.textContent = `Kendala koneksi (${err.message})`;
    } finally {
      isSending = false;
      sendBtn.disabled = false;
      input.focus();
    }
  }

  let typingTimer;
  input.addEventListener("input", () => {
    input.style.height = "auto";
    input.style.height = `${Math.min(120, input.scrollHeight)}px`;
    avatar.onUserTyping(input.value.trim().length > 0);
    clearTimeout(typingTimer);
    typingTimer = setTimeout(() => avatar.onUserTyping(false), 2800);
  });

  // IME-safe Enter-to-submit (Modern Web Guidance: handles Chrome/Firefox isComposing + Safari keyCode 229)
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      if (event.isComposing || event.keyCode === 229) {
        return;
      }
      form.requestSubmit();
    }
  });

  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    submitMessage(input.value);
  });

  document.querySelectorAll(".prompt-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const prompt = chip.getAttribute("data-prompt") || "";
      if (prompt) submitMessage(prompt);
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      history.length = 0;
      messagesEl.textContent = "";
      appendMessage(
        "bot",
        "Haloo! Obrolan baru dimulai yaa. Mau tanya apa ke Christy hari ini?",
        "Christy AI • sesi baru",
      );
      avatar.setState("idle");
      showToast("Riwayat chat direset");
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderCards("all");
  const { closeDrawer } = setupDrawer();
  setupChatRoom();
  refreshBackendStatus();

  if (window.location.hash === "#menu") {
    setActiveView("menu");
  } else {
    setActiveView("chat");
  }

  document.querySelectorAll("[data-switch-view]").forEach((el) => {
    el.addEventListener("click", (ev) => {
      const v = el.getAttribute("data-switch-view") || "chat";
      if (el.tagName === "A") ev.preventDefault();
      setActiveView(v);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  const filterBar = document.getElementById("filterBar");
  if (filterBar) {
    filterBar.addEventListener("click", (ev) => {
      const btn = ev.target.closest(".filter-pill");
      if (!btn) return;
      const key = btn.getAttribute("data-filter") || "all";
      filterBar.querySelectorAll(".filter-pill").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      renderCards(key);
    });
  }

  async function copyShareLink() {
    const url = window.location.origin + "/";
    try {
      await navigator.clipboard.writeText(url);
      showToast("Link galeryalcsta48.site disalin!");
    } catch {
      showToast(url);
    }
  }

  const btnShare = document.getElementById("btnShareHub");
  const btnDrawerShare = document.getElementById("btnDrawerShare");
  if (btnShare) btnShare.addEventListener("click", copyShareLink);
  if (btnDrawerShare) {
    btnDrawerShare.addEventListener("click", () => {
      closeDrawer();
      copyShareLink();
    });
  }

  const dialog = document.getElementById("guideDialog");
  const btnOpen = document.getElementById("btnGuideDialog");
  const btnDrawerGuide = document.getElementById("btnDrawerGuide");
  const btnClose = document.getElementById("btnCloseDialog");
  if (dialog && btnClose) {
    if (btnOpen) btnOpen.addEventListener("click", () => dialog.showModal());
    if (btnDrawerGuide) {
      btnDrawerGuide.addEventListener("click", () => {
        closeDrawer();
        dialog.showModal();
      });
    }
    btnClose.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  }
});
