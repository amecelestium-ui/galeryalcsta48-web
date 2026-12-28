const isHeadlessRunner = Boolean(navigator.webdriver || (window.navigator && window.navigator.webdriver) || /HeadlessChrome|PWABuilder/i.test(navigator.userAgent));
// app.js - Alcsta VIP Archive PM JKT48 (Winged Bubbles & Fast Rust Engine)
const BACKEND_URL = (window.BACKEND_URL || "https://alcsta48-core-alcsta.hf.space").replace(/\/$/, "");

// Global streaming & realtime state (hoisted before any bubble rendering)
window.STREAMING_BACKEND_URL = "https://ashazeneca-botanalistiktl.hf.space";
window.activeLiveMembersMap = {};
window.liveScannerTimer = null;
window.notifiedLiveKeys = new Set();
window.activeMirrorMember = null;
var STREAMING_BACKEND_URL = window.STREAMING_BACKEND_URL;
var activeLiveMembersMap = window.activeLiveMembersMap;
var liveScannerTimer = null;
var notifiedLiveKeys = window.notifiedLiveKeys;
var activeMirrorMember = null;


// DAFTAR 61 MEMBER PM LENGKAP
const MEMBER_PM_LIST = [
    { id: "Delynn", name: "PM Delynn", file: "ADELINE_WIJAYA" },
    { id: "Cynthia", name: "PM Cynthia", file: "CYNTHIA_YAPUTERA" },
    { id: "Aralie", name: "PM Aralie", file: "ABIGAIL_RACHEL" },
    { id: "Freya", name: "PM Freya", file: "FREYA_JAYAWARDANA" },
    { id: "Levi", name: "PM Levi", file: "MICHELLE_LEVIA" },
    { id: "Lyn", name: "PM Lyn", file: "JESSLYN_ELLY" },
    { id: "Oniel", name: "PM Oniel", file: "CORNELIA_VANISA" },
    { id: "Virgi", name: "PM Virgi", file: "ASTRELLA_VIRGIANANDA" },
    { id: "Feni", name: "PM Feni", file: "FENI_FITRIYANTI" },
    { id: "Fera", name: "PM Fera", file: "AFERA_THALIA" },
    { id: "Jazzy", name: "PM Jazzy", file: "PUTRI_JAZYTA" },
    { id: "Eli", name: "PM Eli", file: "HELISMA_PUTRI" },
    { id: "Oline", name: "PM Oline", file: "OLINE_MANUEL" },
    { id: "Raisha", name: "PM Raisha", file: "RAISHA_SYIFA" },
    { id: "Gita", name: "PM Gita", file: "GITA_SEKAR" },
    { id: "Intan", name: "PM Intan", file: "NUR_INTAN" },
    { id: "Lily", name: "PM Lily", file: "MICHELLE_ALEXANDRA" },
    { id: "Danella", name: "PM Danella", file: "DENA_NATALIA" },
    { id: "Erine", name: "PM Erine", file: "CATHERINA_VALLENCIA" },
    { id: "Fritzy", name: "PM Fritzy", file: "FRITZY_ROSMERIAN" },
    { id: "Lana", name: "PM Lana", file: "AURHEL_ALANA" },
    { id: "Lulu", name: "PM Lulu", file: "LULU_SALSABILA" },
    { id: "Jemima", name: "PM Jemima", file: "JEMIMA_EVODIE" },
    { id: "Ella", name: "PM Ella", file: "GABRIELA_ABIGAIL" },
    { id: "Alya", name: "PM Alya", file: "ALYA_AMANDA" },
    { id: "Kimmy", name: "PM Kimmy", file: "VICTORIA_KIMBERLY" },
    { id: "Daisy", name: "PM Daisy", file: "DESY_NATALIA" },
    { id: "Maira", name: "PM Maira", file: "HUMAIRA_RAMADHANI" },
    { id: "Ekin", name: "PM Ekin", file: "MIKAELA_KUSJANTO" },
    { id: "Fiony", name: "PM Fiony", file: "FIONY_ALVERIA" },
    { id: "Giaa", name: "PM Giaa", file: "HAGIA_SOPIA" },
    { id: "Muthe", name: "PM Muthe", file: "MUTIARA_AZZAHRA" },
    { id: "Lia", name: "PM Lia", file: "AURELLIA_LIA" },
    { id: "Michie", name: "PM Michie", file: "MICHELLE_ALEXANDRA" },
    { id: "Trisha", name: "PM Trisha", file: "JAZZLYN_TRISHA" },
    { id: "Chelsea", name: "PM Chelsea", file: "CHELSEA_DEVINA" },
    { id: "Elin", name: "PM Elin", file: "CELLINE_THEFANI" },
    { id: "Anindya", name: "PM Anindya", file: "ANINDYA_RAMADHANI" },
    { id: "Heidi", name: "PM Heidi", file: "HEIDA_SUYANGGA" },
    { id: "Christy", name: "PM Christy", file: "ANGELINA_CHRISTY" },
    { id: "Gendis", name: "PM Gendis", file: "GENDIS_MAYRANNISA" },
    { id: "Kathrina", name: "PM Kathrina", file: "KATHRINA_IRENE" },
    { id: "Nala", name: "PM Nala", file: "SHABILQIS_NAILA" },
    { id: "Cathy", name: "PM Cathy", file: "CATHLEEN_NIXIE" },
    { id: "Ribka", name: "PM Ribka", file: "RIBKA_BUDIMAN" },
    { id: "Greesel", name: "PM Greesel", file: "GREESELA_ADHALIA" },
    { id: "Nachia", name: "PM Nachia", file: "NINA_TUTACHIA" },
    { id: "Olla", name: "PM Olla", file: "FEBRIOLA_SINAMBELLA" },
    { id: "Gracie", name: "PM Gracie", file: "GRACE_OCTAVIANI" },
    { id: "Indah", name: "PM Indah", file: "INDAH_CAHYA" },
    { id: "Rara", name: "PM Rara", file: "AULIA_RIZA" },
    { id: "Sona", name: "PM Sona", file: "SONA_KALYANA" },
    { id: "Rilly", name: "PM Rilly", file: "CARISSA_DINI" },
    { id: "Mikaela", name: "PM Mikaela", file: "MIKAELA_KUSJANTO" },
    { id: "Jessi", name: "PM Jessi", file: "JESSICA_CHANDRA" },
    { id: "Carissa", name: "PM Carissa", file: "CARISSA_DINI" },
    { id: "Marsha", name: "PM Marsha", file: "MARSHA_LENATHEA" },
    { id: "Fahira", name: "PM Fahira", file: "FAHIRA_PUTRI" },
    { id: "Ralyne", name: "PM Ralyne", file: "RALYNE_VAN" },
    { id: "Bella", name: "PM Bella", file: "CHRISTABELLA_BONITA" },
    { id: "Nayla", name: "PM Nayla", file: "NAYLA_SUJI" },
    { id: "Auwia", name: "PM Auwia", file: "AULIA_RIZA" },
    { id: "Maxine", name: "PM Maxine", file: "MAXINE_FAYE" }
];

// TEAM CATEGORIES
const TEAM_DREAM = ["Delynn", "Olla", "Freya", "Ella", "Gita", "Greesel", "Uty", "Lyn", "Marsha", "Nachia", "Oline", "Nala", "Amanda", "Chelsea", "Gendis", "Eli"];
const TEAM_PASSION = ["Feni", "Muthe", "Jessi", "Christy", "Oniel", "Lulu", "Kathrina", "Raisha", "Danella", "Daisy", "Aralie", "Erine", "Levia", "Levi", "Ribka", "Kimmy"];
const TEAM_LOVE = ["Fiony", "Indah", "Lia", "Alya", "Anindya", "Cathy", "Elin", "Cynthia", "Gracie", "Michie", "Lana", "Fritzy", "Lily", "Trisha", "Nayla"];
const UNCOMMON_MEMBERS = ["Virgi", "Vera", "Fera", "Jazzy", "Intan", "Jemima", "Maira", "Ekin", "Giaa", "Gia", "Heidi", "Rara", "Sona", "Rilly", "Mikaela", "Carissa", "Fahira", "Ralyne", "Bella", "Auwia", "Maxine", "Maxime"];

// STATE & CACHING
let subscribedFolders = [];
let activeMember = null;
const unreadMemberMap = {};

let currentUnreadFilter = 'all'; // 'all' or 'unread'

function setUnreadFilter(filter) {
    currentUnreadFilter = filter;
    const allBtn = document.getElementById("filterAllBtn");
    const unreadBtn = document.getElementById("filterUnreadBtn");
    if (allBtn && unreadBtn) {
        if (filter === 'unread') {
            allBtn.classList.remove("active");
            unreadBtn.classList.add("active");
        } else {
            allBtn.classList.add("active");
            unreadBtn.classList.remove("active");
        }
    }
    const searchVal = document.getElementById("staggerSearchInput")?.value || "";
    renderStaggerMenu(searchVal);
}

function updateUnreadBadgeCounter() {
    const totalUnread = Object.keys(unreadMemberMap).length;
    const pill = document.getElementById("unreadCounterPill");
    if (pill) {
        if (totalUnread > 0) {
            pill.style.display = "inline-block";
            pill.innerText = totalUnread;
        } else {
            pill.style.display = "none";
        }
    }
}

async function checkUnreadStatuses() {
    const session = getCookie("user_session_pm") || "";
    if (!session) return;
    try {
        const res = await fetch(`${BACKEND_URL}/pm/unread-statuses`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ session_cookie: session })
        });
        if (res.ok) {
            const data = await res.json();
            if (data.ok && data.unread_statuses) {
                let changed = false;
                for (const [k, v] of Object.entries(data.unread_statuses)) {
                    const key = k.toUpperCase();
                    if (activeMember && (key === activeMember.name.toUpperCase() || key === activeMember.id.toUpperCase())) continue;
                    if (v && !unreadMemberMap[key]) {
                        unreadMemberMap[key] = true;
                        changed = true;
                        triggerMemberNotification(k);
                    } else if (!v && unreadMemberMap[key]) {
                        delete unreadMemberMap[key];
                        changed = true;
                    }
                }
                if (changed) {
                    renderStaggerMenu();
                    renderShowcaseBubbles();
                    updateUnreadBadgeCounter();
                }
            }
        }
    } catch(e) {}
}

let allSavedMessages = [];
let currentMediaTab = 'photo';
let currentFetchController = null;

// FAST MULTI-TIER MESSAGE CACHE (RAM + SESSION STORAGE 0ms LATENCY)
const MessageCache = new Map();

// Bersihkan cache legacy yang mungkin tercampur antar member sebelumnya
function cleanLegacyCaches() {
    try {
        const toDelete = [];
        for (let i = 0; i < sessionStorage.length; i++) {
            const k = sessionStorage.key(i);
            if (k && k.startsWith("pm_cache_") && !k.startsWith("pm_cache_v4_")) {
                toDelete.push(k);
            }
        }
        toDelete.forEach(k => sessionStorage.removeItem(k));
    } catch(e) {}
}
cleanLegacyCaches();

function saveToCache(memberId, msgs) {
    if (!memberId) return;
    MessageCache.set(memberId, msgs);
    try {
        const toStore = (msgs || []).slice(0, 100);
        sessionStorage.setItem(`pm_cache_v4_${memberId}`, JSON.stringify(toStore));
    } catch(e) {}
}

function getFromCache(memberId) {
    if (!memberId) return null;
    if (MessageCache.has(memberId)) {
        return MessageCache.get(memberId);
    }
    try {
        const stored = sessionStorage.getItem(`pm_cache_v4_${memberId}`);
        if (stored) {
            const parsed = JSON.parse(stored);
            if (Array.isArray(parsed) && parsed.length > 0) {
                MessageCache.set(memberId, parsed);
                return parsed;
            }
        }
    } catch(e) {}
    return null;
}

// HISTORY LIMIT
const HISTORY_LIMIT = 80;

function getCookie(name) {
    try {
        const stored = localStorage.getItem(name);
        if (stored) return stored;
    } catch(e) {}
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return "";
}

function setCookie(name, value, days) {
    if (days === undefined) days = 30;
    try {
        localStorage.setItem(name, value);
    } catch(e) {}
    let d = new Date();
    d.setTime(d.getTime() + (days * 24 * 60 * 60 * 1000));
    let expires = "expires=" + d.toUTCString();
    document.cookie = name + "=" + encodeURIComponent(value) + ";" + expires + ";path=/;SameSite=Lax";
}

function removeCookie(name) {
    try {
        localStorage.removeItem(name);
    } catch(e) {}
    document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;SameSite=Lax;";
}

function getMediaUrl(msgId) {
    const session = getCookie("user_session_pm") || "";
    const memberName = activeMember ? encodeURIComponent(activeMember.name) : "";
    return `${BACKEND_URL}/pm/media/${msgId}?session=${encodeURIComponent(session)}&session_cookie=${encodeURIComponent(session)}&folder=${memberName}`;
}

function getThumbUrl(msgId) {
    const session = getCookie("user_session_pm") || "";
    const memberName = activeMember ? encodeURIComponent(activeMember.name) : "";
    return `${BACKEND_URL}/pm/thumb/${msgId}?session=${encodeURIComponent(session)}&session_cookie=${encodeURIComponent(session)}&folder=${memberName}`;
}

function getMemberAvatarSrc(mem, isSubbed) {
    const baseFile = mem.file;
    const isUncommon = UNCOMMON_MEMBERS.includes(mem.id);
    if (isUncommon) {
        return isSubbed ? `skin/${baseFile}_UNCOMMON.jpg` : `skin/${baseFile}_UNCOMMON_grey.jpg`;
    }
    return isSubbed ? `skin/${baseFile}_MYTH.jpg` : `skin/${baseFile}_MYTH_grey.jpg`;
}

function handleAvatarError(imgElem, baseFile, isSubbed) {
    if (!imgElem.dataset.fallbackStep) {
        imgElem.dataset.fallbackStep = "1";
        imgElem.src = isSubbed ? `skin/${baseFile}_MYTH.jpg` : `skin/${baseFile}_MYTH_grey.jpg`;
    } else if (imgElem.dataset.fallbackStep === "1") {
        imgElem.dataset.fallbackStep = "2";
        imgElem.src = `skin_jpg/${baseFile}.jpg`;
    } else {
        imgElem.onerror = null;
        imgElem.src = "logo.png";
    }
}

function isMemberSubscribed(mem) {
    if (!mem) return false;
    if (subscribedFolders.includes("ALL")) return true;
    const cleanName = mem.name.trim().toUpperCase();
    const cleanId = mem.id.trim().toUpperCase();
    return subscribedFolders.some(sub => {
        const s = sub.trim().toUpperCase();
        return s === cleanName || s === cleanId || s === `PM ${cleanId}` || s.replace("PM ", "") === cleanId;
    });
}

// ═════════════════════════════════════════════════════════════════
// WINGED BUBBLE HTML GENERATOR
// ═════════════════════════════════════════════════════════════════
function createWingedBubbleHTML(mem, isStagger = false) {
    const isSubbed = isMemberSubscribed(mem);
    const avatarSrc = getMemberAvatarSrc(mem, isSubbed);
    const isActive = activeMember && activeMember.id === mem.id;
    const unread = Boolean(unreadMemberMap[mem.name.toUpperCase()] || unreadMemberMap[mem.id.toUpperCase()]);
    const isLive = isMemberCurrentlyLive(mem.id, mem.name);

    let teamClass = "team-default";
    let wingGradientL = "url(#wingGradLeft)";
    let wingGradientR = "url(#wingGradRight)";
    if (TEAM_DREAM.includes(mem.id)) {
        teamClass = "team-dream";
        wingGradientL = "url(#dreamWingLeft)";
        wingGradientR = "url(#dreamWingRight)";
    } else if (TEAM_PASSION.includes(mem.id)) {
        teamClass = "team-passion";
        wingGradientL = "url(#passionWingLeft)";
        wingGradientR = "url(#passionWingRight)";
    } else if (TEAM_LOVE.includes(mem.id)) {
        teamClass = "team-love";
        wingGradientL = "url(#loveWingLeft)";
        wingGradientR = "url(#loveWingRight)";
    }

    if (isActive) {
        wingGradientL = "url(#goldWingLeft)";
        wingGradientR = "url(#goldWingRight)";
    }

    const itemClass = isStagger ? "winged-bubble-item stagger-bubble-item" : "winged-bubble-item";
    const liveClass = isLive ? "is-member-live" : "";

    return `
        <div class="${itemClass} ${teamClass} ${liveClass} ${isActive ? 'active' : ''}" 
             onclick="handleBubbleClick('${mem.id}')" 
             data-id="${mem.id}" 
             data-name="${mem.name.toLowerCase()}">
            <div class="winged-bubble-core">
                <svg class="wing-svg wing-left" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                    <path d="M60 40 C45 25, 20 10, 5 22 C2 24, 0 30, 8 32 C18 34, 30 38, 38 48 C42 53, 48 55, 52 50 C56 46, 58 43, 60 40 Z" fill="${wingGradientL}"/>
                    <path d="M50 35 C38 20, 15 15, 2 30 C10 32, 22 33, 30 40 C36 45, 42 48, 50 35 Z" fill="rgba(255,255,255,0.7)"/>
                </svg>
                <div class="bubble-orb">
                    <img src="${avatarSrc}" class="bubble-avatar ${isSubbed ? '' : 'grey'}" alt="${mem.name}" loading="lazy" decoding="async" onerror="handleAvatarError(this, '${mem.file}', ${isSubbed})">
                    <div class="bubble-sheen"></div>
                    ${unread ? '<span class="bubble-unread-dot"></span>' : ''}
                    ${!isSubbed ? '<span class="bubble-lock-badge">🔒</span>' : ''}
                    ${isLive ? '<span class="bubble-live-beacon">🔴 LIVE</span>' : ''}
                </div>
                <svg class="wing-svg wing-right" viewBox="0 0 64 64" fill="none" aria-hidden="true">
                    <path d="M4 40 C19 25, 44 10, 59 22 C62 24, 64 30, 56 32 C46 34, 34 38, 26 48 C22 53, 16 55, 12 50 C8 46, 6 43, 4 40 Z" fill="${wingGradientR}"/>
                    <path d="M14 35 C26 20, 49 15, 62 30 C54 32, 42 33, 34 40 C28 45, 22 48, 14 35 Z" fill="rgba(255,255,255,0.7)"/>
                </svg>
            </div>
            <div class="bubble-label-wrap">
                <span class="bubble-name">${mem.name}</span>
            </div>
        </div>
    `;
}

// ═════════════════════════════════════════════════════════════════
// RENDER VIEWS
// ═════════════════════════════════════════════════════════════════
function renderShowcaseBubbles(filterQuery = "") {
    const grid = document.getElementById("showcaseBubbleGrid");
    if (!grid) return;

    const query = (filterQuery || "").trim().toLowerCase();
    let filtered = MEMBER_PM_LIST.filter(m => m.name.toLowerCase().includes(query) || m.id.toLowerCase().includes(query));
    if (currentUnreadFilter === 'unread') {
        filtered = filtered.filter(mem => Boolean(unreadMemberMap[mem.name.toUpperCase()] || unreadMemberMap[mem.id.toUpperCase()]));
    }

    let html = "";
    filtered.forEach(mem => {
        html += createWingedBubbleHTML(mem, false);
    });

    if (filtered.length === 0) {
        html = `<div style="grid-column: 1 / -1; text-align:center; padding:40px; color:var(--text-sub); font-weight:700;">Tidak ditemukan oshi dengan kata kunci "${filterQuery}"</div>`;
    }

    grid.innerHTML = html;
}

function filterShowcaseBubbles(val) {
    renderShowcaseBubbles(val);
}

