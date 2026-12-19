import { MILESTONES } from './data.js';

export function initJourney(ctx) {
  const { gsap, $, $$, RM } = ctx;
  const sec = $('#journey'), svg = $('#dial'), yearEl = $('#jYear'), msBox = $('#jMs');
  const Y0 = 2016, Y1 = 2027, A0 = -150, SPAN = 300, R = 200;
  const ang = y => A0 + ((y - Y0) / (Y1 - Y0)) * SPAN;
  const pt = (a, r) => { const t = a * Math.PI / 180; return [r * Math.sin(t), -r * Math.cos(t)]; };
  const arc = (a0, a1, r) => { const [x0, y0] = pt(a0, r), [x1, y1] = pt(a1, r); return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`; };

  let s = `<path d="${arc(A0, A0 + SPAN, R)}" fill="none" stroke="#0a0b0f" stroke-opacity=".22" stroke-width="2"/>`;
  s += `<path id="jArc" d="${arc(A0, A0 + SPAN, R)}" pathLength="1" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round" stroke-dasharray="1" stroke-dashoffset="1"/>`;
  for (let y = Y0; y <= Y1; y++) {
    const a = ang(y);
    let [x1, y1] = pt(a, R - 18), [x2, y2] = pt(a, R + 4);
    s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#0a0b0f" stroke-width="2"/>`;
    const [lx, ly] = pt(a, R + 30);
    s += `<text x="${lx}" y="${ly}" font-family="Space Mono,monospace" font-size="11" letter-spacing="1" fill="#0a0b0f" text-anchor="middle" dominant-baseline="middle">${y}</text>`;
    if (y < Y1) for (let q = 1; q < 4; q++) {
      const aq = ang(y + q / 4); [x1, y1] = pt(aq, R - 8); [x2, y2] = pt(aq, R + 2);
      s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#0a0b0f" stroke-opacity=".55" stroke-width="1"/>`;
    }
  }
  s += `<g id="jHand"><line x1="0" y1="-96" x2="0" y2="${-(R - 22)}" stroke="#0a0b0f" stroke-width="3" stroke-linecap="round"/><circle cx="0" cy="${-(R - 22)}" r="6" fill="#0a0b0f"/><circle cy="-96" r="5" fill="#0a0b0f"/></g>`;
  svg.innerHTML = s;
  const hand = $('#jHand'), arcEl = $('#jArc');

  const items = MILESTONES.map(m => {
    const el = document.createElement('div');
    el.className = 'ms';
    el.innerHTML = `<p class="mono">${m.period}</p><h3>${m.title}</h3><p class="place">${m.place}</p><p>${m.line}</p>`;
    msBox.append(el);
    return el;
  });

  const Yp = { y: Y0 };
  let idx = 0;
  const paint = () => {
    const a = ang(Yp.y);
    hand.setAttribute('transform', `rotate(${a})`);
    arcEl.setAttribute('stroke-dashoffset', 1 - (a - A0) / SPAN);
    let txt, small = false;
    if (idx === 6) txt = '2027';
    else if (idx >= 3 && idx <= 5) { txt = '2023–27'; small = true; }
    else txt = String(Math.round(Yp.y));
    yearEl.textContent = txt;
    yearEl.classList.toggle('sm', small);
  };
  paint();

  if (RM) {
    items.forEach(e => (e.style.opacity = 1));
    Yp.y = Y1; idx = 6; paint();
    return;
  }

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + ctx.N('journey'), scrub: 0.7, invalidateOnRefresh: true },
    onUpdate: () => { const n = Math.min(MILESTONES.length - 1, Math.floor(tl.time() + 0.001)); if (n !== idx) idx = n; paint(); }
  });
  MILESTONES.forEach((m, i) => {
    if (i > 0) {
      tl.to(items[i - 1], { opacity: 0, y: -16, duration: 0.18 }, i);
      tl.to(Yp, { y: m.y, duration: 0.5, ease: 'power2.inOut' }, i);
    }
    tl.fromTo(items[i], { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' }, i === 0 ? 0 : i + 0.28);
  });
  tl.to({}, { duration: 0.001 }, MILESTONES.length - 0.0);
}
