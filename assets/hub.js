// Galery Alcsta48 — Full-Screen Character Lobby × Floating Linktree
// Preserves all backend endpoints (/chat/stream, /chat, /tap, /health, /avatar/clips/*)
// and double-buffer 35-clip ChristyAvatarController state machine.

const CHRISTY_API_BASE = "https://alcsta48-christy-avatar-chat.hf.space";
const IS_DEBUG = new URLSearchParams(window.location.search).get("debug") === "1";

const LINKTREE_GROUPS = [
  {
    label: "Spotlight",
    items: [
      {
        id: "web-pm",
        spotlight: true,
        iconType: "message",
        title: "Web PM — Alcsta Privat Message",
        sub: "Arsip pesan, foto & video member",
        href: "pm/",
        external: false,
      },
    ],
  },
  {
    label: "Layanan & Ekosistem",
    items: [
      {
        id: "order-pm",
        iconType: "cart",
        title: "Order & Langganan PM",
        sub: "Paket QRIS otomatis via @BxKEurekaabot",
        href: "https://t.me/BxKEurekaabot?start=orderpm",
        external: true,
      },
      {
        id: "regis-pm",
        iconType: "key",
        title: "Daftar Akun Web PM",
        sub: "Buat ID & sandi instan (/regis)",
        href: "https://t.me/BxKEurekaabot?start=regis",
        external: true,
      },
      {
        id: "bot-alcsta",
        iconType: "send",
        title: "Bot Komunitas & Gacha",
        sub: "Gacha member, biodata & info live",
        href: "https://t.me/BxKEurekaabot",
        external: true,
      },
      {
        id: "alcstamall",
        iconType: "bag",
        title: "AlcstaMall Marketplace",
        sub: "Top up digital & Pasar WTB",
        href: "https://alcstamall.my.id",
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

function createIconSvg(type) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("width", "16");
  svg.setAttribute("height", "16");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2.1");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  const add = (tag, attrs) => {
    const node = document.createElementNS(ns, tag);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    svg.appendChild(node);
  };

  if (type === "message") {
    add("path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" });
  } else if (type === "cart") {
    add("circle", { cx: "9", cy: "21", r: "1" });
    add("circle", { cx: "20", cy: "21", r: "1" });
    add("path", { d: "M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" });
  } else if (type === "key") {
    add("circle", { cx: "7.5", cy: "15.5", r: "5.5" });
    add("path", { d: "M21 2l-9.6 9.6" });
    add("path", { d: "M15.5 7.5l3 3L22 7l-3-3" });
  } else if (type === "send") {
    add("line", { x1: "22", y1: "2", x2: "11", y2: "13" });
    add("polygon", { points: "22 2 15 22 11 13 2 9 22 2" });
  } else {
    add("path", { d: "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" });
    add("line", { x1: "3", y1: "6", x2: "21", y2: "6" });
    add("path", { d: "M16 10a4 4 0 0 1-8 0" });
  }
  return svg;
}

function renderLinktreeAndDrawer() {
  const stack = document.getElementById("linktreeStack");
  const drawerList = document.getElementById("drawerLinksList");

  if (stack) stack.textContent = "";
  if (drawerList) drawerList.textContent = "";

  for (const group of LINKTREE_GROUPS) {
    if (stack && group.label) {
      const lbl = document.createElement("p");
      lbl.className = "lt-section-label";
      lbl.textContent = group.label;
      stack.appendChild(lbl);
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
        ico.className = "lt-btn-ico";
        ico.appendChild(createIconSvg(item.iconType));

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
        arrow.textContent = "↗";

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
        ext.textContent = "↗";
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
    // Auto-retry if Space was waking up from sleep or rebuilding
    if (attempt < 6) {
      window.setTimeout(() => checkBackendHealth(attempt + 1), 10000);
    }
  }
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
    fallbackPoster: "pm/skin/ANGELINA_CHRISTY_LEGEND.jpg",
    objectPosition: "center 16%",
    onStateChange: (st, clip) => {
      debugState.state = st;
      debugState.clip = clip || st;
      updateDebugPill();
    },
    onTap: triggerInstantTap,
  });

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
    avatar.setState("idle");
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

document.addEventListener("DOMContentLoaded", () => {
  const { closeDrawer } = setupDrawer();
  renderLinktreeAndDrawer();
  setupLobbyChat(closeDrawer);
  setupActionsAndDialogs(closeDrawer);
  setLobbyMode("lobby");
  checkBackendHealth();
  updateDebugPill();
});
