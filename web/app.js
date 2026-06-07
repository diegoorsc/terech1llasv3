/**
 * app.js — Terechillas del Choapa
 * Core: nav, fade-in, stat counters, Canvas donut, data loaders
 * Requires: translations.js (must load first)
 */

// ─── 1. NAV: hamburger + active link ────────────────────────────────────────
(function initNav() {
  const toggle  = document.getElementById("nav-toggle");
  const menu    = document.getElementById("nav-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
    // Close menu when a link is clicked (mobile)
    menu.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", false);
      });
    });
  }

  // Highlight active nav link by pathname
  const path = location.pathname.replace(/\/$/, "") || "/index.html";
  document.querySelectorAll(".nav-link").forEach(a => {
    const href = a.getAttribute("href").replace(/^\.\//, "/");
    if (path.endsWith(href) || (path === "" && href === "/index.html")) {
      a.classList.add("active");
      a.setAttribute("aria-current", "page");
    }
  });
})();

// ─── 2. FADE-IN on scroll ────────────────────────────────────────────────────
(function initFadeIn() {
  const els = document.querySelectorAll(".fade-in");
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
})();

// ─── 3. STAT COUNTER animation ──────────────────────────────────────────────
(function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const el     = e.target;
      const target = parseFloat(el.dataset.count);
      const prefix = el.dataset.prefix || "";
      const suffix = el.dataset.suffix || "";
      const dur    = 1400;
      let start    = null;
      function step(ts) {
        if (!start) start = ts;
        const prog = Math.min((ts - start) / dur, 1);
        const ease = 1 - Math.pow(1 - prog, 3);
        const val  = Math.round(target * ease);
        el.textContent = prefix + val + suffix;
        if (prog < 1) requestAnimationFrame(step);
        else el.textContent = prefix + target + suffix;
      }
      requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });
  counters.forEach(el => io.observe(el));
})();

// ─── 4. CANVAS DONUT ─────────────────────────────────────────────────────────
function drawDonut(canvasId, segments) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx   = canvas.getContext("2d");
  const dpr   = window.devicePixelRatio || 1;
  const size  = canvas.clientWidth || 280;
  canvas.width  = size * dpr;
  canvas.height = size * dpr;
  ctx.scale(dpr, dpr);

  const cx    = size / 2;
  const cy    = size / 2;
  const r     = size * 0.38;
  const inner = size * 0.22;
  const gap   = 0.03; // radians between segments

  const total = segments.reduce((s, seg) => s + seg.pct, 0);
  let startAngle = -Math.PI / 2;

  const dur  = 1200;
  let begin  = null;

  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

  function render(ts) {
    if (!begin) begin = ts;
    const prog = Math.min((ts - begin) / dur, 1);
    const ease = easeOutCubic(prog);

    ctx.clearRect(0, 0, size, size);

    let angle = startAngle;
    segments.forEach(seg => {
      const sweep = (seg.pct / total) * 2 * Math.PI * ease - gap;
      if (sweep <= 0) { angle += (seg.pct / total) * 2 * Math.PI * ease; return; }

      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle + gap / 2) * inner,
                 cy + Math.sin(angle + gap / 2) * inner);
      ctx.arc(cx, cy, r, angle + gap / 2, angle + sweep);
      ctx.arc(cx, cy, inner, angle + sweep, angle + gap / 2, true);
      ctx.closePath();
      ctx.fillStyle = seg.color;
      ctx.fill();

      // Percentage label on arc midpoint (only when mostly done)
      if (ease > 0.8) {
        const mid   = angle + gap / 2 + sweep / 2;
        const labelR = (r + inner) / 2;
        ctx.save();
        ctx.fillStyle = "#fff";
        ctx.font = `bold ${Math.round(size * 0.065)}px 'Montserrat', sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(seg.pct + "%",
          cx + Math.cos(mid) * labelR,
          cy + Math.sin(mid) * labelR);
        ctx.restore();
      }
      angle += (seg.pct / total) * 2 * Math.PI * ease;
    });

    // Center text
    ctx.save();
    ctx.fillStyle = "#2a2a2a";
    ctx.font = `bold ${Math.round(size * 0.07)}px 'Playfair Display', serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Royalty", cx, cy - size * 0.045);
    ctx.font = `${Math.round(size * 0.055)}px 'Plus Jakarta Sans', sans-serif`;
    ctx.fillStyle = "#555";
    ctx.fillText("Minero", cx, cy + size * 0.045);
    ctx.restore();

    if (prog < 1) requestAnimationFrame(render);
  }

  // Trigger animation when canvas enters viewport
  const io = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      io.disconnect();
      requestAnimationFrame(render);
    }
  }, { threshold: 0.3 });
  io.observe(canvas);
}

// Initialise donut if canvas present on this page
document.addEventListener("DOMContentLoaded", () => {
  drawDonut("donut-canvas", [
    { pct: 20, color: "#3d7a52" },  // Verde Valle — Educación
    { pct: 20, color: "#3d78b8" },  // Azul Río — Salud
    { pct: 10, color: "#b85438" },  // Terracota — Infraestructura
    { pct: 50, color: "#6a8aaa" },  // Azul medio — Fondo Intergeneracional
  ]);
});

// ─── 5. DATA LOADERS ─────────────────────────────────────────────────────────

/**
 * Load patrocinadores into #patrocinadores-grid
 */
