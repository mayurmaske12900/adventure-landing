/* Light, dependency-free animations + form handling */

/* ===== Intersection Observer: reveal on scroll ===== */
const animElements = document.querySelectorAll('[data-anim]');
const observerOpts = { root: null, threshold: 0.12 };

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, observerOpts);

animElements.forEach(el => {
  observer.observe(el);
});

/* Add small animation classes via JS (CSS of elements reacts to .in-view) */
document.documentElement.style.setProperty('--seen', '1');

/* ===== Simple hover parallax for hero promos (tiny effect) ===== */
document.querySelectorAll('.promo').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    card.style.transform = `translate3d(${(x - 0.5) * 6}px, ${(y - 0.5) * 6}px, 0)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ===== Smooth scroll for anchor links (native fallback already) ===== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ===== Fake search handling (real booking requires a backend) ===== */
const searchForm = document.getElementById('search-form');
searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const dest = document.getElementById('destination').value.trim() || 'Popular places';
  const date = document.getElementById('date').value || 'any date';
  const guests = document.getElementById('guests').value || '1';
  // For the mockup we show a friendly toast
  showToast(`Searching ${dest} for ${guests} guest(s) — ${date}`);
});

/* ===== Tiny toast notification ===== */
function showToast(msg) {
  let t = document.createElement('div');
  t.textContent = msg;
  t.style.position = 'fixed';
  t.style.right = '20px';
  t.style.bottom = '20px';
  t.style.background = 'linear-gradient(90deg, #60bdf2, #ff6b4a)';
  t.style.color = '#fff';
  t.style.padding = '0.6rem 1rem';
  t.style.borderRadius = '10px';
  t.style.boxShadow = '0 8px 24px rgba(10,20,40,0.18)';
  t.style.zIndex = 9999;
  t.style.fontWeight = 600;
  document.body.appendChild(t);
  setTimeout(() => t.style.opacity = '0', 2200);
  setTimeout(() => t.remove(), 2600);
}

/* ===== Add simple CSS rules for .in-view to animate (inserted programmatically) ===== */
const style = document.createElement('style');
style.innerHTML = `
  [data-anim] { opacity:0; transform: translateY(16px) scale(0.99); transition: all 700ms cubic-bezier(.22,.9,.35,1); }
  [data-anim].in-view { opacity:1; transform: translateY(0) scale(1); }
  [data-anim="zoom"] { transform: scale(0.98) translateY(6px); }
  [data-anim="zoom"].in-view { transform: scale(1) translateY(0); }
  [data-anim="fade-left"] { transform: translateX(18px); }
  [data-anim="fade-left"].in-view { transform: translateX(0); }
  .promo { transition: transform 220ms ease, box-shadow 220ms ease; }
`;
document.head.appendChild(style);
