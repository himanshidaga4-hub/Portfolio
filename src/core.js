import { CORE, LINKS } from './data.js';

const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
const ringSvg = (cls = '') => `<svg class="ringm ${cls}" viewBox="0 0 64 64"><circle class="bgc" cx="32" cy="32" r="26"/><circle class="fg" cx="32" cy="32" r="26" pathLength="1"/></svg>`;

const mocks = [
  // 0: churn — table, heatmap filling in, then a high-risk callout
  () => `
    <div class="g g1"><p class="m-t">Raw customers · 7,043 rows</p><div class="tbl">${Array.from({ length: 7 }, () => '<div class="tr2"><i></i><i></i><i></i><i></i></div>').join('')}</div></div>
    <div class="g g2"><p class="m-t">Feature heatmap · 30 → 10</p><div class="heat">${Array.from({ length: 14 * 7 }, () => `<i style="opacity:${(0.18 + rnd() * 0.82).toFixed(2)};background:${rnd() > 0.72 ? 'var(--bm)' : 'var(--bd)'}"></i>`).join('')}</div></div>
    <div class="g g3"><div class="callout">${ringSvg()}<div><small>High churn risk</small><b>78% recall</b></div></div></div>`,
  // 1: certificate scan, hash + ledger, verified ring
  () => `
    <div class="g g1"><div class="cert"><p class="m-t">Certificate</p><h4>Certificate of <i>Completion</i></h4><div class="cl" style="width:80%"></div><div class="cl" style="width:62%"></div><div class="cl" style="width:72%"></div><div class="scan"></div></div></div>
    <div class="g g2"><p class="m-t">SHA-256 → Ethereum</p><div class="hash" id="hashTxt">0x9f2c4a…b81e7d03c5a1</div><div class="chain" style="margin-top:16px">${['issue', 'verify', 'revoke'].map((x, i) => `<div class="blk"><i></i>block ${1044 + i}<span>${x}</span></div>`).join('')}</div></div>
    <div class="g g3"><div class="verified">${ringSvg()}<div><small>Verified on-chain</small><b>under 2 s</b></div></div></div>`,
  // 2: chat question, stack, result cards
  () => `
    <div class="g g1"><p class="m-t">GrowthPath</p><span class="bub">Which career path fits me?</span></div>
    <div class="g g2"><div class="chips"><span class="k">Node.js</span><span>Express.js</span><span>MongoDB</span><span class="k">REST API</span></div></div>
    <div class="g g3"><div class="cards3">${['Backend developer', 'ML engineer', 'Data analyst'].map((x, i) => `<div class="cd"><small class="m-t">match</small><b>${x}</b><u style="width:${[88, 74, 62][i]}%"></u></div>`).join('')}</div></div>`
];

