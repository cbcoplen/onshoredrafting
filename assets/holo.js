/* Onshore Drafting: holographic drafting instruments drifting behind the page.
   Pure SVG + CSS transforms. No libraries, no network. Honors prefers-reduced-motion. */
{
  const ns = 'http://www.w3.org/2000/svg';
  const K = 'stroke="url(#holo-g)" stroke-width="1.6" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"';
  const S = 'fill="none" ' + K;
  const F = 'fill="url(#holo-g)" fill-opacity=".07"';
  const T = 'fill="url(#holo-g)" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-size="11" letter-spacing=".5"';

  const ticks = (x0, x1, y, step, long, len) => {
    let d = '';
    for (let x = x0, i = 0; x <= x1; x += step, i++) d += `M${x} ${y}v${i % long ? len : len * 2.2}`;
    return d;
  };

  const protractor = () => {
    let d = '', t = '';
    for (let a = 0; a <= 180; a += 5) {
      const r = a * Math.PI / 180, c = Math.cos(r), s = Math.sin(r);
      const r2 = a % 10 ? 141 : 133;
      d += `M${160 + 150 * c} ${165 - 150 * s}L${160 + r2 * c} ${165 - r2 * s}`;
      if (a % 30 === 0) t += `<text x="${160 + 118 * c}" y="${(a % 180 ? 169 : 158) - 118 * s}" text-anchor="middle" ${T}>${a}</text>`;
    }
    return `<svg viewBox="0 0 320 180"><path ${F} ${K} d="M10 165A150 150 0 0 1 310 165Z"/><path ${S} d="M60 165A100 100 0 0 1 260 165"/><path ${S} d="${d}M160 150v30M145 165h30"/>${t}</svg>`;
  };

  const TOOLS = [
    // 30-60-90 set square with its cut-out and an edge scale
    `<svg viewBox="0 0 300 180"><path ${F} ${K} d="M10 170L290 170L10 8Z"/><path ${S} d="M44 148L196 148L44 60Z"/><path ${S} d="${ticks(20, 280, 170, 10, 5, -5)}"/><text x="236" y="160" ${T}>30°</text><text x="16" y="38" ${T}>60°</text></svg>`,
    // 45 degree set square with thumb hole
    `<svg viewBox="0 0 220 220"><path ${F} ${K} d="M10 210L210 210L10 10Z"/><path ${S} d="M40 186L146 186L40 80Z"/><circle ${S} cx="62" cy="160" r="9"/><path ${S} d="${ticks(20, 200, 210, 10, 5, -5)}"/><text x="168" y="200" ${T}>45°</text></svg>`,
    protractor(),
    // drafting compass that swings and draws its own arc
    `<svg viewBox="0 0 240 320" class="compass"><path class="arc" ${S} d="M143.6 208A90 90 0 0 1 125.6 309.6"/><g class="legs"><rect ${S} x="102" y="6" width="12" height="26" rx="5"/><circle ${S} cx="108" cy="42" r="10"/><path ${S} d="M101 49L62 244M115 49L152 244M64 236l-4 12M150 236l4 12M82 146h52"/><circle ${S} cx="108" cy="146" r="5"/></g></svg>`,
    // triangular engineer's scale
    `<svg viewBox="0 0 440 64"><rect ${F} ${K} x="4" y="12" width="432" height="42" rx="3"/><path ${S} d="M4 33h432${ticks(14, 426, 12, 4, 5, 5)}"/>${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => `<text x="${14 + n * 40}" y="48" text-anchor="middle" ${T}>${n * 10}</text>`).join('')}</svg>`,
    // french curve
    `<svg viewBox="0 0 270 210"><path ${F} ${K} d="M30 150C20 80 90 20 170 28C240 36 262 100 236 140C214 174 160 160 120 176C88 190 44 186 30 150Z"/><path ${S} d="M80 120C90 84 140 66 178 80C206 92 204 124 176 128C140 132 110 124 80 120Z"/></svg>`,
    // circle template
    `<svg viewBox="0 0 380 120"><rect ${F} ${K} x="4" y="4" width="372" height="112" rx="12"/>${[6, 9, 13, 18, 24, 31].reduce((a, r) => { const cx = a.x + r; a.s += `<circle ${S} cx="${cx}" cy="56" r="${r}"/><path ${S} d="M${cx - r - 5} 56h${2 * r + 10}M${cx} ${56 - r - 5}v${2 * r + 10}"/>`; a.x = cx + r + 16; return a; }, { x: 22, s: '' }).s}<text x="22" y="106" ${T}>CIRCLE TEMPLATE  1/8 - 2 IN</text></svg>`
  ];

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = matchMedia('(max-width: 700px)').matches;
  const rand = (a, b) => a + Math.random() * (b - a);

  const layer = document.createElement('div');
  layer.className = 'holo' + (still ? ' still' : '') + (small ? ' small' : '');
  layer.setAttribute('aria-hidden', 'true');
  layer.innerHTML = `<svg width="0" height="0" style="position:absolute"><defs>
    <linearGradient id="holo-g" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
      <stop offset="0" stop-color="#7ff6ff"/><stop offset=".32" stop-color="#b9a4ff"/>
      <stop offset=".58" stop-color="#ffe3a3"/><stop offset=".8" stop-color="#8dffd2"/><stop offset="1" stop-color="#7ff6ff"/>
      ${still || small ? '' : '<animateTransform attributeName="gradientTransform" type="rotate" values="0 .5 .5;360 .5 .5" dur="14s" repeatCount="indefinite"/>'}
    </linearGradient></defs></svg>`;

  // Fewer pieces on phones; a fixed, quiet arrangement when motion is reduced.
  const order = small ? [0, 2, 3, 5] : [0, 2, 3, 4, 1, 5, 6];
  const restSpots = [[4, 62, -14], [70, 8, 8], [78, 70, 24], [10, 12, 0]];
  order.forEach((ti, i) => {
    const el = document.createElement('div');
    el.className = 'inst';
    el.innerHTML = TOOLS[ti];
    const w = (small ? [150, 180, 120, 150] : [260, 200, 280, 170, 360, 230, 300])[i];
    el.style.setProperty('--w', w + 'px');
    if (still) {
      if (i > 3) return;
      const p = restSpots[i % restSpots.length];
      el.style.cssText += `left:${p[0]}vw;top:${p[1]}vh;transform:rotate(${p[2]}deg)`;
    } else {
      const ltr = i % 2 === 0, dur = rand(70, 110);
      el.style.setProperty('--x0', (ltr ? -35 : 115) + 'vw');
      el.style.setProperty('--x1', (ltr ? 115 : -35) + 'vw');
      el.style.setProperty('--y0', rand(-5, 85) + 'vh');
      el.style.setProperty('--y1', rand(-5, 85) + 'vh');
      el.style.setProperty('--r0', rand(-40, 40) + 'deg');
      el.style.setProperty('--r1', rand(-120, 120) + 'deg');
      el.style.setProperty('--dur', dur + 's');
      // spread them along their paths so the page never opens empty or in sync
      el.style.setProperty('--delay', -(dur * (i + rand(0, .8)) / order.length) + 's');
    }
    layer.append(el);
  });
  document.body.prepend(layer);
}

