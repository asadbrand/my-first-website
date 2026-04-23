// =====================================================
//   PORTFOLIO — script.js
//   Author: Alex Khan
// =====================================================


/* ---- CUSTOM CURSOR ---- */
const cursor    = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');

let mouseX = 0, mouseY = 0;
let curX = 0,   curY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top  = mouseY + 'px';
});

// Smooth cursor follow
function animateCursor() {
  curX += (mouseX - curX) * 0.12;
  curY += (mouseY - curY) * 0.12;
  cursor.style.left = curX + 'px';
  cursor.style.top  = curY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Hide cursor when leaving window
document.addEventListener('mouseleave', () => {
  cursor.style.opacity    = '0';
  cursorDot.style.opacity = '0';
});
document.addEventListener('mouseenter', () => {
  cursor.style.opacity    = '1';
  cursorDot.style.opacity = '1';
});


/* ---- PAGE LOADER ---- */
const loader = document.getElementById('loader');

window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = 'auto';
    // Start entrance animations after load
    triggerHeroAnimations();
  }, 1600);
});

// Prevent scroll while loading
document.body.style.overflow = 'hidden';


/* ---- HERO ENTRANCE ANIMATION ---- */
function triggerHeroAnimations() {
  const heroEls = document.querySelectorAll(
    '.hero-eyebrow, .hero-title .title-row, .hero-desc, .hero-actions, .hero-stats, .hero-scroll'
  );
  heroEls.forEach((el, i) => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${i * 0.1}s,
                           transform 0.8s cubic-bezier(0.16,1,0.3,1) ${i * 0.1}s`;
    requestAnimationFrame(() => {
      el.style.opacity   = '1';
      el.style.transform = 'translateY(0)';
    });
  });
}


/* ---- NAVBAR SCROLL EFFECT ---- */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  updateActiveNav();
});


/* ---- ACTIVE NAV HIGHLIGHT ---- */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-link');

function updateActiveNav() {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 200) {
      current = sec.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = '#f5f3ee';
    }
  });
}


/* ---- HAMBURGER MOBILE MENU ---- */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  // Animate hamburger lines
  const lines = hamburger.querySelectorAll('span');
  if (isOpen) {
    lines[0].style.transform = 'translateY(6px) rotate(45deg)';
    lines[1].style.opacity   = '0';
    lines[2].style.transform = 'translateY(-6px) rotate(-45deg)';
    document.body.style.overflow = 'hidden';
  } else {
    lines[0].style.transform = '';
    lines[1].style.opacity   = '';
    lines[2].style.transform = '';
    document.body.style.overflow = '';
  }
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => {
      s.style.transform = '';
      s.style.opacity   = '';
    });
    document.body.style.overflow = '';
  });
});


/* ---- SCROLL REVEAL ANIMATION ---- */
const revealEls = document.querySelectorAll(
  '.section-eyebrow, .section-title, .about-body, .about-tags, ' +
  '.project-item, .skill-card, .contact-title, .contact-sub, .email-link, .social-row'
);

revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  // Stagger sibling elements
  const parent = el.parentElement;
  const siblings = [...parent.children];
  const idx = siblings.indexOf(el);
  if (idx > 0) el.classList.add(`reveal-delay-${Math.min(idx, 4)}`);
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));


/* ---- COUNTER ANIMATION ---- */
const counters = document.querySelectorAll('.stat-num[data-count]');

function animateCounter(el) {
  const target   = parseInt(el.dataset.count);
  const duration = 1800;
  const start    = performance.now();

  function update(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out expo
    const eased = 1 - Math.pow(1 - progress, 4);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(c => counterObserver.observe(c));


/* ---- PROJECT ITEMS HOVER TILT ---- */
document.querySelectorAll('.project-item').forEach(item => {
  item.addEventListener('mousemove', (e) => {
    const rect   = item.getBoundingClientRect();
    const x      = (e.clientX - rect.left) / rect.width  - 0.5;
    const y      = (e.clientY - rect.top)  / rect.height - 0.5;
    item.style.transform = `perspective(600px) rotateX(${-y * 2}deg) rotateY(${x * 2}deg)`;
  });
  item.addEventListener('mouseleave', () => {
    item.style.transform = '';
  });
});


/* ---- SMOOTH ANCHOR LINKS ---- */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ---- TYPING EFFECT — Contact Title ---- */
function typeEffect(el, text, speed = 55) {
  el.textContent = '';
  let i = 0;
  const interval = setInterval(() => {
    el.textContent += text[i];
    i++;
    if (i >= text.length) clearInterval(interval);
  }, speed);
}

const contactTitle = document.querySelector('.contact-title');
if (contactTitle) {
  const contactObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        typeEffect(contactTitle, contactTitle.textContent.trim());
        contactObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  contactObserver.observe(contactTitle);
}


/* ---- FOOTER YEAR AUTO-UPDATE ---- */
const yearEl = document.querySelector('.footer span');
if (yearEl) {
  const year = new Date().getFullYear();
  yearEl.textContent = yearEl.textContent.replace('2026', year);
}