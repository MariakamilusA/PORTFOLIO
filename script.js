/* ==========================================
   PORTFOLIO JAVASCRIPT – MARIAKAMILUS A
   ========================================== */

// ---- TYPEWRITER EFFECT ----
const phrases = [
  "Full Stack Developer"
];

let phraseIdx = 0;
let charIdx = 0;
let isDeleting = false;
const typeEl = document.getElementById("typewriter");

function typewrite() {
  const currentPhrase = phrases[phraseIdx];
  if (!isDeleting) {
    typeEl.textContent = currentPhrase.substring(0, charIdx + 1);
    charIdx++;
    if (charIdx === currentPhrase.length) {
      isDeleting = true;
      setTimeout(typewrite, 1800);
      return;
    }
  } else {
    typeEl.textContent = currentPhrase.substring(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
    }
  }
  const delay = isDeleting ? 60 : 90;
  setTimeout(typewrite, delay);
}

typewrite();

// ---- NAVBAR SCROLL EFFECT ----
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
  updateActiveNavLink();
});

// ---- ACTIVE NAV LINK ----
function updateActiveNavLink() {
  const sections = document.querySelectorAll("section[id]");
  const scrollPos = window.scrollY + 120;

  sections.forEach(section => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute("id");
    const navLink = document.getElementById(`nav-${id}`);
    if (navLink) {
      if (scrollPos >= top && scrollPos < bottom) {
        document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
        navLink.classList.add("active");
      }
    }
  });
}

// ---- HAMBURGER MENU ----
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  const spans = hamburger.querySelectorAll("span");
  if (navLinks.classList.contains("open")) {
    spans[0].style.transform = "rotate(45deg) translateY(7px)";
    spans[1].style.opacity = "0";
    spans[2].style.transform = "rotate(-45deg) translateY(-7px)";
  } else {
    spans[0].style.transform = "";
    spans[1].style.opacity = "";
    spans[2].style.transform = "";
  }
});

// Close on link click
navLinks.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    const spans = hamburger.querySelectorAll("span");
    spans[0].style.transform = "";
    spans[1].style.opacity = "";
    spans[2].style.transform = "";
  });
});

// ---- SMOOTH SCROLL ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

// ---- SKILL BAR ANIMATION (Intersection Observer) ----
const skillFills = document.querySelectorAll(".skill-fill");

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      const targetWidth = fill.getAttribute("data-width");
      fill.style.width = targetWidth + "%";
      skillObserver.unobserve(fill);
    }
  });
}, { threshold: 0.3 });

skillFills.forEach(fill => skillObserver.observe(fill));

// ---- REVEAL ON SCROLL ----
const revealEls = document.querySelectorAll(
  ".stat-card, .skill-category, .chip, .timeline-card, .cert-card, .edu-card, .contact-item"
);

revealEls.forEach(el => el.classList.add("reveal"));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add("visible");
      }, 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

// Staggered reveal for grid items
const staggerGroups = [
  ".about-stats-col .stat-card",
  ".skills-grid .skill-category",
  ".certs-grid .cert-card"
];

staggerGroups.forEach(selector => {
  const items = document.querySelectorAll(selector);
  items.forEach((item, idx) => {
    const original = item.style.transitionDelay || "";
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        item.style.transitionDelay = (idx * 100) + "ms";
        item.classList.add("visible");
        observer.unobserve(item);
      }
    }, { threshold: 0.1 });
    observer.observe(item);
  });
});

// ---- CONTACT FORM ----
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById("send-btn");
  btn.disabled = true;
  btn.querySelector("span").textContent = "Sending...";

  // Simulate async send
  setTimeout(() => {
    btn.querySelector("span").textContent = "Sent! ✓";
    document.getElementById("form-success").classList.add("visible");
    // Reset
    setTimeout(() => {
      document.getElementById("contact-form").reset();
      btn.disabled = false;
      btn.querySelector("span").textContent = "Send Message";
      document.getElementById("form-success").classList.remove("visible");
    }, 4000);
  }, 1200);
}

// ---- CURSOR GLOW EFFECT (subtle) ----
let cursorGlow = null;

function createCursorGlow() {
  cursorGlow = document.createElement("div");
  cursorGlow.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
    transform: translate(-50%, -50%);
    transition: left 0.3s ease, top 0.3s ease;
  `;
  document.body.appendChild(cursorGlow);
}

createCursorGlow();

document.addEventListener("mousemove", (e) => {
  if (cursorGlow) {
    cursorGlow.style.left = e.clientX + "px";
    cursorGlow.style.top = e.clientY + "px";
  }
});

// ---- SECTION COUNTER ANIMATION (stats) ----
function animateCount(el, target, suffix) {
  let start = 0;
  const duration = 1500;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// Mark DOM ready
console.log("✅ Portfolio ready – MARIAKAMILUS A");
