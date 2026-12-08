// ——— Config ———
// The one place the contact address is written down. index.html carries it in
// two mailto: links; if it changes, change it in all three.
const CONTACT_ADDRESS = "salvatore.esp95@gmail.com";

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ——— Typewriter effect ———
  const phrases = [
    "I'm a Machine Learning Engineer",
    "I'm a Roboticist",
  ];
  const target = document.getElementById("rotating-text");
  if (!target) {
    /* no-op: hero markup absent */
  } else if (prefersReducedMotion) {
    target.textContent = phrases[0];
  } else {
    let idx = 0, charPos = 0, deleting = false;
    function tick() {
      const fullText = phrases[idx];
      if (!deleting) {
        target.textContent = fullText.slice(0, charPos + 1);
        charPos++;
        if (charPos === fullText.length) {
          deleting = true;
          return setTimeout(tick, 1600);
        }
      } else {
        target.textContent = fullText.slice(0, charPos - 1);
        charPos--;
        if (charPos === 0) {
          deleting = false;
          idx = (idx + 1) % phrases.length;
        }
      }
      setTimeout(tick, deleting ? 60 : 130);
    }
    tick();
  }

  // ——— Theme toggle (persisted; initial state set by theme-init.js) ———
  const themeToggle = document.querySelector(".theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const light = document.documentElement.classList.toggle("light-mode");
      try { localStorage.setItem("theme", light ? "light" : "dark"); }
      catch (_) { /* storage blocked */ }
    });
  }

  // ——— Scrollspy: highlight the nav link for the section in view ———
  const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  const sections = navLinks
    .map((a) => document.getElementById(a.hash.slice(1)))
    .filter(Boolean);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) =>
        a.classList.toggle("active", a.hash === `#${entry.target.id}`));
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  sections.forEach((s) => spy.observe(s));

  // ——— Videos: play only while visible; honour reduced motion ———
  const videos = document.querySelectorAll("video");
  if (prefersReducedMotion) {
    videos.forEach((v) => { v.removeAttribute("autoplay"); v.pause(); });
  } else {
    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach(({ target: v, isIntersecting }) => {
        if (isIntersecting) v.play().catch(() => {});
        else v.pause();
      });
    }, { threshold: 0.2 });
    videos.forEach((v) => videoObserver.observe(v));
  }

  // ——— Scroll-reveal cards ———
  const revealEls = document.querySelectorAll(".reveal");
  if (prefersReducedMotion) {
    revealEls.forEach((el) => el.classList.add("visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.1 });
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  // ——— Email links: mailto opens normally; copy address as a courtesy ———
  // Both the header icon and the contact card, so a visitor with no mail
  // client configured still leaves with the address in hand.
  document.querySelectorAll(".email-link").forEach((link) => {
    link.addEventListener("click", () => {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(CONTACT_ADDRESS)
        .then(() => showEmailNotification("Email address copied to clipboard"))
        .catch(() => {});
    });
  });

  // ——— Casual download deterrent ———
  // Blocks right-click + drag-to-save. Anyone with DevTools can still
  // grab the files; static hosting can't enforce real download protection.
  document.querySelectorAll("img, video").forEach((el) => {
    el.addEventListener("contextmenu", (e) => e.preventDefault());
    el.addEventListener("dragstart",   (e) => e.preventDefault());
    el.setAttribute("draggable", "false");
  });

  // ——— Footer year ———
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Show email notification
  function showEmailNotification(message) {
    const existing = document.querySelector(".email-notification");
    if (existing) existing.remove();

    const notification = document.createElement("div");
    notification.className = "email-notification";
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
      notification.classList.add("leaving");
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }
});
