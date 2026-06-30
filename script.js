const header = document.querySelector('[data-header]');
const nav = document.querySelector('[data-nav]');
const toggle = document.querySelector('[data-nav-toggle]');
const loader = document.querySelector('[data-loader]');
const topButton = document.querySelector('[data-top]');
const sections = [...document.querySelectorAll('.section-watch[id]')];
const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];

window.addEventListener('load', () => {
  loader?.classList.add('is-hidden');
});

const syncChrome = () => {
  const scrolled = window.scrollY > 24;
  header.classList.toggle('is-scrolled', scrolled);
  topButton.classList.toggle('is-visible', window.scrollY > 520);
};

syncChrome();
window.addEventListener('scroll', syncChrome, { passive: true });

toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(isOpen));
});

nav.addEventListener('click', (event) => {
  if (event.target.tagName === 'A') {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }
});

topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll('.reveal').forEach((item) => revealObserver.observe(item));

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-45% 0px -48% 0px', threshold: 0 });

sections.forEach((section) => sectionObserver.observe(section));

const animateCount = (el) => {
  const target = Number(el.dataset.count);
  const duration = 1100;
  const start = performance.now();
  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(target * eased);
    el.textContent = target >= 1000 ? `+${value.toLocaleString('pt-BR')}` : `+${value}`;
    if (progress < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateCount(entry.target);
      countObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.8 });

document.querySelectorAll('[data-count]').forEach((count) => countObserver.observe(count));

document.querySelectorAll('.ripple').forEach((button) => {
  button.addEventListener('click', (event) => {
    const rect = button.getBoundingClientRect();
    const ink = document.createElement('span');
    const size = Math.max(rect.width, rect.height);
    ink.className = 'ink';
    ink.style.width = ink.style.height = `${size}px`;
    ink.style.left = `${event.clientX - rect.left - size / 2}px`;
    ink.style.top = `${event.clientY - rect.top - size / 2}px`;
    button.appendChild(ink);
    ink.addEventListener('animationend', () => ink.remove(), { once: true });
  });
});

const lightbox = document.querySelector('[data-lightbox-view]');
const lightboxImg = document.querySelector('[data-lightbox-img]');
const closeLightbox = () => {
  lightbox.hidden = true;
  lightboxImg.removeAttribute('src');
};

document.querySelectorAll('[data-lightbox]').forEach((item) => {
  item.addEventListener('click', () => {
    lightboxImg.src = item.dataset.lightbox;
    lightbox.hidden = false;
  });
});

document.querySelector('[data-close]').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});
window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !lightbox.hidden) closeLightbox();
});

const compare = document.querySelector('[data-compare]');
const range = document.querySelector('[data-range]');
const after = document.querySelector('[data-after]');
const handle = document.querySelector('[data-handle]');
const setCompare = (value) => {
  after.style.width = `${value}%`;
  handle.style.left = `${value}%`;
};
range.addEventListener('input', () => setCompare(range.value));
compare.addEventListener('pointermove', (event) => {
  if (event.buttons !== 1) return;
  const rect = compare.getBoundingClientRect();
  const value = Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100));
  range.value = value;
  setCompare(value);
});
