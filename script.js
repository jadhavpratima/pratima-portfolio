/* ====== EDIT YOUR PROJECTS HERE ====== */
const projects = [
  {
    title: 'Smart Vending Machine App',
    tag: 'Android & IoT',
    points: [
      'Android app for an IoT-enabled protein shake vending machine.',
      'REST API integration for backend communication and orders.',
      'Hardware communication over Bluetooth, Wi-Fi and Ethernet.',
      'Product, price, flavour selection and add-on workflows.'
    ],
    tech: ['Java', 'Android XML', 'Retrofit', 'OkHttp', 'Bluetooth', 'Wi-Fi', 'Ethernet']
  },
  {
    title: 'Payment System',
    tag: 'Android Module',
    points: [
      'Payment flow built into the vending machine app for customer orders.',
      'Order, pricing and payment status handled through REST APIs.',
      'Error handling for failed and pending transactions.'
    ],
    tech: ['Java', 'REST APIs', 'Retrofit', 'OkHttp', 'JSON']
  },
  {
    title: 'Membership System',
    tag: 'Android Module',
    points: [
      'Membership feature for protein shake customers inside the app.',
      'Member plans and benefits connected to backend APIs.',
      'Clean screens for membership details and usage.'
    ],
    tech: ['Java', 'Android XML', 'REST APIs', 'JSON']
  }
  // To add a new project, copy one block above, paste it here, and change the text.
];

const skills = [
  { title: 'Languages', items: ['Java', 'Kotlin (Basic)'] },
  { title: 'Android', items: ['Android SDK', 'Android Studio', 'XML UI', 'Activities & Fragments'] },
  { title: 'API & Networking', items: ['REST APIs', 'Retrofit', 'OkHttp', 'JSON'] },
  { title: 'Backend & Web Basics', items: ['MySQL', 'CRUD Operations', 'HTML', 'CSS', 'JavaScript'] },
  { title: 'Hardware & IoT', items: ['Bluetooth', 'Wi-Fi', 'Ethernet', 'Device Communication'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'Android Studio'] },
  { title: 'Concepts', items: ['OOP', 'Exception Handling', 'Collections', 'Debugging'] }
];
const roles = ['Software Engineer', 'Java Developer', 'Android Developer', 'REST API Integrator'];
/* ===================================== */

document.documentElement.classList.add('js');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// build skills + projects
$('#marquee').innerHTML = [...skills.flatMap(s => s.items), ...skills.flatMap(s => s.items)].map(i => `<span>${i}</span>`).join('');
$('#skillGrid').innerHTML = skills.map(g => `<div class="card glow tilt reveal"><h4>${g.title}</h4><div class="chips">${g.items.map(i => `<span class="chip">${i}</span>`).join('')}</div></div>`).join('');
$('#projectGrid').innerHTML = projects.map((p, i) => `
  <div class="card project glow tilt reveal">
    <span class="pnum">Project ${String(i + 1).padStart(2, '0')}</span>
    <h4>${p.title}</h4><span class="tag">${p.tag}</span>
    <ul>${p.points.map(x => `<li>${x}</li>`).join('')}</ul>
    <div class="chips">${p.tech.map(t => `<span class="chip">${t}</span>`).join('')}</div>
  </div>`).join('');

// name letter animation
$$('.split').forEach(el => {
  el.innerHTML = [...el.dataset.text].map((c, i) => `<span class="ch" style="animation-delay:${.2 + i * .045}s">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
});

// typing effect
(function typing() {
  const el = $('#typed'); let r = 0, c = 0, del = false;
  if (reduce) { el.textContent = roles[0]; return; }
  (function tick() {
    const w = roles[r];
    el.textContent = w.slice(0, c);
    if (!del && c < w.length) c++;
    else if (!del) { del = true; return setTimeout(tick, 1400); }
    else if (c > 0) c--;
    else { del = false; r = (r + 1) % roles.length; }
    setTimeout(tick, del ? 45 : 90);
  })();
})();

// navbar, progress, active link
const navbar = $('#navbar'), prog = $('#progress');
const links = $$('#menu a');
addEventListener('scroll', () => {
  navbar.classList.toggle('nav-solid', scrollY > 20);
  const h = document.documentElement.scrollHeight - innerHeight;
  prog.style.width = (scrollY / h * 100) + '%';
  let cur = '';
  $$('main section[id]').forEach(s => { if (scrollY >= s.offsetTop - 140) cur = s.id; });
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + cur));
  // timeline line
  const tl = $('#timeline'), r = tl.getBoundingClientRect();
  const p = Math.min(Math.max((innerHeight * .6 - r.top) / r.height, 0), 1);
  $('#tlLine').style.height = (p * 100) + '%';
}, { passive: true });
dispatchEvent(new Event('scroll'));

// mobile menu
$('#burger').addEventListener('click', () => $('#menu').classList.toggle('open'));
links.forEach(a => a.addEventListener('click', () => $('#menu').classList.remove('open')));

// reveal on scroll (staggered) + counters
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in'); io.unobserve(e.target);
  const n = $('[data-count]', e.target); if (n) count(n);
}), { threshold: .12 });
$$('.reveal').forEach((el, i) => { el.style.setProperty('--d', (i % 3) * .12 + 's'); io.observe(el); });
$$('.section-title').forEach(el => io.observe(el));

function count(el) {
  const end = +el.dataset.count, dec = +(el.dataset.dec || 0), suf = el.dataset.suffix || '';
  if (reduce) { el.textContent = end.toFixed(dec) + suf; return; }
  const t0 = performance.now(), dur = 1500;
  (function f(t) {
    const k = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - k, 3);
    el.textContent = (end * e).toFixed(dec) + suf;
    if (k < 1) requestAnimationFrame(f);
  })(t0);
}

// cursor glow + card spotlight + tilt + magnetic buttons
const glow = $('#glow');
addEventListener('pointermove', e => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; });
document.addEventListener('pointermove', e => {
  const card = e.target.closest && e.target.closest('.card');
  if (card) {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }
});
if (!reduce && matchMedia('(hover:hover)').matches) {
  $$('.tilt').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
    });
    el.addEventListener('pointerleave', () => el.style.transform = '');
  });
  $$('.magnetic').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px,${(e.clientY - r.top - r.height / 2) * .3}px)`;
    });
    el.addEventListener('pointerleave', () => el.style.transform = '');
  });
}

// particle network background
(function particles() {
  const cv = $('#bg'), ctx = cv.getContext('2d'); let W, H, pts = [], mouse = { x: -999, y: -999 };
  const resize = () => {
    W = cv.width = innerWidth; H = cv.height = innerHeight;
    pts = Array.from({ length: Math.min(70, Math.floor(W * H / 20000)) }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4 }));
  };
  resize(); addEventListener('resize', resize);
  addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  if (reduce) return;
  (function draw() {
    ctx.clearRect(0, 0, W, H);
    pts.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
      ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 7); ctx.fillStyle = 'rgba(34,211,238,.7)'; ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 130) { ctx.strokeStyle = `rgba(124,92,255,${.25 * (1 - d / 130)})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
      }
      const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (dm < 160) { ctx.strokeStyle = `rgba(34,211,238,${.4 * (1 - dm / 160)})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
    });
    requestAnimationFrame(draw);
  })();
})();

$('#year').textContent = new Date().getFullYear();
