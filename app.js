// ============================================================
//  TEAM ERAS — APP FILE
// ============================================================

// ---- PARTICLES ----
(function initParticles() {
  const container = document.getElementById("particles-container");
  if (!container) return;
  for (let i = 0; i < 40; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    const size = Math.random() * 3 + 1;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      top:${Math.random() * 100}%;
      opacity:${Math.random() * 0.6 + 0.1};
      animation-duration:${Math.random() * 15 + 10}s;
      animation-delay:${Math.random() * 10}s;
    `;
    container.appendChild(p);
  }
})();

// ---- NAVBAR SCROLL ----
window.addEventListener("scroll", () => {
  document
    .getElementById("navbar")
    .classList.toggle("scrolled", window.scrollY > 40);
});

// ---- COUNTER ANIMATION ----
function animateCounters() {
  document.querySelectorAll(".hstat-num").forEach((el) => {
    const target = +el.dataset.target;
    const dur = 2000;
    const step = dur / 60;
    let current = 0;
    const inc = target / (dur / step);
    const timer = setInterval(() => {
      current = Math.min(current + inc, target);
      el.textContent = Math.floor(current);
      if (current >= target) clearInterval(timer);
    }, step);
  });
}
setTimeout(animateCounters, 300);

// ---- RENDER PLAYER CARDS ----
function renderPlayers() {
  const divisions = ["phantom", "alpha", "academy", "azors", "yoxa"];
  divisions.forEach((div) => {
    const grid = document.getElementById(`players-${div}`);
    if (!grid) return;
    const players = PLAYERS.filter((p) => p.division === div);
    grid.innerHTML = players.map((p) => createPlayerCard(p, div)).join("");
  });
}

function createPlayerCard(p, div) {
  const color = DIV_COLORS[div] || "#FFD700";
  return `
    <div class="player-card" style="--card-color:${color}">
      <div class="card-glow"></div>
      <div class="player-card-inner">
        <div class="player-avatar-wrap">
          <div class="player-avatar">
            <span class="avatar-icon">${p.avatar}</span>
            <div class="avatar-rank-ring"></div>
          </div>
        </div>
        <div class="player-card-info">
          <div class="player-nick" style="color:${color}">${p.nick}</div>
          <div class="player-realname">${p.name}</div>
          <span class="player-role-badge">${p.role}</span>
        </div>
      </div>
    </div>
  `;
}

// ---- DIVISION TABS ----
function showDivision(name, el) {
  document
    .querySelectorAll(".division-panel")
    .forEach((p) => p.classList.remove("active"));
  document
    .querySelectorAll(".dtab")
    .forEach((t) => t.classList.remove("active"));
  document.getElementById(`div-${name}`).classList.add("active");
  el.classList.add("active");
}

// ---- SEARCH & FILTER ----
function filterPlayers() {
  const search = (
    document.getElementById("searchInput")?.value || ""
  ).toLowerCase();
  const role = (
    document.getElementById("filterRole")?.value || ""
  ).toLowerCase();
  const div = (
    document.getElementById("filterDivision")?.value || ""
  ).toLowerCase();

  ["phantom", "alpha", "academy", "azors", "yoxa"].forEach((d) => {
    const grid = document.getElementById(`players-${d}`);
    if (!grid) return;
    const cards = grid.querySelectorAll(".player-card");
    const players = PLAYERS.filter((p) => p.division === d);
    players.forEach((p, i) => {
      const card = cards[i];
      if (!card) return;
      const matchSearch =
        !search ||
        p.nick.toLowerCase().includes(search) ||
        p.name.toLowerCase().includes(search) ||
        p.role.toLowerCase().includes(search);
      const matchRole = !role || p.role.toLowerCase() === role;
      const matchDiv = !div || p.division === div;
      card.style.display = matchSearch && matchRole && matchDiv ? "" : "none";
    });
  });
}

// ---- RECRUIT MODAL ----
let currentDivisionModal = "";

function getSavedRoles(divisionName) {
  try {
    const saved = localStorage.getItem("eras_roles_" + divisionName);
    if (saved !== null) return JSON.parse(saved);
  } catch (e) {}
  return null;
}

function openRecruitModal(divisionName) {
  currentDivisionModal = divisionName;
  const defaultConfig = RECRUIT_CONFIG.divisions[divisionName] || { roles: [] };
  const savedRoles = getSavedRoles(divisionName);
  const roles = savedRoles !== null ? savedRoles : defaultConfig.roles;
  const waNum = RECRUIT_CONFIG.waNumber;
  const displayNum = "0" + waNum.slice(2); // Convert 62... to 08...

  // Set division name
  document.getElementById("modalDivName").textContent = divisionName;

  // Set roles
  const rolesEl = document.getElementById("modalRoles");
  if (rolesEl) {
    rolesEl.textContent =
      roles.length > 0 ? roles.join(", ") : "— Tidak ada role tersedia —";
  }

  // Set min rank
  const rankEl = document.getElementById("modalMinRank");
  if (rankEl) rankEl.textContent = RECRUIT_CONFIG.minRank;

  // Set WA number display
  const waNumEl = document.getElementById("modalWaNum");
  if (waNumEl) waNumEl.textContent = displayNum;

  // Set auto message
  const msg = `Halo Admin Team ERAS! Saya ingin mendaftar ke ${divisionName}.\n\nNama IGN   : \nRole       : \nRank       : \nServer     : \n\nSaya siap bergabung dan berkomitmen bersama Team ERAS! 🏆`;
  const msgEl = document.getElementById("modalMessage");
  if (msgEl) msgEl.value = msg;

  // Set WA direct link
  const waBtn = document.getElementById("waDirectBtn");
  if (waBtn) {
    const encoded = encodeURIComponent(msg);
    waBtn.href = `https://wa.me/${waNum}?text=${encoded}`;
  }

  // Generate QR code
  generateQR(waNum);

  // Show modal
  document.getElementById("recruitModal").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeRecruitModal(e) {
  if (e && e.target !== document.getElementById("recruitModal")) return;
  document.getElementById("recruitModal").classList.remove("active");
  document.body.style.overflow = "";
}

function copyNumber() {
  const waNum = RECRUIT_CONFIG.waNumber;
  const displayNum = "0" + waNum.slice(2);
  navigator.clipboard.writeText(displayNum).then(() => {
    const btn = document.querySelector(".btn-copy");
    if (btn) {
      btn.textContent = "Copied!";
      setTimeout(() => (btn.textContent = "Copy"), 2000);
    }
  });
}

function copyMessage() {
  const msgEl = document.getElementById("modalMessage");
  if (!msgEl) return;
  navigator.clipboard.writeText(msgEl.value).then(() => {
    const btn = document.querySelector(".btn-outline-modal");
    if (btn) {
      btn.textContent = "✅ Copied!";
      setTimeout(() => (btn.textContent = "📋 Copy Message"), 2000);
    }
  });
}

// ---- QR CODE — embedded JPEG ----
function generateQR(waNumber) {
  const container = document.getElementById("qrCodeContainer");
  if (!container) return;
  container.innerHTML = `<img src="data:image/jpeg;base64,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" alt="WhatsApp QR Code" style="width:140px;height:140px;border-radius:8px;display:block;">`;
}

// ---- PLAYER MODAL (disabled - cards no longer clickable) ----
function closePlayerModal(e) {
  if (e && e.target !== document.getElementById("playerModal")) return;
  document.getElementById("playerModal").classList.remove("active");
  document.body.style.overflow = "";
}

// ---- MVP SECTION (simplified) ----
function renderMVP() {
  const carousel = document.getElementById("mvpCarousel");
  if (!carousel) return;
  const mvpColors = {
    phantom: "#FFD700",
    alpha: "#FF6B35",
    academy: "#00D4FF",
    azors: "#9B59B6",
    yoxa: "#00FF88",
  };
  const divLabels = {
    phantom: "⚡ PHANTOM ERAS",
    alpha: "🔥 ALPHA ERAS",
    academy: "🎓 ACADEMY ERAS",
    azors: "⚔ AZORS ERAS",
    yoxa: "🌟 YOXA ERAS",
  };

  // Pick one representative per division
  const mvps = ["phantom", "alpha", "academy", "azors", "yoxa"]
    .map((div) => {
      const p =
        PLAYERS.find((x) => x.division === div && x.role === "Captain") ||
        PLAYERS.find((x) => x.division === div);
      return { ...p, color: mvpColors[div], label: divLabels[div] };
    })
    .filter(Boolean);

  carousel.innerHTML = mvps
    .map(
      (p) => `
    <div class="mvp-card" style="--mvp-color:${p.color}">
      <div class="mvp-glow"></div>
      <div class="mvp-crown-icon">👑</div>
      <div class="mvp-avatar" style="border-color:${p.color};box-shadow:0 0 20px ${p.color}44">
        <span style="font-size:36px">${p.avatar}</span>
      </div>
      <div class="mvp-nick" style="color:${p.color}">${p.nick}</div>
      <div class="mvp-real">${p.name}</div>
      <div class="mvp-role">${p.role}</div>
      <div class="mvp-div-tag" style="color:${p.color};border-color:${p.color}44;background:${p.color}11">${p.label}</div>
    </div>
  `,
    )
    .join("");
}

// ---- SCROLL REVEAL ----
function initReveal() {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("revealed");
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.1 },
  );
  document.querySelectorAll(".reveal-target").forEach((el) => obs.observe(el));
}

