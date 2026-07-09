// ============================================
// Loader
// ============================================
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  setTimeout(() => loader.classList.add("hidden"), 600);
});

// ============================================
// Year in footer
// ============================================
document.getElementById("year").textContent = new Date().getFullYear();

// ============================================
// Theme toggle (dark / light)
// ============================================
const themeToggle = document.getElementById("theme-toggle");
const root = document.documentElement;
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme) root.setAttribute("data-theme", savedTheme);

themeToggle.addEventListener("click", () => {
  const current = root.getAttribute("data-theme") === "light" ? "dark" : "light";
  root.setAttribute("data-theme", current);
  localStorage.setItem("portfolio-theme", current);
});

// ============================================
// Nav background on scroll
// ============================================
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 20);
}, { passive: true });

// ============================================
// Mobile menu toggle
// ============================================
const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobile-menu");
burger.addEventListener("click", () => {
  const isOpen = mobileMenu.classList.toggle("open");
  burger.setAttribute("aria-expanded", isOpen);
});
mobileMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  });
});

// ============================================
// Custom cursor
// ============================================
const cursorDot = document.getElementById("cursor-dot");
const cursorRing = document.getElementById("cursor-ring");
let ringX = 0, ringY = 0, targetX = 0, targetY = 0;

window.addEventListener("mousemove", (e) => {
  targetX = e.clientX; targetY = e.clientY;
  cursorDot.style.left = `${e.clientX}px`;
  cursorDot.style.top = `${e.clientY}px`;
});

function animateRing() {
  ringX += (targetX - ringX) * 0.18;
  ringY += (targetY - ringY) * 0.18;
  cursorRing.style.left = `${ringX}px`;
  cursorRing.style.top = `${ringY}px`;
  requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll("a, button, .tilt-card, input, select, textarea").forEach(el => {
  el.addEventListener("mouseenter", () => cursorRing.classList.add("active"));
  el.addEventListener("mouseleave", () => cursorRing.classList.remove("active"));
});

// ============================================
// Hero canvas particles
// ============================================
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}

function initParticles() {
  const count = Math.min(70, Math.floor((canvas.width * canvas.height) / 18000));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
    r: Math.random() * 1.6 + 0.6
  }));
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();

  particles.forEach(p => {
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.5;
    ctx.fill();
  });

  // connecting lines between nearby particles
  ctx.globalAlpha = 0.12;
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 110) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = accent;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(drawParticles);
}

if (canvas) {
  resizeCanvas();
  initParticles();
  drawParticles();
  window.addEventListener("resize", () => { resizeCanvas(); initParticles(); });
}

// ============================================
// Typewriter effect
// ============================================
const typewriterEl = document.getElementById("typewriter");
const phrases = ["computer vision.", "data pipelines.", "predictive models.", "clear dashboards."];
let phraseIndex = 0, charIndex = 0, deleting = false;

function typeLoop() {
  const current = phrases[phraseIndex];
  if (!deleting) {
    charIndex++;
    typewriterEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1400);
      return;
    }
  } else {
    charIndex--;
    typewriterEl.textContent = current.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }
  setTimeout(typeLoop, deleting ? 40 : 70);
}
if (typewriterEl) typeLoop();

// ============================================
// Scroll reveal
// ============================================
const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
revealEls.forEach(el => revealObserver.observe(el));

// ============================================
// Circular skill rings
// ============================================
const ringFills = document.querySelectorAll(".ring__fill");
const CIRC = 2 * Math.PI * 52; // r=52

const ringObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const pct = parseFloat(el.getAttribute("data-pct")) || 0;
      const offset = CIRC - (pct / 100) * CIRC;
      el.style.strokeDasharray = CIRC;
      el.style.strokeDashoffset = offset;
      ringObserver.unobserve(el);
    }
  });
}, { threshold: 0.4 });
ringFills.forEach(el => ringObserver.observe(el));

// ============================================
// 3D tilt cards
// ============================================
document.querySelectorAll(".tilt-card").forEach(card => {
  const inner = card.querySelector(".tilt-card__inner");
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * -16;
    const rotateY = ((x / rect.width) - 0.5) * 16;
    inner.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(6px)`;
  });
  card.addEventListener("mouseleave", () => {
    inner.style.transform = "rotateX(0) rotateY(0)";
  });
});

// ============================================
// Testimonials carousel
// ============================================
const track = document.getElementById("carousel-track");
const dotsWrap = document.getElementById("carousel-dots");
if (track) {
  const slides = track.children.length;
  for (let i = 0; i < slides; i++) {
    const dot = document.createElement("button");
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goToSlide(i));
    dotsWrap.appendChild(dot);
  }
  let current = 0;
  function goToSlide(i) {
    current = i;
    track.style.transform = `translateX(-${i * 100}%)`;
    [...dotsWrap.children].forEach((d, idx) => d.classList.toggle("active", idx === i));
  }
  setInterval(() => goToSlide((current + 1) % slides), 6000);
}

// ============================================
// Animated counters
// ============================================
const counters = document.querySelectorAll(".counter__num");
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.getAttribute("data-target"), 10) || 0;
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 40));
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = current;
      }, 30);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counters.forEach(el => counterObserver.observe(el));

// ============================================
// Active nav link on scroll (scroll-spy)
// ============================================
const sections = ["about", "skills", "stack", "experience", "projects", "contact"]
  .map(id => document.getElementById(id))
  .filter(Boolean);
const navLinks = document.querySelectorAll("[data-nav]");
const setActive = (id) => {
  navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${id}`));
};
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
}, { threshold: 0.5 });
sections.forEach(section => sectionObserver.observe(section));

