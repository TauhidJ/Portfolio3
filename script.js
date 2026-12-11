// Scroll reveal
const io = new IntersectionObserver(
  (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Typing tagline
const roles = [".NET Full Stack Developer", "Backend & API Engineer", "Security-Key Auth Builder"];
const out = document.getElementById("typed");
let r = 0, c = 0, del = false;
function type() {
  const word = roles[r];
  out.textContent = word.slice(0, c);
  if (!del && c === word.length) { del = true; return setTimeout(type, 1600); }
  if (del && c === 0) { del = false; r = (r + 1) % roles.length; }
  c += del ? -1 : 1;
  setTimeout(type, del ? 35 : 75);
}
if (matchMedia("(prefers-reduced-motion: reduce)").matches) out.textContent = roles[0]; else type();

// Project filters
document.querySelectorAll(".filters button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach((b) => b.classList.remove("on"));
    btn.classList.add("on");
    const f = btn.dataset.f;
    document.querySelectorAll(".card").forEach((c) => { c.hidden = f !== "all" && c.dataset.t !== f; });
  });
});

// Scroll progress, back-to-top, active nav link
const bar = document.querySelector(".progress"), toTop = document.querySelector(".top");
const links = [...document.querySelectorAll(".links a:not(.cta)")];
const secs = links.map((a) => document.querySelector(a.getAttribute("href")));
addEventListener("scroll", () => {
  const h = document.documentElement;
  bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
  toTop.classList.toggle("show", h.scrollTop > 600);
  let cur = 0;
  secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < 140) cur = i; });
  links.forEach((a, i) => a.classList.toggle("on", i === cur));
}, { passive: true });
