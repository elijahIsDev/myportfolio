// Ordo — SaaS concept by Elijah Savior. All data is sample data.
document.addEventListener('DOMContentLoaded', () => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- sales bars ----------
  const week = [42, 58, 50, 86, 64, 38, 72];
  const sb = $('#sbars');
  sb.innerHTML = week.map((h, k) => `<i style="--h:${h}%;--k:${k}"${k === 3 ? '' : ' class="lite"'}></i>`).join('');
  if (!calm) setInterval(() => {
    const bars = $$('#sbars i');
    const k = Math.floor(Math.random() * bars.length);
    bars[k].style.setProperty('--h', (30 + Math.random() * 60).toFixed(0) + '%');
  }, 2200);

  // ---------- tasks (click to tick) ----------
  const tasks = [
    ['Review Q4 sales goals', 'Thu · 09:00 AM', true],
    ['Send weekly digest to team', 'Thu · 10:30 AM', true],
    ['Follow up with 3 new deals', 'Thu · 02:00 PM', false],
    ['Plan Monday standup', 'Thu · 04:45 PM', false],
  ];
  const tl = $('#tlist');
  const render = () => {
    tl.innerHTML = tasks.map(([t, d, done], i) =>
      `<li data-i="${i}" class="${done ? 'done' : ''}" role="checkbox" aria-checked="${done}" tabindex="0"><span class="box">${done ? '✓' : ''}</span><span><span class="tt">${t}</span><small>${d}</small></span></li>`).join('');
    $('#tcount').textContent = tasks.filter(t => t[2]).length + '/' + tasks.length;
  };
  render();
  const toggle = li => { if (!li) return; const t = tasks[+li.dataset.i]; t[2] = !t[2]; render(); };
  tl.addEventListener('click', e => toggle(e.target.closest('li')));
  tl.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(e.target.closest('li')); } });

  // ---------- visitors chart ----------
  const pts = [80, 72, 76, 60, 66, 48, 58, 40, 46, 30, 38, 24, 30, 18];
  const step = 300 / (pts.length - 1);
  const line = pts.map((y, i) => `${i ? 'L' : 'M'}${(i * step).toFixed(1)} ${y}`).join(' ');
  const vl = $('#vline'); vl.setAttribute('d', line); vl.setAttribute('pathLength', '1');
  $('#varea').setAttribute('d', line + ' L300 110 L0 110 Z');

  // ---------- count-ups ----------
  const countUp = (el, end, fmt, dur = 1400) => {
    if (calm) { el.textContent = fmt(end); return; }
    const t0 = performance.now();
    const f = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(end * e); if (k < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  };

  // ---------- reveal ----------
  ['.feats .rv', '.plans .rv', '.stats .rv'].forEach(s => $$(s).forEach((el, i) => el.style.setProperty('--d', i)));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const t = e.target; t.classList.add('in'); io.unobserve(t);
    t.querySelectorAll('[data-n]').forEach(n => countUp(n, +n.dataset.n, v => Math.round(v) + n.dataset.s));
    if (t.classList.contains('pvis')) countUp($('#vnum'), 32827, v => Math.round(v).toLocaleString('en-US'), 1800);
  }), { threshold: .2, rootMargin: '0px 0px -40px 0px' });
  $$('.rv').forEach(el => io.observe(el));

  // ---------- nav ----------
  const nav = $('.nav');
  addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 8), { passive: true });
  const burger = $('#burger'), menu = $('#menu');
  burger.addEventListener('click', () => burger.setAttribute('aria-expanded', menu.classList.toggle('open')));
  $$('#menu a').forEach(a => a.addEventListener('click', () => {
    $$('#menu a').forEach(x => x.classList.toggle('on', x === a));
    menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false');
  }));

  // ---------- video modal ----------
  const modal = $('#modal');
  const open = () => { modal.hidden = false; $('#mclose').focus(); };
  const close = () => { modal.hidden = true; $('#watch').focus(); };
  $('#watch').addEventListener('click', open);
  $('#mclose').addEventListener('click', close);
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) close(); });

  // ---------- CTA form ----------
  $('#ctaForm').addEventListener('submit', e => {
    e.preventDefault();
    const v = $('#cemail').value.trim(), ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    $('#cmsg').textContent = ok ? 'Nice! Check your inbox. (Demo: nothing was sent.)' : 'Please enter a valid email.';
  });
});
