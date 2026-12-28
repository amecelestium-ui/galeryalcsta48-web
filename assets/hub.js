// Structured Linktree Hub Cards ("Kotak-Kotak Galery Alcsta48")
// Edit array ini kapan saja untuk menambah, mengubah judul, atau menukar link kotak.
const HUB_CARDS = [
  {
    id: "web-pm",
    category: "pm",
    featured: true,
    icon: "💬",
    title: "Alcsta Privat Message (Web PM)",
    badge: "UTAMA • REAL-TIME",
    isDraft: false,
    description: "Baca arsip pesan, foto, video & voice note 60+ member langsung dari portal Web PM cepat.",
    href: "pm/",
    external: false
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
    external: true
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
    external: true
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
    external: true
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
    external: true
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
    external: true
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
    external: true
  }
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

document.addEventListener("DOMContentLoaded", () => {
  renderCards("all");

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

  const btnShare = document.getElementById("btnShareHub");
  if (btnShare) {
    btnShare.addEventListener("click", async () => {
      const url = window.location.origin + "/";
      try {
        await navigator.clipboard.writeText(url);
        showToast("Link galeryalcsta48.site disalin!");
      } catch {
        showToast(url);
      }
    });
  }

  const dialog = document.getElementById("guideDialog");
  const btnOpen = document.getElementById("btnGuideDialog");
  const btnClose = document.getElementById("btnCloseDialog");
  if (dialog && btnOpen && btnClose) {
    btnOpen.addEventListener("click", () => dialog.showModal());
    btnClose.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) dialog.close();
    });
  }
});