function renderStaggerMenu(filterQuery = "") {
    const list = document.getElementById("staggerBubbleList");
    if (!list) return;

    const query = (filterQuery || "").trim().toLowerCase();
    const filtered = MEMBER_PM_LIST.filter(m => m.name.toLowerCase().includes(query) || m.id.toLowerCase().includes(query));

    let html = "";
    filtered.forEach(mem => {
        html += createWingedBubbleHTML(mem, true);
    });

    if (filtered.length === 0) {
        html = `<div style="text-align:center; padding:20px; color:var(--text-sub); font-size:12px;">Tidak ditemukan oshi</div>`;
    }

    list.innerHTML = html;

    // Scroll active member into view in stagger menu
    if (activeMember) {
        const activeItem = list.querySelector(`.stagger-bubble-item[data-id="${activeMember.id}"]`);
        if (activeItem) {
            activeItem.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }
}

function filterStaggerMenu(val) {
    renderStaggerMenu(val);
}

// ═════════════════════════════════════════════════════════════════
// NAVIGATION & STAGE SWITCHING
// ═════════════════════════════════════════════════════════════════
function backToShowcase() {
    const app = document.getElementById("appContainer");
    app.classList.remove("chat-mode-active");
    document.body.classList.remove("mobile-menu-open");
    renderShowcaseBubbles();
    setTimeout(initGoogleIdentity, 400);
}

function toggleMobileMenu() {
    document.body.classList.toggle("mobile-menu-open");
}

// ═════════════════════════════════════════════════════════════════
// SELECT MEMBER & LOAD MESSAGES (FAST ENGINE)
// ═════════════════════════════════════════════════════════════════
let memberSelectSequence = 0;
let isLoadingOlderMessages = false;
const memberReachedOldest = new Set();

async function selectMember(memberId) {
    const rawId = (typeof memberId === 'object' && memberId !== null) ? (memberId.id || memberId.name) : memberId;
    if (!rawId) return;

    const memberObj = MEMBER_PM_LIST.find(m => m.id === rawId || m.name === rawId) || MEMBER_PM_LIST[0];
    if (!memberObj) return;

    const thisSeq = ++memberSelectSequence;
    const targetMemberId = memberObj.id;
    const targetMemberName = memberObj.name;

    activeMember = memberObj;

    // Switch to Chat Mode
    const app = document.getElementById("appContainer");
    app.classList.add("chat-mode-active");
    document.body.classList.remove("mobile-menu-open");

    // Remove unread indicators & update badge
    delete unreadMemberMap[activeMember.name.toUpperCase()];
    delete unreadMemberMap[activeMember.id.toUpperCase()];
    updateUnreadBadgeCounter();

    // Notify backend that room has been read
    const currentReadSession = getCookie("user_session_pm") || "";
    if (currentReadSession) {
        fetch(`${BACKEND_URL}/pm/read`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                session_cookie: currentReadSession,
                folder_name: activeMember.name,
                last_read_message_id: 999999999
            })
        }).catch(() => {});
    }

    // Re-render stagger menu to update active state & halo
    renderStaggerMenu();

    // Update Header
    const isSubbed = isMemberSubscribed(activeMember);
    document.getElementById("headerName").innerText = activeMember.name;
    document.getElementById("headerSub").innerText = isSubbed ? "Alcsta VIP Archive" : "🔒 Belum Berlangganan";
    
    const headerAvatar = document.getElementById("headerAvatar");
    headerAvatar.src = getMemberAvatarSrc(activeMember, isSubbed);
    headerAvatar.className = isSubbed ? "header-member-avatar" : "header-member-avatar grey";
    headerAvatar.onerror = function() { handleAvatarError(this, activeMember.file, isSubbed); };

    const chatMessages = document.getElementById("chatMessages");

    // Check Subscription Gate
    if (!isSubbed) {
        chatMessages.innerHTML = `
            <div class="locked-paywall-card">
                <div style="font-size:48px; margin-bottom:10px;">🔒</div>
                <h2 style="font-size:18px; font-weight:800; color:var(--text-dark); margin-bottom:6px;">Room PM Terkunci</h2>
                <p style="font-size:12.5px; color:var(--text-sub); line-height:1.6; margin-bottom:18px;">
                    Kamu belum berlangganan room PM <strong>${activeMember.name}</strong>.<br>
                    Buka akses arsip chat, voice note, foto, dan video eksklusif oshi kamu sekarang:
                </p>
                <div style="display:flex; flex-direction:column; gap:10px; max-width:330px; margin:0 auto;">
                    <button class="action-btn-primary" onclick="openPaymentModal('${activeMember.name}', 'single_pm')">
                        💳 Langganan PM ${activeMember.name} (Rp 3.000 / 30 Hari)
                    </button>
                    <button class="action-btn-secondary" onclick="openPaymentModal('ALL', 'all_pm')" style="border-color:#f59e0b; color:#b45309; font-weight:800;">
                        💎 Buka Akses VIP All In 62 Member (Rp 40.000)
                    </button>
                    <button class="action-btn-secondary" onclick="openPackagePickerModal()" style="font-size:12px;">
                        📋 Pilih Paket Hemat (2 - 6 Member)
                    </button>
                </div>
            </div>
        `;
        return;
    }

    // ── FAST ENGINE: CEK MULTI-TIER CACHE (0ms IMMEDIATE DISPLAY) ──
    const cachedMsgs = getFromCache(targetMemberId);
    if (cachedMsgs && cachedMsgs.length > 0) {
        renderMessages(cachedMsgs);
        scrollToLatestChat();
        silentBackgroundSync(activeMember);
        return;
    }

    // Skeleton Loader while fetching for the first time
    chatMessages.innerHTML = `
        <div style="margin:auto; text-align:center; padding:30px; color:var(--text-sub); font-weight:700;">
            <div style="font-size:32px; animation:spin 1s linear infinite; display:inline-block; margin-bottom:8px;">⏳</div>
            <div>Memuat arsip pesan ${activeMember.name}...</div>
        </div>
    `;

    if (currentFetchController) {
        currentFetchController.abort();
    }
    currentFetchController = new AbortController();

    const session = getCookie("user_session_pm") || "";

    try {
        const res = await fetch(`${BACKEND_URL}/pm/getpmmessages`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                session_cookie: session,
                folder_name: targetMemberName,
                limit: HISTORY_LIMIT,
                offset_id: 0
            }),
            signal: currentFetchController.signal
        });

        if (res.status === 401) {
            removeCookie("user_session_pm");
            showScreen("loginScreen");
            showToast("⚠️ Sesi login telah berakhir. Silakan login kembali.");
            return;
        }

        const data = await res.json();

        // CEK KETAT KONKURENSI: JIKA USER SUDAH BERPINDAH MEMBER LAIN, ABAIKAN RESPONSE INI!
        if (thisSeq !== memberSelectSequence || !activeMember || activeMember.id !== targetMemberId) {
            return;
        }

        if (res.ok && data.ok) {
            const rawMsgs = data.messages || [];
            const seen = new Set();
            const msgs = [];
            for (const m of rawMsgs) {
                if (!m || !m.id || seen.has(m.id)) continue;
                const hasMedia = Boolean(m.has_media);
                const txt = (m.text || "").trim();
                if (!hasMedia && !txt) continue;
                m._memberId = targetMemberId;
                seen.add(m.id);
                msgs.push(m);
            }
            saveToCache(targetMemberId, msgs);
            renderMessages(msgs);
            scrollToLatestChat();
        } else {
            chatMessages.innerHTML = `
                <div style="margin:auto; text-align:center; padding:30px; color:#dc2626; font-weight:700;">
                    ${data.msg || "Gagal memuat pesan."}
                </div>
            `;
        }
    } catch (e) {
        if (e.name !== "AbortError") {
            chatMessages.innerHTML = `
                <div style="margin:auto; text-align:center; padding:30px; color:#dc2626; font-weight:700;">
                    ❌ Gagal menghubungi server PM: ${e.message}
                </div>
            `;
        }
    }
}

async function silentBackgroundSync(memberObj) {
    if (!memberObj) return;
    const targetId = memberObj.id;
    const targetName = memberObj.name;
    const session = getCookie("user_session_pm") || "";
    try {
        const res = await fetch(`${BACKEND_URL}/pm/getpmmessages`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                session_cookie: session,
                folder_name: targetName,
                limit: 20,
                offset_id: 0
            })
        });
        if (res.ok) {
            const data = await res.json();
            if (data.ok && Array.isArray(data.messages) && data.messages.length > 0) {
                const existing = getFromCache(targetId) || [];
                const existingIds = new Set(existing.map(m => m.id));
                const newMsgs = [];
                for (const m of data.messages) {
                    if (!m || !m.id || existingIds.has(m.id)) continue;
                    const hasMedia = Boolean(m.has_media);
                    const txt = (m.text || "").trim();
                    if (!hasMedia && !txt) continue;
                    m._memberId = targetId;
                    existingIds.add(m.id);
                    newMsgs.push(m);
                }
                if (newMsgs.length > 0) {
                    const combined = [...newMsgs, ...existing];
                    saveToCache(targetId, combined);
                    if (activeMember && activeMember.id === targetId) {
                        renderMessages(combined);
                    }
                }
            }
        }
    } catch(e) {}
}

// ═════════════════════════════════════════════════════════════════
// INFINITE SCROLL UP PAGINATION (LOAD OLDER MESSAGES)
// ═════════════════════════════════════════════════════════════════
async function loadOlderMessages() {
    if (isLoadingOlderMessages || !activeMember) return;
    if (memberReachedOldest.has(activeMember.id)) return;

    const currentMsgs = getFromCache(activeMember.id) || [];
    if (currentMsgs.length === 0) return;

    const validIds = currentMsgs.map(m => Number(m.id)).filter(id => !isNaN(id) && id > 0);
    if (validIds.length === 0) return;
    const oldestId = Math.min(...validIds);

    isLoadingOlderMessages = true;
    const memberIdAtFetch = activeMember.id;
    const memberNameAtFetch = activeMember.name;
    const chatContainer = document.getElementById("chatMessages");

    let topLoader = document.getElementById("topHistoryLoader");
    if (!topLoader && chatContainer) {
        topLoader = document.createElement("div");
        topLoader.id = "topHistoryLoader";
        topLoader.className = "top-history-loader";
        topLoader.innerHTML = `<span class="spin-icon">⏳</span> Memuat riwayat chat sebelumnya...`;
        chatContainer.insertBefore(topLoader, chatContainer.firstChild);
    }

    const session = getCookie("user_session_pm") || "";
    try {
        const res = await fetch(`${BACKEND_URL}/pm/getpmmessages`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                session_cookie: session,
                folder_name: memberNameAtFetch,
                limit: 80,
                offset_id: oldestId
            })
        });

        if (!res.ok) throw new Error("HTTP error " + res.status);
        const data = await res.json();
        const rawOlder = data.messages || [];

        if (topLoader && topLoader.parentNode) {
            topLoader.parentNode.removeChild(topLoader);
        }

        if (activeMember && activeMember.id === memberIdAtFetch) {
            if (rawOlder.length === 0) {
                memberReachedOldest.add(memberIdAtFetch);
                showToast("ℹ️ Kamu telah mencapai awal arsip chat.");
                return;
            }

            const existingIds = new Set(currentMsgs.map(m => m.id));
            const newOlder = [];
            for (const m of rawOlder) {
                if (!m || !m.id || existingIds.has(m.id)) continue;
                const hasMedia = Boolean(m.has_media);
                const cleanText = (m.text || "").trim();
                if (!hasMedia && !cleanText) continue;
                m._memberId = memberIdAtFetch;
                existingIds.add(m.id);
                newOlder.push(m);
            }

            if (newOlder.length === 0) {
                memberReachedOldest.add(memberIdAtFetch);
                return;
            }

            const combined = [...currentMsgs, ...newOlder];
            saveToCache(memberIdAtFetch, combined);

            // Anchor scroll position without wiping DOM (Zero bounce / anti-kepental)
            const sortedOlder = [...newOlder].sort((a, b) => Number(a.id) - Number(b.id));
            const firstBubble = chatContainer.querySelector(".msg-bubble-card");
            const initialTop = firstBubble ? firstBubble.getBoundingClientRect().top : 0;

            const fragment = document.createDocumentFragment();
            sortedOlder.forEach(m => {
                fragment.appendChild(createMessageBubble(m));
            });

            if (firstBubble) {
                const prevScrollHeight = chatContainer.scrollHeight;
                const prevScrollTop = chatContainer.scrollTop;

                chatContainer.style.overflowAnchor = "none";
                chatContainer.style.scrollBehavior = "auto";

                // Insert new older bubbles before first existing bubble
                chatContainer.insertBefore(fragment, firstBubble);

                // Pixel-perfect screen lock
                const newTop = firstBubble.getBoundingClientRect().top;
                chatContainer.scrollTop += (newTop - initialTop);

                requestAnimationFrame(() => {
                    chatContainer.style.overflowAnchor = "auto";
                });
            } else {
                chatContainer.appendChild(fragment);
            }
        }
    } catch(err) {
        console.error("loadOlderMessages error:", err);
        if (topLoader && topLoader.parentNode) {
            topLoader.parentNode.removeChild(topLoader);
        }
    } finally {
        isLoadingOlderMessages = false;
    }
}

// ═════════════════════════════════════════════════════════════════
// CREATE MESSAGE BUBBLE ELEMENT (STANDALONE FACTORY)
// ═════════════════════════════════════════════════════════════════
function createMessageBubble(msg) {
    const rawType = (msg.has_media && msg.media_type) ? String(msg.media_type).toLowerCase() : 'photo';
    const fileName = (msg.file_name || "").toLowerCase();

    // Di PM JKT48, voice note member tersimpan sebagai voice, audio, atau document (.ogg, .m4a, .mp3, .opus)
    const isAudio = rawType === 'audio' || rawType === 'voice' || rawType === 'document'
                 || /\.(ogg|mp3|m4a|opus|wav|aac)$/i.test(fileName);
    const isVideo = rawType === 'video' || /\.(mp4|mov|mkv|webm)$/i.test(fileName);

    const bubble = document.createElement("div");
    bubble.className = isVideo ? "msg-bubble-card msg-bubble-video" : "msg-bubble-card";
    bubble.setAttribute("data-msg-id", msg.id);

    let mediaHTML = "";
    if (msg.has_media) {
        const mediaUrl = getMediaUrl(msg.id);
        const thumbUrl = getThumbUrl(msg.id);

        if (isVideo) {
            mediaHTML = `
                <div class="msg-media-wrap msg-video-wrap" onclick="openLightbox('${mediaUrl}', 'video', 'video_${msg.id}.mp4')">
                    <video src="${mediaUrl}" class="msg-media-video" preload="metadata" playsinline muted poster="${thumbUrl}"></video>
                    <div class="video-overlay-badge">
                        <span class="video-play-icon">▶</span>
                        <span class="video-duration-pill">Video PM</span>
                    </div>
                </div>
            `;
        } else if (isAudio) {
            mediaHTML = `
                <div class="custom-audio-player">
                    <button class="audio-play-btn" onclick="toggleAudio(this, '${mediaUrl}')">▶</button>
                    <div class="audio-progress-bar" onclick="seekAudio(event, this)">
                        <div class="audio-progress-fill"></div>
                    </div>
                    <span class="audio-time-label">Voice PM</span>
                </div>
            `;
        } else if (rawType === 'sticker') {
            mediaHTML = `
                <div class="msg-sticker-wrap">
                    <img src="${mediaUrl}" class="msg-sticker-img" loading="lazy" alt="Sticker PM" onerror="this.parentElement.style.display='none'">
                </div>
            `;
        } else {
            mediaHTML = `
                <div class="msg-media-wrap" onclick="openLightbox('${mediaUrl}', 'photo', 'photo_${msg.id}.jpg')">
                    <img src="${thumbUrl}" class="msg-media-img" loading="lazy" decoding="async" alt="Media PM"
                         onerror="if(!this.dataset.retry){this.dataset.retry='1';this.src='${mediaUrl}';}else{this.parentElement.innerHTML='<div class=\'msg-media-fallback\'><span style=\'font-size:22px; display:block; margin-bottom:4px;\'>🖼️</span><span>Foto PM #${msg.id}</span></div>';}">
                </div>
            `;
        }
    }

    const cleanText = (msg.text || "").trim();
    const textHTML = cleanText ? `<div class="msg-text-content">${escapeHTML(cleanText)}</div>` : "";
    const timeStr = msg.timestamp ? formatTimestamp(msg.timestamp) : "";

    bubble.innerHTML = `
        ${mediaHTML}
        ${textHTML}
        <div class="msg-footer-meta">
            <span class="msg-timestamp">${timeStr}</span>
            <button class="msg-bookmark-btn" onclick="saveMessage('${msg.id}')" title="Simpan ke Bookmark">⭐</button>
        </div>
    `;

    return bubble;
}

// ═════════════════════════════════════════════════════════════════
// RENDER MESSAGES WITH BATCHED DOCUMENT FRAGMENT
// ═════════════════════════════════════════════════════════════════
function renderMessages(messages) {
    const container = document.getElementById("chatMessages");
    if (!container) return;

    // Filter deduplication & ghost/blank messages & isolate to activeMember
    const seenIds = new Set();
    const validMessages = [];
    if (Array.isArray(messages)) {
        for (const msg of messages) {
            if (!msg || !msg.id || seenIds.has(msg.id)) continue;
            if (msg._memberId && activeMember && msg._memberId !== activeMember.id) continue;
            const hasMedia = Boolean(msg.has_media);
            const cleanText = (msg.text || "").trim();
            if (!hasMedia && !cleanText) continue;
            seenIds.add(msg.id);
            validMessages.push(msg);
        }
    }

    if (validMessages.length === 0) {
        container.innerHTML = `
            <div class="welcome-chat-notice">
                <div class="welcome-notice-orb">📭</div>
                <h3>Belum Ada Pesan</h3>
                <p>Arsip PM ${activeMember ? activeMember.name : ''} masih kosong atau sedang disinkronkan.</p>
            </div>
        `;
        return;
    }

    // Chronological order: oldest to newest (by integer id)
    const sorted = [...validMessages].sort((a, b) => Number(a.id) - Number(b.id));
    const fragment = document.createDocumentFragment();

    sorted.forEach(msg => {
        fragment.appendChild(createMessageBubble(msg));
    });

    container.innerHTML = "";
    container.appendChild(fragment);
}

function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
    }[tag] || tag));
}

function formatTimestamp(raw) {
    if (!raw) return "";
    try {
        const parts = raw.split(" ");
        if (parts.length > 1) {
            return parts[1].substring(0, 5); // HH:MM
        }
    } catch(e) {}
    return raw;
}

function scrollToLatestChat() {
    const container = document.getElementById("chatMessages");
    if (container) {
        requestAnimationFrame(() => {
            container.scrollTop = container.scrollHeight;
        });
    }
}

// ═════════════════════════════════════════════════════════════════
// AUDIO VOICE NOTE PLAYER
// ═════════════════════════════════════════════════════════════════
let activeAudioBtn = null;

function toggleAudio(btn, audioSrc) {
    const player = document.getElementById("globalAudioPlayer");
    if (!player) return;

    if (activeAudioBtn === btn && !player.paused) {
        player.pause();
        btn.innerText = "▶";
        restoreBgm();
        return;
    }

    if (activeAudioBtn && activeAudioBtn !== btn) {
        activeAudioBtn.innerText = "▶";
    }

    activeAudioBtn = btn;
    player.src = audioSrc;
    duckBgm();
    player.play().catch(() => {});
    btn.innerText = "⏸";

    const progressBar = btn.parentElement.querySelector(".audio-progress-fill");

    player.ontimeupdate = () => {
        if (player.duration && progressBar) {
            const pct = (player.currentTime / player.duration) * 100;
            progressBar.style.width = `${pct}%`;
        }
    };

    player.onended = () => {
        btn.innerText = "▶";
        if (progressBar) progressBar.style.width = "0%";
        restoreBgm();
    };

    player.onpause = () => {
        if (activeAudioBtn === btn) {
            btn.innerText = "▶";
        }
        restoreBgm();
    };
}

function seekAudio(e, barElem) {
    const player = document.getElementById("globalAudioPlayer");
    if (!player || !player.duration) return;
    const rect = barElem.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    player.currentTime = pos * player.duration;
}

// ═════════════════════════════════════════════════════════════════
// LIGHTBOX FULLSCREEN PREVIEW & DOWNLOAD
// ═════════════════════════════════════════════════════════════════
function openLightbox(src, type, filename) {
    const modal = document.getElementById("lightboxModal");
    const container = document.getElementById("lightboxMediaContainer");
    const saveBtn = document.getElementById("lightboxSaveBtn");
    if (!modal || !container) return;

    if (type === 'video') {
        container.innerHTML = `<video src="${src}" controls autoplay playsinline style="max-width:88vw; max-height:78vh; border-radius:14px; box-shadow:0 12px 40px rgba(0,0,0,0.6);"></video>`;
        duckBgm();
        const vid = container.querySelector('video');
        if (vid) {
            vid.onplay = () => duckBgm();
            vid.onpause = () => restoreBgm();
            vid.onended = () => restoreBgm();
        }
    } else {
        container.innerHTML = `<img src="${src}" style="max-width:88vw; max-height:78vh; border-radius:14px; object-fit:contain; box-shadow:0 12px 40px rgba(0,0,0,0.6);">`;
    }

    saveBtn.onclick = () => {
        downloadFile(src, filename || 'pm_media');
    };

    modal.classList.add("active");
}

function closeLightbox(e) {
    const modal = document.getElementById("lightboxModal");
    const container = document.getElementById("lightboxMediaContainer");
    if (container) container.innerHTML = "";
    if (modal) modal.classList.remove("active");
    restoreBgm();
}

async function downloadFile(url, filename) {
    try {
        const res = await fetch(url);
        const blob = await res.blob();
        const blobUrl = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.style.display = "none";
        a.href = blobUrl;
        a.download = filename || "pm_media_file";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
    } catch(e) {
        window.open(url, '_blank');
    }
}

// ═════════════════════════════════════════════════════════════════
// SHARED MEDIA OVERLAY PANEL
// ═════════════════════════════════════════════════════════════════
function toggleMediaPanel() {
    const panel = document.getElementById("mediaPanel");
    if (panel) {
        panel.classList.toggle("active");
        if (panel.classList.contains("active")) {
            renderMediaGrid();
        }
    }
}

function switchMediaTab(tabType) {
    currentMediaTab = tabType;
    document.querySelectorAll(".media-tab-pill").forEach(btn => btn.classList.remove("active"));
    const activeBtn = document.getElementById(`mediaTab${tabType.charAt(0).toUpperCase() + tabType.slice(1)}`);
    if (activeBtn) activeBtn.classList.add("active");
    renderMediaGrid();
}