// ============================================
// Contact form submission (FormSubmit.co)
// ============================================
// SETUP: replace YOUR_EMAIL_HERE with your email, submit once, then click
// the confirmation link FormSubmit emails you. After that, every submission
// lands directly in your inbox — no backend required.
const FORM_ENDPOINT = "https://formsubmit.co/ajax/YOUR_EMAIL_HERE";
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const submitBtn = document.getElementById("form-submit");

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (contactForm._honey.value) return;

    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const topic = contactForm.topic.value;
    const message = contactForm.message.value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = "please fill in your name, email, and message.";
      formStatus.dataset.state = "error";
      return;
    }

    submitBtn.disabled = true;
    submitBtn.querySelector(".btn-label").textContent = "sending...";
    formStatus.textContent = "";
    formStatus.dataset.state = "sending";

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, "type of query": topic, message, _subject: `Portfolio contact: ${topic}` })
      });
      if (!response.ok) throw new Error("Request failed");
      formStatus.textContent = "message sent — I'll get back to you soon.";
      formStatus.dataset.state = "success";
      contactForm.reset();
    } catch (err) {
      formStatus.textContent = "something went wrong — try emailing me directly instead.";
      formStatus.dataset.state = "error";
    } finally {
      submitBtn.disabled = false;
      submitBtn.querySelector(".btn-label").textContent = "send message";
    }
  });
}

// ============================================
// Command terminal
// ============================================
const terminalToggle = document.getElementById("terminal-toggle");
const terminal = document.getElementById("terminal");
const terminalClose = document.getElementById("terminal-close");
const terminalBody = document.getElementById("terminal-body");
const terminalInput = document.getElementById("terminal-input");

const terminalCommands = {
  help: "available commands: help, about, projects, contact, clear",
  about: "Your Name — B.Tech CSE (AI & ML) student at ABES Engineering College. Building computer vision, data, and analytics projects.",
  projects: "Road Guardian (YOLO pothole detection), Heat Prediction AI, Data Analytics Dashboard. Scroll to the projects section for details.",
  contact: "Reach out via the contact form below, or email you@example.com directly."
};

function openTerminal() { terminal.classList.add("open"); terminalInput.focus(); }
function closeTerminal() { terminal.classList.remove("open"); }

terminalToggle.addEventListener("click", () => {
  terminal.classList.contains("open") ? closeTerminal() : openTerminal();
});
terminalClose.addEventListener("click", closeTerminal);

terminalInput.addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;
  const raw = terminalInput.value.trim();
  const cmd = raw.toLowerCase();
  const line = document.createElement("p");
  line.innerHTML = `<span class="t-accent">&gt; ${raw}</span>`;
  terminalBody.appendChild(line);

  if (cmd === "clear") {
    terminalBody.innerHTML = "";
  } else if (cmd === "projects" || cmd === "about" || cmd === "contact" || cmd === "help") {
    const resp = document.createElement("p");
    resp.textContent = terminalCommands[cmd];
    terminalBody.appendChild(resp);
    if (cmd !== "help") {
      const el = document.getElementById(cmd);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  } else if (cmd) {
    const resp = document.createElement("p");
    resp.textContent = `command not found: ${raw} — type help for a list of commands.`;
    terminalBody.appendChild(resp);
  }
  terminalInput.value = "";
  terminalBody.scrollTop = terminalBody.scrollHeight;
});

// ============================================
// Konami code easter egg
// ============================================
const konamiSequence = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
let konamiProgress = 0;
const konamiOverlay = document.getElementById("konami-overlay");

window.addEventListener("keydown", (e) => {
  const expected = konamiSequence[konamiProgress];
  if (e.key === expected) {
    konamiProgress++;
    if (konamiProgress === konamiSequence.length) {
      konamiOverlay.classList.add("show");
      setTimeout(() => konamiOverlay.classList.remove("show"), 3000);
      konamiProgress = 0;
    }
  } else {
    konamiProgress = (e.key === konamiSequence[0]) ? 1 : 0;
  }
});
