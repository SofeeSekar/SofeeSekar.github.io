// ── NAVBAR SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ── TYPED TAG ANIMATION ──
const tags = ['AI/ML Engineer', '.NET Architect', 'LLM Specialist', 'Cloud Engineer', 'Team Lead'];
let tagIdx = 0, charIdx = 0, deleting = false;
const typedEl = document.querySelector('.typed-tag');

function typeEffect() {
  const current = tags[tagIdx];
  if (deleting) {
    typedEl.textContent = current.substring(0, --charIdx);
    if (charIdx === 0) { deleting = false; tagIdx = (tagIdx + 1) % tags.length; setTimeout(typeEffect, 400); return; }
    setTimeout(typeEffect, 60);
  } else {
    typedEl.textContent = current.substring(0, ++charIdx);
    if (charIdx === current.length) { deleting = true; setTimeout(typeEffect, 2000); return; }
    setTimeout(typeEffect, 100);
  }
}
typeEffect();

// ── FADE IN ON SCROLL ──
const fadeEls = document.querySelectorAll(
  '.skill-card, .timeline-item, .project-card, .edu-card, .about-grid, .contact-grid, .hero-content, .hero-stats'
);
fadeEls.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => observer.observe(el));

// ── ACTIVE NAV LINK ──
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--white)' : '';
  });
});

// ── CONTACT FORM ──
function handleSubmit(e) {
  e.preventDefault();
  const note = document.getElementById('form-note');
  note.textContent = '✓ Message sent! I\'ll get back to you soon.';
  e.target.reset();
  setTimeout(() => note.textContent = '', 4000);
}

// ── FOOTER YEAR ──
document.getElementById('year').textContent = new Date().getFullYear();

// ── SMOOTH NAV CLICK ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
  });
});