function renderMediaGrid() {
    const grid = document.getElementById("mediaGrid");
    if (!grid || !activeMember) return;

    const msgs = getFromCache(activeMember.id) || [];
    const filtered = msgs.filter(m => m.has_media && (m.media_type || 'photo') === currentMediaTab);

    if (filtered.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1 / -1; text-align:center; padding:30px; color:var(--text-sub); font-size:12px;">Belum ada media ${currentMediaTab}</div>`;
        return;
    }

    let html = "";
    filtered.forEach(m => {
        const thumbUrl = getThumbUrl(m.id);
        const mediaUrl = getMediaUrl(m.id);
        html += `
            <div class="media-grid-item" onclick="openLightbox('${mediaUrl}', '${currentMediaTab}', 'media_${m.id}')">
                <img src="${thumbUrl}" loading="lazy" decoding="async" alt="Thumbnail" onerror="this.src='${mediaUrl}'">
            </div>
        `;
    });
    grid.innerHTML = html;
}

// ═════════════════════════════════════════════════════════════════
// SAVED MESSAGES / BOOKMARKS MODAL
// ═════════════════════════════════════════════════════════════════
function saveMessage(msgId) {
    if (!activeMember) return;
    const msgs = getFromCache(activeMember.id) || [];
    const target = msgs.find(m => String(m.id) === String(msgId));
    if (!target) return;

    if (!allSavedMessages.some(m => String(m.id) === String(msgId))) {
        allSavedMessages.unshift({
            ...target,
            memberName: activeMember.name,
            memberId: activeMember.id
        });
        localStorage.setItem("saved_pm_messages", JSON.stringify(allSavedMessages));
        showToast("⭐ Pesan disimpan ke bookmark!");
    } else {
        showToast("ℹ️ Pesan ini sudah ada di bookmark.");
    }
}

function openSavedMessagesModal() {
    const modal = document.getElementById("savedMessagesModal");
    if (modal) {
        modal.classList.add("active");
        renderSavedMessagesList();
    }
}

function closeSavedMessagesModal() {
    const modal = document.getElementById("savedMessagesModal");
    if (modal) modal.classList.remove("active");
}

function renderSavedMessagesList(query = "") {
    const list = document.getElementById("savedMessagesList");
    if (!list) return;

    const q = (query || "").toLowerCase();
    const filtered = allSavedMessages.filter(m => (m.text || "").toLowerCase().includes(q) || (m.memberName || "").toLowerCase().includes(q));

    if (filtered.length === 0) {
        list.innerHTML = `<div style="text-align:center; padding:30px; color:var(--text-sub); font-size:12px;">Belum ada pesan tersimpan.</div>`;
        return;
    }

    let html = "";
    filtered.forEach(m => {
        html += `
            <div style="background:rgba(255,255,255,0.6); padding:10px 14px; border-radius:14px; border:1px solid rgba(0,0,0,0.06); margin-bottom:8px;">
                <div style="font-size:12px; font-weight:800; color:var(--accent-blue); margin-bottom:3px;">${m.memberName}</div>
                <div style="font-size:13px; color:var(--text-dark); line-height:1.4;">${escapeHTML(m.text || "[Media]")}</div>
                <div style="font-size:10px; color:#64748b; margin-top:4px;">${m.timestamp || ''}</div>
            </div>
        `;
    });
    list.innerHTML = html;
}

function filterSavedMessages() {
    const input = document.getElementById("savedSearchInput");
    renderSavedMessagesList(input ? input.value : "");
}

// ═════════════════════════════════════════════════════════════════
// CUSTOM WALLPAPER CHAT ROOM
// ═════════════════════════════════════════════════════════════════
function openWallpaperModal() {
    const modal = document.getElementById("wallpaperModal");
    if (modal) modal.classList.add("active");
}

function closeWallpaperModal() {
    const modal = document.getElementById("wallpaperModal");
    if (modal) modal.classList.remove("active");
}

function handleWallpaperUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type.startsWith("video/")) {
        const videoUrl = URL.createObjectURL(file);
        applyVideoWallpaper(videoUrl);
        showToast("🎥 Wallpaper video diterapkan");
        return;
    }

    const reader = new FileReader();
    reader.onload = ev => {
        const img = new Image();
        img.onload = () => {
            try {
                const canvas = document.createElement("canvas");
                let width = img.width;
                let height = img.height;
                const maxDim = 1280;
                if (width > maxDim || height > maxDim) {
                    if (width > height) {
                        height = Math.round((height * maxDim) / width);
                        width = maxDim;
                    } else {
                        width = Math.round((width * maxDim) / height);
                        height = maxDim;
                    }
                }
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0, width, height);
                const compressedUrl = canvas.toDataURL("image/jpeg", 0.80);
                
                applyVideoWallpaper(""); // clear video if image selected
                localStorage.removeItem("custom_pm_video_wallpaper");
                try {
                    localStorage.setItem("custom_pm_wallpaper", compressedUrl);
                } catch(quotaErr) {
                    console.warn("Storage full, using session only", quotaErr);
                }
                applyWallpaper(compressedUrl);
                showToast("🖼️ Wallpaper foto berhasil diterapkan!");
            } catch(err) {
                console.error("Gagal memproses gambar wallpaper:", err);
                showToast("❌ Gagal memproses gambar");
            }
        };
        img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
}

function applyPresetWallpaper(theme) {
    applyVideoWallpaper(""); // Clear any active video background
    localStorage.removeItem("custom_pm_video_wallpaper");

    let bg = "";
    if (theme === 'clean' || theme === 'default') {
        bg = "linear-gradient(135deg, #f8fafc 0%, #ffffff 50%, #f1f5f9 100%)";
    } else if (theme === 'dark') {
        bg = "linear-gradient(135deg, #090d16 0%, #000000 100%)";
    } else if (theme === 'stars') {
        bg = "radial-gradient(ellipse at bottom, #1B2735 0%, #090A0F 100%)";
    } else if (theme === 'moon') {
        bg = "linear-gradient(180deg, #050b14 0%, #0f172a 60%, #1e293b 100%)";
    } else if (theme === 'dream') {
        bg = "linear-gradient(135deg, rgba(2, 132, 199, 0.45) 0%, #090d16 80%), url('web asset/dream.png')";
    } else if (theme === 'passion') {
        bg = "linear-gradient(135deg, rgba(239, 68, 68, 0.45) 0%, #090d16 80%), url('web asset/Passion.png')";
    } else if (theme === 'love') {
        bg = "linear-gradient(135deg, rgba(236, 72, 153, 0.45) 0%, #090d16 80%), url('web asset/love.png')";
    } else if (theme === 'teamk') {
        bg = "linear-gradient(135deg, rgba(202, 138, 4, 0.45) 0%, #090d16 80%), url('web asset/kii.png')";
    } else if (theme === 'teamj') {
        bg = "linear-gradient(135deg, rgba(220, 38, 38, 0.45) 0%, #090d16 80%), url('web asset/j.png')";
    } else if (theme === 'teamt') {
        bg = "linear-gradient(135deg, rgba(225, 29, 72, 0.45) 0%, #090d16 80%), url('web asset/t.png')";
    } else {
        bg = "linear-gradient(135deg, #f8fafc 0%, #ffffff 50%, #f1f5f9 100%)";
    }

    localStorage.setItem("custom_pm_wallpaper", bg);
    applyWallpaper(bg);
    showToast("🎨 Latar belakang berhasil diterapkan");
}

function resetWallpaper() {
    localStorage.removeItem("custom_pm_wallpaper");
    localStorage.removeItem("custom_pm_video_wallpaper");
    localStorage.removeItem("pm_wallpaper_brightness");
    localStorage.removeItem("pm_wallpaper_blur");
    applyWallpaper("");
    applyVideoWallpaper("");
    showToast("🗑️ Wallpaper & Video di-reset ke bawaan");
}

function updateWallpaperAdjustments() {
    const bVal = document.getElementById("wallpaperBrightnessInput").value;
    const blVal = document.getElementById("wallpaperBlurInput").value;
    document.getElementById("brightnessVal").innerText = `${bVal}%`;
    document.getElementById("blurVal").innerText = `${blVal}px`;

    localStorage.setItem("pm_wallpaper_brightness", bVal);
    localStorage.setItem("pm_wallpaper_blur", blVal);

    applyWallpaperAdjustments(bVal, blVal);
}

function applyWallpaperAdjustments(brightness, blur) {
    const wp = document.getElementById("chatWallpaperBg");
    const preview = document.getElementById("wallpaperLivePreview");
    const videoElem = document.getElementById("cpmGlobalVideoBg");
    const filterStyle = `brightness(${brightness / 100}) blur(${blur}px)`;
    if (wp) wp.style.filter = filterStyle;
    if (preview) preview.style.filter = filterStyle;
    if (videoElem) videoElem.style.filter = filterStyle;
}

function applyWallpaper(bgUrl) {
    const wp = document.getElementById("chatWallpaperBg");
    const preview = document.getElementById("wallpaperLivePreview");

    const effectiveBg = bgUrl || "linear-gradient(135deg, #f8fafc 0%, #ffffff 50%, #f1f5f9 100%)";
    const isGradient = effectiveBg.includes("gradient");

    if (wp) {
        if (isGradient) { 
            wp.style.background = effectiveBg; 
            wp.style.backgroundSize = "cover";
            wp.style.backgroundPosition = "center";
        } else { 
            wp.style.background = `url('${effectiveBg}') center/cover no-repeat`; 
        }
    }
    if (preview) {
        if (isGradient) { 
            preview.style.background = effectiveBg; 
            preview.style.backgroundSize = "cover";
            preview.style.backgroundPosition = "center";
        } else { 
            preview.style.background = `url('${effectiveBg}') center/cover no-repeat`; 
        }
    }
}

// ═════════════════════════════════════════════════════════════════
// TOAST NOTIFICATIONS
// ═════════════════════════════════════════════════════════════════
function showToast(msg) {
    let toast = document.getElementById("appToast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "appToast";
        toast.style.cssText = "position:fixed; bottom:24px; left:50%; transform:translateX(-50%); background:rgba(15,23,42,0.92); color:#fff; padding:10px 20px; border-radius:24px; font-size:12.5px; font-weight:800; border:1px solid rgba(255,255,255,0.2); backdrop-filter:blur(12px); box-shadow:0 8px 24px rgba(0,0,0,0.25); z-index:999999; transition:opacity 0.3s ease; opacity:0; pointer-events:none;";
        document.body.appendChild(toast);
    }
    toast.innerText = msg;
    toast.style.opacity = "1";
    setTimeout(() => { toast.style.opacity = "0"; }, 2500);
}

function logout() {
    removeCookie("user_session_pm");
    removeCookie("user_session");
    subscribedFolders = [];
    activeMember = null;
    showToast("🚪 Berhasil keluar dari akun");
    showScreen("loginScreen");
}

// ═════════════════════════════════════════════════════════════════
// AMBIENT STAR CANVAS
// ═════════════════════════════════════════════════════════════════
function initStarCanvas() {
    if (typeof isHeadlessRunner !== 'undefined' && isHeadlessRunner) return;
    const canvas = document.getElementById('star-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }, { passive: true });

    const particles = [];
    for (let i = 0; i < 16; i++) {
        particles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: Math.random() * 1.5 + 0.8,
            dx: (Math.random() - 0.5) * 0.2,
            dy: (Math.random() - 0.5) * 0.2,
            alpha: Math.random() * 0.5 + 0.2
        });
    }

    let lastDraw = 0;
    function animate(timestamp) {
        if (!timestamp) timestamp = performance.now();
        // Skip canvas painting if video wallpaper is active or if splash is visible
        const videoBg = document.getElementById('cpmGlobalVideoBg');
        const splashScreen = document.getElementById('splashScreen');
        if (splashScreen && !splashScreen.classList.contains('screen-hidden')) {
            requestAnimationFrame(animate);
            return;
        }
        if (videoBg && videoBg.style.display !== 'none' && !videoBg.paused) {
            requestAnimationFrame(animate);
            return;
        }

        if (timestamp - lastDraw > 40) { // ~25 FPS for ambient background dots
            lastDraw = timestamp;
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = "rgba(147, 197, 253, 0.4)";
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.dx;
                p.y += p.dy;
                if (p.x < 0) p.x = w;
                if (p.x > w) p.x = 0;
                if (p.y < 0) p.y = h;
                if (p.y > h) p.y = 0;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, 6.283);
                ctx.fill();
            }
        }
        requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
}

// ═════════════════════════════════════════════════════════════════
// INIT APPLICATION ON DOM LOAD
// ═════════════════════════════════════════════════════════════════

// ═════════════════════════════════════════════════════════════════
// SCREEN MANAGEMENT & SMOOTH TRANSITIONS
// ═════════════════════════════════════════════════════════════════
function showScreen(screenId) {
    const screens = ["splashScreen", "loginScreen", "appContainer"];
    screens.forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        if (id === screenId) {
            el.style.display = (id === "appContainer" ? "block" : "flex");
            requestAnimationFrame(() => {
                el.classList.remove("screen-hidden");
                el.classList.add("screen-visible");
            });
        } else {
            el.classList.remove("screen-visible");
            el.classList.add("screen-hidden");
            setTimeout(() => {
                if (el.classList.contains("screen-hidden")) {
                    el.style.display = "none";
                }
            }, 500);
        }
    });
}

// ═════════════════════════════════════════════════════════════════
// AMBIENT WIND PARTICLES CANVAS FOR LOGIN (PETALS & GLOWS)
// ═════════════════════════════════════════════════════════════════
function initAmbientCanvas() {
    if (typeof isHeadlessRunner !== 'undefined' && isHeadlessRunner) return;
    const canvas = document.getElementById("ambient-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;

    window.addEventListener("resize", () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }, { passive: true });

    const particles = [];
    for (let i = 0; i < 8; i++) {
        particles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            size: Math.random() * 2.5 + 1.5,
            speedX: Math.random() * 0.4 + 0.15,
            speedY: Math.random() * 0.3 + 0.1,
            color: i % 2 === 0 ? "rgba(255, 182, 193, 0.3)" : "rgba(180, 220, 240, 0.3)"
        });
    }

    let lastAnim = 0;
    function anim(timestamp) {
        if (!timestamp) timestamp = performance.now();
        const videoBg = document.getElementById('cpmGlobalVideoBg');
        const splashScreen = document.getElementById('splashScreen');
        if (splashScreen && !splashScreen.classList.contains('screen-hidden')) {
            requestAnimationFrame(anim);
            return;
        }
        if (videoBg && videoBg.style.display !== 'none' && !videoBg.paused) {
            requestAnimationFrame(anim);
            return;
        }

        if (timestamp - lastAnim > 40) {
            lastAnim = timestamp;
            ctx.clearRect(0, 0, w, h);
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.speedX;
                p.y += p.speedY;
                if (p.x > w + 10) p.x = -10;
                if (p.y > h + 10) { p.y = -10; p.x = Math.random() * w; }

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, 6.283);
                ctx.fillStyle = p.color;
                ctx.fill();
            }
        }
        requestAnimationFrame(anim);
    }
    requestAnimationFrame(anim);
}

// ═════════════════════════════════════════════════════════════════
// ═════════════════════════════════════════════════════════════════
// AUTHENTICATION SYSTEM (ID & PASSWORD - INSTAN TANPA OTP)
// ═════════════════════════════════════════════════════════════════
function switchAuthTab(mode) {
    // Mode OTP dihapus permanen. Menggunakan ID Telegram & Password atau Google Sign-In.
}

// PASSWORD LOGIN
// ═════════════════════════════════════════════════════════════════
async function handlePasswordLogin() {
    const userId = (document.getElementById("userIdPwd")?.value || "").trim();
    const password = (document.getElementById("passwordInput")?.value || "").trim();
    const tosCheck = document.getElementById("tosCheckbox");
    const btn = document.getElementById("btnLoginPwd");

    if (tosCheck && !tosCheck.checked) {
        showLoginError("❌ Anda harus menyetujui Syarat & Ketentuan Lisensi VIP sebelum masuk.");
        return;
    }

    if (!userId || !password) {
        showLoginError("❌ ID Telegram dan Password akun wajib diisi! Belum punya akun? Ketik /regis di bot.");
        return;
    }

    btn.disabled = true;
    btn.innerText = "⏳ Memproses Login...";

    try {
        const res = await fetch(`${BACKEND_URL}/pm/loginpm`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ user_id: userId, password: password })
        });
        const rawText = await res.text();
        let data = {};
        try {
            data = JSON.parse(rawText);
        } catch (_jsonErr) {
            throw new Error(`Respons server bukan JSON valid (HTTP ${res.status})`);
        }

        if (res.ok && data.ok) {
            const sessionKey = data.session_key;
            setCookie("user_session_pm", sessionKey, 30);
            showLoginSuccess("✓ Login Berhasil! Membuka Portal...");
            await loadSubscriptionsAndEnter(sessionKey);
        } else {
            showLoginError("❌ " + (data.msg || "Login gagal. Cek Telegram ID dan Password akun!"));
            btn.disabled = false;
            btn.innerText = "MASUK KE PORTAL PM";
        }
    } catch(e) {
        showLoginError("❌ Gagal terhubung ke backend server: " + e.message);
        btn.disabled = false;
        btn.innerText = "MASUK KE PORTAL PM";
    }
}

function showLoginError(msg) {
    const err = document.getElementById("loginErrorMsg");
    const succ = document.getElementById("loginSuccessMsg");
    if (succ) succ.style.display = "none";
    if (err) {
        err.innerText = msg;
        err.style.display = "block";
    }
}

function showLoginSuccess(msg) {
    const err = document.getElementById("loginErrorMsg");
    const succ = document.getElementById("loginSuccessMsg");
    if (err) err.style.display = "none";
    if (succ) {
        succ.innerText = msg;
        succ.style.display = "block";
    }
}

// ═════════════════════════════════════════════════════════════════
// LOAD SUBSCRIPTIONS & ENTER BERANDA
// ═════════════════════════════════════════════════════════════════
async function loadSubscriptionsAndEnter(sessionKey) {
    try {
        const res = await fetch(`${BACKEND_URL}/pm/userpmstat`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ session_cookie: sessionKey })
        });
        if (res.ok) {
            const data = await res.json();
            if (data.ok) {
                subscribedFolders = (data.subscriptions || []).map(s => s.folder_name);
                if (data.unread_statuses) {
                    for (const [k, v] of Object.entries(data.unread_statuses)) {
                        if (v) unreadMemberMap[k.toUpperCase()] = true;
                    }
                    updateUnreadBadgeCounter();
                }
                // Start background unread polling every 20s
                if (!window._unreadPollingStarted) {
                    window._unreadPollingStarted = true;
                    setInterval(checkUnreadStatuses, 20000);
                }
                const badge = document.getElementById("userBadgeShowcase");
                if (badge) {
                    badge.innerText = `Alcsta VIP • ${subscribedFolders.length > 0 ? (subscribedFolders.includes("ALL") ? "All PM Unlocked" : `${subscribedFolders.length} PM Terbuka`) : "61 Member"}`;
                }
            }
        }
    } catch(e) {}

    renderShowcaseBubbles();
    setTimeout(() => {
        showScreen("appContainer");
        showToast("✨ Selamat Datang di Portal PM JKT48!");
    }, 400);
}

// ═════════════════════════════════════════════════════════════════
// TERMS & CONDITIONS MODAL CONTROLS
// ═════════════════════════════════════════════════════════════════
function openTosModal() {
    const modal = document.getElementById("tosModal");
    if (modal) modal.classList.add("active");
}

function closeTosModal() {
    const modal = document.getElementById("tosModal");
    if (modal) modal.classList.remove("active");
}

function agreeTos() {
    const chk = document.getElementById("tosCheckbox");
    if (chk) chk.checked = true;
    closeTosModal();
}