async function loadPatrocinadores() {
  const grid = document.getElementById("patrocinadores-grid");
  if (!grid) return;
  const lang = i18n.getLang();

  grid.setAttribute("aria-busy", "true");
  grid.innerHTML = `<p class="loading-msg">${i18n.t("pat.cargando")}</p>`;

  try {
    const res  = await fetch("_data/patrocinadores.json");
    const data = await res.json();
    grid.removeAttribute("aria-busy");
    grid.innerHTML = "";

    data.patrocinadores.forEach(p => {
      const cargo = lang === "en" ? (p.cargo_en || p.cargo_es) : p.cargo_es;
      const card  = document.createElement("article");
      card.className = "sponsor-card fade-in";
      card.innerHTML = `
        <div class="sponsor-icon" aria-hidden="true">🏛️</div>
        <h3 class="sponsor-name">${p.nombre}</h3>
        <p class="sponsor-cargo">${cargo}</p>
      `;
      grid.appendChild(card);
    });

    // Re-run fade-in observer on new elements
    initNewFadeIns(grid);
  } catch {
    grid.removeAttribute("aria-busy");
    grid.innerHTML = `<p class="error-msg">${i18n.t("pat.error")}</p>`;
  }
}

/**
 * Load equipo into #equipo-grid
 */
async function loadEquipo() {
  const grid = document.getElementById("equipo-grid");
  if (!grid) return;
  const lang = i18n.getLang();

  grid.setAttribute("aria-busy", "true");
  grid.innerHTML = `<p class="loading-msg">${i18n.t("equipo.cargando")}</p>`;

  try {
    const res  = await fetch("_data/equipo.json");
    const data = await res.json();
    grid.removeAttribute("aria-busy");
    grid.innerHTML = "";

    data.miembros.forEach(m => {
      const rol = lang === "en" ? (m.rol_en || m.rol_es) : m.rol_es;
      const bio = lang === "en" ? (m.bio_en || m.bio_es) : m.bio_es;
      const card = document.createElement("article");
      card.className = "team-card fade-in";
      const foto = m.foto
        ? `<img src="${m.foto}" alt="${m.nombre}" class="team-photo" loading="lazy">`
        : `<div class="team-photo-placeholder" aria-hidden="true">👤</div>`;
      card.innerHTML = `
        ${foto}
        <div class="team-info">
          <h3 class="team-name">${m.nombre}</h3>
          <p class="team-rol">${rol}</p>
          <p class="team-bio">${bio}</p>
        </div>
      `;
      grid.appendChild(card);
    });

    initNewFadeIns(grid);
  } catch {
    grid.removeAttribute("aria-busy");
    grid.innerHTML = `<p class="error-msg">${i18n.t("equipo.error")}</p>`;
  }
}

/**
 * Load noticias into a grid container (id passed as arg)
 * @param {string} containerId
 * @param {number} limit — 0 = all
 */
async function loadNoticias(containerId, limit = 0) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const lang = i18n.getLang();

  container.setAttribute("aria-busy", "true");
  container.innerHTML = `<p class="loading-msg">${i18n.t("news.cargando")}</p>`;

  try {
    const res  = await fetch("_data/noticias.json");
    const data = await res.json();
    container.removeAttribute("aria-busy");

    let items = data.noticias || [];
    // Sort by date descending
    items.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
    if (limit > 0) items = items.slice(0, limit);

    if (!items.length) {
      container.innerHTML = `<p class="empty-msg">${i18n.t("news.sin")}</p>`;
      return;
    }

    container.innerHTML = "";
    items.forEach(n => {
      const titulo  = lang === "en" ? (n.titulo_en  || n.titulo_es)  : n.titulo_es;
      const resumen = lang === "en" ? (n.resumen_en || n.resumen_es) : n.resumen_es;
      const fecha   = new Date(n.fecha + "T00:00:00").toLocaleDateString(
        lang === "en" ? "en-US" : "es-CL",
        { year: "numeric", month: "long", day: "numeric" }
      );
      const card = document.createElement("article");
      card.className = "news-card fade-in";
      const img = n.imagen
        ? `<img src="${n.imagen}" alt="${titulo}" class="news-img" loading="lazy">`
        : `<div class="news-img-placeholder" aria-hidden="true">📰</div>`;
      const link = n.url
        ? `<a href="${n.url}" target="_blank" rel="noopener noreferrer" class="news-link">${i18n.t("news.leer")}</a>`
        : "";
      card.innerHTML = `
        ${img}
        <div class="news-body">
          <time class="news-fecha" datetime="${n.fecha}">${fecha}</time>
          <h3 class="news-titulo">${titulo}</h3>
          <p class="news-resumen">${resumen}</p>
          ${link}
        </div>
      `;
      container.appendChild(card);
    });

    initNewFadeIns(container);
  } catch {
    container.removeAttribute("aria-busy");
    container.innerHTML = `<p class="error-msg">${i18n.t("news.error")}</p>`;
  }
}

/**
 * Re-attach IntersectionObserver to new .fade-in elements inside a parent
 */
function initNewFadeIns(parent) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  parent.querySelectorAll(".fade-in").forEach(el => io.observe(el));
}

// ─── 6. RE-RENDER data sections on lang change ───────────────────────────────
window.addEventListener("langchange", () => {
  if (document.getElementById("patrocinadores-grid")) loadPatrocinadores();
  if (document.getElementById("equipo-grid"))         loadEquipo();
  if (document.getElementById("noticias-grid"))       loadNoticias("noticias-grid");
  if (document.getElementById("noticias-preview"))    loadNoticias("noticias-preview", 3);
});

// ─── 7. PAGE-SPECIFIC BOOTSTRAP ─────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("patrocinadores-grid")) loadPatrocinadores();
  if (document.getElementById("equipo-grid"))         loadEquipo();
  if (document.getElementById("noticias-grid"))       loadNoticias("noticias-grid");
  if (document.getElementById("noticias-preview"))    loadNoticias("noticias-preview", 3);
});
