// PM GO! by Alcsta48 GO! — Lightweight Instagram/X-inspired Rust PM Client
// 100% isolated Alcsta48 ecosystem (https://alcsta48-core-alcsta.hf.space)

const API_BASE = (() => {
  const host = window.location.hostname;
  if (host.includes("alcsta48-core-alcsta.hf.space") || host === "localhost" || host === "127.0.0.1") {
    return "";
  }
  return "https://alcsta48-core-alcsta.hf.space";
})();

const OAUTH_API = "https://api.alcstamall.my.id";
const MEDIA_CACHE_NAME = "pmgo-media-cache-v2";
const SESSION_KEY_STORAGE = "pmgo_session_key";
const ACTIVE_MEMBER_STORAGE = "pmgo_active_member";

// Exact 58 active PM Roleback members + Myth Skin avatar paths
const MYTH_SKINS = {
  anin: "ANINDYA_RAMADHANI_MYTH.jpg",
  aralie: "ABIGAIL_RACHEL_MYTH.jpg",
  christy: "ANGELINA_CHRISTY_MYTH.jpg",
  cynthia: "CYNTHIA_YAPUTERA_MYTH.jpg",
  daisy: "DESY_NATALIA_MYTH.jpg",
  danella: "DENA_NATALIA_MYTH.jpg",
  delynn: "ADELINE_WIJAYA_MYTH.jpg",
  eli: "HELISMA_PUTRI_MYTH.jpg",
  elin: "CELLINE_THEFANI_MYTH.jpg",
  ella: "GABRIELA_ABIGAIL_MYTH.jpg",
  erine: "CATHERINA_VALLENCIA_MYTH.jpg",
  feni: "FENI_FITRIYANTI_MYTH.jpg",
  fiony: "FIONY_ALVERIA_MYTH.jpg",
  freya: "FREYA_JAYAWARDANA_MYTH.jpg",
  fritzy: "FRITZY_ROSMERIAN_MYTH.jpg",
  gita: "GITA_SEKAR_MYTH.jpg",
  gracie: "GRACE_OCTAVIANI_MYTH.jpg",
  greesel: "GREESELA_ADHALIA_MYTH.jpg",
  indah: "INDAH_CAHYA_MYTH.jpg",
  jessi: "JESSICA_CHANDRA_MYTH.jpg",
  kathrina: "KATHRINA_IRENE_MYTH.jpg",
  kimmy: "VICTORIA_KIMBERLY_MYTH.jpg",
  lana: "AURHEL_ALANA_MYTH.jpg",
  levi: "MICHELLE_LEVIA_MYTH.jpg",
  lia: "AURELLIA_LIA_MYTH.jpg",
  lily: "HILLARY_ABIGAIL_MYTH.jpg",
  lulu: "LULU_SALSABILA_MYTH.jpg",
  lyn: "JESSLYN_ELLY_MYTH.jpg",
  marsha: "MARSHA_LENATHEA_MYTH.jpg",
  michie: "MICHELLE_ALEXANDRA_MYTH.jpg",
  muthe: "MUTIARA_AZZAHRA_MYTH.jpg",
  nachia: "NINA_TUTACHIA_MYTH.jpg",
  nala: "SHABILQIS_NAILA_MYTH.jpg",
  nayla: "NAYLA_SUJI_MYTH.jpg",
  oline: "OLINE_MANUEL_MYTH.jpg",
  olla: "FEBRIOLA_SINAMBELLA_MYTH.jpg",
  oniel: "CORNELIA_VANISA_MYTH.jpg",
  raisha: "RAISHA_SYIFA_MYTH.jpg",
  ribka: "RIBKA_BUDIMAN_MYTH.jpg",
  trisha: "JAZZLYN_TRISHA_MYTH.jpg",
};

const MEMBERS = [
  "Anin","Aralie","Bella","Carissa","Christy","Cynthia","Daisy","Danella","Delynn","Ekin",
  "Eli","Elin","Ella","Erine","Fahira","Feni","Fera","Fiony","Freya","Fritzy",
  "Giaa","Gita","Gracie","Greesel","Heidi","Indah","Intan","Jazzy","Jemima","Jessi",
  "Kathrina","Kimmy","Lana","Levi","Lia","Lily","Lulu","Lyn","Maira","Marsha",
  "Maxine","Michie","Mikaela","Muthe","Nachia","Nala","Nayla","Oline","Olla","Oniel",
  "Raisha","Ralyne","Rara","Ribka","Rilly","Sona","Trisha","Virgi"
];

const state = {
  sessionKey: localStorage.getItem(SESSION_KEY_STORAGE) || "",
  user: { user_id: "", nama: "Member", nickname: "Member", username: "", avatar_url: "" },
  subs: new Set(),
  hasAll: false,
  unread: {},
  activeMember: localStorage.getItem(ACTIVE_MEMBER_STORAGE) || "Christy",
  messages: [],
  oldestMsgId: 0,
  hasMore: false,
  isLoadingMore: false,
  roomLoadSeq: 0,
  roomAbort: null,
  stats: { likes: {}, comments: {}, myLikes: new Set(), savedIds: new Set() },
  ws: null,
  wsTimer: null,
  commentTargetId: 0,
  pricing: null,
  selectedPkg: "single_pm",
  selectedMembers: new Set(),
  activeOrderToken: "",
  qrisPollTimer: null,
  memberFilter: "all",
  blobUrls: new Map(),
};

const $ = (id) => document.getElementById(id);

function memberAvatarUrl(name) {
  const slug = String(name || "").replace(/^PM\s+/i, "").trim().toLowerCase();
  if (MYTH_SKINS[slug]) return `skin/${MYTH_SKINS[slug]}`;
  return `${API_BASE}/pm/member-avatar/${encodeURIComponent(slug)}`;
}

function toast(msg) {
  const el = $("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-show");
  clearTimeout(window.__pmgoToast);
  window.__pmgoToast = setTimeout(() => el.classList.remove("is-show"), 2600);
}

function showAuthError(msg) {
  const el = $("authAlert");
  if (!el) return;
  el.textContent = msg;
  el.hidden = !msg;
}

async function apiPost(path, payload = {}, signal = undefined) {
  const headers = { "Content-Type": "application/json" };
  if (state.sessionKey) headers["X-Session-Key"] = state.sessionKey;
  const resp = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers,
    body: JSON.stringify({ ...payload, session_cookie: state.sessionKey }),
    signal,
  });
  const data = await resp.json().catch(() => ({ ok: false, msg: `HTTP ${resp.status}` }));
  return { status: resp.status, data };
}

async function apiGet(path) {
  const headers = {};
  if (state.sessionKey) headers["X-Session-Key"] = state.sessionKey;
  const resp = await fetch(`${API_BASE}${path}`, { headers });
  const data = await resp.json().catch(() => ({ ok: false }));
  return { status: resp.status, data };
}

function isSubscribed(memberName) {
  if (state.hasAll) return true;
  const clean = memberName.replace(/^PM\s+/i, "").trim().toUpperCase();
  return state.subs.has(clean) || state.subs.has(`PM ${clean}`);
}

