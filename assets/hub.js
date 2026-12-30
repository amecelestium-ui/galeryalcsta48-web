// Galery Alcsta48 — Minimalist "Gemini x Linktree" Frontend
// Preserves all live backend endpoints (/chat/stream, /chat, /tap, /health, /avatar/clips/*)
// and double-buffered 35-clip ChristyAvatarController state machine.

const CHRISTY_API_BASE = "https://alcsta48-christy-avatar-chat.hf.space";
const IS_DEBUG = new URLSearchParams(window.location.search).get("debug") === "1";

// Real project links only (zero invented URLs)
const LINKTREE_ITEMS = [
  {
    id: "web-pm",
    icon: "💬",
    title: "Web PM",
    desc: "Arsip pesan & media",
    href: "pm/",
    external: false,
    inHomeGrid: true,
  },
  {
    id: "bot-alcsta",
    icon: "⚡",
    title: "Bot Alcsta",
    desc: "Gacha, biodata & live",
    href: "https://t.me/BxKEurekaabot",
    external: true,
    inHomeGrid: true,
  },
  {
    id: "order-pm",
    icon: "🛒",
    title: "Order PM",
    desc: "Langganan paket via QRIS",
    href: "https://t.me/BxKEurekaabot?start=orderpm",
    external: true,
    inHomeGrid: true,
  },
  {
    id: "regis-pm",
    icon: "🔐",
    title: "Daftar Akun",
    desc: "Buat ID Web PM instan",
    href: "https://t.me/BxKEurekaabot?start=regis",
    external: true,
    inHomeGrid: true,
  },
  {
    id: "alcstamall",
    icon: "🛍️",
    title: "AlcstaMall",
    desc: "Top up & Pasar WTB",
    href: "https://alcstamall.my.id",
    external: true,
    inHomeGrid: true,
  },
  {
    id: "portal-menu",
    icon: "☰",
    title: "Portal Menu",
    desc: "Semua tautan & panduan",
    action: "open-drawer",
    inHomeGrid: true,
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

function showTapMicroBubble(text) {
  const bubble = document.getElementById("tapMicroBubble");
  if (!bubble) return;
  bubble.textContent = text;
  bubble.hidden = false;
  window.clearTimeout(window.__tapBubbleTimer);
  window.__tapBubbleTimer = window.setTimeout(() => {
    bubble.hidden = true;
  }, 4200);
}

function triggerAvatarRipple() {
  const shell = document.getElementById("avatarRingShell");
  if (!shell) return;
  shell.classList.remove("is-tapped");
  // Force reflow so consecutive taps replay ripple smoothly
  void shell.offsetWidth;
  shell.classList.add("is-tapped");
}

function renderLinktreeAndDrawer(openDrawerFn) {
  const grid = document.getElementById("linktreeGrid");
  const drawerList = document.getElementById("drawerLinksList");

  if (grid) {
    grid.textContent = "";
    for (const item of LINKTREE_ITEMS) {
      if (!item.inHomeGrid) continue;
      const isAction = Boolean(item.action);
      const el = document.createElement(isAction ? "button" : "a");
      el.className = "lt-card";
      if (isAction) {
        el.type = "button";
        el.addEventListener("click", () => {
          if (item.action === "open-drawer") openDrawerFn();
        });
      } else {
        el.href = item.href;
        if (item.external) {
          el.target = "_blank";
          el.rel = "noopener noreferrer";
        }
      }

      const icon = document.createElement("span");
      icon.className = "lt-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = item.icon;

      const textWrap = document.createElement("span");
      textWrap.className = "lt-text";

      const title = document.createElement("span");
      title.className = "lt-title";
      title.textContent = item.title;

      const desc = document.createElement("span");
      desc.className = "lt-desc";
      desc.textContent = item.desc;

      textWrap.appendChild(title);
      textWrap.appendChild(desc);

      const arrow = document.createElement("span");
      arrow.className = "lt-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = isAction ? "→" : "↗";

      el.appendChild(icon);
      el.appendChild(textWrap);
      el.appendChild(arrow);
      grid.appendChild(el);
    }
  }

  if (drawerList) {
    drawerList.textContent = "";
    for (const item of LINKTREE_ITEMS) {
      if (item.action) continue;
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.className = "drawer-link-item";
      a.href = item.href;
      if (item.external) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }

      const icon = document.createElement("span");
      icon.className = "drawer-link-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = item.icon;

      const label = document.createElement("span");
      label.textContent = item.title;

      const ext = document.createElement("span");
      ext.className = "drawer-link-ext";
      ext.setAttribute("aria-hidden", "true");
      ext.textContent = "↗";

      a.appendChild(icon);
      a.appendChild(label);
      a.appendChild(ext);
      li.appendChild(a);
      drawerList.appendChild(li);
    }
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

function setAppMode(mode) {
  const isChat = mode === "chat";
  document.body.dataset.mode = isChat ? "chat" : "home";

  const homeSection = document.getElementById("homeSection");
  const chatSection = document.getElementById("chatSection");
  const chipsRow = document.getElementById("promptChipsRow");
  const headerResetBtn = document.getElementById("headerResetBtn");
  const dock = document.getElementById("avatarDock");
  const backdrop = document.getElementById("avatarZoomBackdrop");
  const expandBtn = document.getElementById("avatarExpandBtn");

  if (homeSection) homeSection.hidden = isChat;
  if (chatSection) chatSection.hidden = !isChat;
  if (chipsRow) chipsRow.hidden = isChat;
  if (headerResetBtn) headerResetBtn.hidden = !isChat;

  if (!isChat && dock) {
    dock.classList.remove("is-expanded");
    if (backdrop) backdrop.hidden = true;
    if (expandBtn) expandBtn.setAttribute("aria-expanded", "false");
  }
}

async function checkBackendHealth() {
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
  } catch {
    if (chip) chip.classList.remove("is-online");
    if (text) text.textContent = "Standby";
  }
}

function setupAvatarExpand() {
  const dock = document.getElementById("avatarDock");
  const btn = document.getElementById("avatarExpandBtn");
  const backdrop = document.getElementById("avatarZoomBackdrop");
  if (!dock || !btn || !backdrop) return;

  function setExpanded(open) {
    dock.classList.toggle("is-expanded", open);
    backdrop.hidden = !open;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Kecilkan tampilan avatar" : "Perbesar tampilan avatar");
    btn.title = open ? "Kecilkan avatar" : "Perbesar avatar";
  }

  btn.addEventListener("click", (ev) => {
    ev.stopPropagation();
    setExpanded(!dock.classList.contains("is-expanded"));
  });

  backdrop.addEventListener("click", () => setExpanded(false));
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && dock.classList.contains("is-expanded")) {
      setExpanded(false);
    }
  });
}

