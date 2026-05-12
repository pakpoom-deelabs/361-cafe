/* ============================================================
   361 THREE SIX ONE — JavaScript
   ============================================================ */

/* ---------- Navbar: scroll state + active link ---------- */
const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id], footer[id]");

window.addEventListener(
  "scroll",
  () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
    highlightActiveLink();
  },
  { passive: true },
);

function highlightActiveLink() {
  let current = "";
  sections.forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - 120) {
      current = sec.id;
    }
  });
  navLinks.forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${current}`,
    );
  });
}

/* ---------- Mobile nav toggle ---------- */
const navToggle = document.getElementById("navToggle");
const navLinksList = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  const open = navLinksList.classList.toggle("open");
  navToggle.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", open);
});

navLinksList.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinksList.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

/* ---------- Scroll-reveal via Intersection Observer ---------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
);

document
  .querySelectorAll(".reveal")
  .forEach((el) => revealObserver.observe(el));

/* ---------- Stagger card grids ---------- */
function staggerCards(selector, delay = 120) {
  document.querySelectorAll(selector).forEach((card, i) => {
    card.style.transitionDelay = `${i * delay}ms`;
  });
}

staggerCards(".zone-card");
staggerCards(".menu-card");

/* ---------- Hero image slow zoom on load ---------- */
const heroImg = document.querySelector(".hero-img");
if (heroImg) {
  setTimeout(() => heroImg.classList.add("zoomed"), 200);
}

/* ---------- Smooth scroll for all anchor links ---------- */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    const offset = 70;
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - offset,
      behavior: "smooth",
    });
  });
});

/* ---------- Parallax-lite for hero ---------- */
window.addEventListener(
  "scroll",
  () => {
    if (!heroImg) return;
    const scrolled = window.scrollY;
    if (scrolled < window.innerHeight) {
      heroImg.style.transform = `scale(1) translateY(${scrolled * 0.25}px)`;
    }
  },
  { passive: true },
);