/* Sheet zone markers and redline revision clouds, drawn to fit their boxes. */
{
  for (const s of document.querySelectorAll('.sheet')) {
    const z = document.createElement('div');
    z.className = 'zones'; z.setAttribute('aria-hidden', 'true');
    const L = 'ABCDEF', N = 4;
    let h = '';
    for (let i = 0; i < 6; i++) {
      const x = (i + .5) / 6 * 100;
      h += `<span class="h" style="left:${x}%;top:-16px">${L[i]}</span><span class="h" style="left:${x}%;bottom:-16px">${L[i]}</span>`;
    }
    for (let i = 0; i < N; i++) {
      const y = (i + .5) / N * 100;
      h += `<span class="v" style="top:${y}%;left:-14px">${N - i}</span><span class="v" style="top:${y}%;right:-14px">${N - i}</span>`;
    }
    z.innerHTML = h; s.append(z);
  }
  const ns = 'http://www.w3.org/2000/svg';
  const scallops = (w, h, r) => {
    const nx = Math.max(3, Math.round(w / (r * 2))), ny = Math.max(2, Math.round(h / (r * 2)));
    const sx = w / nx, sy = h / ny;
    let d = `M0 0`;
    for (let i = 0; i < nx; i++) d += `A${sx / 2} ${r} 0 0 1 ${(i + 1) * sx} 0`;
    for (let i = 0; i < ny; i++) d += `A${r} ${sy / 2} 0 0 1 ${w} ${(i + 1) * sy}`;
    for (let i = nx - 1; i >= 0; i--) d += `A${sx / 2} ${r} 0 0 1 ${i * sx} ${h}`;
    for (let i = ny - 1; i >= 0; i--) d += `A${r} ${sy / 2} 0 0 1 0 ${i * sy}`;
    return d + 'Z';
  };
  for (const c of document.querySelectorAll('.cloud')) {
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('class', 'c'); svg.setAttribute('aria-hidden', 'true');
    const p = document.createElementNS(ns, 'path');
    p.setAttribute('fill', 'none'); p.setAttribute('stroke', '#ff4d33'); p.setAttribute('stroke-width', '2');
    svg.append(p); c.prepend(svg);
    const draw = () => { const w = c.clientWidth, h = c.clientHeight; svg.setAttribute('viewBox', `0 0 ${w} ${h}`); p.setAttribute('d', scallops(w, h, 11)); };
    const cloudObs = new ResizeObserver(draw); cloudObs.observe(c); draw();
  }
}

