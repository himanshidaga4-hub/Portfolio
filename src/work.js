import { FILMS } from './data.js';

export function initWork(ctx) {
  const { gsap, ScrollTrigger, $, $$, H, RM } = ctx;
  const B = import.meta.env.BASE_URL;
  const sec = $('#work'), reel = $('#reel');
  const mobile = () => innerWidth < 800;

  const films = FILMS.map((f, i) => {
    const el = document.createElement('div');
    el.className = 'film';
    el.innerHTML = `<div class="fv"><video muted loop playsinline preload="auto" poster="${B}media/p${f.n}.jpg" data-src="${B}media/p${f.n}${mobile() ? '-m' : ''}.mp4" aria-label="${f.title} preview"></video></div><div class="rf"><canvas width="320" height="180"></canvas></div>`;
    reel.append(el);
    const v = $('video', el), c = $('canvas', el);
    return { el, v, c, g: c.getContext('2d'), loaded: false, playing: false };
  });
  films.forEach(f => { f.v.addEventListener('error', () => { f.playing = false; if (!f.v.src.endsWith('.webm')) { f.v.src = f.v.src.replace(/(-m)?\.mp4$/, '.webm'); f.v.load(); } }); f.el.style.cursor = 'pointer'; f.el.addEventListener('click', () => $('#wWatch').click()); });
  const load = f => { if (!f.loaded) { f.loaded = true; f.v.src = f.v.dataset.src; f.v.playbackRate = 1; f.v.load(); } };
  const setPlay = (f, on) => {
    if (on) { load(f); if (!f.playing) { f.playing = true; f.v.play().catch(() => {}); } }
    else if (f.playing) { f.playing = false; f.v.pause(); }
    if (on && f.playing && f.v.paused && f.v.readyState >= 2) f.v.play().catch(() => {});
  };

  // info
  const kind = $('#wKind'), title = $('#wTitle'), line = $('#wLine'), num = $('#wNum'), info = $('.w-info');
  let cur = -1;
  const setInfo = i => {
    if (i === cur) return;
    cur = i;
    num.textContent = String(i + 1).padStart(2, '0');
    gsap.killTweensOf(info);
    gsap.to(info, { opacity: 0, y: 8, duration: 0.18, onComplete: () => {
      kind.textContent = FILMS[i].kind; title.textContent = FILMS[i].title; line.textContent = FILMS[i].line;
      gsap.to(info, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' });
    } });
  };
  setInfo(0);

  // lightbox
  const lb = $('#lightbox'), lbV = $('#lbV');
  const lbMsg = document.createElement('p');
  lbMsg.className = 'lb-msg mono'; lbMsg.hidden = true; lb.append(lbMsg);
  $('#wWatch').addEventListener('click', () => {
    const n = FILMS[Math.max(0, cur)].n;
    lbMsg.hidden = true;
    lbV.innerHTML = `<source src="${B}media/p${n}.mp4" type="video/mp4"><source src="${B}media/p${n}.webm" type="video/webm">`;
    lbV.poster = `${B}media/p${n}.jpg`;
    lbV.muted = false; lbV.load();
    const srcs = [...lbV.querySelectorAll('source')];
    srcs[srcs.length - 1].addEventListener('error', () => {
      lbMsg.hidden = false;
      lbMsg.innerHTML = `Video could not play here. <a href="${B}media/p${n}.mp4" target="_blank" rel="noopener">Open the file directly ↗</a>`;
    });
    lb.hidden = false;
    lbV.play().catch(() => {});
  });
  const closeLb = () => { lb.hidden = true; lbV.pause(); lbV.innerHTML = ''; lbV.load(); };
  $('#lbX').addEventListener('click', closeLb);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) closeLb(); });

  if (RM) {
    films.forEach(f => { load(f); f.v.controls = true; f.v.preload = 'metadata'; });
    return;
  }

  const P = { p: 0 };
  const place = () => {
    const fw = films[0].el.offsetWidth, p = P.p;
    films.forEach((f, i) => {
      const d = i - p, a = Math.max(-1, Math.min(1, d));
      const ad = Math.abs(d);
      const x = d * fw * 1.14;
      const rot = a * 56;                       // bends away from the camera at both sides
      const z = -Math.pow(Math.abs(a), 1.2) * 260;
      const s = 1 - Math.abs(a) * 0.1;
      f.el.style.transform = `translate3d(${x}px,0,${z}px) rotateY(${rot}deg) scale(${s})`;
      f.el.style.opacity = ad > 2.2 ? 0 : 1 - Math.min(1, ad) * 0.5;
      f.el.style.visibility = ad > 2.2 ? 'hidden' : 'visible';
      f.near = ad < 1.4;
    });
    setInfo(Math.max(0, Math.min(films.length - 1, Math.round(p))));
  };
  place();

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + ctx.N('work'), scrub: 0.7, invalidateOnRefresh: true },
    onUpdate: place
  });
  const n = films.length - 1;
  tl.to({}, { duration: 0.35 }, 0);
  for (let i = 0; i < n; i++) tl.to(P, { p: i + 1, duration: 0.65, ease: 'power2.inOut' }, '>').to({}, { duration: 0.35 }, '>');

  // the first film rises while the door fades (before the pin starts)
  gsap.fromTo(reel, { y: () => H() * 0.35, opacity: 0.2 }, {
    y: 0, opacity: 1, ease: 'power2.out',
    scrollTrigger: { trigger: sec, start: () => 'top ' + H() * 1.2 + 'px', end: 'top top', scrub: true }
  });
  gsap.fromTo('.w-head,.w-info', { opacity: 0 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: sec, start: () => 'top ' + H() * 0.8 + 'px', end: 'top top', scrub: true } });

  // play only what is near the camera, mirror onto the floor
  ScrollTrigger.create({
    trigger: sec, start: () => 'top ' + H() * 1.3 + 'px', end: () => '+=' + (ctx.N('work') + H() * 1.3),
    onToggle: s => { if (!s.isActive) films.forEach(f => setPlay(f, false)); else films.forEach(load); }
  });
  let frame = 0;
  gsap.ticker.add(() => {
    const act = ScrollTrigger.getById('pin-work')?.isActive || (scrollY > ctx.secTop('work') - H() * 1.1 && scrollY < ctx.secTop('work') + ctx.N('work') + H());
    films.forEach(f => {
      const on = act;
      setPlay(f, on);
      if (on && f.v.readyState >= 2 && (frame & 1) === 0) { try { f.g.drawImage(f.v, 0, 0, 320, 180); } catch (e) {} }
    });
    frame++;
  });
}
