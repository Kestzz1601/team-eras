// ============================================================
//  TEAM ERAS — APP FILE v2.0 — ULTRA LUXURY REDESIGN
// ============================================================

// ---- CUSTOM CURSOR ----
(function initCursor() {
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  if (!dot || !ring) return;

  let mouseX = 0,
    mouseY = 0;
  let ringX = 0,
    ringY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + "px";
    dot.style.top = mouseY + "px";
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + "px";
    ring.style.top = ringY + "px";
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover effect on interactive elements
  document.addEventListener("mouseover", (e) => {
    if (
      e.target.matches(
        "button, a, .player-card, .dtab, .mvp-card, select, input, .nav-link, .role-pill",
      )
    ) {
      dot.classList.add("hovered");
      ring.classList.add("hovered");
    }
  });
  document.addEventListener("mouseout", (e) => {
    if (
      e.target.matches(
        "button, a, .player-card, .dtab, .mvp-card, select, input, .nav-link, .role-pill",
      )
    ) {
      dot.classList.remove("hovered");
      ring.classList.remove("hovered");
    }
  });
})();

// ---- PARTICLES ----
(function initParticles() {
  const container = document.getElementById("particles-container");
  if (!container) return;
  for (let i = 0; i < 50; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    const size = Math.random() * 2.5 + 0.5;
    const isSquare = Math.random() > 0.7;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      top:${Math.random() * 100 + 100}%;
      background: ${Math.random() > 0.5 ? "#ffd700" : "#ffffff"};
      opacity:${Math.random() * 0.5 + 0.05};
      animation-duration:${Math.random() * 20 + 12}s;
      animation-delay:${Math.random() * 12}s;
      border-radius: ${isSquare ? "0" : "50%"};
    `;
    container.appendChild(p);
  }
})();

// ---- NAVBAR SCROLL ----
window.addEventListener("scroll", () => {
  document
    .getElementById("navbar")
    .classList.toggle("scrolled", window.scrollY > 40);

  // Update active nav link
  const sections = ["home", "divisions", "leaderboard", "mvp", "recruit"];
  let current = "home";
  sections.forEach((id) => {
    const sec = document.getElementById(id);
    if (sec && window.scrollY >= sec.offsetTop - 100) current = id;
  });
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === "#" + current,
    );
  });
});

// ---- COUNTER ANIMATION ----
function animateCounters() {
  document.querySelectorAll(".hstat-num").forEach((el) => {
    const target = +el.dataset.target;
    const dur = 2200;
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
setTimeout(animateCounters, 400);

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
  const stats = generatePlayerStats();
  return `
    <div class="player-card reveal-target" style="--card-color:${color}" onclick="openPlayerModal(${JSON.stringify(p).replace(/"/g, "&quot;")}, '${div}')">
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

