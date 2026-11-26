// No single word alone on the last line: glue the last two words together
document.querySelectorAll('p, li, h3, h4, figcaption').forEach((el) => {
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (w.nextNode()) if (w.currentNode.nodeValue.trim()) nodes.push(w.currentNode);
  if (!nodes.length) return;
  const last = nodes[nodes.length - 1];
  const t = last.nodeValue.replace(/\s+$/, '');
  const i = t.lastIndexOf(' ');
  if (i > 0) { last.nodeValue = t.slice(0, i) + '\u00a0' + t.slice(i + 1) + last.nodeValue.slice(t.length); return; }
  const prev = nodes[nodes.length - 2];
  if (prev && /\s$/.test(prev.nodeValue)) prev.nodeValue = prev.nodeValue.replace(/\s+$/, '\u00a0');
  else if (/^\s/.test(last.nodeValue)) last.nodeValue = last.nodeValue.replace(/^\s+/, '\u00a0');
});

// Stagger siblings and flow chips
document.querySelectorAll('.reveal').forEach((el) => {
  const sibs = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
  el.style.setProperty('--d', Math.min(sibs.indexOf(el), 4) * 90 + 'ms');
});
document.querySelectorAll('.track').forEach((t) => {
  [...t.children].forEach((c, i) => c.style.setProperty('--i', i));
});

// Scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// Progress bar + active nav link
const progress = document.getElementById('progress');
const links = [...document.querySelectorAll('.nav a[href^="#"]:not(.brand)')];
const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
function onScroll() {
  const h = document.documentElement;
  progress.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + '%';
  let current = null;
  sections.forEach((s) => { if (s.getBoundingClientRect().top < window.innerHeight * 0.35) current = s.id; });
  links.forEach((a) => {
    const on = a.getAttribute('href') === '#' + current;
    a.classList.toggle('active', on);
    if (on && a.scrollIntoView && window.innerWidth < 980) a.scrollIntoView({ block: 'nearest', inline: 'center' });
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Lightbox for screens
const lb = document.getElementById('lightbox');
const lbImg = lb.querySelector('img');
document.querySelectorAll('figure.shot img, .banner-shot img').forEach((img) => {
  img.addEventListener('click', () => { lbImg.src = img.src; lbImg.alt = img.alt; lb.classList.add('open'); });
});
lb.addEventListener('click', () => lb.classList.remove('open'));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lb.classList.remove('open'); });

// Light / dark switch
const themeBtn = document.getElementById('theme');
function syncTheme() {
  const light = document.documentElement.getAttribute('data-theme') === 'light';
  themeBtn.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
}
themeBtn.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  try { localStorage.setItem('theme', next); } catch (e) {}
  syncTheme();
});
syncTheme();