// ---- INIT ----
document.addEventListener("DOMContentLoaded", () => {
  renderPlayers();
  renderMVP();
  initReveal();
});

// ============================================================
// ---- ADMIN PANEL ----
// Buka dengan ketik "admin" di konsol atau klik footer 5x
// ============================================================

const ADMIN_PASSWORD = "erasadmin"; // Ganti password di sini
const ALL_ROLES = [
  "Captain",
  "Jungler",
  "Gold Lane",
  "Mid Lane",
  "EXP Lane",
  "Roamer",
  "Analyst",
  "Substitute",
];
const DIVISION_KEYS = [
  "PHANTOM ERAS",
  "ALPHA ERAS",
  "ACADEMY ERAS",
  "AZORS ERAS",
  "YOXA ERAS",
];

let adminClickCount = 0;
let adminClickTimer = null;

// Klik footer logo 5x untuk buka login admin
document.addEventListener("DOMContentLoaded", () => {
  const footerLogo = document.querySelector(".footer-logo");
  if (footerLogo) {
    footerLogo.style.cursor = "pointer";
    footerLogo.addEventListener("click", () => {
      adminClickCount++;
      clearTimeout(adminClickTimer);
      adminClickTimer = setTimeout(() => {
        adminClickCount = 0;
      }, 2000);
      if (adminClickCount >= 5) {
        adminClickCount = 0;
        openAdminLogin();
      }
    });
  }
});

