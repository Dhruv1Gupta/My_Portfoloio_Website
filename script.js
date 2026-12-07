const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
// menu
const btn = $("#menu-btn"), nav = $(".navbar");
btn.onclick = () => btn.setAttribute("aria-expanded", nav.classList.toggle("open"));
nav.onclick = e => { if (e.target.tagName === "A") { nav.classList.remove("open"); btn.setAttribute("aria-expanded", false); } };
// scroll progress + sticky header
addEventListener("scroll", () => {
  $("#progress").style.transform = `scaleX(${scrollY / (document.body.scrollHeight - innerHeight)})`;
  $(".header").classList.toggle("sticky", scrollY > 20);
}, { passive: true });
// active link
const links = $$(".navbar a");
const spy = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && links.forEach(a => a.classList.toggle("active", a.hash === "#" + e.target.id))), { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach(s => spy.observe(s));
// reveal on scroll (staggered inside grids)
$$(".rv").forEach((el, i) => el.style.setProperty("--d", (i % 3) * 90 + "ms"));
const rev = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); rev.unobserve(e.target); } }), { threshold: .12 });
$$(".rv").forEach(el => calm ? el.classList.add("in") : rev.observe(el));
// counters
const cnt = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cnt.unobserve(e.target);
  const n = +e.target.dataset.n, s = e.target.dataset.s, t0 = performance.now();
  (function f(t) { const p = Math.min((t - t0) / 1400, 1); e.target.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))) + (p === 1 ? s : ""); if (p < 1) requestAnimationFrame(f); })(t0);
}));
$$("[data-n]").forEach(el => calm ? (el.textContent = el.dataset.n + el.dataset.s) : cnt.observe(el));
// hero name letters
const sp = $(".split"); sp.innerHTML = [...sp.textContent].map((c, i) => `<i style="--i:${i}">${c === " " ? "&nbsp;" : c}</i>`).join("");
// typed roles
const roles = ["Django REST API developer", "React developer", "RAG and LLM app builder"], ty = $("#typed");
if (calm) ty.textContent = roles.join(" | "); else { let r = 0, c = 0, d = false;
  (function tick() { const w = roles[r]; ty.textContent = w.slice(0, c);
    if (!d && c === w.length) { d = true; return setTimeout(tick, 1400); }
    if (d && c === 0) { d = false; r = (r + 1) % roles.length; } c += d ? -1 : 1; setTimeout(tick, d ? 30 : 65); })(); }
// API-response panel typed out
const json = `GET /api/developer/dhruv  200 OK\n{\n  "role": "Python Full Stack",\n  "stack": ["Django REST", "React", "MySQL"],\n  "ai": ["RAG", "Groq", "Ollama"],\n  "devops": ["Docker", "GitHub Actions"],\n  "experience_months": 6,\n  "open_to_work": true\n}`;
const api = $("#api"); if (calm) api.textContent = json; else { let i = 0; (function t() { api.textContent = json.slice(0, i++); if (i <= json.length) setTimeout(t, 22); })(); }
// card tilt + cursor glow
if (!calm && matchMedia("(hover:hover)").matches) {
  $$(".tilt").forEach(c => { c.onmousemove = e => { const r = c.getBoundingClientRect(); c.style.transform = `perspective(900px) rotateX(${((e.clientY - r.top) / r.height - .5) * -5}deg) rotateY(${((e.clientX - r.left) / r.width - .5) * 5}deg) translateY(-4px)`; }; c.onmouseleave = () => c.style.transform = ""; });
  addEventListener("mousemove", e => { const g = $("#glow"); g.style.opacity = 1; g.style.transform = `translate(${e.clientX - 200}px,${e.clientY - 200}px)`; });
}
// network canvas
const cv = $("#net"), x = cv.getContext("2d"); let W, H, P = [];
function size() { W = cv.width = innerWidth; H = cv.height = innerHeight; P = Array.from({ length: Math.min(55, W / 25) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 })); }
size(); addEventListener("resize", size);
(function draw() {
  x.clearRect(0, 0, W, H);
  P.forEach((p, i) => { if (!calm) { p.x = (p.x + p.vx + W) % W; p.y = (p.y + p.vy + H) % H; }
    x.fillStyle = "rgba(61,220,132,.55)"; x.fillRect(p.x, p.y, 2, 2);
    for (let j = i + 1; j < P.length; j++) { const q = P[j], d = Math.hypot(p.x - q.x, p.y - q.y); if (d < 130) { x.strokeStyle = `rgba(61,220,132,${.12 * (1 - d / 130)})`; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke(); } } });
  if (!calm) requestAnimationFrame(draw);
})();
// contact form (opens visitor's mail app)
$("#contact-form").onsubmit = e => { e.preventDefault(); const f = e.target, m = $("#form-msg");
  if (!f.checkValidity()) return m.textContent = "Please fill in every field with a valid email address.";
  location.href = `mailto:dhruvg753@gmail.com?subject=${encodeURIComponent(f.subject.value)}&body=${encodeURIComponent(f.message.value + "\n\nFrom: " + f.name.value + " (" + f.email.value + ")")}`;
  m.textContent = "Your email app should open with the message ready to send."; f.reset(); };
