/* ==============================================
   PORTFOLIO - script.js
   Author: Tirunam Guravaiah
   ============================================== */

/* ================================================
   1. CUSTOM CURSOR
   ================================================ */
const dot = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');

if (dot && ring) {
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  (function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    requestAnimationFrame(animateRing);
  })();

  document
    .querySelectorAll('a, button, .project-card, .ficon, .social-link, input, textarea')
    .forEach(function (el) {
      el.addEventListener('mouseenter', function () {
        ring.classList.add('hovered');
        dot.classList.add('hovered');
      });
      el.addEventListener('mouseleave', function () {
        ring.classList.remove('hovered');
        dot.classList.remove('hovered');
      });
    });

  document.addEventListener('mousedown', function () {
    ring.classList.add('clicked');
    dot.classList.add('clicked');
  });
  document.addEventListener('mouseup', function () {
    ring.classList.remove('clicked');
    dot.classList.remove('clicked');
  });
}

/* ================================================
   2. PARTICLES
   ================================================ */
const pc = document.getElementById('particles');
if (pc) {
  for (let i = 0; i < 45; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = (Math.random() * 2.5 + 1).toFixed(2);
    p.style.cssText =
      'left:' + Math.random() * 100 + '%;' +
      'top:' + Math.random() * 100 + '%;' +
      'width:' + size + 'px;' +
      'height:' + size + 'px;' +
      'animation-delay:' + (Math.random() * 10).toFixed(2) + 's;' +
      'animation-duration:' + (Math.random() * 12 + 8).toFixed(2) + 's;' +
      'opacity:' + (Math.random() * 0.4 + 0.1).toFixed(2);
    pc.appendChild(p);
  }
}

/* ================================================
   3. HAMBURGER MENU TOGGLE
   ================================================ */
function toggleMenu() {
  const navLinks = document.getElementById('navLinks');
  if (navLinks) navLinks.classList.toggle('open');
}

document.querySelectorAll('.nav-links a').forEach(function (link) {
  link.addEventListener('click', function () {
    const navLinks = document.getElementById('navLinks');
    if (navLinks) navLinks.classList.remove('open');
  });
});

/* ================================================
   4. NAVBAR SCROLL & ACTIVE LINK
   ================================================ */
window.addEventListener('scroll', function () {
  const navbar = document.getElementById('navbar');
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }

  let current = '';
  document.querySelectorAll('section[id]').forEach(function (section) {
    if (window.scrollY >= section.offsetTop - 160) {
      current = section.id;
    }
  });

  document.querySelectorAll('.nav-links a').forEach(function (link) {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
});

/* ================================================
   5. SCROLL-TRIGGERED FADE ANIMATIONS
   ================================================ */
const animationObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.1 }
);

document
  .querySelectorAll('.fade-in, .fade-in-left, .fade-in-right')
  .forEach(function (el) {
    animationObserver.observe(el);
  });

/* ================================================
   6. TYPEWRITER EFFECT
   ================================================ */
const roles = ['Frontend Developer', 'React.js Developer', 'Java & Fullstack Dev', 'AI/ML Enthusiast'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typedEl = document.getElementById('typed-text');

function typeWriter() {
  if (!typedEl) return;
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    charIndex--;
    typedEl.textContent = currentRole.slice(0, charIndex);
  } else {
    charIndex++;
    typedEl.textContent = currentRole.slice(0, charIndex);
  }

  if (!isDeleting && charIndex === currentRole.length) {
    isDeleting = true;
    setTimeout(typeWriter, 1800);
    return;
  }

  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeWriter, 300);
    return;
  }

  setTimeout(typeWriter, isDeleting ? 55 : 95);
}

typeWriter();

/* ================================================
   7. CONTACT FORM — SEND BUTTON FEEDBACK
   ================================================ */
const contactForm = document.getElementById('contactForm');
const sendBtn = document.getElementById('sendBtn');

if (contactForm && sendBtn) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('contactName')?.value.trim() || '';
    const email = document.getElementById('contactEmail')?.value.trim() || '';
    const subject = document.getElementById('contactSubject')?.value.trim() || 'Portfolio Inquiry';
    const message = document.getElementById('contactMessage')?.value.trim() || '';

    if (!name || !email || !message) {
      sendBtn.innerHTML = 'Please fill required fields';
      sendBtn.style.background = '#ef4444';
      setTimeout(function () {
        sendBtn.innerHTML = 'Send Message&nbsp;<i class="fas fa-paper-plane"></i>';
        sendBtn.style.background = '';
      }, 2200);
      return;
    }

    sendBtn.innerHTML = 'Message Sent! &#10003;';
    sendBtn.style.background = '#00c878';
    sendBtn.disabled = true;

    const mailtoUrl =
      'mailto:tguravaiah327@gmail.com?subject=' +
      encodeURIComponent(subject + ' - from ' + name) +
      '&body=' +
      encodeURIComponent('From: ' + name + ' (' + email + ')\n\n' + message);
    window.location.href = mailtoUrl;

    setTimeout(function () {
      contactForm.reset();
      sendBtn.innerHTML = 'Send Message&nbsp;<i class="fas fa-paper-plane"></i>';
      sendBtn.style.background = '';
      sendBtn.disabled = false;
    }, 3000);
  });
}

/* ================================================
   8. SMOOTH SCROLL FOR ANCHOR LINKS
   ================================================ */
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href.length <= 1) return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
