import * as THREE from 'three';

export function initHero(ctx) {
  const { gsap, ScrollTrigger, $, $$, H, RM } = ctx;
  const B = import.meta.env.BASE_URL;
  const mobile = innerWidth < 800;
  const hero = $('#hero');
  const canvas = $('#ring');

  // ---- load animation
  ctx.onReady = () => {
    if (RM) return;
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    gsap.set('.hero-left .hi', { opacity: 0, y: 14 });
    gsap.set('.hero-left .pill', { opacity: 0, y: 24 });
    gsap.set('.hero-quote', { opacity: 0, y: 24 });
    gsap.set('.ln', { yPercent: 115 });
    tl.from('body', { opacity: 0, duration: 0.8, ease: 'power1.out' }, 0)
      .to('.hero-left .hi', { opacity: 1, y: 0, duration: 0.8 }, 0.2)
      .to('.ln', { yPercent: 0, duration: 1.3, stagger: 0.14 }, 0.3)
      .to('.hero-left .pill', { opacity: 1, y: 0, duration: 1 }, 1.0)
      .to('.hero-quote', { opacity: 1, y: 0, duration: 1.1 }, 1.2);
  };

  // ---- Three.js ring
  const files = mobile ? [1, 2, 3, 4] : [1, 2, 3, 4, 5, 6];
  const count = mobile ? 5 : 8;
  const vids = files.map(n => {
    const v = document.createElement('video');
    v.src = `${B}media/p${n}${mobile ? '-m' : ''}.mp4`;
    v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'auto';
    v.setAttribute('playsinline', ''); v.setAttribute('muted', '');
    v.defaultPlaybackRate = 1.35; v.playbackRate = 1.35;
    return v;
  });
  if (RM) return; // static version: portrait + text only

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !mobile });
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.25 : 1.6));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 80);
  camera.position.set(0, 0.2, 3.7);
  const group = new THREE.Group();
  scene.add(group);

  const R = 6.6, TH = 0.7, HGT = 3.7;
  const texs = vids.map(v => {
    const t = new THREE.VideoTexture(v);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = THREE.RepeatWrapping; t.repeat.x = -1; t.offset.x = 1; // BackSide mirrors u
    t.generateMipmaps = false; t.minFilter = THREE.LinearFilter;
    return t;
  });
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const g = new THREE.CylinderGeometry(R, R, HGT, 28, 1, true, a - TH / 2, TH);
    const m = new THREE.MeshBasicMaterial({ map: texs[i % texs.length], side: THREE.BackSide, color: 0xc2c7d2, toneMapped: false });
    group.add(new THREE.Mesh(g, m));
  }

  const size = () => {
    const w = hero.clientWidth, h = hero.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 1 ? 74 : 62;
    camera.updateProjectionMatrix();
  };
  size();
  addEventListener('resize', size);

  let active = false;
  const tick = (t, dt) => {
    if (!active) return;
    group.rotation.y -= (dt / 1000) * 0.11;
    renderer.render(scene, camera);
  };
  gsap.ticker.add(tick);
  const setActive = on => {
    if (on === active) return;
    active = on;
    vids.forEach(v => { if (on) v.play().then(() => (v.playbackRate = 1.35)).catch(() => {}); else v.pause(); });
  };
  // active only while the hero is visible: scroll range 0 .. one screen
  ScrollTrigger.create({ start: 0, end: () => H() * 1.02, onToggle: s => setActive(s.isActive) });
  setActive(true);
  // autoplay safety: retry on first interaction
  const kick = () => { if (active) vids.forEach(v => v.play().catch(() => {})); };
  addEventListener('pointerdown', kick, { once: true });
  addEventListener('touchstart', kick, { once: true, passive: true });
}
