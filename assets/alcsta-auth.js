// assets/alcsta-auth.js — Official Alcsta48 Google OAuth 2.0 Client (via https://api.alcstamall.my.id)
// Security contract: zero client secrets, full-page redirect to /api/auth/google/start,
// immediate history.replaceState hash stripping, Authorization: Bearer + credentials: 'omit'.
(() => {
  const API = "https://api.alcstamall.my.id";
  const TOKEN_KEY = "alcsta_token";

  function formatRupiah(num) {
    return "Rp " + Number(num || 0).toLocaleString("id-ID");
  }

  function handleOAuthCallbackHash() {
    if (!window.location.hash) return null;
    const params = new URLSearchParams(window.location.hash.slice(1));
    const token = params.get("google_token");
    const err = params.get("google_error");
    if (token || err) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    if (err) {
      return { error: err };
    }
    if (token) {
      localStorage.setItem(TOKEN_KEY, token);
      return { token };
    }
    return null;
  }

  function loginWithGoogle() {
    const redirectUri = encodeURIComponent(window.location.origin + window.location.pathname);
    window.location.href = `${API}/api/auth/google/start?redirect_uri=${redirectUri}`;
  }

  function logout() {
    localStorage.removeItem(TOKEN_KEY);
    renderAuthSlot(null);
    window.dispatchEvent(new CustomEvent("alcsta-auth-changed", { detail: { user: null } }));
  }

  async function fetchCurrentUser() {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return null;
    try {
      const resp = await fetch(`${API}/api/wallet/me`, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
        credentials: "omit",
      });
      if (resp.status === 401) {
        localStorage.removeItem(TOKEN_KEY);
        return null;
      }
      if (!resp.ok) return null;
      const data = await resp.json();
      return data && data.user ? data.user : null;
    } catch (_) {
      return null;
    }
  }

  function renderAuthSlot(user) {
    const slot = document.getElementById("alcstaAuthSlot");
    if (!slot) return;
    slot.textContent = "";

    if (!user) {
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
      btn.addEventListener("click", loginWithGoogle);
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
    loginWithGoogle,
    logout,
    fetchCurrentUser,
    getToken: () => localStorage.getItem(TOKEN_KEY),
  };

  window.addEventListener("DOMContentLoaded", async () => {
    const cb = handleOAuthCallbackHash();
    if (cb && cb.error) {
      const toastEl = document.getElementById("toastLive");
      if (toastEl) {
        toastEl.textContent = `Login Google dibatalkan: ${cb.error}`;
        toastEl.classList.add("is-visible");
        setTimeout(() => toastEl.classList.remove("is-visible"), 3200);
      }
    }
    const user = await fetchCurrentUser();
    renderAuthSlot(user);
    window.dispatchEvent(new CustomEvent("alcsta-auth-changed", { detail: { user } }));
  });
})();
