/* ==============================================================
   DataQay Portfolio – All interactive features (no external deps)
   ============================================================== */

/* ---------- Theme Toggle ---------- */
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  themeBtn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  themeBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
});

/* ---------- Typing Effect (Hero) ---------- */
const tagline = "Aspiring Data Scientist & AI/ML Enthusiast";
let idx = 0;
const heroTag = document.getElementById('hero-tagline');
function type() {
  if (idx < tagline.length) {
    heroTag.textContent += tagline[idx++];
    setTimeout(type, 80);
  }
}
type();

/* ---------- Smooth Scroll for internal links ---------- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

/* ---------- Fade-in on Scroll ---------- */
const faders = document.querySelectorAll('.fade-in');
const appearOpts = { threshold: 0.15 };
const appearObs = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    obs.unobserve(entry.target);
  });
}, appearOpts);
faders.forEach(f => appearObs.observe(f));

/* ---------- Project Data & Modal ---------- */
const projects = {
  p1: { title: "Student Performance Predictor", desc: "A machine learning web app that predicts student math scores based on parental education, reading/writing scores, lunch status, and test preparation.", img: "", link: "https://github.com/Dataqay/student-performance" },
  p2: { title: "Portfolio Website", desc: "A fully customized personal portfolio designed with HTML, CSS, and JavaScript. Includes animations, dark mode, and modals.", img: "", link: "https://github.com/Dataqay" },
  p3: { title: "AI Chatbot", desc: "An independent AI chatbot built using Python Transformers. Capable of answering questions and engaging in natural conversation.", img: "", link: "https://github.com/Dataqay/ai-chatbot" }
};

document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', () => {
    const p = projects[card.dataset.project];
    document.getElementById('modal-title').textContent = p.title;
    document.getElementById('modal-desc').textContent = p.desc;
    document.getElementById('modal-link').href = p.link;

    const img = document.getElementById('modal-img');
    if (p.img) { img.src = p.img; img.style.display = 'block'; }
    else img.style.display = 'none';

    document.getElementById('project-modal').style.display = 'flex';
  });
});

/* close modal */
document.getElementById('close-modal').addEventListener('click', () => {
  document.getElementById('project-modal').style.display = 'none';
});
window.addEventListener('click', e => {
  if (e.target === document.getElementById('project-modal')) {
    document.getElementById('project-modal').style.display = 'none';
  }
});

/* ---------- Preloader ---------- */
window.addEventListener('load', () => {
  const pre = document.getElementById('preloader');
  pre.style.opacity = '0';
  setTimeout(() => pre.style.display = 'none', 600);
});

/* ---------- Particles Background ---------- */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particles = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

class Particle {
  constructor() {
    this.reset();
  }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 0.5;
    this.speedX = Math.random() * 1 - 0.5;
    this.speedY = Math.random() * 1 - 0.5;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.size > 0.2) this.size -= 0.01;
    if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height || this.size <= 0.2) this.reset();
  }
  draw() {
    ctx.fillStyle = 'rgba(255,255,255,0.8)';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}
for (let i = 0; i < 120; i++) particles.push(new Particle());

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animate);
}
animate();

/* ---------- Scroll-to-Top Button ---------- */
const topBtn = document.getElementById('topBtn');
window.addEventListener('scroll', () => {
  topBtn.style.display = window.scrollY > 300 ? 'flex' : 'none';
});
topBtn.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));