function setupChatApp(closeDrawerFn) {
  const avatarBox = document.getElementById("christyAvatarBox");
  const messagesEl = document.getElementById("chatMessages");
  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatInput");
  const sendBtn = document.getElementById("chatSendBtn");
  const inputPill = form;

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
      input.style.height = `${Math.min(136, input.scrollHeight)}px`;
    }
    if (inputPill) {
      inputPill.classList.toggle("is-multiline", input.scrollHeight > 36 || input.value.includes("\n"));
    }
  }

  function scrollChatToBottom() {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
  }

  function appendUserMessage(text) {
    const div = document.createElement("div");
    div.className = "msg-user";
    div.textContent = text;
    messagesEl.appendChild(div);
    scrollChatToBottom();
    return div;
  }

  function appendBotMessage(initialText = "", showTyping = false) {
    const article = document.createElement("article");
    article.className = "msg-bot";

    const img = document.createElement("img");
    img.className = "msg-bot-avatar";
    img.src = "pm/skin/ANGELINA_CHRISTY_LEGEND.jpg";
    img.alt = "Christy AI";
    img.width = 32;
    img.height = 32;
    img.decoding = "async";

    const body = document.createElement("div");
    body.className = "msg-bot-body";

    const p = document.createElement("p");
    p.className = "msg-bot-text";
    p.textContent = initialText;
    if (showTyping && !initialText) p.hidden = true;

    const typing = document.createElement("div");
    typing.className = "typing-dots";
    typing.setAttribute("aria-label", "Christy sedang mengetik");
    for (let i = 0; i < 3; i += 1) {
      typing.appendChild(document.createElement("span"));
    }
    typing.hidden = !showTyping;

    const debugEl = document.createElement("div");
    debugEl.className = "msg-debug-line";
    debugEl.hidden = true;

    body.appendChild(typing);
    body.appendChild(p);
    body.appendChild(debugEl);
    article.appendChild(img);
    article.appendChild(body);
    messagesEl.appendChild(article);
    scrollChatToBottom();

    return { article, textEl: p, typingEl: typing, debugEl };
  }

  async function triggerInstantTap() {
    triggerAvatarRipple();
    try {
      const data = await avatar.tap();
      showTapMicroBubble(data.reply);
      debugState.latencyMs = data.latency_ms;
      debugState.tps = null;
      debugState.rag = [];
      updateDebugPill();
    } catch {
      showTapMicroBubble("Eh kaget! Coba colek lagi bentar yaa hehe.");
    }
  }

  const avatar = new window.ChristyAvatarController(avatarBox, {
    apiBase: CHRISTY_API_BASE,
    cdnBase: `${CHRISTY_API_BASE}/avatar`,
    fallbackPoster: "pm/skin/ANGELINA_CHRISTY_LEGEND.jpg",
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

    // Transition smoothly from State A (Home/Linktree) -> State B (Active Chat)
    if (document.body.dataset.mode !== "chat") {
      setAppMode("chat");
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
            scrollChatToBottom();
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
      scrollChatToBottom();
    } catch (err) {
      botNode.typingEl.hidden = true;
      botNode.textEl.hidden = false;
      botNode.textEl.textContent =
        "Hehe maaf yaa server lagi bangun sebentar. Coba kirim pesan lagi beberapa detik lagi yaa!";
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

  function resetToHome() {
    history.length = 0;
    messagesEl.textContent = "";
    const bubble = document.getElementById("tapMicroBubble");
    if (bubble) bubble.hidden = true;
    setAppMode("home");
    avatar.setState("idle");
    window.scrollTo({ top: 0, behavior: "smooth" });
    closeDrawerFn();
    input.focus();
  }

  let typingTimer;
  input.addEventListener("input", () => {
    resizeTextarea();
    syncSendState();
    avatar.onUserTyping(input.value.trim().length > 0);
    clearTimeout(typingTimer);
    typingTimer = setTimeout(() => avatar.onUserTyping(false), 2600);
  });

  // IME-safe Enter-to-submit (Chrome/Firefox isComposing + Safari keyCode 229 fallback)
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

  document.querySelectorAll(".prompt-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const prompt = chip.getAttribute("data-prompt") || "";
      if (prompt) submitMessage(prompt);
    });
  });

  const btnNewChatDrawer = document.getElementById("btnNewChatDrawer");
  const headerResetBtn = document.getElementById("headerResetBtn");
  const brandHomeBtn = document.getElementById("brandHomeBtn");
  if (btnNewChatDrawer) btnNewChatDrawer.addEventListener("click", resetToHome);
  if (headerResetBtn) headerResetBtn.addEventListener("click", resetToHome);
  if (brandHomeBtn) {
    brandHomeBtn.addEventListener("click", () => {
      if (document.body.dataset.mode === "chat") {
        resetToHome();
      }
    });
  }

  syncSendState();
}

function setupDialogs(closeDrawerFn) {
  const guideDialog = document.getElementById("guideDialog");
  const btnGuide = document.getElementById("btnDrawerGuide");
  const btnClose = document.getElementById("btnCloseDialog");
  const btnShare = document.getElementById("btnDrawerShare");

  if (btnShare) {
    btnShare.addEventListener("click", async () => {
      closeDrawerFn();
      const url = window.location.origin + "/";
      try {
        await navigator.clipboard.writeText(url);
        showToast("Link galeryalcsta48.site disalin");
      } catch {
        showToast(url);
      }
    });
  }

  if (guideDialog && btnGuide && btnClose) {
    btnGuide.addEventListener("click", () => {
      closeDrawerFn();
      guideDialog.showModal();
    });
    btnClose.addEventListener("click", () => guideDialog.close());

    // Progressive light-dismiss fallback when dialog.closedBy is unsupported (Safari)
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
  const { openDrawer, closeDrawer } = setupDrawer();
  renderLinktreeAndDrawer(openDrawer);
  setupAvatarExpand();
  setupChatApp(closeDrawer);
  setupDialogs(closeDrawer);
  setAppMode("home");
  checkBackendHealth();
  updateDebugPill();
});
