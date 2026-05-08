const body = document.body;
const header = document.querySelector(".header");
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");
const scrollTopBtn = document.getElementById("scrollTop");

const typewriterText = "Commerce student & Data-driven AI Enthusiast.";
const typewriterEl = document.getElementById("typewriter");
let typeIndex = 0;

function runTypewriter() {
  if (typeIndex <= typewriterText.length) {
    typewriterEl.textContent = typewriterText.slice(0, typeIndex);
    typeIndex += 1;
    setTimeout(runTypewriter, 55);
  } else {
    typewriterEl.classList.add("typed");
  }
}

function applyTheme(mode) {
  const light = mode === "light";
  body.classList.toggle("light", light);
  themeIcon.className = light ? "fa-solid fa-sun" : "fa-solid fa-moon";
  localStorage.setItem("portfolio-theme", mode);
}

const savedTheme = localStorage.getItem("portfolio-theme");
applyTheme(savedTheme || "dark");

themeToggle.addEventListener("click", () => {
  const nextMode = body.classList.contains("light") ? "dark" : "light";
  applyTheme(nextMode);
});

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16, rootMargin: "0px 0px -50px 0px" }
);

revealEls.forEach((el) => revealObserver.observe(el));

window.addEventListener("scroll", () => {
  const y = window.scrollY;
  header.classList.toggle("scrolled", y > 40);
  scrollTopBtn.classList.toggle("show", y > 350);
  updateActiveLink(y);
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const sections = [...document.querySelectorAll("main section")];
const navAnchors = [...document.querySelectorAll(".nav-links a")];

function updateActiveLink(scrollY) {
  const current = sections.find((section) => {
    const top = section.offsetTop - 120;
    const bottom = top + section.offsetHeight;
    return scrollY >= top && scrollY < bottom;
  });

  if (!current) return;
  navAnchors.forEach((anchor) => {
    anchor.classList.toggle("active", anchor.getAttribute("href") === `#${current.id}`);
  });
}

const testimonials = [...document.querySelectorAll(".testimonial")];
const prevBtn = document.getElementById("prevReview");
const nextBtn = document.getElementById("nextReview");
let activeReview = 0;

function showReview(index) {
  testimonials.forEach((review, i) => {
    review.classList.toggle("active", i === index);
  });
}

function nextReview() {
  activeReview = (activeReview + 1) % testimonials.length;
  showReview(activeReview);
}

function prevReview() {
  activeReview = (activeReview - 1 + testimonials.length) % testimonials.length;
  showReview(activeReview);
}

nextBtn.addEventListener("click", nextReview);
prevBtn.addEventListener("click", prevReview);
setInterval(nextReview, 5500);

const contactForm = document.querySelector(".contact-form");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const button = contactForm.querySelector("button");
  const oldText = button.innerHTML;
  button.innerHTML = '<i class="fa-solid fa-circle-check"></i> Message Sent';
  button.disabled = true;
  setTimeout(() => {
    contactForm.reset();
    button.innerHTML = oldText;
    button.disabled = false;
  }, 1800);
});

runTypewriter();
