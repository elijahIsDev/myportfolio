// Ilé — real estate concept by Elijah Savior. Listings and figures are sample data.
document.addEventListener('DOMContentLoaded', () => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- hero entrance + parallax ----------
  const hero = $('#hero');
  requestAnimationFrame(() => setTimeout(() => hero.classList.add('loaded'), 60));
  if (!calm) {
    let ticking = false;
    addEventListener('scroll', () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        const y = Math.min(scrollY, 800);
        hero.style.setProperty('--wy', (y * 0.35).toFixed(1));
        hero.style.setProperty('--hy', (y * 0.12).toFixed(1));
        ticking = false;
      });
    }, { passive: true });
  }

  // ---------- listing switcher ----------
  const listings = [
    { name: 'Aurora Residence', addr: '12 Admiralty Way, Lekki Phase 1', meta: ['5 beds', '4 baths', '₦450M'] },
    { name: 'Palm Court Villa', addr: '7 Bourdillon Road, Ikoyi', meta: ['4 beds', '5 baths', '₦620M'] },
  ];
  const card = $('.lcard');
  $$('.thumb').forEach(t => t.addEventListener('click', () => {
    $$('.thumb').forEach(x => x.classList.toggle('on', x === t));
    const l = listings[+t.dataset.i];
    $('#lname').textContent = l.name;
    $('#laddr').textContent = l.addr;
    $('#lmeta').innerHTML = '';
    l.meta.forEach(m => { const s = document.createElement('span'); s.textContent = m; $('#lmeta').appendChild(s); });
    card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap');
  }));

  // ---------- menu ----------
  const burger = $('#burger'), menu = $('#menu');
  burger.addEventListener('click', () => burger.setAttribute('aria-expanded', menu.classList.toggle('open')));
  $$('#menu a').forEach(a => a.addEventListener('click', () => { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }));

  // ---------- catalogue arrows ----------
  const track = $('#track');
  const stepBy = dir => {
    const c = track.querySelector('.pcard');
    track.scrollBy({ left: dir * (c.getBoundingClientRect().width + 14), behavior: calm ? 'auto' : 'smooth' });
  };
  $('#prev').addEventListener('click', () => stepBy(-1));
  $('#next').addEventListener('click', () => stepBy(1));
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') stepBy(1); if (e.key === 'ArrowLeft') stepBy(-1); });
  track.tabIndex = 0;

  // ---------- count-ups ----------
  const countUp = el => {
    const end = +el.dataset.n, suf = el.dataset.s || '';
    const out = v => Math.round(v).toLocaleString('en-US') + suf;
    if (calm) { el.textContent = out(end); return; }
    const t0 = performance.now(), dur = 1600;
    const f = now => { const k = Math.min(1, (now - t0) / dur); el.textContent = out(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  };

  // ---------- reveal ----------
  ['#track .rv', '#steps .rv'].forEach(s => $$(s).forEach((el, i) => el.style.setProperty('--d', i)));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
    e.target.querySelectorAll('[data-n]').forEach(countUp);
  }), { threshold: .15, rootMargin: '0px 0px -40px 0px' });
  $$('.rv').forEach(el => io.observe(el));

  // ---------- contact form ----------
  $$('.seg button').forEach(b => b.addEventListener('click', () => {
    $$('.seg button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); });
  }));
  $('#cform').addEventListener('submit', e => {
    e.preventDefault();
    const name = $('#fname').value.trim(), phone = $('#fphone').value.replace(/[\s-]/g, '');
    const msg = $('#fmsg'), ok = name.length > 1 && /^\+?\d{10,14}$/.test(phone);
    msg.classList.toggle('err', !ok);
    msg.textContent = ok
      ? `Thanks, ${name.split(' ')[0]}! An agent will call you within 24 hours. (Demo: nothing was sent.)`
      : 'Please add your name and a valid phone number.';
  });
});