// ═════════════════════════════════════════════════════════════════
// INITIALIZATION ON DOM LOAD (SPLASH -> AUTO LOGIN / LOGIN SCREEN)
// ═════════════════════════════════════════════════════════════════
async function initApp() {
    // 1. Canvases deferred after splash to guarantee 60 FPS on startup

    // 2. Load Bookmarks & Wallpaper
    try {
        const rawSaved = localStorage.getItem("saved_pm_messages");
        if (rawSaved) allSavedMessages = JSON.parse(rawSaved);
    } catch(e) {}

        // DEFER HEAVY VIDEO DECODING, CANVASES & SHOWCASE RENDERING UNTIL AFTER SPLASH
    setTimeout(() => {
        initStarCanvas();
        initAmbientCanvas();

        // Always default to clean, high-performance light/white glassmorphism (0 GPU load)
        const videoElem = document.getElementById("cpmGlobalVideoBg");
        if (videoElem) {
            videoElem.pause();
            videoElem.src = "";
            videoElem.style.display = "none";
        }
        applyWallpaper("");
        applyVideoWallpaper("");
        const bVal = localStorage.getItem("pm_wallpaper_brightness") || 45;
        const blVal = localStorage.getItem("pm_wallpaper_blur") || 0;
        applyWallpaperAdjustments(bVal, blVal);

        renderShowcaseBubbles();
    }, 3400);

    // 3. Scroll to bottom button observer
    const chatContainer = document.getElementById("chatMessages");
    const scrollBtn = document.getElementById("scrollToBottomBtn");
    if (chatContainer && scrollBtn) {
        chatContainer.addEventListener("scroll", () => {
            const isNearBottom = chatContainer.scrollHeight - chatContainer.scrollTop - chatContainer.clientHeight < 180;
            if (isNearBottom) {
                scrollBtn.classList.remove("visible");
            } else {
                scrollBtn.classList.add("visible");
            }

            // Infinite scroll-up pagination (load older history)
            if (chatContainer.scrollTop < 80 && !isLoadingOlderMessages && activeMember) {
                if (!memberReachedOldest.has(activeMember.id)) {
                    loadOlderMessages();
                }
            }
        });
    }

    // 4. Keyboard Enter listener for login forms
    document.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            const loginScreen = document.getElementById("loginScreen");
            if (loginScreen && !loginScreen.classList.contains("screen-hidden")) {
                handlePasswordLogin();
            }
        }
    });

    // 4b. Init BGM & Notification Engines
    initBgmEngine();
    initNotificationEngine();

    // 5. Check Session & Handle Cinematic Splash Transition (0.4s Solo CPM -> Pulse Beat -> 3.0s 6-Logos 3D Orbit)
    const splashStatus = document.getElementById("splashStatusText");
    const splashProgressBar = document.getElementById("splashProgressBar");
    const splashOrbitRing = document.getElementById("splashOrbitRing");
    const splashCpmLogo = document.getElementById("splashCpmLogo");

        // Phase 1: 0.0s - 0.4s: Only CPM logo (icon-192.png) is shown
    // Phase 2: At exactly 0.4s (400ms): CPM logo pulses ("berkedut sekali"), 6 logos emerge & orbit
    setTimeout(() => {
        if (splashCpmLogo) splashCpmLogo.classList.add("pulse-beat");
        if (splashOrbitRing) splashOrbitRing.classList.add("active-orbit");
        if (splashStatus) splashStatus.innerText = "Sinkronisasi Tim JKT48 (KIII, T, J, Passion, Love, Dream)...";
    }, 400);

    // Exact 4.0-second loading progress (Swipe is locked during loading!)
    const SPLASH_LOADING_DURATION = 4000;
    const progressStartTime = Date.now();
    const progressTimer = setInterval(() => {
        const elapsed = Date.now() - progressStartTime;
        const pct = Math.min(100, Math.floor((elapsed / SPLASH_LOADING_DURATION) * 100));
        if (splashProgressBar) splashProgressBar.style.width = pct + "%";
        if (elapsed >= SPLASH_LOADING_DURATION) {
            clearInterval(progressTimer);
            onSplashLoadingComplete();
        }
    }, 25);

    // Watchdog fallback for 4s loading completion
    setTimeout(() => {
        if (!isSwipeReady) {
            onSplashLoadingComplete();
        }
    }, SPLASH_LOADING_DURATION + 100);

    // Start background session check & gestures setup
    checkSessionInBackground();
    initGlobalSplashGestures();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
} else {
    initApp();
}



// ═════════════════════════════════════════════════════════════════
// GOOGLE AUTHENTICATION (NATIVE DIRECT GSI - NO POPUP TO HUGGING FACE)
// ═════════════════════════════════════════════════════════════════
let GOOGLE_CLIENT_ID = "859650238255-h0ss3rnrbgr9o0vu43ntfmqaf5fm3sm9.apps.googleusercontent.com";

async function initGoogleIdentity() {
    try {
        const res = await fetch(`${BACKEND_URL}/pm/auth/google-client-id`);
        if (res.ok) {
            const data = await res.json();
            if (data.client_id) {
                GOOGLE_CLIENT_ID = data.client_id;
            }
        }
    } catch(e) {}

    const onloadEl = document.getElementById("g_id_onload");
    if (onloadEl) {
        onloadEl.setAttribute("data-client_id", GOOGLE_CLIENT_ID);
    }

    if (window.google && google.accounts && google.accounts.id) {
        try {
            google.accounts.id.initialize({
                client_id: GOOGLE_CLIENT_ID,
                callback: handleGoogleCredentialResponse,
                auto_select: false,
                cancel_on_tap_outside: true
            });

            const btnContainer = document.getElementById("googleBtnContainer");
            if (btnContainer) {
                btnContainer.innerHTML = "";
                google.accounts.id.renderButton(btnContainer, {
                    type: "standard",
                    theme: "outline",
                    size: "large",
                    text: "signin_with",
                    shape: "pill",
                    logo_alignment: "left",
                    width: 320
                });
            }
        } catch(err) {
            console.warn("GSI render warning:", err);
            const fbBtnErr = document.getElementById("btnGoogleDirectFallback");
            if (fbBtnErr) fbBtnErr.style.display = "flex";
        }
    } else {
        const fbBtn = document.getElementById("btnGoogleDirectFallback");
        if (fbBtn) fbBtn.style.display = "flex";
    }
}


