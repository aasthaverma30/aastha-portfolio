// Split headings into letters so each can drop in and wobble on its own.
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
document.querySelectorAll('[data-letters]').forEach(h => {
  let i = 0;
  h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
  const split = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 1) { n.setAttribute('aria-hidden', 'true'); if (!n.classList.contains('seal')) split(n); return; }
    if (!n.textContent.trim()) return;
    const f = document.createElement('span');
    f.setAttribute('aria-hidden', 'true');
    n.textContent.trim().split(/\s+/).forEach((word, k) => {
      if (k) f.append(' ');
      const w = document.createElement('span'); w.className = 'w';
      [...word].forEach(c => {
        const l = document.createElement('span'); l.className = 'l'; l.textContent = c;
        l.style.cssText = `--i:${i++};--r:${(rnd() * 10 - 5).toFixed(1)}deg`;
        w.append(l);
      });
      f.append(w);
    });
    n.replaceWith(f);
  });
  split(h);
});

// 100 leads: 77 MQL, 43% of those (33) SQL.
const dots = document.getElementById('dots');
for (let i = 0; i < 100; i++) {
  const d = document.createElement('i');
  d.style.setProperty('--i', i);
  if (i < 77) d.className = i < 33 ? 'm q' : 'm';
  dots.append(d);
}

document.querySelectorAll('.boxes,.drawers,.cases,.tools,.tickets,.stats,.chat,.col-meta,.cork').forEach(g =>
  [...g.children].forEach((c, n) => c.style.setProperty('--n', n)));

// Reveal once; run looping wobble only while on screen.
const once = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('on'); once.unobserve(e.target);
  if (e.target.matches('.tools li')) setTimeout(() => e.target.classList.add('done'), 1200);
}), { threshold: .12 });
document.querySelectorAll('[data-letters],.rise,.pop,.dots,.arrow').forEach(el => once.observe(el));
const live = new IntersectionObserver(es => es.forEach(e => {
  clearTimeout(e.target._t);
  if (e.isIntersecting) e.target._t = setTimeout(() => e.target.classList.add('live'), 1300);
  else e.target.classList.remove('live');
}));
document.querySelectorAll('[data-letters],.boil').forEach(el => live.observe(el));

// Hero stickers can be dragged around.
document.querySelectorAll('.stk').forEach(s => {
  let x = 0, y = 0, sx, sy;
  s.addEventListener('pointerdown', e => { s.setPointerCapture(e.pointerId); sx = e.clientX - x; sy = e.clientY - y; });
  s.addEventListener('pointermove', e => {
    if (!s.hasPointerCapture(e.pointerId)) return;
    x = e.clientX - sx; y = e.clientY - sy;
    s.style.setProperty('--x', x + 'px'); s.style.setProperty('--y', y + 'px');
  });
});