export function initCore(ctx) {
  const { gsap, $, $$, H, RM } = ctx;
  const sec = $('#core'), stageEl = $('#cStage'), tabs = $('#cTabs');

  CORE.forEach((p, k) => {
    const el = document.createElement('article');
    el.className = 'proj';
    el.innerHTML = `
      <div class="p-left">
        <p class="mono kind">${p.kind}</p>
        <h3 class="name">${p.name}</h3>
        <p class="hook">${p.hook}</p>
        <div class="beats">${p.beats.map(b => `<div class="beat"><p class="mono">${b[0]}</p><p>${b[1]}</p></div>`).join('')}</div>
        <div class="dots"><i></i><i></i><i></i></div>
        <p class="stack">${p.stack}</p>
        <a class="pill blue" href="${LINKS.github}" target="_blank" rel="noopener"><span>View on GitHub</span><b class="arr"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></b></a>
      </div>
      <div class="p-right"><div class="win-glow"></div><div class="win"><div class="win-bar"><b></b><b></b><b></b><span class="url">${p.url}</span></div><div class="win-body">${mocks[k]()}</div></div></div>`;
    stageEl.append(el);
    const t = document.createElement('button');
    t.type = 'button';
    t.innerHTML = `<em>0${k + 1}</em>${p.name}`;
    t.addEventListener('click', () => {
      if (RM) return $$('.proj')[k].scrollIntoView();
      ctx.scrollTo(ctx.secTop('core') + ctx.N('core') * (k / 3 + 0.02));
    });
    tabs.append(t);
  });
  const projs = $$('.proj', stageEl), tabEls = $$('button', tabs), num = $('#cNum');
  if (RM) { tabEls.forEach(t => (t.style.display = 'none')); return; }

  const setTab = i => { tabEls.forEach((t, j) => t.classList.toggle('on', i === j)); num.textContent = '0' + (i + 1); };
  setTab(0);

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + ctx.N('core'), scrub: 0.7, invalidateOnRefresh: true },
    onUpdate: () => setTab(Math.min(2, Math.max(0, Math.floor(tl.time() + 0.06))))
  });

  projs.forEach((el, k) => {
    const t0 = k;
    const beats = $$('.beat', el), dots = $$('.dots i', el);
    const g = [1, 2, 3].map(n => $(`.g${n}`, el)), win = $('.win', el), glow = $('.win-glow', el);
    gsap.set(el, { transformPerspective: 1400 });

    // swap: new project rises in with a slight 3D tilt, old one slides up and fades
    if (k === 0) { gsap.set(el, { opacity: 1 }); }
    else tl.fromTo(el, { opacity: 0, y: 90, rotateX: -12, rotateY: 8 }, { opacity: 1, y: 0, rotateX: 0, rotateY: 0, duration: 0.14, ease: 'power3.out' }, t0 - 0.02);
    if (k < projs.length - 1) tl.to(el, { opacity: 0, y: -110, rotateX: 6, duration: 0.11, ease: 'power2.in' }, t0 + 0.9);

    const bt = [t0 + 0.06, t0 + 0.38, t0 + 0.68];
    beats.forEach((b, j) => {
      tl.fromTo(b, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.07 }, bt[j]);
      if (j < 2) tl.to(b, { opacity: 0, y: -10, duration: 0.06 }, bt[j + 1] - 0.07);
      tl.to(dots[j], { width: 26, backgroundColor: '#84afe5', duration: 0.05 }, bt[j]);
    });

    // mock builds itself to match each beat
    tl.to(g[0], { opacity: 1, duration: 0.07 }, bt[0]);
    tl.to(g[0], { opacity: 0, duration: 0.06 }, bt[1] - 0.04);
    tl.to(g[1], { opacity: 1, duration: 0.07 }, bt[1]);
    if (k === 0) {
      tl.from($$('.tr2 i', g[0]), { scaleX: 0, transformOrigin: 'left', stagger: 0.003, duration: 0.05 }, bt[0]);
      tl.from($$('.heat i', g[1]), { opacity: 0, scale: 0.2, stagger: 0.0022, duration: 0.05 }, bt[1] + 0.01);
      tl.to(g[2], { opacity: 1, y: 0, duration: 0.07 }, bt[2]).from(g[2], { y: 20, duration: 0.07 }, bt[2]);
      tl.to($('.fg', g[2]), { strokeDashoffset: 1 - 0.78, duration: 0.18 }, bt[2]);
    } else if (k === 1) {
      tl.fromTo($('.scan', g[0]), { top: '-12%' }, { top: '104%', duration: 0.26 }, bt[0] + 0.02);
      const hash = $('.hash', g[1]), full = '0x9f2c4a7e1d…b81e7d03c5a1', o = { n: 0 };
      tl.to(o, { n: full.length, duration: 0.16, onUpdate: () => (hash.textContent = full.slice(0, Math.round(o.n))) }, bt[1] + 0.02);
      tl.from($$('.blk', g[1]), { opacity: 0, x: 24, stagger: 0.04, duration: 0.05 }, bt[1] + 0.06);
      tl.fromTo(g[2], { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.07 }, bt[2]);
      tl.to($('.fg', g[2]), { strokeDashoffset: 0, duration: 0.14 }, bt[2]);
    } else {
      tl.from($('.bub', g[0]), { opacity: 0, y: 14, scale: 0.9, duration: 0.07 }, bt[0] + 0.02);
      tl.from($$('.chips span', g[1]), { opacity: 0, y: 14, stagger: 0.035, duration: 0.05 }, bt[1] + 0.02);
      tl.fromTo(g[2], { opacity: 0 }, { opacity: 1, duration: 0.07 }, bt[2]);
      tl.from($$('.cd', g[2]), { opacity: 0, y: 40, stagger: 0.04, duration: 0.07 }, bt[2]);
      tl.from($$('.cd u', g[2]), { scaleX: 0, transformOrigin: 'left', stagger: 0.04, duration: 0.1 }, bt[2] + 0.05);
    }
    if (k === 0) tl.fromTo(g[2], { opacity: 0 }, { opacity: 1, duration: 0.07 }, bt[2]);
    // the glow breathes with the window
    tl.fromTo(glow, { opacity: 0.55 }, { opacity: 1, duration: 0.5 }, t0 + 0.1);
  });
  tl.to({}, { duration: 0.001 }, 2.9999);
  tl.to({}, { duration: 0.001 }, 3);
}