// ═════════════════════════════════════════════════════════════════
// OFFICIAL GOOGLE IDENTITY SERVICES CALLBACK (GSI HANDLER)
// ═════════════════════════════════════════════════════════════════
async function handleGoogleCredentialResponse(response) {
    if (!response || !response.credential) {
        showToast("❌ Gagal mendapatkan token kredensial Google.");
        return;
    }

    const currentSession = getCookie("user_session_pm") || "";
    const accountModal = document.getElementById("accountModal");
    const isLinkingMode = Boolean(currentSession && accountModal && accountModal.classList.contains("active"));

    showToast("⏳ Sedang memverifikasi akun Google...");

    try {
        const endpoint = isLinkingMode ? "/pm/link-google" : "/pm/google-login";
        const payload = isLinkingMode 
            ? { session_cookie: currentSession, credential: response.credential }
            : { credential: response.credential };

        const res = await fetch(`${BACKEND_URL}${endpoint}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });

        const data = await res.json();
        if (res.ok && (data.ok || data.success)) {
            if (isLinkingMode) {
                showToast("✓ " + (data.msg || "Akun Google berhasil dihubungkan!"));
                loadAccountInfo();
            } else {
                const sessionKey = data.session_key;
                setCookie("user_session_pm", sessionKey, 30);
                showLoginSuccess("✓ Berhasil masuk via Google! Membuka Portal...");
                showToast("✨ Selamat datang, " + (data.user?.name || "Member") + "!");
                await loadSubscriptionsAndEnter(sessionKey);
            }
        } else {
            showLoginError("❌ Gagal autentikasi Google: " + (data.msg || "Token tidak valid"));
            showToast("❌ " + (data.msg || "Gagal verifikasi"));
        }
    } catch(err) {
        console.error("handleGoogleCredentialResponse error:", err);
        showLoginError("❌ Gagal terhubung ke backend server: " + err.message);
    }
}

function loginWithGoogle() {
    // 1. Prioritaskan jembatan Native AndroidApp untuk membuka Chrome (Anti-blokir Google 403)
    if (window.AndroidApp && typeof window.AndroidApp.openGoogleLogin === "function") {
        window.AndroidApp.openGoogleLogin();
        return;
    }
    // 2. Jika di webview tanpa jembatan
    if (window.location.protocol === "file:") {
        window.open(`${BACKEND_URL}/pm/auth/google-popup?app=1`, "_system");
        return;
    }
    // 3. Browser Standar Desktop / Mobile Web
    if (window.google && google.accounts && google.accounts.id) {
        google.accounts.id.prompt((notification) => {
            if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
                const btn = document.querySelector("#googleBtnContainer div[role='button']")
                         || document.querySelector(".g_id_signin div[role='button']");
                if (btn) btn.click();
            }
        });
    } else {
        window.open(`${BACKEND_URL}/pm/auth/google-popup?app=1`, "_blank");
    }
}

// ═════════════════════════════════════════════════════════════════
// ACCOUNT CENTER & ACCOUNT LINKING (TELEGRAM <-> GOOGLE)
// ═════════════════════════════════════════════════════════════════
function openAccountModal() {
    const modal = document.getElementById("accountModal");
    if (modal) {
        modal.classList.add("active");
        loadAccountInfo();
    }
}

function closeAccountModal(e) {
    if (e && e.target !== e.currentTarget && !e.target.classList.contains("custom-modal-close")) return;
    const modal = document.getElementById("accountModal");
    if (modal) modal.classList.remove("active");
}

async function loadAccountInfo() {
    const session = getCookie("user_session_pm") || "";
    const teleStatus = document.getElementById("accountStatusTele");
    const googleStatus = document.getElementById("accountStatusGoogle");
    const teleAction = document.getElementById("accountActionTeleWrap");
    const googleAction = document.getElementById("accountActionGoogleWrap");

    if (teleStatus) teleStatus.innerText = "Memuat status...";
    if (googleStatus) googleStatus.innerText = "Memuat status...";

    try {
        const res = await fetch(`${BACKEND_URL}/pm/account-info`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ session_cookie: session })
        });
        const data = await res.json();

        if (res.ok && data.ok) {
            // Render Telegram Status
            if (data.telegram_id) {
                if (teleStatus) {
                    teleStatus.innerHTML = `<span class="account-card-status linked">✅ Terhubung (ID: ${data.telegram_id})</span>`;
                }
                if (teleAction) {
                    teleAction.innerHTML = `<span style="font-size:12px; font-weight:800; color:#059669;">Tersambung</span>`;
                }
            } else {
                if (teleStatus) {
                    teleStatus.innerHTML = `<span class="account-card-status unlinked">⚠️ Belum Terhubung</span>`;
                }
                if (teleAction) {
                    teleAction.innerHTML = `<button class="btn-link-action" onclick="toggleLinkTeleForm()">+ Hubungkan Tele</button>`;
                }
            }

            // Render Google Status
            if (data.google_email) {
                if (googleStatus) {
                    googleStatus.innerHTML = `<span class="account-card-status linked">✅ Terhubung (${data.google_email})</span>`;
                }
                if (googleAction) {
                    googleAction.innerHTML = `<span style="font-size:12px; font-weight:800; color:#059669;">Tersambung</span>`;
                }
            } else {
                if (googleStatus) {
                    googleStatus.innerHTML = `<span class="account-card-status unlinked">⚠️ Belum Terhubung</span>`;
                }
                if (googleAction) {
                    googleAction.innerHTML = `<div id="modalGoogleLinkBtn" style="display:inline-block;"></div>`;
                if (window.google && google.accounts && google.accounts.id) {
                    try {
                        google.accounts.id.renderButton(document.getElementById("modalGoogleLinkBtn"), {
                            type: "standard",
                            theme: "outline",
                            size: "medium",
                            text: "continue_with",
                            shape: "pill"
                        });
                    } catch(e) {
                        googleAction.innerHTML = `<div id="modalGoogleLinkBtn" style="display:inline-block;"></div>`;
                if (window.google && google.accounts && google.accounts.id) {
                    try {
                        google.accounts.id.renderButton(document.getElementById("modalGoogleLinkBtn"), {
                            type: "standard",
                            theme: "outline",
                            size: "medium",
                            text: "continue_with",
                            shape: "pill"
                        });
                    } catch(e) {
                        googleAction.innerHTML = `<button class="btn-link-action" onclick="promptLinkGoogleAccount()">+ Hubungkan Google</button>`;
                    }
                } else {
                    googleAction.innerHTML = `<button class="btn-link-action" onclick="promptLinkGoogleAccount()">+ Hubungkan Google</button>`;
                }
                    }
                } else {
                    googleAction.innerHTML = `<div id="modalGoogleLinkBtn" style="display:inline-block;"></div>`;
                if (window.google && google.accounts && google.accounts.id) {
                    try {
                        google.accounts.id.renderButton(document.getElementById("modalGoogleLinkBtn"), {
                            type: "standard",
                            theme: "outline",
                            size: "medium",
                            text: "continue_with",
                            shape: "pill"
                        });
                    } catch(e) {
                        googleAction.innerHTML = `<button class="btn-link-action" onclick="promptLinkGoogleAccount()">+ Hubungkan Google</button>`;
                    }
                } else {
                    googleAction.innerHTML = `<button class="btn-link-action" onclick="promptLinkGoogleAccount()">+ Hubungkan Google</button>`;
                }
                }
                }
            }
        }
    } catch(e) {
        if (teleStatus) teleStatus.innerText = "Gagal memuat status.";
        if (googleStatus) googleStatus.innerText = "Gagal memuat status.";
    }
}

function toggleLinkTeleForm() {
    const form = document.getElementById("linkTeleForm");
    if (form) {
        form.style.display = form.style.display === "none" ? "block" : "none";
    }
}

async function linkTelegramWithPassword() {
    const session = getCookie("user_session_pm") || "";
    const teleId = (document.getElementById("linkTeleIdInput")?.value || "").trim();
    const password = (document.getElementById("linkTelePasswordInput")?.value || "").trim();
    const btn = document.getElementById("btnLinkTeleAction");

    if (!teleId || !password) {
        showToast("❌ Masukkan ID Telegram dan Password akun kamu!");
        return;
    }

    if (btn) {
        btn.disabled = true;
        btn.innerText = "⏳ Menautkan Akun...";
    }

    try {
        const res = await fetch(`${BACKEND_URL}/pm/link-telegram-password`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ session_cookie: session, telegram_id: teleId, password: password })
        });
        const data = await res.json();
        if (res.ok && data.ok) {
            showToast("🎉 " + data.msg);
            const form = document.getElementById("linkTeleForm");
            if (form) form.style.display = "none";
            loadAccountInfo();
            loadSubscriptionsAndEnter(session);
        } else {
            showToast("❌ " + (data.msg || "Gagal menautkan akun"));
        }
    } catch(e) {
        showToast("❌ Error: " + e.message);
    } finally {
        if (btn) {
            btn.disabled = false;
            btn.innerText = "🔗 Tautkan Akun Telegram";
        }
    }
}

function promptLinkGoogleAccount() {
    if (window.google && google.accounts && google.accounts.id) {
        google.accounts.id.initialize({
            client_id: GOOGLE_CLIENT_ID,
            callback: handleGoogleCredentialResponse,
            auto_select: false
        });
        google.accounts.id.prompt((notification) => {
            if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
                const btn = document.querySelector("#modalGoogleLinkBtn div[role='button']")
                         || document.querySelector("#googleBtnContainer div[role='button']");
                if (btn) btn.click();
            }
        });
    } else {
        showToast("Layanan Google Identity belum selesai dimuat.");
    }
}

// ═════════════════════════════════════════════════════════════════
// IN-APP DIRECT QRIS PAYMENT ENGINE (CHECKOUT & AUTO POLLING)
// ═════════════════════════════════════════════════════════════════
let activePaymentOrderToken = null;
let activePaymentMemberName = null;
let paymentTimerInterval = null;
let paymentPollingInterval = null;
let paymentSecondsRemaining = 7200;

async function openPaymentModal(memberName = "ALL", packageId = "single_pm") {
    const session = getCookie("user_session_pm") || "";
    if (!session) {
        showToast("⚠️ Silakan login terlebih dahulu!");
        showScreen("loginScreen");
        return;
    }

    const modal = document.getElementById("paymentModal");
    if (!modal) return;

    modal.classList.add("active");
    document.getElementById("checkoutTargetText").innerText = "Membuat tagihan QRIS...";
    document.getElementById("checkoutNominalText").innerText = "Memuat...";
    document.getElementById("checkoutStatusText").innerText = "Menghubungkan ke payment gateway...";
    document.getElementById("checkoutQrImg").src = "logo.png";

    try {
        const res = await fetch(`${BACKEND_URL}/pm/create-payment`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                session_cookie: session,
                member_name: memberName,
                package_id: packageId
            })
        });
        const data = await res.json();

        if (res.ok && data.ok) {
            activePaymentOrderToken = data.order_token;
            activePaymentMemberName = data.member_name;
            paymentSecondsRemaining = data.timeout_seconds || 7200;

            document.getElementById("checkoutTargetText").innerText = data.pkg_title || `Langganan ${data.member_name}`;
            document.getElementById("checkoutNominalText").innerText = `Rp ${Number(data.total_bayar).toLocaleString('id-ID')}`;
            window.activeQrCodeBase64 = data.qr_base64 || "";
            window.activeRawQris = data.raw_qris || data.dyn_qris || "";
            document.getElementById("checkoutQrImg").src = data.qr_base64 || "logo.png";
            document.getElementById("checkoutStatusText").innerText = "Menunggu pembayaran transfer...";

            // Start countdown timer & auto-polling loop
            startPaymentTimer();
            startPaymentPolling();
        } else {
            showToast("❌ " + (data.msg || "Gagal membuat invoice"));
            closePaymentModal();
        }
    } catch(e) {
        showToast("❌ Error payment: " + e.message);
        closePaymentModal();
    }
}

function closePaymentModal(e) {
    if (e && e.target !== e.currentTarget && !e.target.classList.contains("custom-modal-close")) return;
    const modal = document.getElementById("paymentModal");
    if (modal) modal.classList.remove("active");
    clearInterval(paymentTimerInterval);
    clearInterval(paymentPollingInterval);
}

function startPaymentTimer() {
    clearInterval(paymentTimerInterval);
    updatePaymentTimerDisplay();
    paymentTimerInterval = setInterval(() => {
        paymentSecondsRemaining--;
        if (paymentSecondsRemaining <= 0) {
            clearInterval(paymentTimerInterval);
            clearInterval(paymentPollingInterval);
            document.getElementById("checkoutStatusText").innerText = "⚠️ Waktu pembayaran telah habis!";
            showToast("⚠️ Tagihan QRIS kadaluarsa!");
        }
        updatePaymentTimerDisplay();
    }, 1000);
}

function updatePaymentTimerDisplay() {
    const rem = Math.max(0, paymentSecondsRemaining);
    const hrs = Math.floor(rem / 3600);
    const mins = Math.floor((rem % 3600) / 60);
    const secs = rem % 60;
    const display = hrs > 0
        ? `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
        : `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    const el = document.getElementById("checkoutTimerText");
    if (el) el.innerText = display;
}

function startPaymentPolling() {
    clearInterval(paymentPollingInterval);
    paymentPollingInterval = setInterval(() => {
        checkPaymentStatusNow(true);
    }, 3500);
}

async function checkPaymentStatusNow(isBackground = false) {
    if (!activePaymentOrderToken) return;
    const session = getCookie("user_session_pm") || "";

    if (!isBackground) {
        document.getElementById("checkoutStatusText").innerText = "Memeriksa mutasi...";
    }

    try {
        const res = await fetch(`${BACKEND_URL}/pm/check-payment`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                session_cookie: session,
                order_token: activePaymentOrderToken,
                member_name: activePaymentMemberName
            })
        });
        const data = await res.json();

        if (res.ok && data.ok && data.is_paid) {
            clearInterval(paymentTimerInterval);
            clearInterval(paymentPollingInterval);
            document.getElementById("checkoutStatusText").innerText = "✓ Pembayaran Berhasil Terverifikasi!";
            showToast("🎉 Pembayaran Lunas! Akses PM telah aktif.");

            // Add to local subscribed list immediately
            if (data.member_name === "ALL") {
                subscribedFolders = ["ALL"];
            } else if (!subscribedFolders.includes(data.member_name)) {
                subscribedFolders.push(data.member_name);
            }

            renderShowcaseBubbles();

            setTimeout(() => {
                closePaymentModal();
                if (activeMember) {
                    selectMember(activeMember.id);
                }
            }, 1200);
        } else if (!isBackground) {
            showToast("⏳ Belum terdeteksi pembayaran. Mohon pastikan transfer sesuai nominal tepat!");
            document.getElementById("checkoutStatusText").innerText = "Menunggu pembayaran transfer...";
        }
    } catch(e) {
        if (!isBackground) showToast("❌ Error: " + e.message);
    }
}

async function cancelActivePayment() {
    if (activePaymentOrderToken) {
        try {
            await fetch(`${BACKEND_URL}/pm/cancel-payment`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ order_token: activePaymentOrderToken })
            });
        } catch(e) {}
    }
    showToast("Transaksi dibatalkan");
    closePaymentModal();
}

function copyNominalToClipboard() {
    const txt = document.getElementById("checkoutNominalText")?.innerText || "";
    const cleanNum = txt.replace(/[^0-9]/g, '');
    if (cleanNum) {
        navigator.clipboard.writeText(cleanNum).then(() => {
            showToast("📋 Nominal " + cleanNum + " berhasil disalin!");
        }).catch(() => {
            prompt("Salin nominal:", cleanNum);
        });
    }
}


// ═════════════════════════════════════════════════════════════════
// PACKAGE PICKER & PRICING MODAL LOGIC (1-6 MEMBERS & ALL IN)
// ═════════════════════════════════════════════════════════════════
let selectedPackageId = "pm_1";
let selectedPackageMax = 1;
let selectedMembersList = [];

function openPackagePickerModal() {
    const modal = document.getElementById("packagePickerModal");
    if (modal) modal.classList.add("active");
}

function closePackagePickerModal(e) {
    if (e && e.target !== e.currentTarget && !e.target.classList.contains("custom-modal-close")) return;
    const modal = document.getElementById("packagePickerModal");
    if (modal) modal.classList.remove("active");
}

function pickSingleOrCustomPackage(pkgId, maxCount) {
    selectedPackageId = pkgId;
    selectedPackageMax = maxCount;
    selectedMembersList = [];

    // Jika 1 member dan sedang melihat member tertentu di room chat, langsung buka checkout!
    if (maxCount === 1 && activeMember) {
        closePackagePickerModal();
        openPaymentModal(activeMember.name, 'pm_1');
        return;
    }

    // Tampilkan member picker section
    const sec = document.getElementById("memberPickerSection");
    if (!sec) return;
    sec.style.display = "block";

    const titleEl = document.getElementById("memberPickerTitle");
    if (titleEl) titleEl.innerText = `Pilih ${maxCount} Member Oshi:`;

    updateMemberPickerUI();
    renderMemberPickerList();
    sec.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function renderMemberPickerList(filterText = "") {
    const listEl = document.getElementById("memberPickerList");
    if (!listEl) return;

    const query = (filterText || "").toLowerCase().trim();
    const filtered = MEMBER_PM_LIST.filter(m => m.name.toLowerCase().includes(query) || m.id.toLowerCase().includes(query));

    let html = "";
    filtered.forEach(m => {
        const isChecked = selectedMembersList.includes(m.name);
        html += `
            <label style="display:flex; align-items:center; gap:8px; padding:6px 8px; border-radius:8px; cursor:pointer; background:${isChecked ? 'rgba(2,132,199,0.1)' : 'rgba(255,255,255,0.6)'};">
                <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="togglePickMember('${m.name}')" style="accent-color:#0284c7; width:16px; height:16px;">
                <span style="font-size:12.5px; font-weight:700; color:#0f172a;">${m.name}</span>
            </label>
        `;
    });
    listEl.innerHTML = html;
}

function filterMemberPickerList(val) {
    renderMemberPickerList(val);
}

function togglePickMember(memberName) {
    const idx = selectedMembersList.indexOf(memberName);
    if (idx > -1) {
        selectedMembersList.splice(idx, 1);
    } else {
        if (selectedMembersList.length >= selectedPackageMax) {
            showToast(`⚠️ Maksimal memilih ${selectedPackageMax} member untuk paket ini.`);
            renderMemberPickerList(document.getElementById("memberPickerFilter")?.value || "");
            return;
        }
        selectedMembersList.push(memberName);
    }
    updateMemberPickerUI();
    renderMemberPickerList(document.getElementById("memberPickerFilter")?.value || "");
}

function updateMemberPickerUI() {
    const counterEl = document.getElementById("memberPickerCounter");
    if (counterEl) {
        counterEl.innerText = `${selectedMembersList.length}/${selectedPackageMax} Dipilih`;
    }
    const btn = document.getElementById("btnProceedSelectedMembers");
    if (btn) {
        btn.disabled = selectedMembersList.length !== selectedPackageMax;
        btn.innerText = selectedMembersList.length === selectedPackageMax
            ? `Lanjutkan Pembayaran (${selectedPackageMax} Member)`
            : `Pilih ${selectedPackageMax - selectedMembersList.length} Member Lagi`;
    }
}

function checkoutSelectedMembers() {
    if (selectedMembersList.length !== selectedPackageMax) {
        showToast(`Silakan pilih tepat ${selectedPackageMax} member!`);
        return;
    }
    closePackagePickerModal();
    const joinedNames = selectedMembersList.join(", ");
    openPaymentModal(joinedNames, selectedPackageId);
}


// ═════════════════════════════════════════════════════════════════
// BACKGROUND AMBIENT MUSIC (BGM) ENGINE WITH SMART AUTO-DUCKING & MUTE
// ═════════════════════════════════════════════════════════════════
let isBgmPlaying = false;
let isBgmMuted = false;
let bgmFadeInterval = null;
const BGM_DEFAULT_VOLUME = 0.18; // Lembut & tidak bising ("pas di putar kecilin ya")
const BGM_DUCKED_VOLUME = 0.02;  // Mengecil halus saat audio / video member diputar

function getBgmElement() {
    return document.getElementById("cpmBgmAudio");
}

function initBgmEngine() {
    const bgm = getBgmElement();
    if (!bgm) return;
    
    // Check saved mute state & enforce continuous loop
    isBgmMuted = localStorage.getItem("cpm_bgm_muted") === "true";
    bgm.muted = isBgmMuted;
    bgm.volume = BGM_DEFAULT_VOLUME;
    bgm.loop = true;
    
    // Continuous infinite loop - never stop after track ends
    bgm.addEventListener("ended", () => {
        bgm.currentTime = 0;
        bgm.play().catch(() => {});
    });
    
    bgm.onerror = (e) => {
        console.warn("[CPM BGM] Audio playback error:", e);
    };
    
    updateBgmMuteBtnUI();

    // Default to enabled: play music continuously
    const savedState = localStorage.getItem("cpm_bgm_enabled");
    if (savedState !== "false") {
        localStorage.setItem("cpm_bgm_enabled", "true");
        playBgm();
    } else {
        updateBgmWidgetUI(false);
    }
    
    // DO NOT PAUSE ON BLUR OR VISIBILITYCHANGE!
    // Music stays playing continuously even if window loses focus, app floats, or permission prompt opens.
    window.pauseBgm = pauseBgm;
    window.playBgm = playBgm;

    // Autoplay unlocker on first gesture
    function unlockAndPlayBgm() {
        const bgm = getBgmElement();
        if (bgm && !isBgmMuted && localStorage.getItem("cpm_bgm_enabled") !== "false") {
            bgm.volume = BGM_DEFAULT_VOLUME;
            bgm.loop = true;
            bgm.play().then(() => {
                isBgmPlaying = true;
                localStorage.setItem("cpm_bgm_enabled", "true");
                updateBgmWidgetUI(true);
            }).catch(() => {});
        }
    }
    window.addEventListener("pointerdown", unlockAndPlayBgm, { once: true, passive: true });
    window.addEventListener("touchstart", unlockAndPlayBgm, { once: true, passive: true });
    window.addEventListener("click", unlockAndPlayBgm, { once: true, passive: true });
    window.addEventListener("keydown", unlockAndPlayBgm, { once: true, passive: true });
}

function playBgm() {
    const bgm = getBgmElement();
    if (!bgm) return;
    bgm.muted = (localStorage.getItem("cpm_bgm_muted") === "true");
    bgm.volume = BGM_DEFAULT_VOLUME;
    bgm.loop = true;
    const p = bgm.play();
    if (p !== undefined) {
        p.then(() => {
            isBgmPlaying = true;
            localStorage.setItem("cpm_bgm_enabled", "true");
            updateBgmWidgetUI(true);
        }).catch(() => {
            isBgmPlaying = false;
            updateBgmWidgetUI(false);
        });
    }
}

function pauseBgm() {
    const bgm = getBgmElement();
    if (!bgm) return;
    bgm.pause();
    isBgmPlaying = false;
    localStorage.setItem("cpm_bgm_enabled", "false");
    updateBgmWidgetUI(false);
}

function toggleBgmPlay(event) {
    if (event) event.stopPropagation();
    const bgm = getBgmElement();
    if (!bgm) return;
    if (bgm.paused) {
        playBgm();
    } else {
        pauseBgm();
    }
}

function toggleBgmMute(event) {
    if (event) event.stopPropagation();
    const bgm = getBgmElement();
    isBgmMuted = !isBgmMuted;

    if (bgm) {
        bgm.muted = isBgmMuted;
    }

    updateBgmMuteBtnUI();
    localStorage.setItem("cpm_bgm_muted", isBgmMuted ? "true" : "false");
    showToast(isBgmMuted ? "🔇 Musik Latar di-Mute" : "🔊 Musik Latar Aktif");
}

function updateBgmMuteBtnUI() {
    const muteBtns = [
        document.getElementById("bgmMuteBtn"),
        document.getElementById("loginBgmMuteBtn"),
        document.getElementById("showcaseBgmMuteBtn"),
        document.getElementById("chatBgmMuteBtn")
    ];
    muteBtns.forEach(btn => {
        if (!btn) return;
        const iconSpan = btn.querySelector(".bgm-icon-pill");
        if (iconSpan) {
            iconSpan.innerText = isBgmMuted ? "🔇" : "🔊";
        } else {
            btn.innerText = isBgmMuted ? "🔇" : "🔊";
        }
        if (isBgmMuted) {
            btn.classList.add("is-muted");
            btn.title = "Unmute Musik Latar";
        } else {
            btn.classList.remove("is-muted");
            btn.title = "Mute Musik Latar";
        }
    });
}

function duckBgm() {
    const bgm = getBgmElement();
    if (!bgm || bgm.paused || isBgmMuted) return;
    fadeBgmVolume(BGM_DUCKED_VOLUME, 250);
}

function restoreBgm() {
    const bgm = getBgmElement();
    if (!bgm || bgm.paused || isBgmMuted) return;
    fadeBgmVolume(BGM_DEFAULT_VOLUME, 350);
}

function fadeBgmVolume(targetVolume, durationMs = 300) {
    const bgm = getBgmElement();
    if (!bgm) return;
    if (bgmFadeInterval) clearInterval(bgmFadeInterval);
    const startVolume = bgm.volume;
    const stepTime = 20;
    const steps = Math.max(1, Math.floor(durationMs / stepTime));
    const stepDelta = (targetVolume - startVolume) / steps;
    let stepCount = 0;

    bgmFadeInterval = setInterval(() => {
        stepCount++;
        const nextVol = Math.min(1, Math.max(0, startVolume + (stepDelta * stepCount)));
        bgm.volume = nextVol;
        if (stepCount >= steps) {
            clearInterval(bgmFadeInterval);
            bgmFadeInterval = null;
            bgm.volume = targetVolume;
        }
    }, stepTime);
}

function updateBgmWidgetUI(playing) {
    const btn = document.getElementById("bgmPlayBtn");
    const wave = document.getElementById("bgmWaveBars");
    const disc = document.getElementById("bgmDiscArt");
    const status = document.getElementById("bgmStatusText");
    const widget = document.getElementById("cpmBgmWidget");

    if (btn) btn.innerText = playing ? "⏸" : "▶";
    if (status) status.innerText = playing ? "bgmusik (Auto-Ducking)" : "Ketuk untuk Putar";
    if (wave) {
        if (playing) wave.classList.add("active");
        else wave.classList.remove("active");
    }
    if (disc) {
        if (playing) disc.classList.add("spinning");
        else disc.classList.remove("spinning");
    }
    if (widget) {
        if (playing) widget.classList.add("is-playing");
        else widget.classList.remove("is-playing");
    }
    updateBgmMuteBtnUI();
}

// ═════════════════════════════════════════════════════════════════
// SUBSCRIBED MEMBER UPDATE NOTIFICATION ENGINE
// ═════════════════════════════════════════════════════════════════
function initNotificationEngine() {
    updateNotifButtonUI();

    // Listen to notification clicks forwarded by service worker
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.addEventListener('message', (event) => {
            if (event.data && event.data.action === 'openMemberChat') {
                const targetName = event.data.memberName;
                if (targetName && window.ALL_MEMBERS) {
                    const found = window.ALL_MEMBERS.find(m => 
                        m.name.toLowerCase() === targetName.toLowerCase() || 
                        m.id.toLowerCase() === targetName.toLowerCase()
                    );
                    if (found) {
                        openChatRoom(found);
                    }
                }
            }
        });
    }
}

async function toggleNotificationPermission() {
    if (!("Notification" in window)) {
        showToast("⚠️ Browser / perangkat ini tidak mendukung notifikasi.");
        return;
    }
    
    if (Notification.permission === "granted") {
        const cur = localStorage.getItem("cpm_notif_enabled") !== "false";
        const next = !cur;
        localStorage.setItem("cpm_notif_enabled", next ? "true" : "false");
        updateNotifButtonUI();
        showToast(next ? "🔔 Notifikasi update member DIAKTIFKAN" : "🔕 Notifikasi update member DINONAKTIFKAN");
    } else if (Notification.permission === "denied") {
        showToast("⚠️ Izin notifikasi diblokir di setelan browser!");
    } else {
        const perm = await Notification.requestPermission();
        if (perm === "granted") {
            localStorage.setItem("cpm_notif_enabled", "true");
            updateNotifButtonUI();
            showToast("🔔 Notifikasi update member berhasil diaktifkan!");
            triggerMemberNotification("Alcsta PM", "Notifikasi aktif! Kamu akan menerima pesan saat oshi kamu update.");
        } else {
            showToast("❌ Izin notifikasi tidak diberikan.");
            updateNotifButtonUI();
        }
    }
}

function updateNotifButtonUI() {
    const btn = document.getElementById("btnToggleNotif");
    const icon = document.getElementById("notifIcon");
    const label = document.getElementById("notifLabel");
    if (!btn) return;

    const isGranted = ("Notification" in window) && Notification.permission === "granted";
    const isEnabled = localStorage.getItem("cpm_notif_enabled") !== "false";

    if (isGranted && isEnabled) {
        btn.classList.add("active");
        if (icon) icon.innerText = "🔔";
        if (label) label.innerText = "Notif Aktif";
        btn.title = "Notifikasi aktif: klik untuk menonaktifkan";
    } else {
        btn.classList.remove("active");
        if (icon) icon.innerText = "🔕";
        if (label) label.innerText = "Notif Update";
        btn.title = "Klik untuk mengaktifkan notifikasi pesan baru dari member";
    }
}

function triggerMemberNotification(rawName, customBody = "") {
    const memberName = cleanMemberDisplayName(rawName);
    const title = `💬 Update Baru dari ${memberName}!`;
    const body = customBody || `${memberName} baru saja mengirimkan pesan / media baru di Alcsta Privat Message.`;
    
    // Dispatch push notification to Android Native status bar & browser
    sendAppNotification(title, body, `pm-update-${memberName.toLowerCase().replace(/[^a-z0-9]/g, '_')}`);

    if (!("Notification" in window)) return;
    if (Notification.permission !== "granted") return;
    if (localStorage.getItem("cpm_notif_enabled") === "false") return;

    const iconUrl = "logo.png";

    const options = {
        body: body,
        icon: iconUrl,
        badge: iconUrl,
        tag: `cpm-member-update-${memberName.toLowerCase().replace(/[^a-z0-9]/g, '_')}`,
        renotify: true,
        vibrate: [200, 100, 200],
        data: {
            action: "openMemberChat",
            memberName: memberName,
            url: window.location.href
        }
    };

    if (navigator.serviceWorker && navigator.serviceWorker.ready) {
        navigator.serviceWorker.ready.then(reg => {
            reg.showNotification(title, options);
        }).catch(() => {
            try { new Notification(title, options); } catch(e) {}
        });
    } else {
        try { new Notification(title, options); } catch(e) {}
    }
}

function cleanMemberDisplayName(name) {
    if (!name) return "Member";
    return name.replace(/^PM\s+/i, '').replace(/_/g, ' ').trim();
}


// ═════════════════════════════════════════════════════════════════
// VIDEO BACKGROUND & EXTRA PARTNER LOGO CONTROLLER
// ═════════════════════════════════════════════════════════════════
function applyVideoWallpaper(videoUrl) {
    const videoElem = document.getElementById("cpmGlobalVideoBg");
    const preview = document.getElementById("wallpaperLivePreview");

    if (!videoUrl) {
        if (videoElem) {
            videoElem.pause();
            videoElem.src = "";
            videoElem.style.display = "none";
        }
        if (preview) {
            const oldVid = preview.querySelector("video");
            if (oldVid) oldVid.remove();
        }
        localStorage.removeItem("custom_pm_video_wallpaper");
        return;
    }

    if (videoElem) {
        videoElem.src = videoUrl;
        videoElem.style.display = "block";
        videoElem.play().catch(() => {});
    }

    if (preview) {
        let prevVid = preview.querySelector("video");
        if (!prevVid) {
            prevVid = document.createElement("video");
            prevVid.autoplay = true;
            prevVid.loop = true;
            prevVid.muted = true;
            prevVid.playsInline = true;
            prevVid.style.cssText = "position:absolute; top:0; left:0; width:100%; height:100%; object-fit:cover; z-index:0; border-radius:14px; opacity:0.85;";
            preview.insertBefore(prevVid, preview.firstChild);
        }
        prevVid.src = videoUrl;
        prevVid.play().catch(() => {});
    }

    localStorage.setItem("custom_pm_video_wallpaper", videoUrl);
    showToast("🎬 Video background aktif!");
}

function checkFallbackExtraLogo(img) {
    if (!img) return;
    if (img.dataset.triedExtra) {
        img.style.display = 'none';
        return;
    }
    img.dataset.triedExtra = 'true';
    img.src = 'web asset/extra_logo.png';
}

// ═════════════════════════════════════════════════════════════════
// INSTANT EMAIL & WEB GOOGLE LOGIN ENGINES
// ═════════════════════════════════════════════════════════════════
async function handleQuickEmailLogin() {
    const input = document.getElementById("quickEmailInput");
    const email = input ? input.value.trim().toLowerCase() : "";
    if (!email || !email.includes("@")) {
        showToast("⚠️ Masukkan alamat email yang valid!");
        return;
    }
    const btn = document.getElementById("btnQuickEmail");
    if (btn) {
        btn.disabled = true;
        btn.innerText = "⏳ Sedang memproses masuk...";
    }
    try {
        const res = await fetch(`${BACKEND_URL}/pm/google-login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                email: email,
                name: email.split("@")[0]
            })
        });
        const data = await res.json();
        if (res.ok && (data.ok || data.success)) {
            const session = data.session_key;
            document.cookie = `user_session_pm=${session};path=/;max-age=2592000`;
            localStorage.setItem("user_session_pm", session);
            showToast(`✨ Selamat datang, ${data.nama || email}!`);
            await loadSubscriptionsAndEnter(session);
        } else {
            showToast("❌ " + (data.msg || "Gagal masuk"));
            if (btn) {
                btn.disabled = false;
                btn.innerText = "⚡ MASUK INSTAN DENGAN EMAIL";
            }
        }
    } catch(err) {
        showToast("❌ Gagal terhubung ke server: " + err.message);
        if (btn) {
            btn.disabled = false;
            btn.innerText = "⚡ MASUK INSTAN DENGAN EMAIL";
        }
    }
}

function loginWithGoogleWeb() {
    const authUrl = `${BACKEND_URL}/pm/auth/google-popup?app=1`;
    if (window.AndroidApp && typeof window.AndroidApp.openGoogleLogin === "function") {
        window.AndroidApp.openGoogleLogin();
        return;
    }
    window.open(authUrl, "_blank");
}


// ═════════════════════════════════════════════════════════════════
// SPLASH SCREEN SWIPE-UP GESTURE & TRANSITION TO LOGIN
// ═════════════════════════════════════════════════════════════════
let isSplashSwiped = false;
let isSwipeReady = false;
let verifiedActiveSession = "";

// Non-blocking background session checker
function checkSessionInBackground() {
    const session = getCookie("user_session_pm") || getCookie("user_session") || "";
    if (session) {
        verifiedActiveSession = session;
        fetch(`${BACKEND_URL}/pm/cekseasonpm`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ session_cookie: session })
        }).then(r => r.json()).then(data => {
            if (data && data.valid) {
                verifiedActiveSession = session;
            } else {
                removeCookie("user_session_pm");
                verifiedActiveSession = "";
            }
            updateSplashStatusText();
        }).catch(() => {
            verifiedActiveSession = session;
            updateSplashStatusText();
        });
    }
}

function updateSplashStatusText() {
    const splashStatus = document.getElementById("splashStatusText");
    if (!splashStatus) return;
    if (verifiedActiveSession) {
        splashStatus.innerText = "✓ Sesi Aktif Terverifikasi • Geser ke atas / ketuk untuk masuk";
    } else {
        splashStatus.innerText = "Siap Masuk Portal CPM VIP • Geser ke atas / ketuk";
    }
}

function onSplashLoadingComplete() {
    if (isSwipeReady) return;
    isSwipeReady = true;

    // 1. ILANG PROGRES LOADING, STATUS, DAN JUDUL
    const brandSec = document.getElementById("splashBrandSection");
    if (brandSec) {
        brandSec.style.display = "none";
    } else {
        const track = document.getElementById("splashProgressTrack") || document.querySelector(".splash-progress-track");
        const status = document.getElementById("splashStatusText");
        const title = document.getElementById("splashBrandTitle") || document.querySelector(".splash-brand-title");
        const sub = document.getElementById("splashSubtitle") || document.querySelector(".splash-subtitle");
        if (track) track.style.display = "none";
        if (status) status.style.display = "none";
        if (title) title.style.display = "none";
        if (sub) sub.style.display = "none";
    }

    // 2. CUMA ADA TULISAN SWIPE ATAS DAN LOGO DI PUTER2
    const prompt = document.getElementById("splashSwipePrompt");
    if (prompt) {
        prompt.style.display = "flex";
        requestAnimationFrame(() => {
            prompt.classList.add("visible");
        });
    }

    const stage = document.querySelector(".splash-saturn-stage");
    if (stage) {
        stage.style.marginBottom = "0px";
    }
}

function setupSplashSwipeUp() {
    onSplashLoadingComplete();
}