function openAdminLogin() {
  document.getElementById("adminLoginModal").classList.add("active");
  document.getElementById("adminPasswordInput").value = "";
  document.getElementById("adminPasswordInput").focus();
  document.getElementById("adminLoginError").style.display = "none";
  document.body.style.overflow = "hidden";
}

function closeAdminLogin() {
  document.getElementById("adminLoginModal").classList.remove("active");
  document.body.style.overflow = "";
}

function submitAdminLogin() {
  const pw = document.getElementById("adminPasswordInput").value;
  if (pw === ADMIN_PASSWORD) {
    closeAdminLogin();
    openAdminPanel();
  } else {
    document.getElementById("adminLoginError").style.display = "block";
  }
}

function openAdminPanel() {
  renderAdminPanel();
  document.getElementById("adminPanelModal").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeAdminPanel() {
  document.getElementById("adminPanelModal").classList.remove("active");
  document.body.style.overflow = "";
}

function renderAdminPanel() {
  const container = document.getElementById("adminPanelContent");
  container.innerHTML = DIVISION_KEYS.map((div) => {
    const savedRoles =
      getSavedRoles(div) || RECRUIT_CONFIG.divisions[div]?.roles || [];
    const checkboxes = ALL_ROLES.map((role) => {
      const checked = savedRoles.includes(role) ? "checked" : "";
      return `
        <label class="admin-role-check">
          <input type="checkbox" data-div="${div}" data-role="${role}" ${checked}>
          <span>${role}</span>
        </label>`;
    }).join("");
    return `
      <div class="admin-div-block">
        <div class="admin-div-title">${div}</div>
        <div class="admin-roles-grid">${checkboxes}</div>
      </div>`;
  }).join("");
}

function saveAdminRoles() {
  DIVISION_KEYS.forEach((div) => {
    const checked = [
      ...document.querySelectorAll(`input[data-div="${div}"]:checked`),
    ].map((cb) => cb.dataset.role);
    localStorage.setItem("eras_roles_" + div, JSON.stringify(checked));
  });
  closeAdminPanel();
  showAdminToast("✅ Available roles berhasil disimpan!");
}

function resetAdminRoles() {
  if (!confirm("Reset semua roles ke default?")) return;
  DIVISION_KEYS.forEach((div) => localStorage.removeItem("eras_roles_" + div));
  renderAdminPanel();
  showAdminToast("🔄 Roles direset ke default");
}

function showAdminToast(msg) {
  const t = document.getElementById("adminToast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 3000);
}

// Enter key on password input
document.addEventListener("DOMContentLoaded", () => {
  const pwInput = document.getElementById("adminPasswordInput");
  if (pwInput) {
    pwInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") submitAdminLogin();
    });
  }
});

// Expose for global access
window.openAdminPanel = openAdminPanel;
window.openAdminLogin = openAdminLogin;
