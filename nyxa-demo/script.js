// Nyxa — fintech concept by Elijah Savior. All figures are sample data.
document.addEventListener('DOMContentLoaded', () => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

  // ---------- dashboard data ----------
  const spark = (up) => {
    let y = up ? 16 : 6, d = 'M0 ' + y;
    for (let x = 8; x <= 100; x += 8) { y = Math.max(2, Math.min(20, y + (Math.random() - (up ? 0.6 : 0.4)) * 6)); d += ` L${x} ${y.toFixed(1)}`; }
    return d;
  };
  const assets = [
    ['ETH', 'Ξ', '$2,488.30', true],
    ['BTC', '₿', '$5,120.45', true],
    ['USD', '$', '$4,812.50', false],
  ];
  $('#assets').innerHTML = assets.map(([s, g, v, up]) => `
    <div class="asset"><div class="ah"><i>${g}</i>${s}</div><b>${v}</b>
      <svg viewBox="0 0 100 22" preserveAspectRatio="none"><path class="${up ? 'up' : 'dn'}" d="${spark(up)}"/></svg></div>`).join('')
    + '<div class="asset add">+ Add wallet</div>';

  const months = [34, 52, 41, 66, 48, 72, 58, 90, 62, 54, 70, 46];
  $('#bars').innerHTML = months.map((h, k) => `<i style="--h:${h}%;--k:${k}"${k === 7 ? ' class="hot"' : ''}></i>`).join('');

  // portfolio line
  const pts = [96, 92, 94, 84, 88, 74, 78, 66, 70, 58, 64, 50, 56, 44, 48, 36, 42, 30, 34, 26];
  const step = 400 / (pts.length - 1);
  const d = pts.map((y, i) => `${i ? 'L' : 'M'}${(i * step).toFixed(1)} ${y}`).join(' ');
  const pl = $('#pline'); pl.setAttribute('d', d);
  pl.setAttribute('pathLength', '1');
  const dot = $('#pdot'); dot.setAttribute('cx', 400 - step * 3); dot.setAttribute('cy', pts[pts.length - 4]);

  // ---------- balance tick ----------
  let bal = 12420.22;
  const balEl = $('#bal');
  if (!calm) setInterval(() => {
    bal += (Math.random() - 0.45) * 6;
    balEl.textContent = '$' + bal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }, 2400);

  // ---------- dashboard tilt on scroll ----------
  const app = $('#app'), stage = app.parentElement;
  const tilt = () => {
    const r = stage.getBoundingClientRect();
    const k = Math.min(1, Math.max(0, 1 - (r.top - innerHeight * 0.15) / (innerHeight * 0.6)));
    app.style.setProperty('--tilt', (14 * (1 - k)).toFixed(2) + 'deg');
    app.style.setProperty('--sc', (0.96 + 0.04 * k).toFixed(3));
    if (k > 0.35) app.classList.add('drawn');
  };
  if (calm) { app.classList.add('drawn'); }
  else { tilt(); addEventListener('scroll', () => requestAnimationFrame(tilt), { passive: true }); addEventListener('resize', tilt); }

  // ---------- nav border on scroll ----------
  const nav = $('.nav');
  addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 10), { passive: true });

  // ---------- mobile menu ----------
  const burger = $('#burger'), menu = $('#menu');
  burger.addEventListener('click', () => burger.setAttribute('aria-expanded', menu.classList.toggle('open')));
  $$('#menu a').forEach(a => a.addEventListener('click', () => { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }));

  // ---------- pricing toggle ----------
  $$('.toggle button').forEach(b => b.addEventListener('click', () => {
    $$('.toggle button').forEach(x => x.classList.toggle('on', x === b));
    const p = b.dataset.period;
    $$('.price b').forEach(el => {
      el.classList.add('swap');
      setTimeout(() => { el.textContent = '$' + el.dataset[p]; el.classList.remove('swap'); }, 180);
    });
  }));

  // ---------- scroll reveal ----------
  ['.feats .rv', '.bento .rv', '.plans .rv', '.two .rv'].forEach(sel => $$(sel).forEach((el, i) => el.style.setProperty('--d', i)));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  $$('.rv').forEach(el => io.observe(el));

  // ---------- card spotlight (desktop) ----------
  if (fine && !calm) $$('.card').forEach(c => c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    c.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }));
});