function initGlobalSplashGestures() {
    const splash = document.getElementById("splashScreen");
    if (!splash || splash._gesturesInitialized) return;
    splash._gesturesInitialized = true;

    let startY = 0;
    let startX = 0;
    let startTime = 0;
    let isTracking = false;

    function handleStart(clientY, clientX) {
        // WAKTU LOADING GAK BISA DI-SWIPE!
        if (!isSwipeReady || isSplashSwiped) return;
        startY = clientY;
        startX = clientX;
        startTime = Date.now();
        isTracking = true;
    }

    function handleMove(clientY, clientX) {
        if (!isSwipeReady || !isTracking || isSplashSwiped) return;
        const deltaY = startY - clientY;
        const deltaX = Math.abs(startX - clientX);
        // Swiped up 20px
        if (deltaY > 20 && deltaY > deltaX * 0.4) {
            isTracking = false;
            transitionToLogin();
        }
    }

    function handleEnd(clientY, clientX) {
        if (!isSwipeReady || !isTracking || isSplashSwiped) return;
        isTracking = false;
        const deltaY = startY - clientY;
        const elapsed = Date.now() - startTime;

        // Quick flick up:
        if (deltaY > 15) {
            transitionToLogin();
            return;
        }

        // Tap/click anywhere on splash:
        if (Math.abs(deltaY) < 15 && elapsed < 800) {
            transitionToLogin();
        }
    }

    const targets = [splash, window, document];
    targets.forEach(t => {
        t.addEventListener("touchstart", (e) => {
            if (e.touches && e.touches[0]) {
                handleStart(e.touches[0].clientY, e.touches[0].clientX);
            }
        }, { passive: true });

        t.addEventListener("touchmove", (e) => {
            if (e.touches && e.touches[0]) {
                handleMove(e.touches[0].clientY, e.touches[0].clientX);
            }
        }, { passive: true });

        t.addEventListener("touchend", (e) => {
            if (e.changedTouches && e.changedTouches[0]) {
                handleEnd(e.changedTouches[0].clientY, e.changedTouches[0].clientX);
            }
        }, { passive: true });

        t.addEventListener("pointerdown", (e) => {
            handleStart(e.clientY, e.clientX);
        });
        t.addEventListener("pointermove", (e) => {
            handleMove(e.clientY, e.clientX);
        });
        t.addEventListener("pointerup", (e) => {
            handleEnd(e.clientY, e.clientX);
        });
    });

    // Direct click handler on splash screen
    splash.addEventListener("click", () => {
        if (!isSwipeReady || isSplashSwiped) return;
        transitionToLogin();
    });

    const prompt = document.getElementById("splashSwipePrompt");
    if (prompt) {
        prompt.addEventListener("click", (e) => {
            e.stopPropagation();
            if (!isSwipeReady || isSplashSwiped) return;
            transitionToLogin();
        });
    }

    // Window scroll wheel (desktop)
    window.addEventListener("wheel", (e) => {
        if (!isSwipeReady || isSplashSwiped) return;
        if (e.deltaY > 10) {
            transitionToLogin();
        }
    }, { passive: true });

    // Keyboard keys (Enter / Space / ArrowUp)
    window.addEventListener("keydown", (e) => {
        if (!isSwipeReady || isSplashSwiped) return;
        if (e.key === "Enter" || e.key === " " || e.key === "ArrowUp") {
            transitionToLogin();
        }
    });
}

function transitionToLogin() {
    if (!isSwipeReady || isSplashSwiped) return;
    isSplashSwiped = true;

    const splash = document.getElementById("splashScreen");
    if (splash) {
        splash.classList.add("splash-slide-up");
        splash.style.pointerEvents = "none";
    }

    try { playBgm(); } catch(e) {}

    const session = verifiedActiveSession || getCookie("user_session_pm") || getCookie("user_session") || "";
    if (session) {
        // SUDAH LOGIN -> LANGSUNG TAMPILKAN BERANDA MEMBER INSTAN!
        showScreen("appContainer");
        try { renderShowcaseBubbles(); } catch(e) {}
        loadSubscriptionsAndEnter(session).catch(err => console.warn("Background sub load error:", err));
        startLiveStreamsScanner();
    } else {
        // BELUM LOGIN -> LANGSUNG TAMPILKAN HALAMAN LOGIN INSTAN!
        showScreen("loginScreen");
        const floatingLayer = document.getElementById("loginFloatingBackdrop");
        if (floatingLayer) floatingLayer.style.display = "block";
    }

    ensureNotificationPermission();

    // Hapus splashScreen dari viewport setelah animasi slide up selesai
    setTimeout(() => {
        if (splash) {
            splash.style.display = "none";
            splash.classList.remove("screen-visible");
            splash.classList.add("screen-hidden");
        }
    }, 450);
}

// Proactive Notification Permission Request
function ensureNotificationPermission() {
    if ("Notification" in window && Notification.permission === "default") {
        Notification.requestPermission().then(perm => {
            if (perm === "granted") {
                localStorage.setItem("cpm_notif_enabled", "true");
                updateNotifButtonUI();
                showToast("🔔 Notifikasi aktif! Kamu akan menerima kabar saat member live & update PM.");
            }
        }).catch(() => {});
    }
}

// Universal Notification Dispatcher (Android Native Bridge + Web Notification)
function sendAppNotification(title, body, tag = "cpm-notif", targetAction = "") {
    // 1. Android Native Notification via AndroidBridge
    if (window.AndroidBridge && typeof window.AndroidBridge.showNativeNotification === 'function') {
        try {
            window.AndroidBridge.showNativeNotification(title, body);
        } catch(e) {
            console.warn("Native notification error:", e);
        }
    }

    // 2. Web Notification API (PWA / Browser)
    if ("Notification" in window && Notification.permission === "granted" && localStorage.getItem("cpm_notif_enabled") !== "false") {
        try {
            const notif = new Notification(title, {
                body: body,
                icon: "logo.png",
                badge: "icon-192.png",
                tag: tag,
                renotify: true,
                vibrate: [250, 100, 250]
            });
            notif.onclick = function() {
                window.focus();
                if (targetAction === "stream") {
                    openStreamingModal();
                }
                this.close();
            };
        } catch(e) {
            console.warn("Web Notification error:", e);
        }
    }

    // 3. App Toast
    showToast(`${title} — ${body}`);
}


// ═════════════════════════════════════════════════════════════════
// STREAMING HUB & REALTIME LIVE ENGINE (IDN LIVE + SHOWROOM)
// ═════════════════════════════════════════════════════════════════
// const STREAMING_BACKEND_URL hoisted at top
// activeLiveMembersMap hoisted at top
// liveScannerTimer hoisted at top
// notifiedLiveKeys hoisted at top
// activeMirrorMember hoisted at top
let currentHlsInstance = null;
let currentStreamingMember = null;
let allReplaysData = [];
let liveChatPollTimer = null;
let isFetchingLiveChats = false;


// =======================================================
// HIGH-SPEED CORS-PROXY LOADER ENGINE FOR AMAZON IVS & SHOWROOM
// =======================================================
const CORS_PROXIES = [
    "https://cors.luckydesigner.workers.dev/?",
    "https://cors-prod.spotifie.workers.dev/?",
    "https://lingering-poetry-44bc.seniorious.workers.dev/?",
    "https://jolly-silence-2d9d.mundi-xu.workers.dev/?",
    "https://cors-anywhere.deqing.workers.dev/?",
    "https://bread.bid-multipliers.workers.dev/?",
    "https://cors.bsmijatim.workers.dev/?",
    "https://zy01.pearlchocolate.workers.dev/?"
];

function createProxyLoader(proxyUrls) {
    if (!window.Hls || !window.Hls.DefaultConfig) return null;
    const BaseLoader = window.Hls.DefaultConfig.loader;
    const proxies = Array.isArray(proxyUrls) ? proxyUrls.filter(Boolean) : [proxyUrls].filter(Boolean);

    return class ProxyLoader extends BaseLoader {
        constructor(config) {
            super(config);
            this.config = config;
            this.activeLoader = null;
            this.activeProxyIndex = 0;
            this.context = null;
            this.callbacks = null;
            this.loaderConfig = null;
        }

        load(context, config, callbacks) {
            this.context = context;
            this.loaderConfig = config;
            this.callbacks = callbacks;
            this.activeProxyIndex = 0;
            this.loadWithProxy(this.activeProxyIndex);
        }

        loadWithProxy(proxyIndex) {
            const proxyUrl = proxies[proxyIndex];
            if (!proxyUrl) {
                if (this.callbacks && this.callbacks.onError) {
                    this.callbacks.onError({ code: 0, text: "All proxies failed" }, this.context, null);
                }
                return;
            }

            this.activeProxyIndex = proxyIndex;
            this.activeLoader = new BaseLoader(this.config);

            const targetUrl = this.context.url;
            let finalUrl = targetUrl;
            if (!targetUrl.includes("workers.dev") && (targetUrl.includes("live-video.net") || targetUrl.includes("showroom"))) {
                finalUrl = `${proxyUrl}${encodeURIComponent(targetUrl)}`;
            }

            const nextContext = Object.assign({}, this.context, { url: finalUrl });

            const wrappedCallbacks = {
                onSuccess: (response, stats, context, networkDetails) => {
                    if (this.callbacks && this.callbacks.onSuccess) {
                        this.callbacks.onSuccess(response, stats, this.context, networkDetails);
                    }
                },
                onError: (error, context, networkDetails) => {
                    if (proxyIndex < proxies.length - 1) {
                        if (this.activeLoader && this.activeLoader.destroy) this.activeLoader.destroy();
                        this.loadWithProxy(proxyIndex + 1);
                        return;
                    }
                    if (this.callbacks && this.callbacks.onError) {
                        this.callbacks.onError(error, this.context, networkDetails);
                    }
                },
                onTimeout: (stats, context, networkDetails) => {
                    if (proxyIndex < proxies.length - 1) {
                        if (this.activeLoader && this.activeLoader.destroy) this.activeLoader.destroy();
                        this.loadWithProxy(proxyIndex + 1);
                        return;
                    }
                    if (this.callbacks && this.callbacks.onTimeout) {
                        this.callbacks.onTimeout(stats, this.context, networkDetails);
                    }
                }
            };

            this.activeLoader.load(nextContext, this.loaderConfig, wrappedCallbacks);
        }

        destroy() {
            if (this.activeLoader && this.activeLoader.destroy) this.activeLoader.destroy();
            super.destroy();
        }

        abort() {
            if (this.activeLoader && this.activeLoader.abort) this.activeLoader.abort();
            super.abort();
        }
    };
}

function isStreamingModalOpen() {
    const modal = document.getElementById("streamingModal");
    return !!(modal && modal.style.display !== "none" && modal.classList.contains("active"));
}

window._bgmPausedForLive = false;

function pauseBgmForLive() {
    const bgm = getBgmElement();
    if (bgm && !bgm.paused) {
        window._bgmPausedForLive = true;
        bgm.pause();
        updateBgmWidgetUI(false);
    }
}

function restoreBgmAfterLive() {
    if (window._bgmPausedForLive) {
        window._bgmPausedForLive = false;
        const bgm = getBgmElement();
        if (bgm && !isBgmMuted && localStorage.getItem("cpm_bgm_enabled") !== "false") {
            bgm.play().then(() => {
                updateBgmWidgetUI(true);
            }).catch(() => {});
        }
    }
}

function toggleMuteLive() {
    const video = document.getElementById("mirrorStreamVideo");
    const btn = document.getElementById("unmuteLiveBtn");
    const btnText = document.getElementById("unmuteBtnText");
    if (!video) return;
    video.muted = !video.muted;
    if (video.muted) {
        if (btn) btn.style.display = "flex";
        if (btnText) btnText.innerText = "Nyalakan Suara";
    } else {
        if (btn) btn.style.display = "none";
        pauseBgmForLive();
    }
}

