// ============ NAV: scroll backdrop + active section highlight ============
const navbar = document.getElementById('navbar');
const navLinkEls = document.querySelectorAll('.nav-link');
const navToggle = document.getElementById('navToggle');
const navLinksWrap = document.getElementById('navLinks');

// Backdrop on scroll
const onScroll = () => {
  if (window.scrollY > 30) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu toggle
navToggle?.addEventListener('click', () => {
  navLinksWrap.classList.toggle('open');
});
navLinkEls.forEach(a => a.addEventListener('click', () => {
  navLinksWrap.classList.remove('open');
}));

// Active section highlight via IntersectionObserver
const sections = ['home', 'collection', 'lab', 'contact']
  .map(id => document.getElementById(id))
  .filter(Boolean);

const setActive = (id) => {
  navLinkEls.forEach(a => {
    a.classList.toggle('active', a.dataset.section === id);
  });
};

const navObserver = new IntersectionObserver((entries) => {
  // pick the entry with the largest intersection ratio
  let best = null;
  for (const e of entries) {
    if (e.isIntersecting && (!best || e.intersectionRatio > best.intersectionRatio)) {
      best = e;
    }
  }
  if (best) setActive(best.target.id);
}, {
  rootMargin: '-30% 0px -50% 0px',
  threshold: [0.1, 0.5, 0.9],
});

sections.forEach(s => navObserver.observe(s));

// ============ REVEAL ON SCROLL ============
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ============ CONTACT FORM (mailto fallback) ============
const form = document.getElementById('contactForm');
const note = document.getElementById('formNote');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = (data.get('name') || '').toString().trim();
  const email = (data.get('email') || '').toString().trim();
  const message = (data.get('message') || '').toString().trim();
  if (!name || !email || !message) {
    note.textContent = 'Please fill in every field before sending.';
    note.classList.remove('success');
    return;
  }
  const subject = encodeURIComponent(`Message from ${name} · Infinity Bread Museum`);
  const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
  window.location.href = `mailto:info@infinitybread.com?subject=${subject}&body=${body}`;
  note.textContent = 'Opening your mail client…';
  note.classList.add('success');
});
