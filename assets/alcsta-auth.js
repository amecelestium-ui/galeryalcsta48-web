// assets/alcsta-auth.js — Official Alcsta48 Google OAuth 2.0 Client (via https://api.alcstamall.my.id)
// Contract: return_to=window.location.origin & return_hash=..., strip #google_token via history.replaceState,
// Authorization: Bearer <alcsta_token> with credentials: 'omit'.
(() => {
  const ALCSTA_API_BASE = window.ALCSTA_API_BASE || "https://api.alcstamall.my.id";
  const TOKEN_KEY = "alcsta_token";

  function formatRupiah(num) {
    return "Rp " + Number(num || 0).toLocaleString("id-ID");
  }

  function parseOAuthHash() {
    const rawHash = window.location.hash || "";
    if (!rawHash || rawHash === "#") return null;
    const withoutHash = rawHash.slice(1);
    let prefix = "";
    let queryPart = withoutHash;

    // Supports BOTH #google_token=<TOKEN> AND #<return_hash>?google_token=<TOKEN>
    const qIdx = withoutHash.indexOf("?");
    if (qIdx !== -1) {
      prefix = withoutHash.slice(0, qIdx).trim();
      queryPart = withoutHash.slice(qIdx + 1);
    }

    const params = new URLSearchParams(queryPart);
    const token = params.get("google_token");
    const err = params.get("google_error");
    if (!token && !err) return null;

    // Immediately strip token/error from address bar & history
    const cleanUrl = window.location.pathname + window.location.search + (prefix && prefix !== "pm" ? `#${prefix}` : "");
    history.replaceState(null, "", cleanUrl);

    if (err) {
      return { error: err, prefix };
    }
    if (token) {
      try { localStorage.setItem(TOKEN_KEY, token); } catch (_) {}
      return { token, prefix };
    }
    return null;
  }

  function loginWithGoogle(returnHash = "") {
    const safeHash = String(returnHash || "").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 32);
    const returnTo = encodeURIComponent(window.location.origin);
    window.location.href = `${ALCSTA_API_BASE}/api/auth/google/start?return_to=${returnTo}&return_hash=${encodeURIComponent(safeHash)}`;
  }

  async function logout() {
    const token = localStorage.getItem(TOKEN_KEY);
    try { localStorage.removeItem(TOKEN_KEY); } catch (_) {}
    if (token) {
      fetch(`${ALCSTA_API_BASE}/api/auth/logout`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        credentials: "omit",
      }).catch(() => {});
    }
    renderAuthSlot(null, true);
    window.dispatchEvent(new CustomEvent("alcsta-auth-changed", { detail: { user: null } }));
  }

  async function isGoogleEnabled() {
    try {
      const r = await fetch(`${ALCSTA_API_BASE}/api/auth/google/config`, { credentials: "omit" });
      if (!r.ok) return true;
      const d = await r.json();
      return Boolean(d && d.ok && d.enabled);
    } catch (_) {
      return true;
    }
  }

  async function fetchCurrentUser() {
    let token = "";
    try { token = localStorage.getItem(TOKEN_KEY) || ""; } catch (_) {}
    if (!token) return null;
    try {
      const resp = await fetch(`${ALCSTA_API_BASE}/api/wallet/me`, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
        credentials: "omit",
      });
      if (resp.status === 401) {
        try { localStorage.removeItem(TOKEN_KEY); } catch (_) {}
        return null;
      }
      if (!resp.ok) return null;
      const data = await resp.json();
      return data && data.user ? data.user : null;
    } catch (_) {
      return null;
    }
  }

  function renderAuthSlot(user, googleEnabled = true) {
    const slot = document.getElementById("alcstaAuthSlot");
    if (!slot) return;
    slot.textContent = "";

    if (!user) {
      if (!googleEnabled) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "oauth-login-btn";
      btn.innerHTML =
        `<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24">` +
        `<path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.8c2.3-2.1 3.6-5.2 3.6-8.8z"/>` +
        `<path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.8-3c-1.1.7-2.5 1.2-4.2 1.2-3.2 0-5.9-2.2-6.9-5.1H1.2v3.1C3.2 21.2 7.3 24 12 24z"/>` +
        `<path fill="#FBBC05" d="M5.1 14.1c-.2-.7-.4-1.4-.4-2.1s.2-1.4.4-2.1V6.8H1.2C.4 8.4 0 10.1 0 12s.4 3.6 1.2 5.2l3.9-3.1z"/>` +
        `<path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.3 0 3.2 2.8 1.2 6.8l3.9 3.1C6.1 7 8.8 4.8 12 4.8z"/>` +
        `</svg><span>Masuk</span>`;
      btn.addEventListener("click", () => loginWithGoogle(""));
      slot.appendChild(btn);
      return;
    }

    const pill = document.createElement("div");
    pill.className = "oauth-user-pill";

    const info = document.createElement("div");
    info.className = "oauth-user-info";
    const nameEl = document.createElement("strong");
    nameEl.textContent = user.username || "Member";
    const balEl = document.createElement("span");
    balEl.textContent = formatRupiah(user.alcsta_balance);
    info.append(nameEl, balEl);

    const outBtn = document.createElement("button");
    outBtn.type = "button";
    outBtn.className = "oauth-logout-btn";
    outBtn.textContent = "Keluar";
    outBtn.addEventListener("click", logout);

    pill.append(info, outBtn);
    slot.appendChild(pill);
  }

  window.AlcstaAuth = {
    API_BASE: ALCSTA_API_BASE,
    loginWithGoogle,
    logout,
    fetchCurrentUser,
    getToken: () => { try { return localStorage.getItem(TOKEN_KEY) || ""; } catch (_) { return ""; } },
  };

  window.addEventListener("DOMContentLoaded", async () => {
    const cb = parseOAuthHash();
    if (cb && cb.token && cb.prefix === "pm") {
      // Returned from Google login initiated inside PM GO! -> forward back to /pm/ seamlessly
      window.location.replace("/pm/");
      return;
    }
    if (cb && cb.error) {
      const toastEl = document.getElementById("toastLive");
      if (toastEl) {
        toastEl.textContent = `Login Google dibatalkan: ${cb.error}`;
        toastEl.classList.add("is-visible");
        setTimeout(() => toastEl.classList.remove("is-visible"), 3200);
      }
    }
    const [enabled, user] = await Promise.all([isGoogleEnabled(), fetchCurrentUser()]);
    renderAuthSlot(user, enabled);
    window.dispatchEvent(new CustomEvent("alcsta-auth-changed", { detail: { user } }));
  });
})();