// 88 MEMBER ROOMS (ALL ACTIVE + GEN 13/14 ONLINE & OFFLINE)
const ALL_MEMBER_ROOMS = [{"name": "Abigail Rachel (Aralie)", "roomId": "0", "avatar": "skin/ABIGAIL_RACHEL_MYTH.jpg", "idnSlug": "jkt48_abigail", "platform": "IDN Live", "roomKey": "JKT48_AbigailRachel", "isLive": false}, {"name": "Adeline Wijaya (Delynn)", "roomId": "0", "avatar": "skin/ADELINE_WIJAYA_MYTH.jpg", "idnSlug": "jkt48_adeline", "platform": "IDN Live", "roomKey": "JKT48_AdelineWijaya", "isLive": false}, {"name": "Adhisty Zara", "roomId": "0", "avatar": "skin/ADHISTY_ZARA_MYTH.jpg", "idnSlug": "jkt48_adhisty", "platform": "IDN Live", "roomKey": "JKT48_AdhistyZara", "isLive": false}, {"name": "Adzana Ashel", "roomId": "0", "avatar": "skin/ADZANA_ASHEL_MYTH.jpg", "idnSlug": "jkt48_adzana", "platform": "IDN Live", "roomKey": "JKT48_AdzanaAshel", "isLive": false}, {"name": "Afera Thalia (Gen 13)", "roomId": "0", "avatar": "skin/AFERA_THALIA_UNCOMMON.jpg", "idnSlug": "jkt48_afera", "platform": "IDN Live", "roomKey": "JKT48_AferaThalia", "isLive": false}, {"name": "Alya Amanda", "roomId": "0", "avatar": "skin/ALYA_AMANDA_MYTH.jpg", "idnSlug": "jkt48_alya", "platform": "IDN Live", "roomKey": "JKT48_AlyaAmanda", "isLive": false}, {"name": "Amanda Sukma", "roomId": "0", "avatar": "skin/AMANDA_SUKMA_MYTH.jpg", "idnSlug": "jkt48_amanda", "platform": "IDN Live", "roomKey": "JKT48_AmandaSukma", "isLive": false}, {"name": "Angelina Christy", "roomId": "0", "avatar": "skin/ANGELINA_CHRISTY_MYTH.jpg", "idnSlug": "jkt48_angelina", "platform": "IDN Live", "roomKey": "JKT48_AngelinaChristy", "isLive": false}, {"name": "Anindya Ramadhani", "roomId": "0", "avatar": "skin/ANINDYA_RAMADHANI_MYTH.jpg", "idnSlug": "jkt48_anindya", "platform": "IDN Live", "roomKey": "JKT48_AnindyaRamadhani", "isLive": false}, {"name": "Zahra Nur (Ara)", "roomId": "0", "avatar": "skin/ARA_MYTH.jpg", "idnSlug": "jkt48_ara", "platform": "IDN Live", "roomKey": "JKT48_Ara", "isLive": false}, {"name": "Astrella Virgiananda (Gen 13)", "roomId": "0", "avatar": "skin/ASTRELLA_VIRGIANANDA_UNCOMMON.jpg", "idnSlug": "jkt48_astrella", "platform": "IDN Live", "roomKey": "JKT48_AstrellaVirgiananda", "isLive": false}, {"name": "Aulia Riza (Gen 13)", "roomId": "0", "avatar": "skin/AULIA_RIZA_UNCOMMON.jpg", "idnSlug": "jkt48_aulia", "platform": "IDN Live", "roomKey": "JKT48_AuliaRiza", "isLive": false}, {"name": "Aurel Mayori (Yori)", "roomId": "0", "avatar": "skin/AUREL_MAYORI_MYTH.jpg", "idnSlug": "jkt48_aurel", "platform": "IDN Live", "roomKey": "JKT48_AurelMayori", "isLive": false}, {"name": "Aurellia (Lia)", "roomId": "0", "avatar": "skin/AURELLIA_LIA_MYTH.jpg", "idnSlug": "jkt48_aurellia", "platform": "IDN Live", "roomKey": "JKT48_AurelliaLia", "isLive": false}, {"name": "Aurhel Alana (Lana)", "roomId": "0", "avatar": "skin/AURHEL_ALANA_MYTH.jpg", "idnSlug": "jkt48_aurhel", "platform": "IDN Live", "roomKey": "JKT48_AurhelAlana", "isLive": false}, {"name": "Ayana Shahab", "roomId": "0", "avatar": "skin/AYANA_SHAHAB_MYTH.jpg", "idnSlug": "jkt48_ayana", "platform": "IDN Live", "roomKey": "JKT48_AyanaShahab", "isLive": false}, {"name": "Azizi Asadel (Zee)", "roomId": "0", "avatar": "skin/AZIZI_ASSADEL_MYTH.jpg", "idnSlug": "jkt48_azizi", "platform": "IDN Live", "roomKey": "JKT48_AziziAssadel", "isLive": false}, {"name": "Bong Aprilli (Gen 13)", "roomId": "0", "avatar": "skin/BONG_APRILLI_UNCOMMON.jpg", "idnSlug": "jkt48_bong", "platform": "IDN Live", "roomKey": "JKT48_BongAprilli", "isLive": false}, {"name": "Carissa Dini (Gen 13)", "roomId": "0", "avatar": "skin/CARISSA_DINI_UNCOMMON.jpg", "idnSlug": "jkt48_carissa", "platform": "IDN Live", "roomKey": "JKT48_CarissaDini", "isLive": false}, {"name": "Catherina Vallencia (Erine)", "roomId": "0", "avatar": "skin/CATHERINA_VALLENCIA_MYTH.jpg", "idnSlug": "jkt48_catherina", "platform": "IDN Live", "roomKey": "JKT48_CatherinaVallencia", "isLive": false}, {"name": "Cathleen Nixie (Cathy)", "roomId": "0", "avatar": "skin/CATHLEEN_NIXIE_MYTH.jpg", "idnSlug": "jkt48_cathleen", "platform": "IDN Live", "roomKey": "JKT48_CathleenNixie", "isLive": false}, {"name": "Celline Thefani (Elin)", "roomId": "0", "avatar": "skin/CELLINE_THEFANI_MYTH.jpg", "idnSlug": "jkt48_celline", "platform": "IDN Live", "roomKey": "JKT48_CellineThefani", "isLive": false}, {"name": "Chelsea Devina", "roomId": "0", "avatar": "skin/CHELSEA_DEVINA_MYTH.jpg", "idnSlug": "jkt48_chelsea", "platform": "IDN Live", "roomKey": "JKT48_ChelseaDevina", "isLive": false}, {"name": "Christabella Bonita (Gen 13)", "roomId": "0", "avatar": "skin/CHRISTABELLA_BONITA_UNCOMMON.jpg", "idnSlug": "jkt48_christabella", "platform": "IDN Live", "roomKey": "JKT48_ChristabellaBonita", "isLive": false}, {"name": "Cindy Yuvia (Yupi)", "roomId": "0", "avatar": "skin/CINDY_YUVIA_MYTH.jpg", "idnSlug": "jkt48_cindy", "platform": "IDN Live", "roomKey": "JKT48_CindyYuvia", "isLive": false}, {"name": "Cornelia Vanisa (Oniel)", "roomId": "0", "avatar": "skin/CORNELIA_VANISA_MYTH.jpg", "idnSlug": "jkt48_cornelia", "platform": "IDN Live", "roomKey": "JKT48_CorneliaVanisa", "isLive": false}, {"name": "Cynthia Yaputera", "roomId": "0", "avatar": "skin/CYNTHIA_YAPUTERA_MYTH.jpg", "idnSlug": "jkt48_cynthia", "platform": "IDN Live", "roomKey": "JKT48_CynthiaYaputera", "isLive": false}, {"name": "Dena Natalia (Danella)", "roomId": "0", "avatar": "skin/DENA_NATALIA_MYTH.jpg", "idnSlug": "jkt48_dena", "platform": "IDN Live", "roomKey": "JKT48_DenaNatalia", "isLive": false}, {"name": "Desy Natalia (Daisy)", "roomId": "0", "avatar": "skin/DESY_NATALIA_MYTH.jpg", "idnSlug": "jkt48_desy", "platform": "IDN Live", "roomKey": "JKT48_DesyNatalia", "isLive": false}, {"name": "Fahira Putri (Gen 13)", "roomId": "0", "avatar": "skin/FAHIRA_PUTRI_UNCOMMON.jpg", "idnSlug": "jkt48_fahira", "platform": "IDN Live", "roomKey": "JKT48_FahiraPutri", "isLive": false}, {"name": "Fatimah Azzahra (Gen 13)", "roomId": "0", "avatar": "skin/FATIMAH_AZZAHRA_UNCOMMON.jpg", "idnSlug": "jkt48_fatimah", "platform": "IDN Live", "roomKey": "JKT48_FatimahAzzahra", "isLive": false}, {"name": "Febriola Sinambela (Olla)", "roomId": "0", "avatar": "skin/FEBRIOLA_SINAMBELLA_MYTH.jpg", "idnSlug": "jkt48_febriola", "platform": "IDN Live", "roomKey": "JKT48_FebriolaSinambella", "isLive": false}, {"name": "Feni Fitriyanti", "roomId": "0", "avatar": "skin/FENI_FITRIYANTI_MYTH.jpg", "idnSlug": "jkt48_feni", "platform": "IDN Live", "roomKey": "JKT48_FeniFitriyanti", "isLive": false}, {"name": "Fiony Alveria", "roomId": "0", "avatar": "skin/FIONY_ALVERIA_MYTH.jpg", "idnSlug": "jkt48_fiony", "platform": "IDN Live", "roomKey": "JKT48_FionyAlveria", "isLive": false}, {"name": "Flora Shafiq", "roomId": "0", "avatar": "skin/FLORA_SHAFIQ_MYTH.jpg", "idnSlug": "jkt48_flora", "platform": "IDN Live", "roomKey": "JKT48_FloraShafiq", "isLive": false}, {"name": "Freya Jayawardana", "roomId": "0", "avatar": "skin/FREYA_JAYAWARDANA_MYTH.jpg", "idnSlug": "jkt48_freya", "platform": "IDN Live", "roomKey": "JKT48_FreyaJayawardana", "isLive": false}, {"name": "Frieska Anastasia", "roomId": "0", "avatar": "skin/FRIESKA_MYTH.jpg", "idnSlug": "jkt48_frieska", "platform": "IDN Live", "roomKey": "JKT48_Frieska", "isLive": false}, {"name": "Fritzy Rosmerian", "roomId": "0", "avatar": "skin/FRITZY_ROSMERIAN_MYTH.jpg", "idnSlug": "jkt48_fritzy", "platform": "IDN Live", "roomKey": "JKT48_FritzyRosmerian", "isLive": false}, {"name": "Gabriela Abigail (Ella)", "roomId": "0", "avatar": "skin/GABRIELA_ABIGAIL_MYTH.jpg", "idnSlug": "jkt48_gabriela", "platform": "IDN Live", "roomKey": "JKT48_GabrielaAbigail", "isLive": false}, {"name": "Gendis Mayrannisa", "roomId": "0", "avatar": "skin/GENDIS_MAYRANNISA_MYTH.jpg", "idnSlug": "jkt48_gendis", "platform": "IDN Live", "roomKey": "JKT48_GendisMayrannisa", "isLive": false}, {"name": "Gisele", "roomId": "0", "avatar": "skin/GISELE_GEN_10_MYTH.jpg", "idnSlug": "jkt48_gisele", "platform": "IDN Live", "roomKey": "JKT48_GiseleGen10", "isLive": false}, {"name": "Gita Sekar Andarini", "roomId": "0", "avatar": "skin/GITA_SEKAR_MYTH.jpg", "idnSlug": "jkt48_gita", "platform": "IDN Live", "roomKey": "JKT48_GitaSekar", "isLive": false}, {"name": "Grace Octaviani (Gracie)", "roomId": "0", "avatar": "skin/GRACE_OCTAVIANI_MYTH.jpg", "idnSlug": "jkt48_grace", "platform": "IDN Live", "roomKey": "JKT48_GraceOctaviani", "isLive": false}, {"name": "Greesella Adhalia (Greesel)", "roomId": "0", "avatar": "skin/GREESELA_ADHALIA_MYTH.jpg", "idnSlug": "jkt48_greesela", "platform": "IDN Live", "roomKey": "JKT48_GreeselaAdhalia", "isLive": false}, {"name": "Hagia Sopia (Gen 13)", "roomId": "0", "avatar": "skin/HAGIA_SOPIA_UNCOMMON.jpg", "idnSlug": "jkt48_hagia", "platform": "IDN Live", "roomKey": "JKT48_HagiaSopia", "isLive": false}, {"name": "Heida Suyangga (Gen 13)", "roomId": "0", "avatar": "skin/HEIDA_SUYANGGA_UNCOMMON.jpg", "idnSlug": "jkt48_heida", "platform": "IDN Live", "roomKey": "JKT48_HeidaSuyangga", "isLive": false}, {"name": "Helisma Putri (Eli)", "roomId": "0", "avatar": "skin/HELISMA_PUTRI_MYTH.jpg", "idnSlug": "jkt48_helisma", "platform": "IDN Live", "roomKey": "JKT48_HelismaPutri", "isLive": false}, {"name": "Hillary Abigail (Lily)", "roomId": "0", "avatar": "skin/HILLARY_ABIGAIL_MYTH.jpg", "idnSlug": "jkt48_hillary", "platform": "IDN Live", "roomKey": "JKT48_HillaryAbigail", "isLive": false}, {"name": "Humaira Ramadhani (Gen 13)", "roomId": "0", "avatar": "skin/HUMAIRA_RAMADHANI_UNCOMMON.jpg", "idnSlug": "jkt48_humaira", "platform": "IDN Live", "roomKey": "JKT48_HumairaRamadhani", "isLive": false}, {"name": "Indah Cahya", "roomId": "0", "avatar": "skin/INDAH_CAHYA_MYTH.jpg", "idnSlug": "jkt48_indah", "platform": "IDN Live", "roomKey": "JKT48_IndahCahya", "isLive": false}, {"name": "Indira Putri (Indira)", "roomId": "0", "avatar": "skin/INDIRA_PUTRI_MYTH.jpg", "idnSlug": "jkt48_indira", "platform": "IDN Live", "roomKey": "JKT48_IndiraPutri", "isLive": false}, {"name": "Jacqueline Immanuela (Gen 13)", "roomId": "0", "avatar": "skin/JACQUELINE_IMMANUELA_UNCOMMON.jpg", "idnSlug": "jkt48_jacqueline", "platform": "IDN Live", "roomKey": "JKT48_JacquelineImmanuela", "isLive": false}, {"name": "Jazzlyn Trisha (Trisha)", "roomId": "0", "avatar": "skin/JAZZLYN_TRISHA_MYTH.jpg", "idnSlug": "jkt48_jazzlyn", "platform": "IDN Live", "roomKey": "JKT48_JazzlynTrisha", "isLive": false}, {"name": "Jemima Evodie (Gen 13)", "roomId": "0", "avatar": "skin/JEMIMA_EVODIE_UNCOMMON.jpg", "idnSlug": "jkt48_jemima", "platform": "IDN Live", "roomKey": "JKT48_JemimaEvodie", "isLive": false}, {"name": "Jessica Chandra (Jessi)", "roomId": "0", "avatar": "skin/JESSICA_CHANDRA_MYTH.jpg", "idnSlug": "jkt48_jessica", "platform": "IDN Live", "roomKey": "JKT48_JessicaChandra", "isLive": false}, {"name": "Jesslyn Callista", "roomId": "0", "avatar": "skin/JESSLYN_CALLISTA_MYTH.jpg", "idnSlug": "jkt48_jesslyn", "platform": "IDN Live", "roomKey": "JKT48_JesslynCallista", "isLive": false}, {"name": "Jesslyn Elly (Lyn)", "roomId": "0", "avatar": "skin/JESSLYN_ELLY_MYTH.jpg", "idnSlug": "jkt48_jesslyn", "platform": "IDN Live", "roomKey": "JKT48_JesslynElly", "isLive": false}, {"name": "Jinan Safa Safira", "roomId": "0", "avatar": "skin/JINAN_MYTH.jpg", "idnSlug": "jkt48_jinan", "platform": "IDN Live", "roomKey": "JKT48_Jinan", "isLive": false}, {"name": "Kathrina Irene", "roomId": "0", "avatar": "skin/KATHRINA_IRENE_MYTH.jpg", "idnSlug": "jkt48_kathrina", "platform": "IDN Live", "roomKey": "JKT48_KathrinaIrene", "isLive": false}, {"name": "Lulu Salsabila", "roomId": "0", "avatar": "skin/LULU_SALSABILA_MYTH.jpg", "idnSlug": "jkt48_lulu", "platform": "IDN Live", "roomKey": "JKT48_LuluSalsabila", "isLive": false}, {"name": "Maegan Jovanka (Gen 13)", "roomId": "0", "avatar": "skin/MAEGAN_JOVANKA_UNCOMMON.jpg", "idnSlug": "jkt48_maegan", "platform": "IDN Live", "roomKey": "JKT48_MaeganJovanka", "isLive": false}, {"name": "Marsha Lenathea", "roomId": "0", "avatar": "skin/MARSHA_LENATHEA_MYTH.jpg", "idnSlug": "jkt48_marsha", "platform": "IDN Live", "roomKey": "JKT48_MarshaLenathea", "isLive": false}, {"name": "Maxine Faye (Gen 13)", "roomId": "0", "avatar": "skin/MAXINE_FAYE_UNCOMMON.jpg", "idnSlug": "jkt48_maxine", "platform": "IDN Live", "roomKey": "JKT48_MaxineFaye", "isLive": false}, {"name": "Melati Sesilia", "roomId": "0", "avatar": "skin/MELATI_MYTH.jpg", "idnSlug": "jkt48_melati", "platform": "IDN Live", "roomKey": "JKT48_Melati", "isLive": false}, {"name": "Michelle Alexandra (Michie)", "roomId": "0", "avatar": "skin/MICHELLE_ALEXANDRA_MYTH.jpg", "idnSlug": "jkt48_michelle", "platform": "IDN Live", "roomKey": "JKT48_MichelleAlexandra", "isLive": false}, {"name": "Michelle Levia (Levi)", "roomId": "0", "avatar": "skin/MICHELLE_LEVIA_MYTH.jpg", "idnSlug": "jkt48_levi", "platform": "IDN Live", "roomKey": "JKT48_MichelleLevia", "isLive": false}, {"name": "Mikaela Kusjanto (Gen 13)", "roomId": "0", "avatar": "skin/MIKAELA_KUSJANTO_UNCOMMON.jpg", "idnSlug": "jkt48_mikaela", "platform": "IDN Live", "roomKey": "JKT48_MikaelaKusjanto", "isLive": false}, {"name": "Mutiara Azzahra (Muthe)", "roomId": "0", "avatar": "skin/MUTIARA_AZZAHRA_MYTH.jpg", "idnSlug": "jkt48_mutiara", "platform": "IDN Live", "roomKey": "JKT48_MutiaraAzzahra", "isLive": false}, {"name": "Nabila Fitriana (Lala)", "roomId": "0", "avatar": "skin/NABILA_FITRIANA_MYTH.jpg", "idnSlug": "jkt48_nabila", "platform": "IDN Live", "roomKey": "JKT48_NabilaFitriana", "isLive": false}, {"name": "Nabilah Ratna Ayu", "roomId": "0", "avatar": "skin/NABILAH_GEN_1_MYTH.jpg", "idnSlug": "jkt48_nabilah", "platform": "IDN Live", "roomKey": "JKT48_NabilahGen1", "isLive": false}, {"name": "Nayla Suji", "roomId": "0", "avatar": "skin/NAYLA_SUJI_MYTH.jpg", "idnSlug": "jkt48_nayla", "platform": "IDN Live", "roomKey": "JKT48_NaylaSuji", "isLive": false}, {"name": "Nina Tutachia (Nachia)", "roomId": "0", "avatar": "skin/NINA_TUTACHIA_MYTH.jpg", "idnSlug": "jkt48_nina", "platform": "IDN Live", "roomKey": "JKT48_NinaTutachia", "isLive": false}, {"name": "Nur Intan (Gen 13)", "roomId": "0", "avatar": "skin/NUR_INTAN_UNCOMMON.jpg", "idnSlug": "jkt48_nur", "platform": "IDN Live", "roomKey": "JKT48_NurIntan", "isLive": false}, {"name": "Oline Manuel", "roomId": "0", "avatar": "skin/OLINE_MANUEL_MYTH.jpg", "idnSlug": "jkt48_oline", "platform": "IDN Live", "roomKey": "JKT48_OlineManuel", "isLive": false}, {"name": "Putri Jazyta (Gen 13)", "roomId": "0", "avatar": "skin/PUTRI_JAZYTA_UNCOMMON.jpg", "idnSlug": "jkt48_putri", "platform": "IDN Live", "roomKey": "JKT48_PutriJazyta", "isLive": false}, {"name": "Raisha Syifa", "roomId": "0", "avatar": "skin/RAISHA_SYIFA_MYTH.jpg", "idnSlug": "jkt48_raisha", "platform": "IDN Live", "roomKey": "JKT48_RaishaSyifa", "isLive": false}, {"name": "Ralyne Van (Gen 13)", "roomId": "0", "avatar": "skin/RALYNE_VAN_UNCOMMON.jpg", "idnSlug": "jkt48_ralyne", "platform": "IDN Live", "roomKey": "JKT48_RalyneVan", "isLive": false}, {"name": "Reva Fidela (Adel)", "roomId": "0", "avatar": "skin/REVA_FIDELA_MYTH.jpg", "idnSlug": "jkt48_reva", "platform": "IDN Live", "roomKey": "JKT48_RevaFidela", "isLive": false}, {"name": "Ribka Budiman", "roomId": "0", "avatar": "skin/RIBKA_BUDIMAN_MYTH.jpg", "idnSlug": "jkt48_ribka", "platform": "IDN Live", "roomKey": "JKT48_RibkaBudiman", "isLive": false}, {"name": "Shabilqis Naila (Nala)", "roomId": "0", "avatar": "skin/SHABILQIS_NAILA_MYTH.jpg", "idnSlug": "jkt48_shabilqis", "platform": "IDN Live", "roomKey": "JKT48_ShabilqisNaila", "isLive": false}, {"name": "Shani Indira", "roomId": "0", "avatar": "skin/SHANI_INDIRA_MYTH.jpg", "idnSlug": "jkt48_shani", "platform": "IDN Live", "roomKey": "JKT48_ShaniIndira", "isLive": false}, {"name": "Shania Gracia", "roomId": "0", "avatar": "skin/SHANIA_GRACIA_MYTH.jpg", "idnSlug": "jkt48_shania", "platform": "IDN Live", "roomKey": "JKT48_ShaniaGracia", "isLive": false}, {"name": "Shania Junianatha", "roomId": "0", "avatar": "skin/SHANJU_MYTH.jpg", "idnSlug": "jkt48_shanju", "platform": "IDN Live", "roomKey": "JKT48_Shanju", "isLive": false}, {"name": "Sisca Saras", "roomId": "0", "avatar": "skin/SISCA_SARAS_MYTH.jpg", "idnSlug": "jkt48_sisca", "platform": "IDN Live", "roomKey": "JKT48_SiscaSaras", "isLive": false}, {"name": "Sona Kalyana (Gen 13)", "roomId": "0", "avatar": "skin/SONA_KALYANA_UNCOMMON.jpg", "idnSlug": "jkt48_sona", "platform": "IDN Live", "roomKey": "JKT48_SonaKalyana", "isLive": false}, {"name": "Tan Zhi Hui Celine", "roomId": "0", "avatar": "skin/TAN_ZHI_HUI_CELINE_MYTH.jpg", "idnSlug": "jkt48_tan", "platform": "IDN Live", "roomKey": "JKT48_TanZhiHuiCeline", "isLive": false}, {"name": "Victoria Kimberly (Kimmy)", "roomId": "0", "avatar": "skin/VICTORIA_KIMBERLY_MYTH.jpg", "idnSlug": "jkt48_victoria", "platform": "IDN Live", "roomKey": "JKT48_VictoriaKimberly", "isLive": false}, {"name": "Yesica Tamara (Chika)", "roomId": "0", "avatar": "skin/YESICA_TAMARA_MYTH.jpg", "idnSlug": "jkt48_yesica", "platform": "IDN Live", "roomKey": "JKT48_YesicaTamara", "isLive": false}];

function isMemberCurrentlyLive(memberId, memberName) {
    try {
        if (!ALL_MEMBER_ROOMS || !Array.isArray(ALL_MEMBER_ROOMS)) return false;
        const idKey = (memberId || "").toLowerCase().trim().replace(/^pm\s*/i, '');
        const nameKey = (memberName || "").toLowerCase().trim();

        return ALL_MEMBER_ROOMS.some(m => {
            if (!m.isLive) return false;
            const mName = (m.name || "").toLowerCase();
            const mKey = (m.roomKey || "").toLowerCase();
            const mSlug = (m.idnSlug || "").toLowerCase();
            if (idKey && (mKey === idKey || mSlug === idKey || mKey.includes(idKey) || idKey.includes(mKey))) return true;
            if (nameKey && (mName === nameKey || mName.includes(nameKey) || nameKey.includes(mName))) return true;
            return false;
        });
    } catch (e) {
        return false;
    }
}

function handleBubbleClick(memberId) {
    const mem = (typeof MEMBER_PM_LIST !== "undefined") ? MEMBER_PM_LIST.find(m => m.id === memberId) : null;
    if (mem && isMemberCurrentlyLive(mem.id, mem.name)) {
        selectMember(memberId);
        showToast(`🔴 ${mem.name} sedang LIVE! Buka Live Stream JKT48.`);
    } else {
        selectMember(memberId);
    }
}

async function startLiveStreamsScanner() {
    if (liveScannerTimer) clearInterval(liveScannerTimer);
    scanActiveLiveStreams();
    liveScannerTimer = setInterval(scanActiveLiveStreams, 25000);
}

