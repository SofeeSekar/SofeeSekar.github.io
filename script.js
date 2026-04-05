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
  '.skill-card, .timeline-item, .project-card, .edu-card, .class-card, .about-grid, .contact-grid, .hero-content, .hero-stats'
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

// ── HAMBURGER MENU ──
document.getElementById('hamburger').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('mobile-open');
});

// ── EMAILJS CONFIG ──
// ① Go to https://www.emailjs.com and sign up free
// ② Add your Gmail under Email Services → copy the Service ID
// ③ Create two templates (one to the student, one to yourself) → copy Template IDs
// ④ Get your Public Key from Account → API Keys
// ⑤ Replace the placeholders below
const EJS_PUBLIC_KEY           = 'YOUR_PUBLIC_KEY';      // ← replace
const EJS_SERVICE_ID           = 'YOUR_SERVICE_ID';      // ← replace
const EJS_TEMPLATE_STUDENT     = 'YOUR_TEMPLATE_STUDENT';// ← replace (confirmation to registrant)
const EJS_TEMPLATE_HOST        = 'YOUR_TEMPLATE_HOST';   // ← replace (notification to you)

// Template variables available in EmailJS:  {{student_name}}, {{student_email}},
// {{student_phone}}, {{class_title}}, {{class_date}}, {{class_location}}

if (EJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
  emailjs.init({ publicKey: EJS_PUBLIC_KEY });
}

// ── CLASSES REGISTRATION ──
let activeClass = {};

// Open modal when Register button is clicked
document.querySelectorAll('.register-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    activeClass = {
      title:       btn.dataset.title,
      date:        btn.dataset.date,
      end:         btn.dataset.end,
      displayDate: btn.dataset.displayDate,
      location:    btn.dataset.location,
      desc:        btn.dataset.desc
    };
    document.getElementById('modal-class-title').textContent = activeClass.title;
    document.getElementById('modal-class-date').innerHTML =
      `<i class="fas fa-calendar-alt"></i> ${activeClass.displayDate}`;
    document.getElementById('reg-form').style.display = 'flex';
    document.getElementById('reg-success').style.display = 'none';
    document.getElementById('reg-form').reset();
    document.getElementById('reg-modal').classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

// Close modal
function closeModal() {
  document.getElementById('reg-modal').classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-done').addEventListener('click', closeModal);
document.getElementById('reg-modal').addEventListener('click', e => {
  if (e.target === document.getElementById('reg-modal')) closeModal();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// Generate and download .ics calendar invite
function downloadICS(title, dtStart, dtEnd, description, location) {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const uid   = `${Date.now()}-${Math.random().toString(36).substr(2,9)}@sofeesekar`;
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Sofia Sekar AI Classes//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${title} — Sofia Sekar AI Classes`,
    `DESCRIPTION:${description}\\nZoom link will be emailed to you before the class.`,
    `LOCATION:${location}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url  = URL.createObjectURL(blob);
  const a    = Object.assign(document.createElement('a'), { href: url, download: `${title.replace(/[^a-z0-9]/gi,'_')}.ics` });
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Handle registration form submit
document.getElementById('reg-form').addEventListener('submit', async e => {
  e.preventDefault();
  const submitBtn = document.getElementById('reg-submit');
  const name  = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const phone = document.getElementById('reg-phone').value.trim() || 'Not provided';

  submitBtn.innerHTML = 'Registering… <i class="fas fa-spinner fa-spin"></i>';
  submitBtn.disabled = true;

  const params = {
    student_name:   name,
    student_email:  email,
    student_phone:  phone,
    class_title:    activeClass.title,
    class_date:     activeClass.displayDate,
    class_location: activeClass.location
  };

  // Send emails if EmailJS is configured
  if (EJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY') {
    try {
      await Promise.all([
        emailjs.send(EJS_SERVICE_ID, EJS_TEMPLATE_STUDENT, params),
        emailjs.send(EJS_SERVICE_ID, EJS_TEMPLATE_HOST,    params)
      ]);
    } catch (err) {
      console.warn('EmailJS error:', err);
    }
  }

  // Always download the calendar invite (.ics) — works with no setup
  downloadICS(
    activeClass.title,
    activeClass.date,
    activeClass.end,
    activeClass.desc,
    activeClass.location
  );

  // Show success state
  document.getElementById('reg-form').style.display    = 'none';
  document.getElementById('reg-success').style.display = 'block';
  submitBtn.innerHTML = 'Confirm Registration <i class="fas fa-check"></i>';
  submitBtn.disabled  = false;
});
