import { ACHIEVEMENTS, CERTS } from './data.js';

export function initRecog(ctx) {
  const { gsap, $, $$, RM } = ctx;
  const sec = $('#recog'), roll = $('#rRoll'), meta = $('.r-meta'), reg = $('#reg');
  const fmt = (a, v) => (a.pre || '') + (a.dec ? v.toFixed(a.dec) : Math.round(v).toLocaleString('en-US')) + (a.suf || '');

  // number stack: one roll element per achievement
  roll.parentElement.replaceChildren();
  const num = $('.r-num', sec);
  const nums = ACHIEVEMENTS.map(a => {
    const e = document.createElement('div');
    e.className = 'r-roll';
    e.textContent = fmt(a, a.to);
    num.append(e);
    return e;
  });
  // caption + sub-line stack
  $('#rCap').remove(); $('#rSub').remove();
  const stack = document.createElement('div');
  stack.className = 'cs-stack';
  stack.innerHTML = ACHIEVEMENTS.map(a => `<div class="cs"><p class="r-cap">${a.cap}</p><p class="mono">${a.sub}</p></div>`).join('');
  meta.prepend(stack);
  const cs = $$('.cs', stack);
  const bar = $('#rBar'), ct = $('#rCt'), rcCt = $('#rcCt');

  // certification register
  const rows = CERTS.map((c, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<span class="n">${String(i + 1).padStart(2, '0')}</span><div><b>${c[0]}</b>${c[1] ? `<small>${c[1]}</small>` : ''}</div>`;
    reg.append(li);
    return li;
  });

  if (RM) {
    nums.forEach((n, i) => { n.style.display = i === 0 ? 'block' : 'none'; });
    cs.forEach((c, i) => { c.style.position = 'relative'; c.style.opacity = 1; });
    rows.forEach(r => (r.style.opacity = 1));
    rows[rows.length - 1].style.color = '#84afe5';
    rcCt.textContent = `${rows.length} / ${rows.length}`;
    bar.style.width = '100%';
    return;
  }

  gsap.set(nums, { yPercent: 100 });
  gsap.set(cs, { opacity: 0, y: 14 });
  let nAch = 0, nRow = 0;
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + ctx.N('recog'), scrub: 0.7, invalidateOnRefresh: true },
    onUpdate: () => {
      const t = tl.time();
      const a = Math.min(ACHIEVEMENTS.length - 1, Math.max(0, Math.floor(t + 0.001)));
      if (a !== nAch || !ct.textContent) { nAch = a; }
      ct.textContent = `${String(a + 1).padStart(2, '0')} / 0${ACHIEVEMENTS.length}`;
      const r = Math.max(0, Math.min(rows.length, Math.floor(t - 0.3 + 1)));
      rcCt.textContent = `${r} / ${rows.length}`;
    }
  });

  ACHIEVEMENTS.forEach((a, j) => {
    const o = { v: 0 };
    tl.fromTo(nums[j], { yPercent: 100 }, { yPercent: 0, duration: 0.3, ease: 'power3.out' }, j);
    tl.fromTo(cs[j], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.25 }, j + 0.08);
    tl.fromTo(o, { v: 0 }, { v: a.to, duration: 0.55, ease: 'power2.out', onUpdate: () => (nums[j].textContent = fmt(a, o.v)) }, j + 0.05);
    tl.fromTo(bar, { width: '0%' }, { width: '100%', duration: 0.8 }, j + 0.05);
    if (j < ACHIEVEMENTS.length - 1) {
      tl.to(nums[j], { yPercent: -100, duration: 0.2, ease: 'power2.in' }, j + 0.84);
      tl.to(cs[j], { opacity: 0, y: -12, duration: 0.15 }, j + 0.85);
    }
  });

  // register fills line by line; the newest row is blue
  rows.forEach((li, i) => {
    const t = i + 0.3;
    tl.fromTo(li, { opacity: 0, x: 24, '--hl': 0 }, { opacity: 1, x: 0, '--hl': 1, duration: 0.45, ease: 'power2.out' }, t);
    tl.fromTo(li, { color: '#f4f4f2' }, { color: '#84afe5', duration: 0.2 }, t);
    if (i < rows.length - 1) tl.to(li, { color: '#f4f4f2', duration: 0.2 }, t + 1);
  });
  tl.to({}, { duration: 0.001 }, ACHIEVEMENTS.length);
}
