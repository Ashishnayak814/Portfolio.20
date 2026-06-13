/* ===================================================
   PORTFOLIO — script.js
=================================================== */

/* ---- NAVBAR scroll effect ---- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
  updateActiveNav();
}, { passive: true });

/* ---- Active nav highlight on scroll ---- */
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY + 120;
  sections.forEach(sec => {
    const top    = sec.offsetTop;
    const height = sec.offsetHeight;
    const id     = sec.getAttribute('id');
    const link   = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      link.classList.toggle('active', scrollY >= top && scrollY < top + height);
    }
  });
}

/* ---- Hamburger menu ---- */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');
const talkBtn   = document.querySelector('.btn-talk');

hamburger.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  talkBtn.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
  // Animate spans
  const spans = hamburger.querySelectorAll('span');
  if (open) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

// Close menu on nav link click
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    talkBtn.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

/* ---- Scroll-reveal (fade-up) ---- */
const fadeEls = document.querySelectorAll('.fade-up');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => revealObs.observe(el));


/* ---- Smooth scroll for all anchor links ---- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

/* ---- Parallax hero glow on mouse move ---- */
const heroBgGlow = document.querySelector('.hero-bg-glow');
document.addEventListener('mousemove', e => {
  if (!heroBgGlow) return;
  const x = (e.clientX / window.innerWidth  - 0.5) * 30;
  const y = (e.clientY / window.innerHeight - 0.5) * 30;
  heroBgGlow.style.transform = `translate(${x}px, ${y}px)`;
});


/* ==========================
   EMAILJS CONTACT FORM
========================== */

emailjs.init("9IhjNkGK2QjLiKgaQ");

document
  .getElementById("contact-form")
  .addEventListener("submit", function (e) {

    e.preventDefault();

    emailjs.sendForm(
      "service_bl0zdq6",
      "template_o77emhn",
      this
    )
    .then(function () {

      alert("Message Sent Successfully!");

      document
        .getElementById("contact-form")
        .reset();

    })
    .catch(function (error) {

      console.error("EmailJS Error:", error);

      alert("Failed to send message.");

    });

});
/* ===================================================
   SKILL PROGRESS BARS — animate on scroll
=================================================== */
const skillBarFills = document.querySelectorAll('.skill-bar-fill');

const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      const targetWidth = fill.getAttribute('data-width');
      // small delay so the wrapper fade-up plays first
      setTimeout(() => {
        fill.style.width = targetWidth + '%';
      }, 200);
      barObserver.unobserve(fill);
    }
  });
}, { threshold: 0.3 });

skillBarFills.forEach(fill => barObserver.observe(fill));

/* ==========================
   SAFE TYPING EFFECT (NO DOM BREAK)
========================== */

const para = document.querySelector(".about-desc");

// store original HTML safely
const fullText = para.innerHTML;

para.innerHTML = ""; // start empty visually only
para.classList.add("typing");

let i = 0;

function type() {
  if (i < fullText.length) {
    para.innerHTML = fullText.substring(0, i);
    i++;
    setTimeout(type, 12);
  } else {
    para.classList.remove("typing");
  }
}

window.addEventListener("load", type);
/* ========== PROGRESS ANIMATION ========== */

const fills = document.querySelectorAll(".fill");

fills.forEach(bar => {
  let val = bar.getAttribute("data-val");
  bar.style.width = val + "%";
});

/* =========================
   GUARANTEED WORKING ANIMATION
========================= */

window.addEventListener("load", () => {

  const fills = document.querySelectorAll(".fill");

  function animateBars() {
    fills.forEach(bar => {
      let val = bar.getAttribute("data-val");
      bar.style.width = val + "%";
    });
  }

  // direct run (no scroll dependency)
  setTimeout(animateBars, 500);

});