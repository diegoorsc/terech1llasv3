/* ─── NAV: scroll shadow + mobile toggle ─── */
const navbar    = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', open);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

/* ─── FADE-IN: IntersectionObserver ─── */
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    fadeObserver.unobserve(entry.target);
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));

/* ─── ACTIVE NAV LINK on scroll ─── */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const id = entry.target.id;
    navAnchors.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
    });
  });
}, { threshold: 0.45 });

sections.forEach(s => sectionObserver.observe(s));

/* ─── DONUT CHART (SVG, vanilla) ─── */
const SEGMENTS = [
  { pct: 20, color: '#3d7a52' },  // Verde Valle — ecológico
  { pct: 20, color: '#3d78b8' },  // Azul Río — social
  { pct: 10, color: '#b85438' },  // Terracota Choapa — reserva
  { pct: 50, color: '#6a8aaa' },  // azul suave — libre disposición
];

const GAP = 5;   // gap between slices in SVG units
const R   = 68;
const CX  = 100, CY = 100;
const CIRC = 2 * Math.PI * R;

function buildDonut() {
  const svg = document.getElementById('donutChart');
  if (!svg) return;

  let offset = 0;

  SEGMENTS.forEach((seg, i) => {
    const rawLen = (seg.pct / 100) * CIRC;
    const len = Math.max(0, rawLen - GAP);

    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', CX);
    circle.setAttribute('cy', CY);
    circle.setAttribute('r', R);
    circle.setAttribute('fill', 'none');
    circle.setAttribute('stroke', seg.color);
    circle.setAttribute('stroke-width', '34');
    circle.setAttribute('stroke-linecap', 'butt');

    /* Start collapsed, then expand */
    circle.style.strokeDasharray = `0 ${CIRC}`;
    circle.style.strokeDashoffset = -offset;
    circle.style.transition = `stroke-dasharray 1.1s cubic-bezier(.4,0,.2,1) ${i * 0.12}s`;

    svg.appendChild(circle);

    /* Trigger animation next frame */
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        circle.style.strokeDasharray = `${len} ${CIRC}`;
      });
    });

    offset += rawLen;
  });
}

/* Animate only when the chart scrolls into view */
const donutEl = document.querySelector('.donut-wrap');
if (donutEl) {
  let built = false;
  const donutObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !built) {
      built = true;
      buildDonut();
      donutObserver.disconnect();
    }
  }, { threshold: 0.3 });
  donutObserver.observe(donutEl);
}

/* ─── STAT COUNTER ANIMATION ─── */
function animateCounter(el) {
  const raw = el.dataset.target;
  /* Handle non-numeric targets like "USD 1.350M" */
  const num = parseFloat(raw.replace(/[^0-9.]/g, ''));
  if (isNaN(num)) return;

  const prefix = raw.replace(/[0-9.,]+.*/, '').trim();
  const suffix = raw.replace(/^[^0-9]*[0-9.,]+/, '').trim();
  const duration = 1400;
  const start = performance.now();

  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const current = eased * num;
    const formatted = Number.isInteger(num)
      ? Math.round(current).toLocaleString('es-CL')
      : current.toFixed(raw.includes('.') ? 3 : 0).replace('.', ',');
    el.textContent = prefix + formatted + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

document.querySelectorAll('.stat-num').forEach(el => {
  const text = el.textContent.trim();
  el.dataset.target = text;

  const statObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      animateCounter(el);
      statObserver.disconnect();
    }
  }, { threshold: 0.5 });
  statObserver.observe(el);
});

/* ─── SMOOTH REVEAL for timeline nodes ─── */
document.querySelectorAll('.tl-node').forEach((node, i) => {
  node.style.transitionDelay = `${i * 0.08}s`;
  fadeObserver.observe(node);
});