function hasUnread(memberName) {
  const clean = memberName.replace(/^PM\s+/i, "").trim().toUpperCase();
  const entry = state.unread[clean] || state.unread[`PM ${clean}`];
  return Boolean(entry && entry.has_unread);
}

// Local Device Media Cache (CacheStorage) -> zero re-download!
async function loadCachedMediaUrl(url) {
  if (state.blobUrls.has(url)) return state.blobUrls.get(url);
  if (!("caches" in window)) return url;
  try {
    const cache = await caches.open(MEDIA_CACHE_NAME);
    let resp = await cache.match(url);
    if (!resp) {
      resp = await fetch(url);
      if (resp.ok) {
        await cache.put(url, resp.clone());
        updateCacheBadge();
      }
    }
    if (resp && resp.ok) {
      const blob = await resp.blob();
      const objUrl = URL.createObjectURL(blob);
      state.blobUrls.set(url, objUrl);
      return objUrl;
    }
  } catch (_) {}
  return url;
}

async function updateCacheBadge() {
  const el = $("cacheCountBadge");
  if (!el || !("caches" in window)) return;
  try {
    const cache = await caches.open(MEDIA_CACHE_NAME);
    const keys = await cache.keys();
    el.textContent = `${keys.length} media`;
  } catch (_) {}
}

function mediaPreviewUrl(msgId) {
  return `${API_BASE}/pm/thumb/${msgId}?session_cookie=${encodeURIComponent(state.sessionKey)}`;
}

function mediaFullUrl(msgId, download = false) {
  return `${API_BASE}/pm/media/${msgId}?session_cookie=${encodeURIComponent(state.sessionKey)}${download ? "&download=1" : ""}`;
}

// ------------------------------------------------------------------
// AUTH FLOWS (Password, OTP, Alcsta48 Google OAuth Token Exchange)
// ------------------------------------------------------------------
async function tryAlcstaOAuthHashOrToken() {
  // 1. Handle redirect callback hash: #google_token=<jwt> or #pm?google_token=<jwt>
  if (window.location.hash) {
    const raw = window.location.hash.slice(1);
    const qIdx = raw.indexOf("?");
    const params = new URLSearchParams(qIdx !== -1 ? raw.slice(qIdx + 1) : raw);
    const tok = params.get("google_token");
    const err = params.get("google_error");
    if (tok || err) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    if (err) {
      showAuthError(`Login Google gagal: ${err}`);
      return false;
    }
    if (tok) {
      localStorage.setItem("alcsta_token", tok);
      return exchangeAlcstaToken(tok);
    }
  }
  // 2. If already logged in on galeryalcsta48.site via Google, auto-exchange seamlessly!
  const existing = localStorage.getItem("alcsta_token");
  if (!state.sessionKey && existing) {
    return exchangeAlcstaToken(existing);
  }
  return false;
}