/* Sheet viewer: a click opens the sheet right away (the thumbnail shows at once, the full sheet replaces it),
   arrows and the arrow keys step through the set, a click on the sheet zooms to full size. */
{
  const links = [...document.querySelectorAll('figure > a[href$=".jpg"]')];
  if (links.length && window.HTMLDialogElement) {
    const d = document.createElement('dialog');
    d.className = 'viewer'; d.setAttribute('aria-label', 'Sheet viewer');
    d.innerHTML = '<div class="bar"><p></p><button type="button" data-k="-1" aria-label="Previous sheet">&lsaquo;</button>' +
      '<button type="button" data-k="1" aria-label="Next sheet">&rsaquo;</button><a class="full" target="_blank" rel="noopener">Full size</a>' +
      '<button type="button" data-k="x" aria-label="Close">&times;</button></div><div class="stage"><img alt=""></div>';
    document.body.append(d);
    const img = d.querySelector('img'), cap = d.querySelector('.bar p'), stage = d.querySelector('.stage'), full = d.querySelector('.full');
    let at = 0;
    const show = i => {
      at = (i + links.length) % links.length;
      const a = links[at], t = a.querySelector('img'), f = a.closest('figure');
      stage.classList.remove('zoom');
      img.src = t.currentSrc || t.src; img.alt = t.alt;
      const big = new Image(); big.onload = () => { if (links[at] === a) img.src = big.src; }; big.src = a.href;
      full.href = a.href;
      cap.innerHTML = '';
      const b = document.createElement('b'); b.textContent = f.querySelector('figcaption b')?.textContent || '';
      cap.append(b, f.querySelector('figcaption span')?.textContent || '');
      [links[at + 1], links[at - 1]].forEach(n => { if (n) new Image().src = n.href; });
    };
    links.forEach((a, i) => a.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      e.preventDefault(); show(i); if (!d.open) d.showModal();
    }));
    d.addEventListener('click', e => {
      const k = e.target.closest('button')?.dataset.k;
      if (k === 'x' || e.target === d || e.target === stage) d.close();
      else if (k) show(at + +k);
      else if (e.target === img) stage.classList.toggle('zoom');
    });
    d.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') show(at + 1);
      if (e.key === 'ArrowLeft') show(at - 1);
    });
  }
}