// Generate random but consistent-looking stats per player
function generatePlayerStats() {
  return {
    wr: Math.floor(Math.random() * 20 + 58) + "%",
    matches: Math.floor(Math.random() * 200 + 80),
    mvp: Math.floor(Math.random() * 40 + 10),
  };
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
  // Re-observe new cards for reveal
  initReveal();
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

  // If filtering by division, switch to that tab
  if (div) {
    const tab = document.querySelector(`.dtab[data-div="${div}"]`);
    if (tab) showDivision(div, tab);
  }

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

// ---- PLAYER MODAL ----
function openPlayerModal(player, div) {
  if (typeof player === "string") {
    try {
      player = JSON.parse(player);
    } catch (e) {
      return;
    }
  }
  const color = DIV_COLORS[div] || "#FFD700";
  const divLabel =
    {
      phantom: "⚡ PHANTOM ERAS",
      alpha: "🔥 ALPHA ERAS",
      academy: "🎓 ACADEMY ERAS",
      azors: "⚔ AZORS ERAS",
      yoxa: "🌟 YOXA ERAS",
    }[div] || "TEAM ERAS";

  const roles = [
    "Captain",
    "Jungler",
    "Gold Lane",
    "Mid Lane",
    "EXP Lane",
    "Roamer",
    "Analyst",
    "Substitute",
  ];
  const heroes = [
    "Fanny",
    "Gusion",
    "Ling",
    "Lancelot",
    "Hayabusa",
    "Benedetta",
    "Kagura",
    "Lunox",
  ];
  const shuffledHeroes = heroes.sort(() => 0.5 - Math.random()).slice(0, 3);

  document.getElementById("playerModalContent").innerHTML = `
    <div class="pm-header">
      <div class="pm-avatar" style="border-color:${color};box-shadow:0 0 24px ${color}44;">
        <span style="font-size:36px">${player.avatar}</span>
      </div>
      <div class="pm-identity">
        <h2 style="color:${color}">${player.nick}</h2>
        <p class="pm-real">${player.name}</p>
        <div class="pm-tags">
          <span class="pm-tag online">● ONLINE</span>
          <span class="pm-tag div-tag-pm" style="color:${color};border-color:${color}33;background:${color}11">${divLabel}</span>
          <span class="pm-tag">${player.role}</span>
        </div>
      </div>
    </div>
    <div class="pm-stats-grid">
      <div class="pm-stat" style="--s-color:${color}">
        <span class="pm-sv">${Math.floor(Math.random() * 20 + 60)}%</span>
        <span class="pm-sk">Win Rate</span>
      </div>
      <div class="pm-stat" style="--s-color:${color}">
        <span class="pm-sv">${Math.floor(Math.random() * 200 + 80)}</span>
        <span class="pm-sk">Matches</span>
      </div>
      <div class="pm-stat" style="--s-color:${color}">
        <span class="pm-sv">${Math.floor(Math.random() * 40 + 5)}</span>
        <span class="pm-sk">MVP</span>
      </div>
    </div>
    <div class="pm-section">
      <h5 style="color:${color}">Signature Heroes</h5>
      <div class="pm-heroes">
        ${shuffledHeroes.map((h) => `<span class="pm-tag">${h}</span>`).join("")}
      </div>
    </div>
    <div class="pm-section">
      <h5 style="color:${color}">Role</h5>
      <p>${player.role} — ${getRoleDesc(player.role)}</p>
    </div>
    <div class="pm-action">
      <button class="btn-gold" style="width:100%;justify-content:center;" onclick="openRecruitModal('${divLabel.replace(/[⚡🔥🎓⚔🌟] /, "")}')">
        Message Player via WhatsApp
      </button>
    </div>
  `;
  document.getElementById("playerModal").classList.add("active");
  document.body.style.overflow = "hidden";
}

function getRoleDesc(role) {
  const descs = {
    Captain: "Team leader and strategist, calling shots in real-time",
    Jungler: "Master of the jungle, securing objectives and ganking",
    "Gold Lane": "Farming specialist, carries the late-game",
    "Mid Lane": "Battle mage or assassin dominating center lane",
    "EXP Lane": "Fighter/tank hybrid winning the sidelane war",
    Roamer: "Support specialist enabling the whole team",
    Analyst: "Data-driven strategist analyzing enemy playstyles",
    Substitute: "Flexible player ready for any role on demand",
  };
  return descs[role] || "Elite competitive player";
}

function closePlayerModal(e) {
  if (e && e.target !== document.getElementById("playerModal")) return;
  document.getElementById("playerModal").classList.remove("active");
  document.body.style.overflow = "";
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
  const displayNum = "0" + waNum.slice(2);

  document.getElementById("modalDivName").textContent = divisionName;
  const rolesEl = document.getElementById("modalRoles");
  if (rolesEl)
    rolesEl.textContent =
      roles.length > 0 ? roles.join(", ") : "— Tidak ada role tersedia —";
  const rankEl = document.getElementById("modalMinRank");
  if (rankEl) rankEl.textContent = RECRUIT_CONFIG.minRank;
  const waNumEl = document.getElementById("modalWaNum");
  if (waNumEl) waNumEl.textContent = displayNum;

  const msg = `Halo Admin Team ERAS! Saya ingin mendaftar ke ${divisionName}.\n\nNama IGN   : \nRole       : \nRank       : \nServer     : \n\nSaya siap bergabung dan berkomitmen bersama Team ERAS! 🏆`;
  const msgEl = document.getElementById("modalMessage");
  if (msgEl) msgEl.value = msg;

  const waBtn = document.getElementById("waDirectBtn");
  if (waBtn) {
    const encoded = encodeURIComponent(msg);
    waBtn.href = `https://wa.me/${waNum}?text=${encoded}`;
  }

  generateQR(waNum);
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
  container.innerHTML = `<img src="qr.jpeg" alt="QR Code WA" style="width:130px;height:130px;object-fit:contain;" onerror="this.parentElement.innerHTML='<span style=\\'font-size:11px;color:#666;font-family:var(--font-mono);\\'>QR not found</span>'" />`;
}

// ---- MVP SECTION ----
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

  const mvps = ["phantom", "alpha", "academy", "azors", "yoxa"]
    .map((div) => {
      const p =
        PLAYERS.find((x) => x.division === div && x.role === "Captain") ||
        PLAYERS.find((x) => x.division === div);
      return { ...p, color: mvpColors[div], label: divLabels[div], div };
    })
    .filter(Boolean);

  carousel.innerHTML = mvps
    .map(
      (p) => `
    <div class="mvp-card reveal-target" style="--mvp-color:${p.color}" onclick="openPlayerModal(${JSON.stringify({ nick: p.nick, name: p.name, role: p.role, avatar: p.avatar }).replace(/"/g, "&quot;")}, '${p.div}')">
      <div class="mvp-glow"></div>
      <div class="mvp-crown-icon">👑</div>
      <div class="mvp-avatar" style="border-color:${p.color};box-shadow:0 0 24px ${p.color}44">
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
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => {
            e.target.classList.add("revealed");
          }, i * 60);
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.08 },
  );
  document
    .querySelectorAll(".reveal-target:not(.revealed)")
    .forEach((el) => obs.observe(el));
}

// ---- INIT ----
document.addEventListener("DOMContentLoaded", () => {
  renderPlayers();
  renderMVP();
  initReveal();
});

// ============================================================
// ---- ADMIN PANEL ----
// ============================================================
const ADMIN_PASSWORD = "erasadmin";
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
      return `<label class="admin-role-check"><input type="checkbox" data-div="${div}" data-role="${role}" ${checked}><span>${role}</span></label>`;
    }).join("");
    return `<div class="admin-div-block"><div class="admin-div-title">${div}</div><div class="admin-roles-grid">${checkboxes}</div></div>`;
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
document.addEventListener("DOMContentLoaded", () => {
  const pwInput = document.getElementById("adminPasswordInput");
  if (pwInput)
    pwInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") submitAdminLogin();
    });
});
window.openAdminPanel = openAdminPanel;
window.openAdminLogin = openAdminLogin;