async function exchangeAlcstaToken(alcstaToken) {
  try {
    const resp = await fetch(`${API_BASE}/pm/auth/alcsta-oauth`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${alcstaToken}` },
      body: JSON.stringify({ alcsta_token: alcstaToken }),
    });
    const data = await resp.json().catch(() => ({ ok: false }));
    if (data.ok && data.session_key) {
      state.sessionKey = data.session_key;
      localStorage.setItem(SESSION_KEY_STORAGE, state.sessionKey);
      toast(data.msg || "Login Google berhasil!");
      return true;
    }
  } catch (_) {}
  return false;
}

function startGoogleOAuthRedirect() {
  const existing = localStorage.getItem("alcsta_token");
  const goStart = () => {
    const returnTo = encodeURIComponent(window.location.origin);
    window.location.href = `${OAUTH_API}/api/auth/google/start?return_to=${returnTo}&return_hash=pm`;
  };
  if (existing) {
    exchangeAlcstaToken(existing).then((ok) => {
      if (ok) bootAuthenticatedApp();
      else {
        localStorage.removeItem("alcsta_token");
        goStart();
      }
    });
    return;
  }
  goStart();
}

// ------------------------------------------------------------------
// RENDERING
// ------------------------------------------------------------------
function renderUserChrome() {
  const name = state.user.nickname || state.user.nama || "Member";
  const handle = state.user.username ? `@${state.user.username}` : `ID ${state.user.user_id || "-"}`;
  const avatar = state.user.avatar_url || "icon-192.png";
  if ($("railUserName")) $("railUserName").textContent = name;
  if ($("railUserHandle")) $("railUserHandle").textContent = handle;
  if ($("railUserAvatar")) $("railUserAvatar").src = avatar;
  if ($("mobileUserAvatar")) $("mobileUserAvatar").src = avatar;
}

function renderStoryStrip() {
  const el = $("storyStrip");
  if (!el) return;
  const sorted = [...MEMBERS].sort((a, b) => {
    const au = hasUnread(a) ? 2 : isSubscribed(a) ? 1 : 0;
    const bu = hasUnread(b) ? 2 : isSubscribed(b) ? 1 : 0;
    if (bu !== au) return bu - au;
    return a.localeCompare(b);
  });
  el.textContent = "";
  for (const name of sorted) {
    const sub = isSubscribed(name);
    const un = sub && hasUnread(name);
    const active = state.activeMember.toLowerCase() === name.toLowerCase();
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "story-item" + (sub ? " is-sub" : " is-locked") + (un ? " is-unread" : "") + (active ? " is-active" : "");
    btn.addEventListener("click", () => selectMember(name));

    const ring = document.createElement("span");
    ring.className = "story-ring";
    const img = document.createElement("img");
    img.src = memberAvatarUrl(name);
    img.alt = name;
    img.loading = "lazy";
    img.onerror = () => { img.src = "icon-192.png"; };
    ring.appendChild(img);
    if (!sub) {
      const lock = document.createElement("span");
      lock.className = "story-lock";
      lock.textContent = "🔒";
      ring.appendChild(lock);
    }

    const label = document.createElement("span");
    label.className = "story-name";
    label.textContent = name;

    btn.append(ring, label);
    el.appendChild(btn);
  }
}

function renderMemberDirectory() {
  const grid = $("memberDirGrid");
  if (!grid) return;
  const q = ($("memberDirSearch")?.value || "").trim().toLowerCase();
  const list = MEMBERS.filter((m) => {
    if (q && !m.toLowerCase().includes(q)) return false;
    if (state.memberFilter === "sub") return isSubscribed(m);
    if (state.memberFilter === "unread") return isSubscribed(m) && hasUnread(m);
    return true;
  });
  grid.textContent = "";
  for (const name of list) {
    const sub = isSubscribed(name);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "member-tile" + (sub ? " is-sub" : "");
    btn.addEventListener("click", () => {
      switchNav("feed");
      selectMember(name);
    });
    const img = document.createElement("img");
    img.src = memberAvatarUrl(name);
    img.alt = name;
    img.loading = "lazy";
    img.onerror = () => { img.src = "icon-192.png"; };
    const meta = document.createElement("span");
    meta.className = "member-tile-meta";
    const strong = document.createElement("strong");
    strong.textContent = `PM ${name}`;
    const span = document.createElement("span");
    span.textContent = sub ? (hasUnread(name) ? "● Ada pesan baru" : "Aktif") : "Rp 4.000 / bln";
    meta.append(strong, span);
    btn.append(img, meta);
    grid.appendChild(btn);
  }
}

function renderSubPills() {
  const wrap = $("activeSubPills");
  const badge = $("subCountBadge");
  if (!wrap) return;
  wrap.textContent = "";
  if (state.hasAll) {
    if (badge) badge.textContent = "ALL 58";
    const p = document.createElement("span");
    p.className = "sub-pill";
    p.textContent = "All Member (58)";
    wrap.appendChild(p);
    return;
  }
  const arr = [...state.subs];
  if (badge) badge.textContent = String(arr.length);
  if (!arr.length) {
    const p = document.createElement("span");
    p.className = "muted-text small-copy";
    p.textContent = "Belum ada langganan aktif.";
    wrap.appendChild(p);
    return;
  }
  for (const s of arr) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sub-pill";
    btn.textContent = s;
    btn.addEventListener("click", () => {
      switchNav("feed");
      selectMember(s.replace(/^PM\s+/i, ""));
    });
    wrap.appendChild(btn);
  }
}

function isProfilePhotoMsg(msg) {
  const raw = String(msg?.text || "").trim();
  if (!raw) return false;
  const t = raw.toLowerCase();
  if (t.includes("foto profil") || t.includes("photo profil") || t.includes("profile photo") || t.includes("foto profile")) {
    return true;
  }
  return raw.length <= 48 && /(^|\s)(foto\s+|photo\s+)?profil(e)?(\s|$)/i.test(raw);
}

// Parse real calendar date (YYYY-MM-DD) & HH:MM without browser TZ drift, stripping raw [YYYY-MM-DD HH:MM:SS] if present
const _BRACKET_TS_RE = /^\[(\d{4}-\d{2}-\d{2})[T\s](\d{2}:\d{2})(?::\d{2})?\]\s*/;
const _PLAIN_TS_RE = /^(\d{4}-\d{2}-\d{2})[T\s](\d{2}:\d{2})/;
const _ID_DAY_FMT = new Intl.DateTimeFormat("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const _ID_SHORT_FMT = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function getWibTodayAndYesterday() {
  const now = new Date();
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(now);
  const yest = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Jakarta" }).format(new Date(now.getTime() - 86400000));
  return { today, yest };
}

function parseMsgDateInfo(msg) {
  let cleanText = String(msg?.text || "");
  let dayKey = "";
  let timeHM = "";
  const mText = cleanText.match(_BRACKET_TS_RE);
  if (mText) {
    dayKey = mText[1];
    timeHM = mText[2];
    cleanText = cleanText.slice(mText[0].length).trimStart();
  }
  const tsRaw = String(msg?.timestamp || "").trim();
  const mTs = tsRaw.match(_PLAIN_TS_RE);
  if (!dayKey && mTs) {
    dayKey = mTs[1];
    timeHM = mTs[2];
  }
  return { dayKey, timeHM, fullTs: dayKey ? `${dayKey} ${timeHM}` : tsRaw, cleanText };
}

function formatDayLabel(dayKey) {
  if (!dayKey) return "Tanggal Tidak Diketahui";
  const parts = dayKey.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return dayKey;
  const utcDate = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  const { today, yest } = getWibTodayAndYesterday();
  if (dayKey === today) return `Hari Ini • ${_ID_SHORT_FMT.format(utcDate)}`;
  if (dayKey === yest) return `Kemarin • ${_ID_SHORT_FMT.format(utcDate)}`;
  return _ID_DAY_FMT.format(utcDate);
}

function buildDayDivider(dayKey) {
  const div = document.createElement("div");
  div.className = "day-divider";
  div.dataset.dayKey = dayKey || "unknown";
  const badge = document.createElement("span");
  badge.className = "day-divider-pill";
  badge.textContent = formatDayLabel(dayKey);
  div.appendChild(badge);
  return div;
}

// Viewport-lazy photo loader — recreated cleanly on EVERY room switch so zero images bleed across members!
let lazyImgObserver = null;
function resetLazyImgObserver() {
  if (lazyImgObserver) {
    try { lazyImgObserver.disconnect(); } catch (_) {}
  }
  if (!("IntersectionObserver" in window)) return;
  lazyImgObserver = new IntersectionObserver((entries, obs) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const img = e.target;
      const url = img.dataset.previewUrl;
      const expectedSeq = img.dataset.roomSeq;
      obs.unobserve(img);
      if (url) {
        loadCachedMediaUrl(url).then((u) => {
          if (img.isConnected && expectedSeq === String(state.roomLoadSeq)) {
            img.src = u;
          }
        });
      }
    }
  }, { rootMargin: "600px 0px" });
}
resetLazyImgObserver();

function buildMessageCard(msg, memberName, roomSeq = state.roomLoadSeq) {
  const info = parseMsgDateInfo(msg);
  const card = document.createElement("article");
  card.className = "pm-card";
  card.dataset.msgId = String(msg.id);
  card.dataset.dayKey = info.dayKey || "unknown";

  const av = document.createElement("img");
  av.className = "pm-card-avatar";
  av.src = memberAvatarUrl(memberName);
  av.alt = memberName;
  av.loading = "lazy";
  av.onerror = () => { av.src = "icon-192.png"; };

  const body = document.createElement("div");
  body.className = "pm-card-body";

  const head = document.createElement("div");
  head.className = "pm-card-head";
  const author = document.createElement("span");
  author.className = "pm-card-author";
  author.textContent = memberName;
  const handle = document.createElement("span");
  handle.className = "pm-card-handle";
  handle.textContent = `@${memberName.toLowerCase()}.jkt48`;
  const time = document.createElement("time");
  time.className = "pm-card-time";
  time.textContent = info.timeHM || info.fullTs;
  time.title = info.fullTs;
  head.append(author, handle, time);
  body.appendChild(head);

  if (info.cleanText && info.cleanText.trim()) {
    const p = document.createElement("p");
    p.className = "pm-card-text";
    p.textContent = info.cleanText;
    body.appendChild(p);
  }

  if (msg.has_media) {
    const frame = document.createElement("div");
    frame.className = "pm-media-frame";
    const mtype = (msg.media_type || "photo").toLowerCase();
    if (mtype === "video") {
      const vid = document.createElement("video");
      vid.className = "pm-media-video";
      vid.controls = true;
      vid.preload = "none";
      vid.playsInline = true;
      vid.poster = mediaPreviewUrl(msg.id);
      vid.src = mediaFullUrl(msg.id, false);
      frame.appendChild(vid);
    } else if (mtype === "audio") {
      const aud = document.createElement("audio");
      aud.className = "pm-media-audio";
      aud.controls = true;
      aud.preload = "none";
      aud.src = mediaFullUrl(msg.id, false);
      frame.appendChild(aud);
    } else {
      const img = document.createElement("img");
      img.className = "pm-media-img";
      img.alt = `Foto ${memberName}`;
      img.loading = "lazy";
      img.dataset.roomSeq = String(roomSeq);
      const preview = mediaPreviewUrl(msg.id);
      if (lazyImgObserver) {
        img.dataset.previewUrl = preview;
        lazyImgObserver.observe(img);
      } else {
        loadCachedMediaUrl(preview).then((u) => {
          if (img.isConnected && String(roomSeq) === String(state.roomLoadSeq)) img.src = u;
        });
      }
      img.addEventListener("click", () => openLightbox(msg.id, memberName, "photo"));
      frame.appendChild(img);
    }
    body.appendChild(frame);
  }

  // Action bar: Like, Comments, Save, Download HD
  const actions = document.createElement("div");
  actions.className = "pm-card-actions";
  const midStr = String(msg.id);
  const likeCount = state.stats.likes[midStr] || 0;
  const commentCount = state.stats.comments[midStr] || 0;
  const isLiked = state.stats.myLikes.has(msg.id);
  const isSaved = state.stats.savedIds.has(msg.id);

  const btnLike = document.createElement("button");
  btnLike.type = "button";
  btnLike.className = "act-btn" + (isLiked ? " is-liked" : "");
  btnLike.dataset.likeBtn = midStr;
  btnLike.textContent = `♥ ${likeCount}`;
  btnLike.addEventListener("click", () => toggleLike(msg.id, btnLike));

  const btnComment = document.createElement("button");
  btnComment.type = "button";
  btnComment.className = "act-btn";
  btnComment.dataset.commentBtn = midStr;
  btnComment.textContent = `💬 ${commentCount}`;
  btnComment.addEventListener("click", () => openComments(msg.id));

  const btnSave = document.createElement("button");
  btnSave.type = "button";
  btnSave.className = "act-btn" + (isSaved ? " is-saved" : "");
  btnSave.textContent = isSaved ? "★ Tersimpan" : "☆ Simpan";
  btnSave.addEventListener("click", () => toggleSave(msg.id, btnSave));

  actions.append(btnLike, btnComment, btnSave);

  if (msg.has_media) {
    const dl = document.createElement("a");
    dl.className = "act-btn";
    dl.href = mediaFullUrl(msg.id, true);
    dl.download = `pmgo_${memberName.toLowerCase()}_${msg.id}`;
    dl.textContent = "↓ HD";
    actions.appendChild(dl);
  }

  body.appendChild(actions);
  card.append(av, body);
  return card;
}

function renderFeedStream(append = false, newItems = null, memberName = state.activeMember, roomSeq = state.roomLoadSeq) {
  const el = $("feedStream");
  if (!el) return;
  const items = (newItems || state.messages).filter((m) => !isProfilePhotoMsg(m));
  if (!append) {
    el.replaceChildren();
    el.dataset.lastDayKey = "";
    el.dataset.firstDayKey = "";
  }
  if (!items.length && !append) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    const h = document.createElement("h3");
    h.textContent = `Belum ada pesan di PM ${memberName}`;
    const p = document.createElement("p");
    p.textContent = "Pesan baru akan langsung muncul otomatis di sini secara real-time.";
    empty.append(h, p);
    el.appendChild(empty);
    return;
  }
  let lastDayKey = append ? (el.dataset.lastDayKey || "") : "";
  const frag = document.createDocumentFragment();
  for (const m of items) {
    const { dayKey } = parseMsgDateInfo(m);
    const dk = dayKey || "unknown";
    if (dk !== lastDayKey) {
      frag.appendChild(buildDayDivider(dayKey));
      if (!el.dataset.firstDayKey) el.dataset.firstDayKey = dk;
      lastDayKey = dk;
    }
    frag.appendChild(buildMessageCard(m, memberName, roomSeq));
  }
  el.dataset.lastDayKey = lastDayKey;
  el.appendChild(frag);
}

async function fetchBatchStats(ids, signal = undefined) {
  if (!ids.length) return;
  for (let i = 0; i < ids.length; i += 200) {
    if (signal?.aborted) return;
    const chunk = ids.slice(i, i + 200);
    const { data } = await apiPost("/pm/batch-stats", { message_ids: chunk }, signal);
    if (!data.ok) continue;
    Object.assign(state.stats.likes, data.likes || {});
    Object.assign(state.stats.comments, data.comments || {});
    (data.my_likes || []).forEach((id) => state.stats.myLikes.add(id));
    (data.saved_ids || []).forEach((id) => state.stats.savedIds.add(id));
  }
}

async function selectMember(name, offsetId = 0) {
  const clean = name.replace(/^PM\s+/i, "").trim();
  const PAGE_LIMIT = 1000;
  if (offsetId > 0) {
    if (state.isLoadingMore || clean.toLowerCase() !== state.activeMember.toLowerCase()) return;
  }

  let seq = state.roomLoadSeq;
  if (offsetId === 0) {
    // STRICT ROOM ISOLATION: cancel any in-flight fetch & clear lazy image observer immediately!
    state.roomLoadSeq += 1;
    seq = state.roomLoadSeq;
    if (state.roomAbort) {
      try { state.roomAbort.abort(); } catch (_) {}
    }
    state.roomAbort = new AbortController();
    resetLazyImgObserver();

    state.activeMember = clean;
    state.messages = [];
    state.oldestMsgId = 0;
    state.hasMore = false;
    state.isLoadingMore = false;
    localStorage.setItem(ACTIVE_MEMBER_STORAGE, clean);
    if ($("feedSearchInput")) $("feedSearchInput").value = "";
    if ($("activeMemberAvatar")) $("activeMemberAvatar").src = memberAvatarUrl(clean);
    if ($("activeMemberTitle")) $("activeMemberTitle").textContent = `PM ${clean}`;
    if ($("activeMemberSub")) $("activeMemberSub").textContent = isSubscribed(clean) ? "Langganan Aktif • Realtime" : "Terkunci • Rp 4.000 / 30 hari";
    renderStoryStrip();
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  const signal = state.roomAbort?.signal;

  const stream = $("feedStream");
  if (!isSubscribed(clean)) {
    if ($("feedLoadMoreWrap")) $("feedLoadMoreWrap").hidden = true;
    stream.replaceChildren();
    const box = document.createElement("div");
    box.className = "empty-state";
    const h = document.createElement("h3");
    h.textContent = `Buka Akses PM ${clean}`;
    const p = document.createElement("p");
    p.textContent = `Kamu belum berlangganan PM ${clean}. Aktifkan instan lewat QRIS mulai Rp 4.000 untuk 30 hari penuh!`;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-primary";
    btn.textContent = `Beli PM ${clean} (Rp 4.000)`;
    btn.addEventListener("click", () => openShopModal(clean));
    box.append(h, p, btn);
    stream.appendChild(box);
    return;
  }

  state.isLoadingMore = true;
  if (offsetId === 0) {
    stream.innerHTML = `<div class="empty-state"><p>Memuat hingga 1.000 pesan ${clean}...</p></div>`;
  } else if ($("btnLoadOlder")) {
    $("btnLoadOlder").textContent = "Memuat pesan lebih lama...";
    $("btnLoadOlder").disabled = true;
  }

  try {
    const { data } = await apiPost("/pm/getpmmessages", {
      folder_name: `PM ${clean}`,
      offset_id: offsetId,
      limit: PAGE_LIMIT,
    }, signal);

    // Discard stale responses if user switched to another member!
    if (seq !== state.roomLoadSeq || state.activeMember.toLowerCase() !== clean.toLowerCase()) return;
    const respFolder = String(data.folder_name || "").replace(/^PM\s+/i, "").trim();
    if (respFolder && respFolder.toLowerCase() !== clean.toLowerCase()) return;

    if (!data.ok) {
      if (offsetId === 0) {
        stream.innerHTML = `<div class="empty-state"><h3>${data.msg || "Gagal memuat pesan"}</h3></div>`;
      }
      return;
    }

    const msgs = (data.messages || []).filter((m) => !isProfilePhotoMsg(m));
    await fetchBatchStats(msgs.slice(0, 200).map((m) => m.id), signal);
    if (seq !== state.roomLoadSeq || state.activeMember.toLowerCase() !== clean.toLowerCase()) return;
    if (msgs.length > 200) {
      fetchBatchStats(msgs.slice(200).map((m) => m.id), signal).catch(() => {});
    }

    if (offsetId === 0) {
      state.messages = msgs;
      renderFeedStream(false, null, clean, seq);
      if (msgs.length) {
        markRead(`PM ${clean}`, msgs[0].id);
      }
      if ($("activeMemberSub")) $("activeMemberSub").textContent = `${msgs.length} pesan dimuat • Realtime`;
    } else {
      const existingIds = new Set(state.messages.map((x) => x.id));
      const uniqueNew = msgs.filter((m) => !existingIds.has(m.id));
      state.messages = state.messages.concat(uniqueNew);
      renderFeedStream(true, uniqueNew, clean, seq);
      if ($("activeMemberSub")) $("activeMemberSub").textContent = `${state.messages.length} pesan dimuat • Realtime`;
    }
    state.oldestMsgId = msgs.length ? msgs[msgs.length - 1].id : state.oldestMsgId;
    state.hasMore = Boolean(data.has_more ?? (msgs.length >= PAGE_LIMIT));
    if ($("feedLoadMoreWrap")) $("feedLoadMoreWrap").hidden = !state.hasMore;
  } catch (err) {
    if (err?.name === "AbortError") return;
  } finally {
    if (seq === state.roomLoadSeq) {
      state.isLoadingMore = false;
      if ($("btnLoadOlder")) {
        $("btnLoadOlder").textContent = "Muat 1.000 pesan lebih lama";
        $("btnLoadOlder").disabled = false;
      }
    }
  }
}

function markRead(folderName, lastId) {
  if (!lastId) return;
  const clean = folderName.replace(/^PM\s+/i, "").trim().toUpperCase();
  if (state.unread[clean]) state.unread[clean].has_unread = false;
  if (state.unread[`PM ${clean}`]) state.unread[`PM ${clean}`].has_unread = false;
  renderStoryStrip();

  if (state.ws && state.ws.readyState === WebSocket.OPEN) {
    state.ws.send(JSON.stringify({ type: "mark_read", folder_name: folderName, last_read_message_id: lastId }));
  } else {
    apiPost("/pm/read", { folder_name: folderName, last_read_message_id: lastId });
  }
}

// ------------------------------------------------------------------
// INTERACTIONS: LIKE, COMMENT, SAVE, LIGHTBOX
// ------------------------------------------------------------------
async function toggleLike(msgId, btn) {
  const { data } = await apiPost("/pm/react", {
    archive_message_id: msgId,
    reaction: "❤️",
    folder_name: `PM ${state.activeMember}`,
  });
  if (!data.ok) return;
  const total = data.total_likes ?? 0;
  state.stats.likes[String(msgId)] = total;
  if (state.stats.myLikes.has(msgId)) state.stats.myLikes.delete(msgId);
  else state.stats.myLikes.add(msgId);
  btn.classList.toggle("is-liked", state.stats.myLikes.has(msgId));
  btn.textContent = `♥ ${total}`;
}

async function toggleSave(msgId, btn) {
  const { data } = await apiPost("/pm/save", {
    archive_message_id: msgId,
    folder_name: `PM ${state.activeMember}`,
  });
  if (!data.ok) return;
  if (data.is_saved) state.stats.savedIds.add(msgId);
  else state.stats.savedIds.delete(msgId);
  btn.classList.toggle("is-saved", Boolean(data.is_saved));
  btn.textContent = data.is_saved ? "★ Tersimpan" : "☆ Simpan";
  toast(data.is_saved ? "Disimpan ke Tersimpan" : "Dihapus dari Tersimpan");
}

async function openComments(msgId) {
  state.commentTargetId = msgId;
  const list = $("commentsList");
  list.innerHTML = `<p class="muted-text small-copy">Memuat komentar...</p>`;
  $("commentsDialog").showModal();
  const { data } = await apiGet(`/pm/comments/${msgId}`);
  renderCommentsList(data.comments || []);
}

function renderCommentsList(comments) {
  const list = $("commentsList");
  list.textContent = "";
  if (!comments.length) {
    list.innerHTML = `<p class="muted-text small-copy">Belum ada komentar. Jadilah yang pertama berkomentar!</p>`;
    return;
  }
  for (const c of comments) {
    const row = document.createElement("div");
    row.className = "comment-row";
    const img = document.createElement("img");
    img.src = c.user_avatar || "icon-192.png";
    img.alt = "";
    img.onerror = () => { img.src = "icon-192.png"; };
    const bub = document.createElement("div");
    bub.className = "comment-bubble";
    const strong = document.createElement("strong");
    strong.textContent = c.user_nick || c.user_name || "Member";
    const p = document.createElement("p");
    p.textContent = c.comment_text || "";
    const t = document.createElement("time");
    t.textContent = c.created_at || "";
    bub.append(strong, p, t);
    row.append(img, bub);
    list.appendChild(row);
  }
  list.scrollTop = list.scrollHeight;
}

function openLightbox(msgId, memberName, type) {
  $("lightboxLabel").textContent = `PM ${memberName} • HD`;
  $("lightboxDownload").href = mediaFullUrl(msgId, true);
  $("lightboxDownload").download = `pmgo_${memberName.toLowerCase()}_${msgId}.jpg`;
  const body = $("lightboxBody");
  body.textContent = "";
  if (type === "photo") {
    const img = document.createElement("img");
    img.src = mediaFullUrl(msgId, false);
    img.alt = memberName;
    body.appendChild(img);
  }
  $("lightboxDialog").showModal();
}

// ------------------------------------------------------------------
// PROFILE & SHOP MODALS
// ------------------------------------------------------------------
async function openProfileModal() {
  const { data } = await apiGet("/pm/profile");
  if (data.ok && data.profile) {
    state.user = { ...state.user, ...data.profile };
    renderUserChrome();
  }
  $("profNickname").value = state.user.nickname || state.user.nama || "";
  $("profUsername").value = state.user.username || "";
  $("profUserId").textContent = state.user.user_id || "-";
  $("profPreviewImg").src = state.user.avatar_url || "icon-192.png";
  $("profileDialog").showModal();
}

async function openShopModal(preselectMember = "") {
  $("shopStepSelect").hidden = false;
  $("shopStepQris").hidden = true;
  if (!state.pricing) {
    const { data } = await apiGet("/pm/pricing");
    state.pricing = data;
  }
  state.selectedMembers.clear();
  if (preselectMember) state.selectedMembers.add(preselectMember);
  state.selectedPkg = "single_pm";
  renderShopPackages();
  renderPickChips();
  $("shopDialog").showModal();
}

function currentPkgQuota() {
  const pkgs = state.pricing?.packages || [];
  const found = pkgs.find((p) => p.id === state.selectedPkg);
  return found ? found.quota : 1;
}

function renderShopPackages() {
  const grid = $("pkgGrid");
  grid.textContent = "";
  const pkgs = state.pricing?.packages || [
    { id: "single_pm", name: "1 Member (30 Hari)", price: 4000, quota: 1 },
    { id: "pm_all", name: "All 58 Member (30 Hari)", price: 45000, quota: "ALL" },
  ];
  for (const pkg of pkgs) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "pkg-opt" + (state.selectedPkg === pkg.id ? " is-selected" : "");
    btn.innerHTML = `<strong>${pkg.name}</strong><span>Rp ${Number(pkg.price).toLocaleString("id-ID")}</span>`;
    btn.addEventListener("click", () => {
      state.selectedPkg = pkg.id;
      const q = pkg.quota;
      if (q !== "ALL" && state.selectedMembers.size > q) {
        const keep = [...state.selectedMembers].slice(0, q);
        state.selectedMembers = new Set(keep);
      }
      renderShopPackages();
      renderPickChips();
    });
    grid.appendChild(btn);
  }
}

function renderPickChips() {
  const q = currentPkgQuota();
  const wrap = $("memberPickWrap");
  wrap.hidden = q === "ALL";
  if (q === "ALL") return;
  $("pickCounter").textContent = `${state.selectedMembers.size}/${q}`;
  const filter = ($("pickSearch")?.value || "").trim().toLowerCase();
  const container = $("pickChips");
  container.textContent = "";
  for (const name of MEMBERS) {
    if (filter && !name.toLowerCase().includes(filter)) continue;
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "pick-chip" + (state.selectedMembers.has(name) ? " is-picked" : "");
    chip.textContent = name;
    chip.addEventListener("click", () => {
      if (state.selectedMembers.has(name)) {
        state.selectedMembers.delete(name);
      } else {
        if (state.selectedMembers.size >= q) {
          toast(`Maksimal ${q} member untuk paket ini`);
          return;
        }
        state.selectedMembers.add(name);
      }
      renderPickChips();
    });
    container.appendChild(chip);
  }
}

// ------------------------------------------------------------------
// WEBSOCKET REALTIME
// ------------------------------------------------------------------
function connectWebSocket() {
  if (!state.sessionKey) return;
  if (state.ws) {
    try { state.ws.close(); } catch (_) {}
  }
  const base = API_BASE || window.location.origin;
  const wsUrl = base.replace(/^http/, "ws") + `/pm/ws/${encodeURIComponent(state.sessionKey)}`;
  const ws = new WebSocket(wsUrl);
  state.ws = ws;

  ws.onopen = () => {
    $("wsStatusPill")?.classList.add("is-live");
  };

  ws.onmessage = (ev) => {
    try {
      const data = JSON.parse(ev.data);
      if (data.type === "ws_connected" && data.unread_statuses) {
        state.unread = data.unread_statuses;
        renderStoryStrip();
      } else if (data.type === "new_pm") {
        if (!data.message || isProfilePhotoMsg(data.message)) return;
        const mem = String(data.folder_name || "").replace(/^PM\s+/i, "").trim();
        const up = mem.toUpperCase();
        state.unread[up] = { has_unread: true, latest_id: data.message?.id || 0 };
        renderStoryStrip();
        toast(`Pesan baru dari ${mem}!`);
        if (mem.toLowerCase() === state.activeMember.toLowerCase() && !state.messages.some((x) => x.id === data.message.id)) {
          state.messages.unshift(data.message);
          const stream = $("feedStream");
          if (stream) {
            const { dayKey } = parseMsgDateInfo(data.message);
            const dk = dayKey || "unknown";
            const card = buildMessageCard(data.message, state.activeMember, state.roomLoadSeq);
            const firstDiv = stream.querySelector(".day-divider");
            if (firstDiv && firstDiv.dataset.dayKey === dk) {
              firstDiv.after(card);
            } else {
              stream.prepend(buildDayDivider(dayKey), card);
              stream.dataset.firstDayKey = dk;
            }
          }
          markRead(`PM ${mem}`, data.message.id);
        }
      } else if (data.type === "reaction_updated") {
        const mid = String(data.archive_message_id);
        state.stats.likes[mid] = data.total_likes ?? 0;
        const b = document.querySelector(`[data-like-btn="${mid}"]`);
        if (b) b.textContent = `♥ ${data.total_likes ?? 0}`;
      } else if (data.type === "comment_created") {
        const mid = String(data.archive_message_id);
        state.stats.comments[mid] = data.comment_count ?? ((state.stats.comments[mid] || 0) + 1);
        const b = document.querySelector(`[data-comment-btn="${mid}"]`);
        if (b) b.textContent = `💬 ${state.stats.comments[mid]}`;
        if ($("commentsDialog")?.open && Number(mid) === state.commentTargetId && data.comment) {
          openComments(state.commentTargetId);
        }
      } else if (data.type === "read_synced" && data.folder_name) {
        const up = String(data.folder_name).replace(/^PM\s+/i, "").trim().toUpperCase();
        if (state.unread[up]) state.unread[up].has_unread = false;
        renderStoryStrip();
      }
    } catch (_) {}
  };

  ws.onclose = () => {
    $("wsStatusPill")?.classList.remove("is-live");
    clearTimeout(state.wsTimer);
    state.wsTimer = setTimeout(connectWebSocket, 4500);
  };
}

// ------------------------------------------------------------------
// NAVIGATION & BOOT
// ------------------------------------------------------------------
function switchNav(tab) {
  ["feed", "members", "saved", "notifs"].forEach((k) => {
    const view = $(`view${k[0].toUpperCase()}${k.slice(1)}`);
    if (view) view.hidden = k !== tab;
  });
  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.nav === tab);
  });
  if (tab === "members") renderMemberDirectory();
  if (tab === "saved") loadSavedMessages();
  if (tab === "notifs") loadNotifications();
}

async function loadSavedMessages() {
  const box = $("savedList");
  box.innerHTML = `<div class="empty-state"><p>Memuat pesan tersimpan...</p></div>`;
  const { data } = await apiPost("/pm/saved-messages", {});
  const items = data.saved || [];
  box.textContent = "";
  if (!items.length) {
    box.innerHTML = `<div class="empty-state"><h3>Belum ada pesan tersimpan</h3><p>Klik tombol ☆ Simpan pada pesan member untuk menyimpannya di sini.</p></div>`;
    return;
  }
  for (const s of items) {
    const mem = String(s.member_name || "Member").replace(/^PM\s+/i, "");
    box.appendChild(buildMessageCard({
      id: s.archive_message_id,
      text: s.text,
      has_media: s.media_type && s.media_type !== "text",
      media_type: s.media_type,
      timestamp: s.saved_at,
    }, mem));
  }
}

async function loadNotifications() {
  const box = $("notifList");
  const { data } = await apiPost("/pm/notifications", {});
  const items = data.notifications || [];
  const unreadCnt = items.filter((n) => !n.is_read).length;
  const badge = $("notifBadge");
  if (badge) {
    badge.textContent = String(unreadCnt);
    badge.hidden = unreadCnt === 0;
  }
  box.textContent = "";
  if (!items.length) {
    box.innerHTML = `<div class="empty-state"><h3>Belum ada notifikasi</h3></div>`;
    return;
  }
  for (const n of items) {
    const div = document.createElement("div");
    div.className = "notif-item" + (n.is_read ? "" : " is-unread");
    div.innerHTML = `<strong>${n.title || "Update PM"}</strong><p>${n.body || ""}</p><time>${n.created_at || ""}</time>`;
    div.addEventListener("click", () => {
      switchNav("feed");
      if (n.member_name) selectMember(n.member_name);
    });
    box.appendChild(div);
  }
}

async function bootAuthenticatedApp() {
  const { status, data } = await apiPost("/pm/userpmstat", {});
  if (status === 401 || !data.ok) {
    state.sessionKey = "";
    localStorage.removeItem(SESSION_KEY_STORAGE);
    $("authScreen").hidden = false;
    $("appShell").hidden = true;
    return;
  }

  $("authScreen").hidden = true;
  $("appShell").hidden = false;

  state.user.user_id = data.user_id || "";
  state.user.nama = data.nama || "Member";
  state.subs.clear();
  state.hasAll = false;
  for (const sub of data.subscriptions || []) {
    const f = String(sub.folder_name || "").trim().toUpperCase();
    if (f === "ALL") state.hasAll = true;
    else if (f) {
      state.subs.add(f);
      state.subs.add(f.replace(/^PM\s+/, ""));
    }
  }
  state.unread = data.unread_statuses || {};

  // Fetch full profile (nickname, username, avatar_url)
  apiGet("/pm/profile").then(({ data: p }) => {
    if (p.ok && p.profile) {
      state.user = { ...state.user, ...p.profile };
      renderUserChrome();
    }
  });

  renderUserChrome();
  renderSubPills();
  renderStoryStrip();
  updateCacheBadge();
  connectWebSocket();

  // Auto-open first subscribed member if current isn't subscribed
  if (!isSubscribed(state.activeMember) && state.subs.size > 0 && !state.hasAll) {
    const first = [...state.subs].find((s) => !s.startsWith("PM "));
    if (first) {
      const match = MEMBERS.find((m) => m.toUpperCase() === first);
      if (match) state.activeMember = match;
    }
  }
  selectMember(state.activeMember);
}

// ------------------------------------------------------------------
// WIRE EVENTS
// ------------------------------------------------------------------
function initEvents() {
  // Auth tabs
  document.querySelectorAll("[data-auth-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.authTab;
      document.querySelectorAll("[data-auth-tab]").forEach((b) => b.classList.toggle("is-active", b === btn));
      $("loginPasswordForm").hidden = tab !== "password";
      $("loginOtpForm").hidden = tab !== "otp";
      showAuthError("");
    });
  });

  $("loginPasswordForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    showAuthError("");
    const user_id = $("inpUserId").value.trim();
    const password = $("inpPassword").value.trim();
    $("btnLoginPass").disabled = true;
    try {
      const { data } = await apiPost("/pm/loginpm", { user_id, password });
      if (!data.ok) {
        showAuthError(data.msg || "Login gagal");
        return;
      }
      state.sessionKey = data.session_key;
      localStorage.setItem(SESSION_KEY_STORAGE, state.sessionKey);
      toast(data.msg || "Berhasil masuk!");
      bootAuthenticatedApp();
    } finally {
      $("btnLoginPass").disabled = false;
    }
  });

  $("btnRequestOtp")?.addEventListener("click", async () => {
    const user_id = $("inpOtpUserId").value.trim();
    if (!user_id) return showAuthError("Masukkan ID Telegram terlebih dahulu");
    const { data } = await apiPost("/pm/request-otp", { user_id });
    if (!data.ok) showAuthError(data.msg || "Gagal kirim OTP");
    else toast(data.msg || "OTP terkirim ke Telegram!");
  });

  $("loginOtpForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    showAuthError("");
    const user_id = $("inpOtpUserId").value.trim();
    const otp = $("inpOtpCode").value.trim();
    const { data } = await apiPost("/pm/verify-otp", { user_id, otp });
    if (!data.ok) return showAuthError(data.msg || "OTP salah");
    state.sessionKey = data.session_key;
    localStorage.setItem(SESSION_KEY_STORAGE, state.sessionKey);
    bootAuthenticatedApp();
  });

  $("btnGoogleAlcsta")?.addEventListener("click", startGoogleOAuthRedirect);

  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.addEventListener("click", () => switchNav(btn.dataset.nav));
  });

  document.querySelectorAll("[data-close-dialog]").forEach((btn) => {
    btn.addEventListener("click", () => $(btn.dataset.closeDialog)?.close());
  });

  // Fallback light-dismiss for Safari (which lacks closedby="any")
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    document.querySelectorAll('dialog[closedby="any"]').forEach((d) => {
      d.addEventListener("click", (e) => {
        const r = d.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
      });
    });
  }

  $("btnOpenProfileRail")?.addEventListener("click", openProfileModal);
  $("railProfileBtn")?.addEventListener("click", openProfileModal);
  $("btnMobileProfile")?.addEventListener("click", openProfileModal);
  $("btnOpenShopRail")?.addEventListener("click", () => openShopModal());
  $("btnMobileShop")?.addEventListener("click", () => openShopModal());
  $("btnPromoShop")?.addEventListener("click", () => openShopModal());

  $("btnRefreshFeed")?.addEventListener("click", () => selectMember(state.activeMember, 0));
  $("btnLoadOlder")?.addEventListener("click", () => {
    if (state.oldestMsgId > 0 && !state.isLoadingMore) selectMember(state.activeMember, state.oldestMsgId);
  });

  // Automatic Infinite Scroll: auto-load next 1,000 older messages when scrolling near bottom!
  window.addEventListener("scroll", () => {
    if ($("viewFeed")?.hidden || !state.hasMore || state.isLoadingMore || state.oldestMsgId <= 0) return;
    const distFromBottom = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
    if (distFromBottom < 480) {
      selectMember(state.activeMember, state.oldestMsgId);
    }
  }, { passive: true });

  let searchDebounce;
  $("feedSearchInput")?.addEventListener("input", () => {
    clearTimeout(searchDebounce);
    searchDebounce = setTimeout(async () => {
      const q = $("feedSearchInput").value.trim();
      const seq = state.roomLoadSeq;
      const mem = state.activeMember;
      if (!q) return selectMember(mem, 0);
      const { data } = await apiPost("/pm/search", { folder_name: `PM ${mem}`, query: q });
      if (seq !== state.roomLoadSeq || state.activeMember !== mem) return;
      if (data.ok) {
        state.messages = (data.results || []).filter((m) => !isProfilePhotoMsg(m));
        state.hasMore = false;
        if ($("feedLoadMoreWrap")) $("feedLoadMoreWrap").hidden = true;
        renderFeedStream(false, null, mem, seq);
      }
    }, 320);
  });

  $("feedDateJump")?.addEventListener("change", async () => {
    const dt = $("feedDateJump").value;
    if (!dt) return;
    const { data } = await apiPost("/pm/jump-date", { folder_name: `PM ${state.activeMember}`, date: dt });
    if (data.ok && data.archive_message_id) {
      selectMember(state.activeMember, data.archive_message_id + 15);
    } else {
      toast(data.msg || "Tidak ada pesan pada tanggal tersebut");
    }
  });

  document.querySelectorAll("[data-mfilter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.memberFilter = btn.dataset.mfilter;
      document.querySelectorAll("[data-mfilter]").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderMemberDirectory();
    });
  });
  $("memberDirSearch")?.addEventListener("input", renderMemberDirectory);
  $("pickSearch")?.addEventListener("input", renderPickChips);
  $("btnRefreshSaved")?.addEventListener("click", loadSavedMessages);
  $("btnMarkNotifsRead")?.addEventListener("click", async () => {
    await apiPost("/pm/notifications/read", {});
    loadNotifications();
  });

  $("globalSearchForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const q = $("globalSearchInput").value.trim();
    const resBox = $("globalSearchResults");
    if (!q) { resBox.hidden = true; return; }
    const { data } = await apiPost("/pm/global-search", { query: q });
    resBox.hidden = false;
    resBox.textContent = "";
    const rows = data.results || [];
    if (!rows.length) {
      resBox.innerHTML = `<span class="muted-text small-copy">Tidak ditemukan.</span>`;
      return;
    }
    for (const r of rows.slice(0, 12)) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "global-hit";
      btn.innerHTML = `<strong>${r.member_name || "PM"}</strong><span>${(r.text || "").slice(0, 72)}</span>`;
      btn.addEventListener("click", () => {
        switchNav("feed");
        selectMember(r.member_name || "Christy");
      });
      resBox.appendChild(btn);
    }
  });

  $("btnClearLocalCache")?.addEventListener("click", async () => {
    if ("caches" in window) {
      await caches.delete(MEDIA_CACHE_NAME);
      state.blobUrls.forEach((u) => URL.revokeObjectURL(u));
      state.blobUrls.clear();
      updateCacheBadge();
      toast("Cache media perangkat dibersihkan");
    }
  });

  // Comments submit
  $("commentForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const txt = $("commentInput").value.trim();
    if (!txt || !state.commentTargetId) return;
    $("commentInput").value = "";
    const { data } = await apiPost("/pm/comment", {
      folder_name: `PM ${state.activeMember}`,
      target_archive_message_id: state.commentTargetId,
      comment_text: txt,
    });
    if (data.ok) {
      openComments(state.commentTargetId);
      toast("Komentar terkirim!");
    } else {
      toast(data.msg || "Gagal mengirim komentar");
    }
  });

  // Profile photo resize + save
  $("profPhotoFile")?.addEventListener("change", () => {
    const file = $("profPhotoFile").files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement("canvas");
        const sz = 160;
        c.width = sz;
        c.height = sz;
        const ctx = c.getContext("2d");
        const min = Math.min(img.width, img.height);
        ctx.drawImage(img, (img.width - min) / 2, (img.height - min) / 2, min, min, 0, 0, sz, sz);
        const dataUrl = c.toDataURL("image/jpeg", 0.8);
        $("profPreviewImg").src = dataUrl;
        $("profPreviewImg").dataset.pendingAvatar = dataUrl;
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  $("profileForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      nickname: $("profNickname").value.trim(),
      username: $("profUsername").value.trim(),
    };
    if ($("profPreviewImg").dataset.pendingAvatar) {
      payload.avatar_url = $("profPreviewImg").dataset.pendingAvatar;
    }
    const { data } = await apiPost("/pm/profile/update", payload);
    if (data.ok) {
      state.user = { ...state.user, ...data.profile };
      delete $("profPreviewImg").dataset.pendingAvatar;
      renderUserChrome();
      $("profileDialog").close();
      toast("Profil diperbarui!");
    } else {
      toast(data.msg || "Gagal memperbarui profil");
    }
  });

  $("btnLogout")?.addEventListener("click", () => {
    state.sessionKey = "";
    localStorage.removeItem(SESSION_KEY_STORAGE);
    if (state.ws) try { state.ws.close(); } catch (_) {}
    $("profileDialog").close();
    $("appShell").hidden = true;
    $("authScreen").hidden = false;
  });

  // QRIS Shop
  $("btnCreateQris")?.addEventListener("click", async () => {
    const q = currentPkgQuota();
    let member_name = "ALL";
    if (q !== "ALL") {
      if (state.selectedMembers.size < q) {
        return toast(`Pilih ${q} member terlebih dahulu!`);
      }
      member_name = [...state.selectedMembers].map((m) => `PM ${m}`).join(",");
    }
    $("btnCreateQris").disabled = true;
    try {
      const { data } = await apiPost("/pm/create-payment", {
        package_id: state.selectedPkg,
        member_name,
      });
      if (!data.ok) return toast(data.msg || "Gagal membuat QRIS");
      state.activeOrderToken = data.order_token;
      $("qrisTitle").textContent = data.pkg_title || "Paket PM GO!";
      $("qrisImage").src = data.qr_base64 || "";
      $("qrisAmount").textContent = `Rp ${Number(data.total_bayar || 0).toLocaleString("id-ID")}`;
      $("qrisStatus").textContent = "Menunggu pembayaran QRIS...";
      $("shopStepSelect").hidden = true;
      $("shopStepQris").hidden = false;

      clearInterval(state.qrisPollTimer);
      state.qrisPollTimer = setInterval(checkQrisPayment, 4000);
    } finally {
      $("btnCreateQris").disabled = false;
    }
  });

  $("btnCheckQrisNow")?.addEventListener("click", checkQrisPayment);
  $("btnCancelQris")?.addEventListener("click", async () => {
    clearInterval(state.qrisPollTimer);
    if (state.activeOrderToken) {
      await apiPost("/pm/cancel-payment", { order_token: state.activeOrderToken });
    }
    state.activeOrderToken = "";
    $("shopStepQris").hidden = true;
    $("shopStepSelect").hidden = false;
  });
}

async function checkQrisPayment() {
  if (!state.activeOrderToken) return;
  const { data } = await apiPost("/pm/check-payment", { order_token: state.activeOrderToken });
  if (data.ok && data.is_paid) {
    clearInterval(state.qrisPollTimer);
    state.activeOrderToken = "";
    $("qrisStatus").textContent = "✅ Pembayaran Berhasil!";
    toast(data.msg || "Langganan aktif!");
    setTimeout(() => {
      $("shopDialog").close();
      bootAuthenticatedApp();
    }, 900);
  }
}

window.addEventListener("DOMContentLoaded", async () => {
  initEvents();
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
  await tryAlcstaOAuthHashOrToken();
  if (state.sessionKey) {
    bootAuthenticatedApp();
  } else {
    $("authScreen").hidden = false;
    $("appShell").hidden = true;
  }
});
