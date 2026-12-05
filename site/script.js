document.addEventListener('DOMContentLoaded', () => {
  const mail = document.getElementById('mail').textContent.trim();
    const copy = async (btn) => {
      const old = btn.textContent;
      try { await navigator.clipboard.writeText(mail); btn.textContent = 'Copied ✓'; }
      catch (e) { btn.textContent = mail; }
      setTimeout(() => { btn.textContent = old; }, 1800);
    };
    document.getElementById('copy').addEventListener('click', e => copy(e.currentTarget));
    document.getElementById('copy2').addEventListener('click', e => copy(e.currentTarget));

    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

    // split headings into words
    const split = el => {
      let i = 0;
      const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const nodes = []; while (walk.nextNode()) nodes.push(walk.currentNode);
      nodes.forEach(n => {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
          const s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = part; frag.appendChild(s);
        });
        n.replaceWith(frag);
      });
      el.classList.add('split');
    };
    document.querySelectorAll('h1, h2').forEach(split);

    // mark scroll reveals
    const mark = (sel, step = true) => document.querySelectorAll(sel).forEach((el, k) => { el.classList.add('rise'); if (step) el.style.setProperty('--d', k % 4); });
    mark('.hero .avail, .hero .btn', true);
    mark('.services > div'); mark('.proj'); mark('.facts > div'); mark('.about p', false); mark('.divider, .cta .row, .cta .malt', false);
    document.querySelector('.portrait')?.classList.add('rise');

    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.split, .rise, .pop').forEach(el => io.observe(el));

    if (!calm) {
      // hero parallax
      const hero = document.querySelector('.herocard');
      let ticking = false;
      addEventListener('scroll', () => {
        if (ticking) return; ticking = true;
        requestAnimationFrame(() => { hero.style.setProperty('--py', Math.min(scrollY, 900) * .35); ticking = false; });
      }, { passive: true });

      if (fine) {
        // 3D tilt on project cards
        document.querySelectorAll('.proj').forEach(c => {
          c.addEventListener('pointermove', e => {
            const r = c.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
            c.style.setProperty('--ry', (x * 8) + 'deg'); c.style.setProperty('--rx', (-y * 8) + 'deg');
          });
          c.addEventListener('pointerleave', () => { c.style.setProperty('--ry', '0deg'); c.style.setProperty('--rx', '0deg'); });
        });
        // magnetic buttons
        document.querySelectorAll('.btn, .pillbtn').forEach(b => {
          b.addEventListener('pointermove', e => {
            const r = b.getBoundingClientRect();
            const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
            b.style.transform = `translate(${x * .25}px, ${y * .35}px)`;
          });
          b.addEventListener('pointerleave', () => { b.style.transform = ''; });
        });
      }
    }
});