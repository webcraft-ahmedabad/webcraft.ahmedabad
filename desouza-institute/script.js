document.getElementById("heroImg").src = window.DESOUZA_IMAGES.hero;
document.getElementById("studyImg").src = window.DESOUZA_IMAGES.study;
document.querySelectorAll("[data-logo]").forEach(img => img.src = window.DESOUZA_IMAGES.logo);
document.querySelector('link[rel="icon"]').href = window.DESOUZA_IMAGES.logo;
// Desouza Institute of Commerce — interactions
const PHONE = "919662422301";

// Sticky header shadow
const header = document.getElementById("header");
addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 10), { passive: true });

// Mobile menu
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
burger.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));

// Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Animated counters
const cio = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, target = +el.dataset.count, t0 = performance.now(), dur = 1400;
    (function tick(t) {
      const p = Math.min((t - t0) / dur, 1), ease = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * ease).toLocaleString("en-IN");
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
    cio.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll("[data-count]").forEach(el => cio.observe(el));

// Course tabs
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});

// Pre-select course from enquiry buttons
document.querySelectorAll("[data-course]").forEach(btn => {
  btn.addEventListener("click", () => {
    const sel = document.getElementById("fCourse");
    [...sel.options].forEach(o => { if (o.text === btn.dataset.course) sel.value = o.value || o.text; });
    sel.value = btn.dataset.course;
  });
});

// Reviews carousel arrows
const track = document.getElementById("reviewsTrack");
document.getElementById("revNext").addEventListener("click", () => track.scrollBy({ left: 400, behavior: "smooth" }));
document.getElementById("revPrev").addEventListener("click", () => track.scrollBy({ left: -400, behavior: "smooth" }));

// Enquiry form -> WhatsApp
document.getElementById("enquiryForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("fName").value.trim();
  const course = document.getElementById("fCourse").value;
  const branch = document.getElementById("fBranch").value;
  const school = document.getElementById("fSchool").value.trim();
  let msg = `Hello Desouza Institute, I want to book a FREE demo class.\n\nStudent Name: ${name}\nClass: ${course}\nPreferred Branch: ${branch}`;
  if (school) msg += `\nSchool: ${school}`;
  msg += `\n\nPlease share batch timings and fee details.`;
  open(`https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`, "_blank");
});

document.getElementById("year").textContent = new Date().getFullYear();

// Scroll progress + back to top
const progress = document.getElementById("scrollProgress");
const backTop = document.getElementById("backTop");
addEventListener("scroll", () => {
  const h = document.documentElement;
  progress.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
  backTop.classList.toggle("show", scrollY > 700);
}, { passive: true });
backTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

// Active nav highlight
const sections = ["why","courses","subjects","method","reviews","branches","faq"];
const navLinks = {};
document.querySelectorAll(".nav a").forEach(a => navLinks[a.getAttribute("href").slice(1)] = a);
const nio = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      Object.values(navLinks).forEach(a => a.classList.remove("active"));
      navLinks[e.target.id]?.classList.add("active");
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
sections.forEach(id => { const el = document.getElementById(id); if (el) nio.observe(el); });

// Stagger swipe-up reveals within each group for a natural cascade
document.querySelectorAll(".grid-3,.grid-2,.subjects-grid,.branches-grid,.stats-grid,.steps").forEach(group => {
  group.querySelectorAll(".reveal").forEach((el, i) => el.style.transitionDelay = (i * 90) + "ms");
});
// Gentle hero parallax
const heroBg = document.querySelector(".hero-bg img");
if (heroBg && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  addEventListener("scroll", () => {
    if (scrollY < innerHeight) heroBg.style.transform = `translateY(${scrollY * 0.18}px) scale(1.08)`;
  }, { passive: true });
}