async function scanActiveLiveStreams() {
    try {
        const res = await fetch(`${STREAMING_BACKEND_URL}/api/live/onlives`, { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        const rooms = data.rooms || [];
        
        const backendMap = new Map();
        const newlyOnAir = [];

        rooms.forEach(r => {
            if (r.roomKey) backendMap.set(r.roomKey.toLowerCase(), r);
            if (r.name) backendMap.set(r.name.toLowerCase(), r);
            if (r.idnSlug) backendMap.set(r.idnSlug.toLowerCase(), r);
        });

        // 1. Sync ALL_MEMBER_ROOMS strictly by key, name, or idnSlug
        ALL_MEMBER_ROOMS.forEach(m => {
            let r = null;
            if (m.roomKey && backendMap.has(m.roomKey.toLowerCase())) {
                r = backendMap.get(m.roomKey.toLowerCase());
            } else if (m.name && backendMap.has(m.name.toLowerCase())) {
                r = backendMap.get(m.name.toLowerCase());
            } else if (m.idnSlug && backendMap.has(m.idnSlug.toLowerCase())) {
                r = backendMap.get(m.idnSlug.toLowerCase());
            }

            if (r) {
                m.isLive = !!r.isLive;
                m.stream_url = r.stream_url || r.streamUrl || null;
                m.streamUrl = m.stream_url;
                if (r.title) m.liveTitle = r.title;
                if (r.platform) m.platform = r.platform;

                if (m.isLive) {
                    const notifKey = m.roomKey || m.name;
                    if (!notifiedLiveKeys.has(notifKey)) {
                        notifiedLiveKeys.add(notifKey);
                        newlyOnAir.push(m);
                    }
                }
            } else {
                m.isLive = false;
            }
        });

        // 2. Add dynamically discovered live streams (strict JKT48 only)
        rooms.forEach(r => {
            if (r.isLive) {
                const rName = (r.name || "").toLowerCase();
                const rKey = (r.roomKey || "").toLowerCase();
                const rSlug = (r.idnSlug || "").toLowerCase();

                const isBlocked = rName.includes("pamela") || rName.includes("citra") || rName.includes("akemi") || rKey.includes("ake-") || rSlug.includes("pamela") || rSlug.includes("citra");
                const isJkt = rName.includes("jkt48") || rKey.includes("jkt48") || rSlug.startsWith("jkt48_") || rKey.startsWith("sr_");

                if (isJkt && !isBlocked) {
                    const existing = ALL_MEMBER_ROOMS.find(m => m.roomKey === r.roomKey || m.name === r.name);
                    if (!existing) {
                        const newRoom = {
                            name: r.name || "Live Member",
                            roomId: r.roomId || "0",
                            avatar: r.image_url || r.avatar || "logo.png",
                            idnSlug: r.idnSlug || r.roomKey || "",
                            platform: r.platform || "IDN Live",
                            roomKey: r.roomKey || r.name,
                            isLive: true,
                            stream_url: r.stream_url || r.streamUrl || "",
                            streamUrl: r.stream_url || r.streamUrl || "",
                            liveTitle: r.title || `Live ${r.name}`
                        };
                        ALL_MEMBER_ROOMS.unshift(newRoom);
                    } else {
                        existing.isLive = true;
                        existing.stream_url = r.stream_url || r.streamUrl || existing.stream_url;
                        existing.streamUrl = existing.stream_url;
                        if (r.title) existing.liveTitle = r.title;
                    }
                }
            }
        });

        // 3. Update activeLiveMembersMap
        const newMap = {};
        ALL_MEMBER_ROOMS.forEach(m => {
            if (m.isLive) {
                if (m.roomKey) newMap[m.roomKey.toLowerCase()] = m;
                if (m.name) newMap[m.name.toLowerCase()] = m;
                if (m.idnSlug) newMap[m.idnSlug.toLowerCase()] = m;
            }
        });
        window.activeLiveMembersMap = newMap;
        activeLiveMembersMap = newMap;

        // 4. Auto-select first genuinely live member if current member is offline or null
        const liveMembers = ALL_MEMBER_ROOMS.filter(m => m.isLive && (m.stream_url || m.streamUrl));
        if (liveMembers.length > 0) {
            const isCurrentLive = activeMirrorMember && activeMirrorMember.isLive && (activeMirrorMember.stream_url || activeMirrorMember.streamUrl);
            if (!isCurrentLive) {
                if (isStreamingModalOpen()) {
                    switchMirrorMember(liveMembers[0], true);
                } else {
                    activeMirrorMember = liveMembers[0];
                    currentStreamingMember = liveMembers[0];
                }
            }
        }

        // 5. Update UI
        renderOnAirRooms();
        refreshLiveIndicatorsOnBubbles();

        // 6. Notify user
        newlyOnAir.forEach(m => {
            sendAppNotification(
                `🔴 ${m.name} Sedang LIVE!`,
                `${m.name} sedang siaran langsung di ${m.platform || "IDN Live"}! Sentuh untuk menonton sekarang.`,
                `live-${m.name}`,
                "stream"
            );
        });
    } catch(e) {
        console.warn("scanActiveLiveStreams note:", e);
    }
}

async function fetchRealtimeLiveRooms() {
    await scanActiveLiveStreams();
}

function refreshLiveIndicatorsOnBubbles() {
    const allBubbles = document.querySelectorAll(".winged-bubble-item");
    allBubbles.forEach(b => {
        const name = (b.getAttribute("data-name") || "").toLowerCase();
        const id = (b.getAttribute("data-id") || "").toLowerCase();
        const isLive = isMemberCurrentlyLive(id, name);

        const orb = b.querySelector(".bubble-orb");
        let liveBeacon = b.querySelector(".bubble-live-beacon");

        if (isLive) {
            b.classList.add("is-member-live");
            if (!liveBeacon && orb) {
                const beacon = document.createElement("span");
                beacon.className = "bubble-live-beacon";
                beacon.innerText = "🔴 LIVE";
                orb.appendChild(beacon);
            }
        } else {
            b.classList.remove("is-member-live");
            if (liveBeacon) liveBeacon.remove();
        }
    });
}

// ==============================================================
// STREAMING MODAL & ROOM SWITCHER (ALL 88 MEMBERS ONLINE & OFFLINE)
// ==============================================================
function stopLiveStreamPlayback() {
    console.log("[Streaming Hub] Stopping live stream playback...");
    if (streamPlaybackTimeoutTimer) {
        clearTimeout(streamPlaybackTimeoutTimer);
        streamPlaybackTimeoutTimer = null;
    }
    if (typeof liveChatPollTimer !== "undefined" && liveChatPollTimer) {
        clearInterval(liveChatPollTimer);
        liveChatPollTimer = null;
    }
    if (currentHlsInstance) {
        try {
            currentHlsInstance.stopLoad();
            currentHlsInstance.detachMedia();
            currentHlsInstance.destroy();
        } catch(e) {
            console.warn("[Streaming Hub] Error destroying HLS:", e);
        }
        currentHlsInstance = null;
    }
    window.currentHlsInstance = null;

    const video = document.getElementById("mirrorStreamVideo");
    if (video) {
        try {
            video.pause();
            video.removeAttribute("src");
            video.load();
        } catch(e) {}
    }

    const unmuteBtn = document.getElementById("unmuteLiveBtn");
    if (unmuteBtn) unmuteBtn.style.display = "none";

    const loadingOverlay = document.getElementById("streamLoadingOverlay");
    if (loadingOverlay) loadingOverlay.style.display = "none";

    restoreBgmAfterLive();
}

function openStreamingModal() {
    console.log("[Streaming Hub] Opening streaming modal...");
    const modal = document.getElementById("streamingModal");
    if (!modal) {
        console.warn("[Streaming Hub] streamingModal element not found!");
        return;
    }
    modal.style.display = "flex";
    requestAnimationFrame(() => modal.classList.add("active"));
    
    // Switch to mirror tab by default
    switchStreamingTab("mirror");

    // Auto-select and start stream when modal opens
    let target = activeMirrorMember;
    const liveMembers = ALL_MEMBER_ROOMS.filter(m => m.isLive && (m.stream_url || m.streamUrl));
    if ((!target || !target.isLive) && liveMembers.length > 0) {
        target = liveMembers[0];
    }
    if (target) {
        switchMirrorMember(target, true);
    }
    
    // Fetch latest live rooms immediately
    fetchRealtimeLiveRooms();
}

function closeStreamingModal() {
    console.log("[Streaming Hub] Closing streaming modal...");
    const modal = document.getElementById("streamingModal");
    if (modal) {
        modal.classList.remove("active");
        setTimeout(() => { modal.style.display = "none"; }, 300);
    }
    stopLiveStreamPlayback();
}

function switchStreamingTab(tabId) {
    const tabs = ["mirror", "replay", "theater"];
    tabs.forEach(t => {
        const pane = document.getElementById(`streamPane${t.charAt(0).toUpperCase() + t.slice(1)}`);
        const btn = document.getElementById(`btnStreamTab${t.charAt(0).toUpperCase() + t.slice(1)}`);
        if (pane) {
            pane.style.display = (t === tabId ? "block" : "none");
            pane.classList.toggle("active", t === tabId);
        }
        if (btn) btn.classList.toggle("active", t === tabId);
    });

    if (tabId === "mirror") {
        if (activeMirrorMember) {
            playMirrorStream(activeMirrorMember);
            startLiveChatPolling(activeMirrorMember.roomKey || activeMirrorMember.idnSlug || "jkt48_official");
        }
        fetchRealtimeLiveRooms();
    } else {
        stopLiveStreamPlayback();
        if (tabId === "replay") {
            if (typeof allReplaysData !== "undefined" && allReplaysData.length === 0 && typeof initReplaysCatalog === "function") {
                initReplaysCatalog();
            }
        }
    }
}

function renderOnAirRooms() {
    const container = document.getElementById("onAirChipsContainer") || document.getElementById("onAirChipsList");
    if (!container) return;

    const queryInput = document.getElementById("searchMemberRoomInput");
    const query = (queryInput ? queryInput.value : "").trim().toLowerCase();

    const liveMembers = ALL_MEMBER_ROOMS.filter(m => m.isLive);
    const badgeLive = document.getElementById("onAirBadge");
    if (badgeLive) {
        badgeLive.innerText = `🔴 ${liveMembers.length} MEMBER ON-AIR`;
    }
    const badgeTotal = document.getElementById("allRoomsCountBadge");
    if (badgeTotal) {
        badgeTotal.innerText = `✨ ${ALL_MEMBER_ROOMS.length} Kamar Member Siap`;
    }

    // Sort: Live members at the top, offline members below
    const sortedList = [...ALL_MEMBER_ROOMS].sort((a, b) => (b.isLive ? 1 : 0) - (a.isLive ? 1 : 0));
    const filtered = sortedList.filter(m => {
        const n = (m.name || "").toLowerCase();
        const k = (m.roomKey || "").toLowerCase();
        const s = (m.idnSlug || "").toLowerCase();
        return n.includes(query) || k.includes(query) || s.includes(query);
    });

    if (filtered.length === 0) {
        container.innerHTML = `<div style="grid-column: 1 / -1; text-align:center; padding:18px; color:rgba(255,255,255,0.5); font-size:12px;">Tidak ada member dengan nama "${queryInput.value}"</div>`;
        return;
    }

    let html = "";
    filtered.forEach(m => {
        const isActive = activeMirrorMember && activeMirrorMember.name === m.name;
        const av = m.avatar || "logo.png";
        html += `
            <div class="member-chip ${isActive ? 'active' : ''} ${m.isLive ? 'is-live-chip' : ''}" onclick="switchMirrorMemberByName('${m.name.replace(/'/g, "\'")}')">
                <div class="chip-left">
                    <img src="${av}" class="chip-avatar" onerror="this.onerror=null; this.src='logo.png';" alt="${m.name}">
                    <span class="chip-name" title="${m.name}">${m.name}</span>
                </div>
                ${m.isLive ? '<span class="badge-live-pulse">LIVE</span>' : '<span class="chip-off-badge">Off</span>'}
            </div>
        `;
    });

    container.innerHTML = html;

    // Default select first member if none selected (do not auto-play if modal closed)
    if (!activeMirrorMember && filtered.length > 0) {
        switchMirrorMember(filtered[0], false);
    }
}

function switchMirrorMemberByName(name) {
    const mem = ALL_MEMBER_ROOMS.find(m => m.name === name);
    if (mem) switchMirrorMember(mem, true);
}

function switchMirrorMember(memberObj, forcePlay = false) {
    if (!memberObj) return;
    activeMirrorMember = memberObj;
    currentStreamingMember = memberObj;

    // Update active class on chips
    const chips = document.querySelectorAll(".member-chip");
    chips.forEach(c => {
        const nameEl = c.querySelector(".chip-name");
        if (nameEl && nameEl.innerText === memberObj.name) {
            c.classList.add("active");
        } else {
            c.classList.remove("active");
        }
    });

    // Update titles and badges
    const titleEl = document.getElementById("currentMirrorTitle");
    if (titleEl) titleEl.innerText = `📺 Live Mirroring: ${memberObj.name} (JKT48)`;
    
    const subTitle = document.getElementById("liveStatusSubtitle");
    if (subTitle) {
        subTitle.innerText = memberObj.isLive 
            ? `🔴 ${memberObj.name} Sedang On-Air (${memberObj.platform || "IDN Live"}) — Siaran Diputar Langsung` 
            : `⚪ ${memberObj.name} Sedang Offline`;
        subTitle.style.color = memberObj.isLive ? "#00ff88" : "rgba(255,255,255,0.6)";
    }

    const chatBadge = document.getElementById("chatRoomBadge");
    if (chatBadge) chatBadge.innerText = memberObj.name;

    // ONLY PLAY STREAM IF STREAMING MODAL IS OPEN OR forcePlay IS EXPLICITLY REQUESTED!
    if (isStreamingModalOpen() || forcePlay) {
        playMirrorStream(memberObj);
        startLiveChatPolling(memberObj.roomKey || memberObj.idnSlug || "jkt48_official");
    }
}

let streamPlaybackTimeoutTimer = null;

function playMirrorStream(memberObj) {
    const video = document.getElementById("mirrorStreamVideo");
    const offlineOverlay = document.getElementById("streamOfflineOverlay");
    const loadingOverlay = document.getElementById("streamLoadingOverlay");
    const offlineAvatar = document.getElementById("streamOfflineAvatar");
    const offlineName = document.getElementById("streamOfflineName");
    const offlineNote = document.getElementById("streamOfflineNote");
    const unmuteBtn = document.getElementById("unmuteLiveBtn");

    if (streamPlaybackTimeoutTimer) {
        clearTimeout(streamPlaybackTimeoutTimer);
        streamPlaybackTimeoutTimer = null;
    }

    if (offlineAvatar) offlineAvatar.src = memberObj.avatar || "logo.png";
    if (offlineName) offlineName.innerText = memberObj.name || "Member JKT48";
    if (offlineNote) {
        offlineNote.innerText = memberObj.isLive
            ? "Menghubungkan ke siaran live..."
            : "Member sedang tidak siaran live saat ini. Pilih member yang berlabel LIVE pada daftar di bawah.";
    }

    const streamUrl = memberObj.stream_url || memberObj.streamUrl || "";

    if (!memberObj.isLive || !streamUrl) {
        if (offlineOverlay) offlineOverlay.style.display = "flex";
        if (loadingOverlay) loadingOverlay.style.display = "none";
        if (unmuteBtn) unmuteBtn.style.display = "none";
        if (video) {
            video.pause();
            video.removeAttribute("src");
            try { video.load(); } catch(e) {}
        }
        if (currentHlsInstance) {
            try { currentHlsInstance.destroy(); } catch(e) {}
            currentHlsInstance = null;
        }
        restoreBgmAfterLive();
        return;
    }
    pauseBgmForLive();

    if (offlineOverlay) offlineOverlay.style.display = "none";
    if (loadingOverlay) loadingOverlay.style.display = "flex";
    if (unmuteBtn) unmuteBtn.style.display = "flex";

    video.muted = true; // Browser autoplay requirement

    if (currentHlsInstance) {
        try { currentHlsInstance.destroy(); } catch(e) {}
        currentHlsInstance = null;
    }

    const onPlaying = () => {
        if (streamPlaybackTimeoutTimer) clearTimeout(streamPlaybackTimeoutTimer);
        if (loadingOverlay) loadingOverlay.style.display = "none";
    };
    video.onplaying = onPlaying;
    video.oncanplay = onPlaying;

    streamPlaybackTimeoutTimer = setTimeout(() => {
        if (loadingOverlay) loadingOverlay.style.display = "none";
    }, 12000);

    if (window.Hls && Hls.isSupported()) {
        const ProxyLoaderClass = createProxyLoader(CORS_PROXIES);
        const hls = new Hls({
            loader: ProxyLoaderClass,
            enableWorker: true,
            lowLatencyMode: true,
            backBufferLength: 10,
            maxBufferLength: 15,
            maxMaxBufferLength: 30,
            maxBufferSize: 30 * 1000 * 1000,
            liveSyncDurationCount: 4,
            liveMaxLatencyDurationCount: 8,
            manifestLoadingTimeOut: 15000,
            levelLoadingTimeOut: 15000,
            fragLoadingTimeOut: 15000,
            highBufferWatchdogPeriod: 2,
            nudgeMaxRetry: 5
        });
        currentHlsInstance = hls;
        hls.attachMedia(video);
        hls.on(Hls.Events.MEDIA_ATTACHED, function () {
            hls.loadSource(streamUrl);
        });
        hls.on(Hls.Events.MANIFEST_PARSED, function () {
            if (streamPlaybackTimeoutTimer) clearTimeout(streamPlaybackTimeoutTimer);
            if (loadingOverlay) loadingOverlay.style.display = "none";
            video.play().catch(e => console.warn("Autoplay notice:", e));
        });
        hls.on(Hls.Events.FRAG_LOADED, function () {
            if (streamPlaybackTimeoutTimer) clearTimeout(streamPlaybackTimeoutTimer);
            if (loadingOverlay) loadingOverlay.style.display = "none";
        });
        hls.on(Hls.Events.ERROR, function (event, data) {
            if (data.fatal) {
                switch (data.type) {
                    case Hls.ErrorTypes.NETWORK_ERROR:
                        console.warn("[HLS] Network error recovery with proxy fallback...");
                        hls.startLoad();
                        break;
                    case Hls.ErrorTypes.MEDIA_ERROR:
                        console.warn("[HLS] Media error recovery...");
                        hls.recoverMediaError();
                        break;
                    default:
                        console.warn("[HLS] Fatal caught:", data);
                        if (loadingOverlay) loadingOverlay.style.display = "none";
                        if (offlineOverlay) {
                            offlineOverlay.style.display = "flex";
                            if (offlineNote) offlineNote.innerText = "Gagal memuat siaran live. Siaran mungkin baru saja berakhir.";
                        }
                        restoreBgmAfterLive();
                        break;
                }
            }
        });
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        const proxiedUrl = streamUrl.includes("live-video.net")
            ? `https://cors.luckydesigner.workers.dev/?${encodeURIComponent(streamUrl)}`
            : streamUrl;
        video.src = proxiedUrl;
        video.addEventListener("loadedmetadata", () => {
            if (streamPlaybackTimeoutTimer) clearTimeout(streamPlaybackTimeoutTimer);
            if (loadingOverlay) loadingOverlay.style.display = "none";
            video.play().catch(() => {});
        });
    } else {
        video.src = streamUrl;
    }
}

// Live Chat Polling
function startLiveChatPolling(roomKey) {
    if (liveChatPollTimer) clearInterval(liveChatPollTimer);
    fetchLiveRoomChats(roomKey);
    liveChatPollTimer = setInterval(() => fetchLiveRoomChats(roomKey), 3500);
}

async function fetchLiveRoomChats(roomKey) {
    if (isFetchingLiveChats || document.hidden) return;
    isFetchingLiveChats = true;
    try {
        const res = await fetch(`${STREAMING_BACKEND_URL}/api/chat/get?room=${encodeURIComponent(roomKey)}`);
        if (res.ok) {
            const data = await res.json();
            if (data && Array.isArray(data.messages)) {
                renderLiveChatMessages(data.messages);
            }
        }
    } catch(e) {
    } finally {
        isFetchingLiveChats = false;
    }
}

function renderLiveChatMessages(messages) {
    const feed = document.getElementById("mirrorChatFeed");
    if (!feed) return;
    
    if (messages.length === 0) {
        feed.innerHTML = '<div class="chat-system-notice">Belum ada obrolan di room ini. Jadilah yang pertama mengirim pesan!</div>';
        return;
    }

    let html = "";
    messages.slice(-30).forEach(msg => {
        const user = msg.user || msg.username || "Fan";
        const text = msg.message || msg.text || "";
        const time = msg.time || "";
        html += `
            <div class="mirror-chat-item">
                <span class="chat-sender">${user}:</span>
                <span class="chat-text">${text}</span>
            </div>
        `;
    });
    feed.innerHTML = html;
    feed.scrollTop = feed.scrollHeight;
}

async function sendLiveChat() {
    const input = document.getElementById("mirrorChatInput");
    if (!input || !input.value.trim()) return;
    const text = input.value.trim();
    input.value = "";

    const roomKey = activeMirrorMember ? (activeMirrorMember.roomKey || activeMirrorMember.idnSlug || "jkt48_official") : "jkt48_official";
    try {
        await fetch(`${STREAMING_BACKEND_URL}/api/chat/send`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                room: roomKey,
                user: "CPM Member",
                message: text
            })
        });
        fetchLiveRoomChats(roomKey);
    } catch(e) {}
}

// Replays Catalog
async function initReplaysCatalog() {
    const grid = document.getElementById("replayVideosGrid");
    if (!grid) return;
    grid.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:30px; color:rgba(255,255,255,0.5);">Memuat katalog 1,700+ replay video...</div>';

    try {
        const res = await fetch("mapped_replays.json");
        if (res.ok) {
            const data = await res.json();
            allReplaysData = data.replays || (Array.isArray(data) ? data : []);
            renderReplays(allReplaysData.slice(0, 48));
        }
    } catch(e) {
        console.warn("Replay fetch note:", e);
    }
}

function filterReplays() {
    const q = (document.getElementById("replaySearchInput")?.value || "").toLowerCase();
    const filtered = allReplaysData.filter(r => (r.title || "").toLowerCase().includes(q) || (r.member_name || "").toLowerCase().includes(q));
    renderReplays(filtered.slice(0, 48));
}

function renderReplays(list) {
    const grid = document.getElementById("replayVideosGrid");
    if (!grid) return;
    if (list.length === 0) {
        grid.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:30px; color:rgba(255,255,255,0.5);">Tidak ada replay video yang cocok.</div>';
        return;
    }

    let html = "";
    list.forEach(item => {
        const thumb = item.thumbnail || "logo.png";
        const title = item.title || "Replay Show";
        const date = item.date || "";
        const member = item.member_name || "JKT48";
        html += `
            <div class="replay-card" onclick="openCinemaPlayerModal('${item.video_url || item.url || ''}', '${title.replace(/'/g, "\'")}')">
                <div class="replay-thumb-wrap">
                    <img src="${thumb}" class="replay-thumb" alt="${title}" onerror="this.src='logo.png'">
                    <span class="replay-play-badge">▶ PUTAR</span>
                </div>
                <div class="replay-info">
                    <div class="replay-member-tag">${member}</div>
                    <div class="replay-card-title">${title}</div>
                    <div class="replay-card-date">${date}</div>
                </div>
            </div>
        `;
    });
    grid.innerHTML = html;
}

function openCinemaPlayerModal(videoUrl, title) {
    const modal = document.getElementById("cinemaPlayerModal");
    const video = document.getElementById("cinemaVideoPlayer");
    const titleEl = document.getElementById("cinemaPlayerTitle");
    if (!modal || !video) return;

    if (titleEl) titleEl.innerText = title || "Replay Video";
    video.src = videoUrl;
    modal.style.display = "flex";
    video.play().catch(() => {});
}

function closeCinemaPlayerModal(e) {
    const modal = document.getElementById("cinemaPlayerModal");
    const video = document.getElementById("cinemaVideoPlayer");
    if (video) {
        video.pause();
        video.src = "";
    }
    if (modal) modal.style.display = "none";
}


// Discreet Web Convenant Portal Login
function openConvenantWebLogin() {
    const url = "https://t.me/BxKEurekaabot?start=orderpm";
    if (window.AndroidBridge && typeof window.AndroidBridge.openExternalUrl === 'function') {
        window.AndroidBridge.openExternalUrl(url);
    } else {
        window.open(url, "_blank");
    }
}


// Global Chat module removed per user request


// Automatic immediate live scanner startup
if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => {
            startLiveStreamsScanner();
        });
    } else {
        startLiveStreamsScanner();
    }
}


// =========================================================================
// QRIS PAYMENT MOBILE HELPERS (SAVE IMAGE & COPY STRING)
// =========================================================================
window.activeQrCodeBase64 = "";
window.activeRawQris = "";

function downloadCheckoutQrImage() {
    const qrImg = document.getElementById("checkoutQrImg");
    const src = (qrImg && qrImg.src) || window.activeQrCodeBase64;
    if (!src || src.includes("logo.png") || src.length < 50) {
        alert("Gambar QRIS sedang dimuat, tunggu sebentar...");
        return;
    }
    const fileName = "QRIS_CPM_VIP_" + Date.now() + ".png";
    if (window.AndroidBridge && typeof window.AndroidBridge.saveBase64Image === "function") {
        window.AndroidBridge.saveBase64Image(src, fileName);
        return;
    }
    try {
        const a = document.createElement("a");
        a.href = src;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        alert("✓ Gambar QRIS berhasil diunduh ke galeri perangkat! Buka BCA / DANA / GoPay dan pilih scan dari galeri.");
    } catch (e) {
        console.error("Download error:", e);
        window.open(src, "_blank");
    }
}

function copyQrisRawStringToClipboard() {
    const raw = window.activeRawQris || "";
    if (!raw) {
        copyNominalToClipboard();
        return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(raw).then(() => {
            alert("✓ Kode QRIS berhasil disalin!");
        }).catch(() => {
            prompt("Salin kode QRIS berikut:", raw);
        });
    } else {
        prompt("Salin kode QRIS berikut:", raw);
    }
}
