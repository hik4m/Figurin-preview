

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;
let reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Palette data is centralized in the design-system explorer below. */
function lum(hex) {
  const c = [1, 3, 5].map(i => parseInt(hex.substr(i, 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4));
  return .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
}
function ratio(a, b) { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); }
function onColor(bg) { return ratio('#0F172A', bg) >= ratio('#FFFFFF', bg) ? '#0F172A' : '#FFFFFF'; }
const rp = n => 'Rp ' + n.toLocaleString('id-ID');
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2200);
}
function animateScroll(from, to, dur, set) {
  if (reduce) { set(to); return; }
  const t0 = performance.now();
  const step = t => { const p = Math.min(1, (t - t0) / dur); const e = 1 - Math.pow(1 - p, 3); set(from + (to - from) * e); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
function pageBlur() {
  if (reduce) return;
  const m = $('main'); m.classList.remove('swap'); void m.offsetWidth; m.classList.add('swap');
  setTimeout(() => m.classList.remove('swap'), 760);
}
function scrollToId(id) {
  const el = document.getElementById(id); if (!el) return;
  const y = el.getBoundingClientRect().top + scrollY - 72;
  pageBlur();
  setTimeout(() => animateScroll(scrollY, y, 650 * M, v => window.scrollTo(0, v)), reduce ? 0 : 160);
}

/* ---------- SVG figure (original, generic) ---------- */
function figSVG(style = 'long', extra = '') {
  const hair = {
    long: 'M68 58Q66 22 100 20Q134 22 132 58L140 120Q122 108 118 80L82 80Q78 108 60 120Z',
    spike: 'M70 52L60 18L82 33L92 8L100 29L112 6L118 33L140 18L130 52Q100 40 70 52Z',
    bob: 'M68 60Q66 24 100 22Q134 24 132 60L134 86Q112 74 100 74Q88 74 66 86Z'
  }[style];
  return `<svg class="fig ${extra}" viewBox="0 0 200 220" role="img" aria-label="Ilustrasi figur anime generik">
    <ellipse cx="100" cy="206" rx="64" ry="11" fill="rgba(0,0,0,.28)"/>
    <rect class="c-dark" x="84" y="150" width="14" height="48" rx="7"/><rect class="c-dark" x="102" y="150" width="14" height="48" rx="7"/>
    <rect class="c-body" x="56" y="100" width="14" height="52" rx="7"/><rect class="c-body" x="130" y="100" width="14" height="52" rx="7"/>
    <path class="c-body" d="M70 96Q100 86 130 96L138 158Q100 168 62 158Z"/>
    <path d="M80 118Q100 124 120 118" stroke="#111827" stroke-width="3" fill="none" opacity=".35"/>
    <circle class="c-skin" cx="63" cy="156" r="7"/><circle class="c-skin" cx="137" cy="156" r="7"/>
    <rect class="c-skin" x="93" y="80" width="14" height="14" rx="5"/>
    <ellipse class="c-skin" cx="100" cy="58" rx="30" ry="32"/>
    <path class="c-hair" d="${hair}"/>
    <ellipse cx="88" cy="62" rx="4" ry="5" fill="#111827"/><ellipse cx="112" cy="62" rx="4" ry="5" fill="#111827"/>
    <path d="M94 76Q100 81 106 76" stroke="#111827" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M168 20l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="var(--accent2)" opacity=".9"/>
  </svg>`;
}

/* ---------- motion ---------- */
let M = 1;
function replay(kind) {
  if (kind === 'rv') { const el = $('#rvDemo'); el.classList.remove('in'); setTimeout(() => el.classList.add('in'), 350); }
  if (kind === 'stag') { const el = $('#stagDemo'); el.classList.remove('go'); void el.offsetWidth; el.classList.add('go'); }
  if (kind === 'pp') { const el = $('#ppDemo'); el.classList.remove('go'); void el.offsetWidth; el.classList.add('go'); }
}

/* ---------- tilt + magnetic ---------- */
function bindTilt(el, max = 8) {
  el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateX(${((.5 - y) * max * 2).toFixed(2)}deg) rotateY(${((x - .5) * max * 2).toFixed(2)}deg)`;
  });
  el.addEventListener('mouseleave', () => { el.style.transform = ''; });
}
function bindMagnetic(el) {
  el.addEventListener('mousemove', e => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) * .2).toFixed(1) + 'px');
    el.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) * .2).toFixed(1) + 'px');
  });
  el.addEventListener('mouseleave', () => { el.style.setProperty('--mx', '0px'); el.style.setProperty('--my', '0px'); });
}

/* ---------- products ---------- */
const PRODUCTS = [
  { name: 'Kaze Guardian', cat: 'Pahlawan', scale: '1/7', price: 459000, tag: 'Terbaru', style: 'long', body: 'var(--accent)', hair: 'var(--accent2)' },
  { name: 'Sora Pilot', cat: 'Sekolah', scale: '1/8', price: 389000, tag: 'Baru', style: 'bob', body: 'var(--accent2)', hair: 'var(--ink)' },
  { name: 'Moon Ronin', cat: 'Pahlawan', scale: '1/7', price: 620000, tag: 'Terbatas', style: 'spike', body: 'var(--ink)', hair: 'var(--accent)' },
  { name: 'Neon Idol', cat: 'Idol', scale: '1/7', price: 329000, tag: 'Best seller', style: 'long', body: 'var(--accent)', hair: 'var(--ink)' },
  { name: 'Chibi Nova', cat: 'Chibi', scale: '1/12', price: 189000, tag: 'Hemat', style: 'bob', body: 'var(--accent2)', hair: 'var(--accent)' },
  { name: 'Aurora Witch', cat: 'Fantasi', scale: '1/7', price: 575000, tag: 'Pre-order', style: 'spike', body: 'var(--accent2)', hair: 'var(--accent)' }
];
const CATS = ['Semua', 'Pahlawan', 'Sekolah', 'Idol', 'Chibi', 'Fantasi'];
let activeCat = 'Semua', query = '', cart = 0;
function renderShop() {
  $('#chips').innerHTML = CATS.map(c => `<button class="chip" aria-pressed="${c === 'Semua'}" data-cat="${c}">${c}</button>`).join('');
  $('#grid').innerHTML = PRODUCTS.map((p, i) => `<div class="wrap-p reveal" data-cat="${p.cat}" data-search="${(p.name + ' ' + p.cat + ' ' + p.scale).toLowerCase()}" style="--i:${i}">
    <article class="prod tilt" tabindex="0" style="--fig-body:${p.body};--fig-hair:${p.hair}">
      <div class="pimg"><span class="ptag">${p.tag}</span>${figSVG(p.style)}</div>
      <div class="pbody">
        <span class="pcat">${p.cat} · skala ${p.scale}</span>
        <h3>${p.name}</h3>
        <div class="prow"><span class="price">${rp(p.price)}</span><button class="btn btn-primary btn-sm magnetic add" data-name="${p.name}" data-price="${p.price}">Tambah</button></div>
      </div>
    </article></div>`).join('');
  $$('.prod').forEach(bindCard);
  $$('.add').forEach(b => { if (b.classList.contains('magnetic')) bindMagnetic(b); b.addEventListener('click', () => addCart(b.dataset.name)); });
  $('#dropFig').innerHTML = figSVG('spike');
  $('#dropFig').style.setProperty('--fig-body', 'var(--accent2)');
  $('#dropFig').style.setProperty('--fig-hair', 'var(--accent)');
  $$('#grid .reveal').forEach(el => io.observe(el));
  applyFilter();
}
function applyFilter() {
  let n = 0;
  $$('#grid .wrap-p').forEach(w => {
    const ok = (activeCat === 'Semua' || w.dataset.cat === activeCat) && (!query || w.dataset.search.includes(query));
    w.hidden = !ok; if (ok) { n++; w.classList.add('in'); }
  });
  $('#count').textContent = `${n} figur ditampilkan`;
  $('#empty').hidden = n > 0;
}
function addCart(name) {
  cart++; $('#cartN').textContent = cart;
  toast(`${name} masuk keranjang`);
  const c = $('#cartBtn'); c.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.12)' }, { transform: 'scale(1)' }], { duration: 250 * M, easing: 'cubic-bezier(.2,.8,.2,1)' });
}

/* ---------- countdown ---------- */
const dropEnd = Date.now() + (2 * 86400 + 14 * 3600 + 36 * 60) * 1000;
function tick() {
  let d = Math.max(0, dropEnd - Date.now());
  const v = { d: Math.floor(d / 86400000), h: Math.floor(d / 3600000) % 24, m: Math.floor(d / 60000) % 60, s: Math.floor(d / 1000) % 60 };
  for (const k in v) $(`[data-u="${k}"]`).textContent = String(v[k]).padStart(2, '0');
}

/* ---------- reveal on view ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
function observeReveals() { $$('.reveal').forEach(el => { if (reduce) el.classList.add('in'); else io.observe(el); }); }

/* ---------- tilt + magnetic cards ---------- */
function bindCard(el) {
  const wrap = el.parentElement;
  el.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch' || reduce) return;
    const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    const dx = (x - .5) * 14, dy = (y - .5) * 14; // card is pulled toward the cursor
    el.style.transform = `perspective(900px) translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) rotateX(${((.5 - y) * 12).toFixed(2)}deg) rotateY(${((x - .5) * 12).toFixed(2)}deg) scale(1.03)`;
    el.style.boxShadow = `inset 0 0 0 1px var(--line),0 30px 50px -24px color-mix(in srgb,var(--accent) 55%,transparent)`;
  });
  el.addEventListener('pointerleave', () => { el.style.transform = ''; el.style.boxShadow = ''; });
}

/* ---------- 3D hero ---------- */
const S = {};
const pointerN = { x: 0, y: 0 };
function updateScene(p) {
  const pal = p || sceneCols();
  if (!S.ready) return;
  if (S.plat) S.plat.color.set(pal.surface);
  if (S.glowA) S.glowA.color.set(pal.accent);
  if (S.glowB) S.glowB.color.set(pal.accent2);
  if (S.rim) S.rim.color.set(pal.accent2);
  if (S.key) S.key.color.set('#ffffff');
  S.dirty = true;
}
async function loadThreeStack() {
  const sources = [
    {
      three: 'three',
      gltf: 'three/addons/loaders/GLTFLoader.js',
      draco: 'three/addons/loaders/DRACOLoader.js',
      env: 'three/addons/environments/RoomEnvironment.js',
      dracoPath: 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/draco/gltf/'
    },
    {
      three: 'https://esm.sh/three@0.160.0',
      gltf: 'https://esm.sh/three@0.160.0/examples/jsm/loaders/GLTFLoader.js',
      draco: 'https://esm.sh/three@0.160.0/examples/jsm/loaders/DRACOLoader.js',
      env: 'https://esm.sh/three@0.160.0/examples/jsm/environments/RoomEnvironment.js',
      dracoPath: 'https://www.gstatic.com/draco/versioned/decoders/1.5.6/'
    }
  ];
  let lastErr;
  for (const src of sources) {
    try {
      const [THREE, gltfMod, dracoMod, envMod] = await Promise.all([
        import(src.three),
        import(src.gltf),
        import(src.draco),
        import(src.env).catch(() => null)
      ]);
      return {
        THREE,
        GLTFLoader: gltfMod.GLTFLoader,
        DRACOLoader: dracoMod.DRACOLoader,
        RoomEnvironment: envMod ? envMod.RoomEnvironment : null,
        dracoPath: src.dracoPath
      };
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr || new Error('three unavailable');
}
async function init3D() {
  const host = $('#hero-3d');
  const hint = $('.stage-hint');
  try {
    const { THREE, GLTFLoader, DRACOLoader, RoomEnvironment, dracoPath } = await loadThreeStack();
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    const cv = renderer.domElement; host.appendChild(cv);
    cv.tabIndex = 0; cv.setAttribute('role', 'img');
    cv.setAttribute('aria-label', 'Figur anime 3D Rin Tohsaka. Seret atau tekan panah untuk memutar, klik atau tekan Enter untuk putar showcase, tekan R untuk reset.');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(26, 1, .1, 100);

    if (RoomEnvironment) {
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      pmrem.dispose();
    }

    const hemi = new THREE.HemisphereLight(0xffffff, 0xc7d2fe, 1.05); scene.add(hemi);
    const key = new THREE.DirectionalLight(0xffffff, 1.8); key.position.set(3.5, 7, 6); scene.add(key);
    const fill = new THREE.DirectionalLight(0xf8fafc, 0.7); fill.position.set(-4.5, 3, 4); scene.add(fill);
    const rim = new THREE.DirectionalLight(0xf472b6, 1.6); rim.position.set(-6, 4.5, -5); scene.add(rim);
    const spot = new THREE.SpotLight(0xffffff, 28, 25, .55, .85, 2); spot.position.set(0, 9, 5); scene.add(spot, spot.target);

    const pal = sceneCols();
    const mat = (c, o = {}) => new THREE.MeshPhysicalMaterial(Object.assign({ color: c, roughness: .5 }, o));
    const plat = mat(pal.surface, { roughness: .25, clearcoat: 1 });
    const glowA = new THREE.MeshBasicMaterial({ color: pal.accent });
    const glowB = new THREE.MeshBasicMaterial({ color: pal.accent2 });

    const add = (parent, geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; };

    const world = new THREE.Group(); scene.add(world);
    // floating platform
    const platform = new THREE.Group(); world.add(platform);
    add(platform, new THREE.CylinderGeometry(1.9, 2.05, .22, 96), plat, 0, .11, 0);
    add(platform, new THREE.TorusGeometry(1.9, .025, 12, 140), glowA, 0, .235, 0).rotation.x = Math.PI / 2;
    add(platform, new THREE.TorusGeometry(1.45, .014, 12, 140), glowB, 0, .24, 0).rotation.x = Math.PI / 2;
    add(platform, new THREE.TorusGeometry(2.35, .012, 12, 160), glowB, 0, -.28, 0).rotation.x = Math.PI / 2;
    // soft contact shadow
    const c2 = document.createElement('canvas'); c2.width = c2.height = 256;
    const g = c2.getContext('2d'); const rg = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    rg.addColorStop(0, 'rgba(15,23,42,.38)'); rg.addColorStop(1, 'rgba(15,23,42,0)'); g.fillStyle = rg; g.fillRect(0, 0, 256, 256);
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.6), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c2), transparent: true, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = .235; world.add(shadow);

    // ---- interactive 3D collectible figure (rin_tohsaka_figure.glb) ----
    const figure = new THREE.Group(); figure.position.y = .22; world.add(figure);
    const figurePivot = new THREE.Group(); figure.add(figurePivot);
    const modelMeshes = [];

    // orbit accents
    const orbits = [[2.85, 1.05, .32, glowB, 0], [3.35, .42, -.55, glowA, 2]].map(([r, tilt, z, m, a0]) => {
      const grp = new THREE.Group(); grp.position.set(0, 1.8, 0); grp.rotation.set(tilt, 0, z); world.add(grp);
      add(grp, new THREE.TorusGeometry(r, .01, 8, 220), m);
      const dot = add(grp, new THREE.SphereGeometry(.085, 16, 12), glowA);
      return { dot, r, a0 };
    });
    const sparks = [];
    for (let i = 0; i < 14; i++) { const s = add(world, new THREE.OctahedronGeometry(.045 + Math.random() * .04, 0), i % 2 ? glowA : glowB); s.userData = { a: Math.random() * 6.28, r: 2.2 + Math.random() * 1.6, y: .6 + Math.random() * 3.2, sp: .2 + Math.random() * .4 }; sparks.push(s); }

    Object.assign(S, { ready: true, plat, glowA, glowB, rim, key });
    updateScene(pal);

    const resize = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w / h < .85 ? 32 : 26; camera.updateProjectionMatrix(); S.dirty = true; };
    new ResizeObserver(resize).observe(host); resize();

    // pointer: global gaze + parallax
    addEventListener('pointermove', e => { pointerN.x = e.clientX / innerWidth * 2 - 1; pointerN.y = -(e.clientY / innerHeight * 2 - 1); }, { passive: true });

    // interaction state
    const ray = new THREE.Raycaster(), v2 = new THREE.Vector2();
    const hitFigure = e => {
      if (!modelMeshes.length) return false;
      const r = cv.getBoundingClientRect();
      v2.set((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height * 2 - 1));
      ray.setFromCamera(v2, camera);
      return ray.intersectObjects(modelMeshes, false).length > 0;
    };
    let yaw = 0, pitch = 0, vel = 0, pVel = 0, dragging = false, moved = 0, lx = 0, ly = 0, T = 0, lastInteract = -10;
    let hopP = -1, gx = 0, gy = 0, visible = true;
    const triggerShowcaseSpin = () => {
      vel = reduce ? 0 : .22;
      if (reduce) { yaw += Math.PI / 2; }
      else { hopP = 0; }
      lastInteract = T; S.dirty = true;
    };
    const resetPose = () => {
      yaw = Math.round(yaw / (2 * Math.PI)) * 2 * Math.PI;
      pitch = 0; vel = 0; pVel = 0; lastInteract = T - 10; S.dirty = true;
    };
    cv.addEventListener('pointerdown', e => { dragging = true; moved = 0; lx = e.clientX; ly = e.clientY; vel = 0; pVel = 0; lastInteract = T; cv.setPointerCapture(e.pointerId); cv.style.cursor = 'grabbing'; });
    cv.addEventListener('pointermove', e => {
      if (dragging) {
        const dx = e.clientX - lx, dy = e.clientY - ly;
        lx = e.clientX; ly = e.clientY;
        moved += Math.abs(dx) + Math.abs(dy);
        yaw += dx * .011; vel = dx * .011;
        pitch = Math.max(-.32, Math.min(.32, pitch + dy * .0055));
        pVel = dy * .003;
        lastInteract = T; S.dirty = true;
      } else if (e.pointerType !== 'touch') {
        cv.style.cursor = hitFigure(e) ? 'pointer' : 'grab';
      }
    });
    const end = e => {
      if (!dragging) return;
      dragging = false; cv.style.cursor = 'grab';
      if (moved < 6 && hitFigure(e)) triggerShowcaseSpin();
    };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', () => { dragging = false; });
    cv.addEventListener('dblclick', () => { resetPose(); });
    cv.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') { yaw -= .35; lastInteract = T; S.dirty = true; e.preventDefault(); }
      if (e.key === 'ArrowRight') { yaw += .35; lastInteract = T; S.dirty = true; e.preventDefault(); }
      if (e.key === 'ArrowUp') { pitch = Math.max(-.32, pitch - .12); lastInteract = T; S.dirty = true; e.preventDefault(); }
      if (e.key === 'ArrowDown') { pitch = Math.min(.32, pitch + .12); lastInteract = T; S.dirty = true; e.preventDefault(); }
      if (e.key === 'Enter' || e.key === ' ') { triggerShowcaseSpin(); e.preventDefault(); }
      if (e.key === 'r' || e.key === 'R') { resetPose(); e.preventDefault(); }
    });
    new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(host);

    const clock = new THREE.Clock();
    const frame = () => {
      const dt = Math.min(clock.getDelta(), .05); T += dt / M;
      const idle = T - lastInteract > 3.5;
      if (!dragging) {
        yaw += vel; vel *= Math.pow(.93, dt * 60); if (Math.abs(vel) < .0004) vel = 0;
        pitch = Math.max(-.32, Math.min(.32, pitch + pVel)); pVel *= Math.pow(.88, dt * 60); if (Math.abs(pVel) < .0004) pVel = 0;
        if (!reduce && vel === 0 && idle) {
          const tg = Math.round(yaw / (2 * Math.PI)) * 2 * Math.PI;
          yaw += (tg - yaw) * Math.min(1, dt * 1.4);
          pitch += (0 - pitch) * Math.min(1, dt * 2.2);
        }
      }
      const k = Math.min(1, dt * 7);
      gx += ((reduce ? 0 : pointerN.x) - gx) * k; gy += ((reduce ? 0 : pointerN.y) - gy) * k;
      const facing = Math.max(0, Math.cos(yaw));
      figure.rotation.y = yaw + (!reduce && idle ? Math.sin(T * .5) * .1 : 0) + gx * .12 * facing;
      figurePivot.rotation.x = pitch + (-gy * .06 * facing);
      // subtle hop pulse on click showcase
      let hopY = 0;
      if (hopP >= 0) {
        hopP += dt / .45;
        if (hopP >= 1) hopP = -1;
        else hopY = Math.sin(Math.PI * hopP) * .22;
      }
      // gentle floating & subtle scale breathing
      const floatY = reduce ? 0 : Math.sin(T * 1.1) * .08;
      const br = reduce ? 0 : Math.sin(T * 1.7);
      figure.position.y = .22 + floatY + hopY;
      figurePivot.scale.set(1 + br * .006, 1 + br * .01, 1 + br * .006);
      shadow.scale.setScalar(reduce ? 1 : 1 - (floatY + hopY) * .45);
      platform.rotation.y = reduce ? 0 : T * .08;
      orbits.forEach((o, i) => { const a = o.a0 + (reduce ? 0 : T) * (i ? -.55 : .7); o.dot.position.set(Math.cos(a) * o.r, Math.sin(a) * o.r, 0); });
      sparks.forEach(s => { const d = s.userData; const a = d.a + (reduce ? 0 : T) * d.sp; s.position.set(Math.cos(a) * d.r, d.y + (reduce ? 0 : Math.sin(T + d.a) * .15), Math.sin(a) * d.r * .6); s.rotation.y = T; });
      // parallax: pointer + scroll
      const px = reduce ? 0 : pointerN.x, py = reduce ? 0 : pointerN.y;
      camera.position.set(px * .6, 2.65 + py * .3, 12.2); camera.lookAt(px * .1, 1.9, 0);
      world.position.y = reduce ? 0 : Math.min(scrollY, 700) * .0016;
      renderer.render(scene, camera);
    };
    const loop = () => { if (visible && (!reduce || dragging || vel || pVel || hopP >= 0 || S.dirty)) { frame(); S.dirty = false; } requestAnimationFrame(loop); };
    S.dirty = true; loop();

    if (hint) { hint.textContent = 'Memuat figur 3D…'; hint.hidden = false; }

    // Load Rin Tohsaka GLB with Draco decompression
    const gltfLoader = new GLTFLoader();
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath(dracoPath);
    dracoLoader.preload();
    gltfLoader.setDRACOLoader(dracoLoader);

    const gltf = await gltfLoader.loadAsync('./rin_tohsaka_figure.glb');
    const model = gltf.scene;
    const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    model.traverse(obj => {
      if (obj.isMesh) {
        modelMeshes.push(obj);
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach(m => {
          if (!m) return;
          if (m.map) m.map.anisotropy = maxAniso;
          if (m.roughnessMap) m.roughnessMap.anisotropy = maxAniso;
          if (m.metalnessMap) m.metalnessMap.anisotropy = maxAniso;
          if (m.envMapIntensity !== undefined) m.envMapIntensity = 0.75;
        });
      }
    });

    // Normalize scale and ground model onto the floating pedestal
    const rawBox = new THREE.Box3().setFromObject(model);
    const rawSize = rawBox.getSize(new THREE.Vector3());
    const targetHeight = 4.05;
    const scale = rawSize.y > 0 ? targetHeight / rawSize.y : 1;
    model.scale.setScalar(scale);
    model.updateMatrixWorld(true);
    const scaledBox = new THREE.Box3().setFromObject(model);
    const scaledCenter = scaledBox.getCenter(new THREE.Vector3());
    model.position.set(-scaledCenter.x, -scaledBox.min.y, -scaledCenter.z);
    figurePivot.add(model);
    dracoLoader.dispose();
    S.dirty = true;
    if (hint) { hint.textContent = 'Seret untuk memutar 360° · Klik figur untuk putar showcase'; hint.hidden = false; }
  } catch (err) {
    console.warn('3D hero unavailable, showing still figure', err);
    host.style.display = 'none';
    host.parentElement.classList.add('nogl');
    $('#fallback').innerHTML = figSVG('long');
  }
}

/* ---------- DOM parallax + scroll reveals ---------- */
function initParallax() {
  const hero = $('.hero'); let raf = 0;
  const upd = () => { raf = 0; hero.style.setProperty('--px', pointerN.x.toFixed(3)); hero.style.setProperty('--py', (-pointerN.y).toFixed(3)); hero.style.setProperty('--sy', Math.min(scrollY, 900)); };
  const ask = () => { if (!raf && !reduce) raf = requestAnimationFrame(upd); };
  addEventListener('pointermove', ask, { passive: true }); addEventListener('scroll', ask, { passive: true });
}
function initReveals() {
  ['.sec-head', '.pcard', '.verdict>div', '.tcard', '.fontbar', '.tnote', '.mselect', '.mcard', '.tt', '.toolbar', '.badge', '.anat'].forEach(sel => {
    $$(sel).forEach((el, i) => { el.classList.add('reveal'); el.style.setProperty('--d', i % 4); });
  });
  $$('.sec-head h2, .drop h3').forEach(h => {
    const t = h.textContent.trim();
    h.setAttribute('aria-label', t);
    h.innerHTML = t.split(/\s+/).map((w, i) => `<span class="w" aria-hidden="true" style="--i:${i}">${w}</span>`).join(' ');
  });
  $$('.drop').forEach(d => d.classList.add('split-host'));
}

/* =====================================================================
   DESIGN SYSTEM EXPLORER · data + core state
   ===================================================================== */
const mixHex = (a, b, t) => { const p = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)); const A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join('').toUpperCase(); };
const FILE_KEYS = ['bg', 'card', 'primary', 'secondary', 'text'];
/* Palettes: values marked "file" come verbatim from Color.txt (native mode only). Everything else is designed from them. */
const PAL = {
  starfall: { name: 'Starfall Indigo', native: 'light', char: 'Clean, trusted and premium: cobalt blue with a sakura-pink spark.', ref: 'Quicksand · M PLUS Rounded 1c · JetBrains Mono',
    light: { bg: '#F5F9FF', panel: '#E8F0FE', card: '#FFFFFF', primary: '#2563EB', onPrimary: '#FFFFFF', secondary: '#F472B6', onSecondary: '#FFFFFF', accent: '#6366F1', text: '#0F172A', muted: '#475569' },
    dark: { bg: '#0A1020', panel: '#101A33', card: '#17224A', primary: '#5B93FF', secondary: '#F9A8D4', accent: '#A5B4FC', text: '#EAF0FF', muted: '#A3B2D1' } },
  berry: { name: 'Berry Cloud', native: 'light', char: 'Sweet and warm: berry pink under a cerulean sky. Made for promos and young collectors.', ref: 'Quicksand · M PLUS Rounded 1c · JetBrains Mono',
    light: { bg: '#FFF5F8', panel: '#FDE6EF', card: '#FFFFFF', primary: '#E11D74', onPrimary: '#FFFFFF', secondary: '#0EA5E9', onSecondary: '#FFFFFF', accent: '#A21CAF', text: '#1F1627', muted: '#5F4B6B' },
    dark: { bg: '#1A0E19', panel: '#251323', card: '#301A2E', primary: '#F2569B', secondary: '#38BDF8', accent: '#E9A8FF', text: '#FFEAF3', muted: '#CDA9BE' } },
  firefly: { name: 'Firefly Lake', native: 'dark', char: 'Night-time storybook: emerald and lime glow on deep lake teal. Calm, magical, collectible.', ref: 'Delius · Quicksand',
    light: { bg: '#F0FBF6', panel: '#DDF3E8', card: '#FFFFFF', primary: '#059669', secondary: '#84CC16', accent: '#0D9488', text: '#062A20', muted: '#3E6556' },
    dark: { bg: '#07151A', panel: '#0B1D23', card: '#0F252C', primary: '#34D399', secondary: '#BEF264', accent: '#5EEAD4', text: '#ECFDF5', muted: '#9CC7B8' } },
  scarlet: { name: 'Scarlet Sakura Pop', native: 'light', char: 'Bold and playful: scarlet with coral blossom. Built for limited-edition drops that must stand out.', ref: 'DynaPuff · Quicksand · JetBrains Mono',
    light: { bg: '#FFF6F8', panel: '#FFE4EA', card: '#FFFFFF', primary: '#E11D48', onPrimary: '#FFFFFF', secondary: '#FB7185', onSecondary: '#FFFFFF', accent: '#F59E0B', text: '#241419', muted: '#6B4450' },
    dark: { bg: '#1C0E13', panel: '#27131A', card: '#331A23', primary: '#F43F5E', secondary: '#FDA4AF', accent: '#FFE4E6', text: '#FFEBEF', muted: '#D6A9B4' } },
  sakura: { name: 'Sakura Bounce', native: 'light', char: 'Fresh and energetic: sakura red bouncing on mint-white. Friendly, toy-shelf bright.', ref: 'Grandstander · M PLUS Rounded 1c',
    light: { bg: '#F8FCF9', panel: '#E9F5EE', card: '#FFFFFF', primary: '#EF4444', onPrimary: '#FFFFFF', secondary: '#34D399', onSecondary: '#FFFFFF', accent: '#F59E0B', text: '#18241E', muted: '#476457' },
    dark: { bg: '#0D1612', panel: '#142019', card: '#1B2B23', primary: '#F87171', secondary: '#34D399', accent: '#A7F3D0', text: '#E9F6EE', muted: '#9DBBAB' } },
  sky: { name: 'Sky Marigold', native: 'light', char: 'Clear sky blue balanced with warm marigold gold. Bright and optimistic.', ref: 'Mali · Zen Maru Gothic',
    light: { bg: '#F5FBFF', panel: '#E2F3FC', card: '#FFFFFF', primary: '#0EA5E9', secondary: '#F59E0B', accent: '#0284C7', text: '#13202E', muted: '#465B6D' },
    dark: { bg: '#0B1722', panel: '#122536', card: '#193247', primary: '#38BDF8', secondary: '#FBBF24', accent: '#7DD3FC', text: '#EAF6FF', muted: '#A7C1D3' } },
  lavender: { name: 'Lavender Rose', native: 'light', char: 'Soft violet paired with sakura pink. A gentle, dreamy collector palette.', ref: 'DynaPuff · Quicksand',
    light: { bg: '#FAF7FF', panel: '#F0EAFE', card: '#FFFFFF', primary: '#8B5CF6', secondary: '#F472B6', accent: '#A78BFA', text: '#20182B', muted: '#62536F' },
    dark: { bg: '#171124', panel: '#241A38', card: '#302348', primary: '#A78BFA', secondary: '#F9A8D4', accent: '#C4B5FD', text: '#F5EEFF', muted: '#C2B4D6' } }
  ,rose: { name: 'Rose Matcha', native: 'light', char: 'Warm cream surfaces with rose-pink primary and fresh matcha-green accents. Playful rounded typography for an anime figure storefront.', ref: 'DynaPuff · Quicksand',
     light: { bg: '#FFF9F5', panel: '#FCEDE7', card: '#FFFFFF', primary: '#F43F5E', onPrimary: '#FFFFFF', secondary: '#10B981', onSecondary: '#FFFFFF', accent: '#FB7185', text: '#1F1926', muted: '#6B5961' },
     dark: { bg: '#1D1419', panel: '#2A1B22', card: '#35232B', primary: '#FB7185', secondary: '#34D399', accent: '#FDA4AF', text: '#FFF1F2', muted: '#D5B8C0' } }
  ,cuy: { name: 'Cuy Presets', native: 'light', char: 'Paper-cutout neo-brutalism: crisp notebook paper, teal ink and pastel sticky notes.', ref: 'Kalam · Plus Jakarta Sans · Caveat · JetBrains Mono',
    light: { bg: '#FDFDFD', panel: '#F7F9FB', card: '#FFFFFF', primary: '#1F6F78', onPrimary: '#FFFFFF', secondary: '#C4E3E8', onSecondary: '#1D2A44', accent: '#F3C6CF', text: '#1D2A44', muted: '#64748B', border: '#1E293B', inkSecondary: '#475569', borderDashed: '#64748B', paperLine: '#E2E8F0', paperMargin: '#F3C6CF', noteYellow: '#FFF2A8', noteBlue: '#DCEBF7', notePurple: '#EAE0F8', noteGreen: '#D8F0DC', tape: 'rgba(154,198,206,.72)', shadowInk: '2px 2px 0 #1D2A44', shadowInkMd: '3px 4px 0 #1D2A44', shadowNote: '0 3px 8px rgba(29,42,68,.08)', radiusCard: '2px', radiusIcon: '12px', noteInk: '#1D2A44', accentHover: '#17575E', fontDisplay: "'Kalam', 'Caveat', cursive", fontSans: "'Plus Jakarta Sans', 'Inter', sans-serif", easeSnappy: 'cubic-bezier(0.2,0.8,0.2,1)', easeBouncy: 'cubic-bezier(0.34,1.56,0.64,1)', easePaper: 'cubic-bezier(0.22,1,0.36,1)' },
    dark: { bg: '#111B25', panel: '#182733', card: '#213541', primary: '#70C5C9', onPrimary: '#10242A', secondary: '#9AC6CE', onSecondary: '#152A31', accent: '#F0AFC0', text: '#EDF5F6', muted: '#B2C5CA', border: '#49616A', inkSecondary: '#C2D2D6', borderDashed: '#B2C5CA', paperLine: '#344B55', paperMargin: '#A86F80', noteYellow: '#62572F', noteBlue: '#29495D', notePurple: '#463858', noteGreen: '#294B3A', tape: 'rgba(112,197,201,.38)', shadowInk: '2px 2px 0 #071116', shadowInkMd: '3px 4px 0 #071116', shadowNote: '0 3px 8px rgba(0,0,0,.24)', radiusCard: '2px', radiusIcon: '12px', noteInk: '#EDF5F6', accentHover: '#9AC6CE', fontDisplay: "'Kalam', 'Caveat', cursive", fontSans: "'Plus Jakarta Sans', 'Inter', sans-serif", easeSnappy: 'cubic-bezier(0.2,0.8,0.2,1)', easeBouncy: 'cubic-bezier(0.34,1.56,0.64,1)', easePaper: 'cubic-bezier(0.22,1,0.36,1)' } }
};
const PKEYS = Object.keys(PAL);
const TOKS = [['Background', 'bg'], ['Panel', 'panel'], ['Surface / Card', 'card'], ['Primary', 'primary'], ['Secondary', 'secondary'], ['Accent', 'accent'], ['Border', 'border'], ['Text', 'text']];
function tok(k, m) {
  k = k || CFG.pal; m = m || CFG.mode;
  const b = PAL[k][m];
  const border = b.border || mixHex(b.bg, b.text, m === 'dark' ? .2 : .14);
  return Object.assign({}, b, { border, onPrimary: b.onPrimary || onColor(b.primary), onSecondary: b.onSecondary || onColor(b.secondary), onAccent: onColor(b.accent) });
}
const isFile = (k, m, key) => PAL[k].native === m && FILE_KEYS.includes(key);

/* Fonts. src: file = listed in Color.txt, site = used by the original concept, add = suggested addition */
const FONTS = {
  heading: [
    { n: 'Quicksand', w: [300, 400, 500, 600, 700], src: 'file', fb: 'sans-serif', alt: 'Nunito', use: 'Rounded, friendly hero titles and section headings. Pairs well with long product names.' },
    { n: 'Kalam', w: [300, 400, 700], src: 'add', fb: 'cursive', alt: 'Caveat', use: 'Expressive hand-lettered display font for paper-inspired themes.' },
    { n: 'DynaPuff', w: [400, 500, 600, 700], src: 'file', fb: 'cursive', alt: 'Fredoka', use: 'Chunky, pillowy headlines for drops, promos and playful campaigns.' },
    { n: 'Delius', w: [400], src: 'file', fb: 'cursive', alt: 'Fredoka', use: 'Soft handwritten-style headings for storybook and night-time themes. One weight only.' },
    { n: 'Grandstander', w: [400, 500, 600, 700, 800], src: 'file', fb: 'cursive', alt: 'Fredoka', use: 'Bouncy toy-like headlines with strong weight range. Great for sale banners.' },
    { n: 'Fredoka', w: [300, 400, 500, 600, 700], src: 'add', fb: 'sans-serif', alt: 'Quicksand', use: 'Rounded and sturdy, a safe all-purpose display face for kawaii layouts.' },
    { n: 'Zen Maru Gothic', w: [300, 400, 500, 700, 900], src: 'add', fb: 'sans-serif', alt: 'Quicksand', use: 'Soft Japanese-inspired gothic with a calm editorial feel. Premium collector pages.' },
    { n: 'Sora', w: [400, 500, 600, 700], src: 'site', fb: 'sans-serif', alt: 'DM Sans', use: 'Original concept heading: wide, calm and more serious. Good for specs and pricing.' }
  ],
  body: [
    { n: 'M PLUS Rounded 1c', w: [300, 400, 500, 700, 800, 900], src: 'file', fb: 'sans-serif', alt: 'Nunito', use: 'Product descriptions, forms and navigation. Rounded and very readable at 16px.' },
    { n: 'Plus Jakarta Sans', w: [300, 400, 500, 600, 700, 800], src: 'add', fb: 'sans-serif', alt: 'DM Sans', use: 'Modern, highly readable interface and body font.' },
    { n: 'Quicksand', w: [300, 400, 500, 600, 700], src: 'file', fb: 'sans-serif', alt: 'Nunito', use: 'Light, airy body copy for short descriptions. Keep it at 500 or above for small sizes.' },
    { n: 'Nunito', w: [300, 400, 500, 600, 700, 800], src: 'add', fb: 'sans-serif', alt: 'DM Sans', use: 'Neutral rounded workhorse for long text, reviews and checkout screens.' },
    { n: 'DM Sans', w: [400, 500, 600, 700], src: 'site', fb: 'sans-serif', alt: 'Nunito', use: 'Original concept body font: crisp, geometric and compact for dense interfaces.' },
    { n: 'Zen Maru Gothic', w: [300, 400, 500, 700, 900], src: 'add', fb: 'sans-serif', alt: 'M PLUS Rounded 1c', use: 'Japanese-inspired body text. Works well with bilingual labels.' }
  ],
  accent: [
    { n: 'DynaPuff', w: [400, 500, 600, 700], src: 'file', fb: 'cursive', alt: 'Fredoka', use: 'Badges, price tags and “NEW” stickers. Use at 12–18px in short bursts.' },
    { n: 'Caveat', w: [400, 500, 600, 700], src: 'add', fb: 'cursive', alt: 'Kalam', use: 'Handwritten decorative accents, annotations and paper labels.' },
    { n: 'Delius', w: [400], src: 'file', fb: 'cursive', alt: 'Fredoka', use: 'Hand-written labels, captions and collector notes.' },
    { n: 'Grandstander', w: [400, 500, 600, 700, 800], src: 'file', fb: 'cursive', alt: 'Fredoka', use: 'Playful ribbons, countdown labels and limited-edition callouts.' },
    { n: 'Mochiy Pop One', w: [400], src: 'add', fb: 'cursive', alt: 'DynaPuff', use: 'Pop Japanese display lettering for series names and drop banners.' },
    { n: 'Dela Gothic One', w: [400], src: 'add', fb: 'sans-serif', alt: 'DynaPuff', use: 'Heavy anime-poster impact. Use sparingly for one-word stamps.' },
    { n: 'Bagel Fat One', w: [400], src: 'add', fb: 'cursive', alt: 'DynaPuff', use: 'Fat, glossy sticker lettering for sale and pre-order badges.' }
  ],
  mono: [
    { n: 'JetBrains Mono', w: [300, 400, 500, 600, 700], src: 'file', fb: 'monospace', alt: 'DM Mono', use: 'HEX codes, SKUs, scale and size metadata, design-token annotations.' },
    { n: 'DM Mono', w: [300, 400, 500], src: 'add', fb: 'monospace', alt: 'JetBrains Mono', use: 'Softer, rounder metadata that suits a kawaii interface.' },
    { n: 'Space Mono', w: [400, 700], src: 'add', fb: 'monospace', alt: 'JetBrains Mono', use: 'Retro-tech labels for arcade-style collector themes.' },
    { n: 'IBM Plex Mono', w: [400, 500, 600], src: 'add', fb: 'monospace', alt: 'JetBrains Mono', use: 'Neutral technical annotations and order numbers.' }
  ]
};
const ROLES = [
  ['heading', 'Display / Heading', 'Hero titles, section headings and large promotional type.'],
  ['body', 'Body', 'Paragraphs, product descriptions, navigation and interface text.'],
  ['accent', 'Decorative / Accent', 'Expressive labels, anime-style details, badges and special type.'],
  ['mono', 'Monospace', 'Technical labels, metadata, HEX codes and design-system notes.']
];
const SRC_LABEL = { file: 'From Color.txt', site: 'Original concept', add: 'Suggested addition' };
const PRESETS = [
  { n: 'Kawaii Bubble', o: 'file', f: { heading: 'Quicksand', body: 'M PLUS Rounded 1c', accent: 'DynaPuff', mono: 'JetBrains Mono' } },
  { n: 'Strawberry Pop', o: 'file', f: { heading: 'DynaPuff', body: 'Quicksand', accent: 'Grandstander', mono: 'JetBrains Mono' } },
  { n: 'Firefly Storybook', o: 'file', f: { heading: 'Delius', body: 'Quicksand', accent: 'Mochiy Pop One', mono: 'JetBrains Mono' } },
  { n: 'Bounce Pop', o: 'file', f: { heading: 'Grandstander', body: 'M PLUS Rounded 1c', accent: 'DynaPuff', mono: 'DM Mono' } },
  { n: 'Tokyo Soft', o: 'add', f: { heading: 'Zen Maru Gothic', body: 'Zen Maru Gothic', accent: 'Mochiy Pop One', mono: 'IBM Plex Mono' } },
  { n: 'Arcade Collector', o: 'add', f: { heading: 'Fredoka', body: 'Nunito', accent: 'Bagel Fat One', mono: 'Space Mono' } },
  { n: 'Cuy Paper Notes', o: 'add', f: { heading: 'Kalam', body: 'Plus Jakarta Sans', accent: 'Caveat', mono: 'JetBrains Mono' } }
];
const findFont = (role, n) => FONTS[role].find(f => f.n === n) || FONTS[role][0];
const stack = (role, n) => { const f = findFont(role, n); return `'${f.n}',${f.fb}`; };
const nearestW = (list, pref) => list.reduce((a, b) => Math.abs(b - pref) < Math.abs(a - pref) ? b : a);
const defW = (role, n) => nearestW(findFont(role, n).w, { heading: 700, body: 500, accent: 700, mono: 500 }[role]);
const WNAME = { 100: 'Thin', 200: 'ExtraLight', 300: 'Light', 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold', 900: 'Black' };

/* ---------- the one configuration object ---------- */
const CFG = {
  pal: 'rose', mode: 'light', gradient: 'on',
  font: { heading: 'DynaPuff', body: 'Quicksand', accent: 'DynaPuff', mono: 'JetBrains Mono' },
  weight: { heading: 700, body: 500, accent: 700, mono: 500 },
  sel: { entrance: 'fade-up', hover: '3d-tilt', micro: 'cart-feedback', text: 'word-reveal', transition: 'fade-transition', loading: 'skeleton-shimmer', character: 'idle-breathing' },
  dur: 'normal', int: 'medium', ease: 'ease-out', trig: 'on-load', reduce: reduce
};
const DUR = { fast: .6, normal: 1, slow: 1.7 };
const INTV = { subtle: .5, medium: 1, strong: 1.7 };
const SPRING = (typeof CSS !== 'undefined' && CSS.supports && CSS.supports('animation-timing-function', 'linear(0,1)'))
  ? 'linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163,1.161,1.154 29.9%,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1)'
  : 'cubic-bezier(.34,1.56,.64,1)';
const EASES = { linear: ['Linear', 'linear'], ease: ['Ease', 'ease'], 'ease-in': ['Ease In', 'ease-in'], 'ease-out': ['Ease Out', 'ease-out'], 'ease-in-out': ['Ease In Out', 'ease-in-out'], spring: ['Spring', SPRING] };
const EASE_MD = { linear: 'linear', ease: 'ease', 'ease-in': 'ease-in', 'ease-out': 'ease-out', 'ease-in-out': 'ease-in-out', spring: 'cubic-bezier(.34, 1.56, .64, 1)  /* spring-like overshoot */' };
const TRIGS = { 'on-load': 'On Load', 'on-scroll': 'On Scroll', 'on-hover': 'On Hover', 'on-click': 'On Click', continuous: 'Continuous' };
const mo = () => ({ D: DUR[CFG.dur], I: INTV[CFG.int], e: EASES[CFG.ease][1], rm: CFG.reduce });
const getPath = p => p.split('.').reduce((o, k) => o[k], CFG);

/* ---------- theme + fonts + motion application ---------- */
function applyTheme() {
  const t = tok(), s = root.style;
  [['--bg', t.bg], ['--panel', t.panel], ['--surface', t.card], ['--card', t.card], ['--accent', t.primary], ['--accent2', t.secondary], ['--accent3', t.accent], ['--store-bg', t.bg], ['--store-card', t.card], ['--store-primary', t.primary], ['--store-secondary', t.secondary], ['--store-text', t.text],
   ['--ink', t.text], ['--muted', t.muted], ['--line', t.border], ['--on-accent', t.onPrimary], ['--on-accent2', t.onSecondary], ['--on-accent3', t.onAccent], ['--bg-paper', t.bg], ['--bg-surface', t.card], ['--ink-primary', t.text], ['--ink-secondary', t.inkSecondary || t.muted], ['--ink-muted', t.muted], ['--border-ink', t.border], ['--border-dashed', t.borderDashed || t.muted], ['--accent-teal', t.primary], ['--accent-teal-hover', t.accentHover || t.primary], ['--accent-highlight', t.secondary], ['--accent-tape', t.tape || t.secondary], ['--radius-btn', '9999px'], ['--paper-line', t.paperLine || t.border], ['--paper-margin', t.paperMargin || t.secondary], ['--note-yellow', t.noteYellow || t.panel], ['--note-blue', t.noteBlue || t.panel], ['--note-purple', t.notePurple || t.panel], ['--note-green', t.noteGreen || t.panel], ['--tape', t.tape || t.secondary], ['--shadow-ink-sm', t.shadowInk || '0 2px 8px rgba(0,0,0,.08)'], ['--shadow-ink-md', t.shadowInkMd || '0 4px 12px rgba(0,0,0,.1)'], ['--shadow-note', t.shadowNote || '0 3px 8px rgba(0,0,0,.08)'], ['--radius-card', t.radiusCard || '18px'], ['--radius-icon-box', t.radiusIcon || '12px'], ['--note-ink', t.noteInk || t.text], ['--accent-hover', t.accentHover || t.primary], ['--font-display', t.fontDisplay || 'var(--font-head)'], ['--font-sans', t.fontSans || 'var(--font-body)'], ['--text-xs', '.75rem'], ['--text-sm', '.875rem'], ['--text-base', '1rem'], ['--text-lg', '1.25rem'], ['--text-xl', '1.75rem'], ['--text-2xl', '2rem'], ['--text-hero', 'clamp(2.5rem, 8vw, 3.5rem)'], ['--weight-regular', '400'], ['--weight-medium', '500'], ['--weight-bold', '700'], ['--leading-tight', '1.1'], ['--leading-normal', '1.5'], ['--ease-snappy', t.easeSnappy || 'cubic-bezier(.2,.8,.2,1)'], ['--ease-bouncy', t.easeBouncy || 'cubic-bezier(.34,1.56,.64,1)'], ['--ease-paper', t.easePaper || 'cubic-bezier(.22,1,.36,1)'], ['--dur-fast', '140ms'], ['--dur-normal', '260ms'], ['--dur-page', '420ms'], ['--dur-float', '4.5s']].forEach(([k, v]) => s.setProperty(k, v));
  root.dataset.mode = CFG.mode; root.dataset.gradient = CFG.gradient; root.dataset.palette = CFG.pal; s.colorScheme = CFG.mode;
  if (S.ready) updateScene(sceneCols());
}
function sceneCols() { const t = tok(); return { accent: t.primary, accent2: t.secondary, surface: t.card }; }
function applyFonts() {
  const s = root.style;
  s.setProperty('--font-head', stack('heading', CFG.font.heading)); s.setProperty('--font-body', stack('body', CFG.font.body));
  s.setProperty('--font-accent', stack('accent', CFG.font.accent)); s.setProperty('--font-mono', stack('mono', CFG.font.mono));
  s.setProperty('--fw-head', CFG.weight.heading); s.setProperty('--fw-body', CFG.weight.body); s.setProperty('--fw-accent', CFG.weight.accent); s.setProperty('--fw-mono', CFG.weight.mono);
  ROLES.forEach(([r]) => document.fonts && document.fonts.load(`${CFG.weight[r]} 16px "${CFG.font[r]}"`).catch(() => { }));
}
function applyMotion() {
  const m = mo(); M = m.D; root.style.setProperty('--m', M); root.style.setProperty('--mi', m.I); root.style.setProperty('--me', m.e);
  root.classList.toggle('rm', CFG.reduce); reduce = CFG.reduce;
  const rd = $('#mread'); if (rd) rd.textContent = `Micro ${Math.round(220 * M)} ms · Page ${Math.round(600 * M)} ms · Loop ${(6 * M).toFixed(1)} s`;
  $$('[data-t]').forEach(c => {
    const map = { float: `${(6 * M).toFixed(1)}s · ease-in-out`, tilt: `${Math.round(200 * M)}ms · ease-out`, reveal: `${Math.round(600 * M)}ms · ease-page`, micro: `${Math.round(220 * M)}ms · ease-out`, stag: `${Math.round(90 * M)}ms gap`, shim: `${(3.2 * M).toFixed(1)}s · linear`, page: `${Math.round(600 * M)}ms · ease-page`, scroll: `${Math.round(650 * M)}ms · easeOutCubic` };
    if (map[c.dataset.t]) c.textContent = map[c.dataset.t];
  });
  if (S.ready) S.dirty = true;
}
function parseVal(v) { if (v === 'true') return true; if (v === 'false') return false; return /^\d+$/.test(v) ? +v : v; }
function setCfg(path, val) {
  const [a, b] = path.split('.');
  if (b) CFG[a][b] = val; else CFG[a] = val;
  if (a === 'font') CFG.weight[b] = defW(b, val);
  if (a === 'pal' && !reduce) { pageBlur(); setTimeout(() => { applyTheme(); syncUI(); }, 220); }
  else if (a === 'pal' || a === 'mode' || a === 'gradient') applyTheme();
  if (a === 'font' || a === 'weight') { applyFonts(); syncWeightSelects(); }
  if (['dur', 'int', 'ease', 'trig', 'reduce'].includes(a)) { applyMotion(); }
  syncUI(); refreshMD();
  if (a === 'font' || a === 'weight') renderCombo();
  if (['dur', 'int', 'ease', 'trig', 'reduce'].includes(a)) { rearmMotion(); rearmPreview(); }
  if (a === 'sel') onSel(b);
  if (a === 'pal' || a === 'mode') { renderMatrix(); }
}
function syncUI() {
  $$('[data-cfg]').forEach(b => { const on = String(getPath(b.dataset.cfg)) === b.dataset.val; b.setAttribute('aria-pressed', on); });
  $$('select[data-sel]').forEach(s => { const v = String(getPath(s.dataset.sel)); if (s.value !== v) s.value = v; });
  $$('[data-usepal]').forEach(b => { const [k, m] = b.dataset.usepal.split(':'); b.setAttribute('aria-pressed', CFG.pal === k && CFG.mode === m); });
  $$('.pcard').forEach(c => c.setAttribute('aria-pressed', c.dataset.pal === CFG.pal));
  $$('[data-pickfont]').forEach(b => { const [r, n] = b.dataset.pickfont.split('|'); const on = CFG.font[r] === n; b.setAttribute('aria-pressed', on); b.textContent = on ? 'In use' : 'Use as ' + ({ heading: 'Heading', body: 'Body', accent: 'Accent', mono: 'Mono' })[r] + ' font'; });
  $$('[data-wchip]').forEach(b => { const [r, n, w] = b.dataset.wchip.split('|'); const cur = b.closest('.fcard').dataset.w; b.setAttribute('aria-pressed', +cur === +w); });
  $$('[data-pick]').forEach(b => { const on = CFG.sel[b.dataset.pickCat] === b.dataset.pick; b.setAttribute('aria-pressed', on); b.textContent = on ? 'Selected ✓' : 'Select'; });
  $$('.mcard[data-aid]').forEach(c => c.classList.toggle('is-sel', CFG.sel[c.dataset.cat] === c.dataset.aid));
  const sw = $('#cfgSummary'); if (sw) sw.innerHTML = summaryChips();
  const sample = $('#wizardTypeSample'); if (sample) { sample.querySelector('h3').style.fontFamily = stack('heading', CFG.font.heading); sample.querySelector('h3').style.fontWeight = CFG.weight.heading; sample.querySelector('p').style.fontFamily = stack('body', CFG.font.body); sample.querySelector('p').style.fontWeight = CFG.weight.body; sample.querySelector('span').style.fontFamily = stack('accent', CFG.font.accent); sample.querySelector('code').style.fontFamily = stack('mono', CFG.font.mono); }
}
function summaryChips() {
  const A = id => (ANIM.find(a => a.id === id) || {}).name || id;
  return [PAL[CFG.pal].name, CFG.mode === 'dark' ? 'Dark mode' : 'Light mode', CFG.gradient === 'on' ? 'Gradient' : 'Non-gradient',
    ...ROLES.map(([r,l]) => l + ': ' + CFG.font[r] + ' · ' + CFG.weight[r]),
    ...MCATS.map(([r,l,n]) => l + ' · ' + n + ': ' + A(CFG.sel[r])),
    'Duration ' + CFG.dur, 'Intensity ' + CFG.int, 'Easing ' + EASES[CFG.ease][0], 'Trigger ' + TRIGS[CFG.trig], CFG.reduce ? 'Reduced motion ON' : 'Reduced motion off'
  ].map(x => `<span>${x}</span>`).join('');
}
function renderReview() {
  const A = id => (ANIM.find(a => a.id === id) || {}).name || id, t = tok();
  const fontRows = ROLES.map(([r,l]) => `<article class="review-card"><small>${l}</small><strong style="font-family:${stack(r,CFG.font[r])};font-weight:${CFG.weight[r]}">${CFG.font[r]}</strong><span>Weight ${CFG.weight[r]}</span></article>`).join('');
  const motionRows = MCATS.map(([r,l,n]) => `<article class="review-card"><small>${l} · ${n}</small><strong>${A(CFG.sel[r])}</strong><span>${byId(CFG.sel[r])?.desc || ''}</span></article>`).join('');
  $('#reviewSummary').innerHTML = `<div class="review-section"><div class="review-section-head"><h3>Color palette</h3><span>${PAL[CFG.pal].name}</span></div><div class="review-palette"><i style="background:${t.bg}"></i><i style="background:${t.primary}"></i><i style="background:${t.secondary}"></i><i style="background:${t.accent}"></i><div><b>${PAL[CFG.pal].name}</b><small>${CFG.mode} mode · ${CFG.gradient === 'on' ? 'Gradient' : 'Non-gradient'}</small></div></div></div><div class="review-section"><div class="review-section-head"><h3>Typography system</h3><span>4 roles</span></div><div class="review-grid">${fontRows}</div></div><div class="review-section"><div class="review-section-head"><h3>Motion system</h3><span>Categories A-G</span></div><div class="review-grid">${motionRows}</div><div class="review-motion-meta"><span>${CFG.dur} duration</span><span>${CFG.int} intensity</span><span>${EASES[CFG.ease][0]}</span><span>${TRIGS[CFG.trig]}</span><span>Reduced motion ${CFG.reduce ? 'on' : 'off'}</span></div></div>`;
}
document.addEventListener('click', e => {
  const next = e.target.closest('[data-next-step]'); if (next) { showWizardStep(+next.dataset.nextStep); return; }
  const prev = e.target.closest('[data-prev-step]'); if (prev) { showWizardStep(+prev.dataset.prevStep); return; }
  const step = e.target.closest('[data-wstep]'); if (step) { showWizardStep(+step.dataset.wstep); return; }
  const b = e.target.closest('[data-cfg]'); if (b) { setCfg(b.dataset.cfg, parseVal(b.dataset.val)); return; }
  const u = e.target.closest('[data-usepal]'); if (u) { const [k, m] = u.dataset.usepal.split(':'); const modeChanged = CFG.mode !== m; CFG.mode = m; setCfg('pal', k); if (modeChanged) { applyTheme(); renderMatrix(); } syncUI(); return; }
  const mb = e.target.closest('#modeBtn'); if (mb) { setCfg('mode', CFG.mode === 'light' ? 'dark' : 'light'); }
});
document.addEventListener('change', e => { const s = e.target.closest('select[data-sel]'); if (s) setCfg(s.dataset.sel, parseVal(s.value)); });
/* =====================================================================
   PALETTE EXPLORER
   ===================================================================== */
const pvVars = t => `--pv-bg:${t.bg};--pv-panel:${t.panel};--pv-card:${t.card};--pv-p:${t.primary};--pv-s:${t.secondary};--pv-a:${t.accent};--pv-b:${t.border};--pv-t:${t.text};--pv-mu:${t.muted};--pv-onp:${t.onPrimary};--pv-ons:${t.onSecondary};--pv-ona:${t.onAccent}`;
const aaTag = r => r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'AA large only' : 'Fails';
function modePanel(k, m, i) {
  const t = tok(k, m), p = PAL[k];
  const cr = ratio(t.text, t.bg), cp = ratio(t.onPrimary, t.primary), cm = ratio(t.muted, t.bg);
  const styleFig = ['long', 'spike', 'bob', 'long', 'spike'][i];
  return `<div class="mp">
    <div class="mp-head"><b>${m === 'light' ? 'Light mode' : 'Dark mode'}</b><span class="src-tag ${p.native === m ? 'is-file' : ''}">${p.native === m ? 'Values from file' : 'Designed from the palette'}</span></div>
    <div class="pv" style="${pvVars(t)}">
      <div class="pv-nav"><b>MY FIGURIN</b><span class="pv-cart">2</span></div>
      <div class="pv-body">
        <div class="pv-copy"><span class="pv-tag">Limited</span><h4>Koleksi favoritmu</h4><p>Figur anime pilihan untuk kolektor.</p>
          <div class="pv-btns"><span class="pv-btn">Jelajahi</span><span class="pv-btn2">Wishlist</span></div></div>
        <div class="pv-prod" style="--fig-body:${t.primary};--fig-hair:${t.secondary}">${figSVG(styleFig)}<b>Rp 459.000</b></div>
      </div>
    </div>
    <div class="sws">${TOKS.map(([n, key]) => `<div class="sw"><span style="background:${t[key]}"></span><b>${n}</b><code>${t[key]}</code><em class="${isFile(k, m, key) ? 'f' : ''}">${isFile(k, m, key) ? 'file' : 'derived'}</em></div>`).join('')}</div>
    <ul class="crs"><li><span>Text on background</span><b>${cr.toFixed(1)}:1</b><i>${aaTag(cr)}</i></li><li><span>Label on primary</span><b>${cp.toFixed(1)}:1</b><i>${aaTag(cp)}</i></li><li><span>Muted text</span><b>${cm.toFixed(1)}:1</b><i>${aaTag(cm)}</i></li></ul>
    <button class="btn btn-ghost btn-sm" data-usepal="${k}:${m}" aria-pressed="false">Apply ${m} to the page</button>
  </div>`;
}
function renderPalettes() {
  $('#pcards').innerHTML = PKEYS.map((k, i) => {
    const p = PAL[k];
    return `<article class="pcard" data-pal="${k}" aria-labelledby="pt-${k}" aria-pressed="false">
      <header class="pc-top"><div class="pc-id"><span class="dots" aria-hidden="true"><i style="background:${p.light.primary}"></i><i style="background:${p.light.secondary}"></i><i style="background:${p.dark.bg}"></i></span><div><h3 id="pt-${k}">${p.name}</h3><p>${p.char}</p></div></div>
      <button class="btn btn-primary btn-sm" data-cfg="pal" data-val="${k}" aria-pressed="false">Use palette</button></header>
      <div class="pc-modes">${modePanel(k, 'light', i)}${modePanel(k, 'dark', i)}</div>
      <p class="pc-ref"><b>Type reference in file:</b> ${p.ref}. Reference only, fonts are chosen separately below.</p>
    </article>`;
  }).join('') + `<aside class="pcard legend"><h3>How to read these cards</h3>
    <ul><li><span class="src-tag is-file">file</span> value copied exactly from Color.txt</li><li><span class="src-tag">derived</span> value I designed from that palette, because the file does not define it</li><li>Every palette ships in light and dark. Dark mode is re-tuned (lifted primaries, tinted surfaces), never a plain inversion.</li><li>Palette and mode are independent. Switching mode keeps your palette and fonts.</li></ul>
    <p class="muted" style="font-size:14px">Firefly Lake is a dark palette in the file, so its light mode is the designed one. The other six start in light mode.</p></aside>`;
}
function renderMatrix() {
  const m = CFG.mode;
  $('#pmatrix').innerHTML = `<table class="tt cmp"><caption class="sr-only">All palettes compared in ${m} mode</caption><thead><tr><th>Token (${m})</th>${PKEYS.map(k => `<th>${PAL[k].name}</th>`).join('')}</tr></thead><tbody>` +
    TOKS.map(([n, key]) => `<tr><td>${n}</td>${PKEYS.map(k => { const t = tok(k, m); return `<td><span class="cs" style="background:${t[key]}"></span><code>${t[key]}</code></td>`; }).join('')}</tr>`).join('') + `</tbody></table>`;
  $('#mxMode').textContent = m === 'dark' ? 'Dark' : 'Light';
}

/* =====================================================================
   TYPOGRAPHY EXPLORER
   ===================================================================== */
const FSTAT = {};
let typeTab = 'heading';
const cardW = {};
const fkey = (r, n) => r + '|' + n;
function uiExample(role, f) {
  const st = `font-family:'${f.n}',${f.fb}`;
  if (role === 'heading') return `<div class="ex ex-h" style="${st}"><span class="ex-eyebrow">Edisi Terbatas</span><b>Kaze Guardian 1/7</b><small>Rp 459.000</small></div>`;
  if (role === 'body') return `<div class="ex ex-b" style="${st}"><div class="ex-nav"><span>Jelajahi</span><span>Koleksi</span><span>Promo</span></div><p>Figur PVC setinggi 18 cm dengan base melayang. Dikemas aman dan siap dikirim ke seluruh Indonesia.</p></div>`;
  if (role === 'accent') return `<div class="ex ex-a" style="${st}"><span class="bdg b1">NEW DROP</span><span class="bdg b2">Pre-order</span><span class="bdg b3">Edisi 01</span></div>`;
  return `<div class="ex ex-m" style="${st}"><span>${tok().primary}</span><span>SKU FG-0420-A</span><span>skala 1/7 · 18,5 cm</span></div>`;
}
function fontCard(role, f) {
  const w = cardW[fkey(role, f.n)] || defW(role, f.n);
  const st = `font-family:'${f.n}',${f.fb}`;
  return `<article class="fcard" data-font="${f.n}" data-w="${w}" style="--fcw:${w}">
    <div class="fc-top"><div><h3 style="${st}">${f.n}</h3><span class="fc-cat">${ROLES.find(r => r[0] === role)[1]}</span></div>
      <div class="fc-tags"><span class="src-tag ${f.src === 'file' ? 'is-file' : ''}">${SRC_LABEL[f.src]}</span><span class="fstat" data-fstat="${f.n}" data-alt="${f.alt}">Checking…</span></div></div>
    <div class="spec" style="${st};font-weight:var(--fcw)"><div class="aa" aria-hidden="true">Aa</div>
      <div class="glyphs"><p>ABCDEFGHIJKLMNOPQRSTUVWXYZ</p><p>abcdefghijklmnopqrstuvwxyz</p><p>0123456789 .,;:!?&amp;@#%()“”</p></div></div>
    <div class="ex-wrap" style="font-weight:var(--fcw)">${uiExample(role, f)}</div>
    <p class="fc-use"><b>Recommended use.</b> ${f.use}</p>
    <div class="wchips" role="group" aria-label="Weights for ${f.n}">${f.w.map(x => `<button class="wchip" data-wchip="${role}|${f.n}|${x}" aria-pressed="${x === w}" style="${st};font-weight:${x}">${x} <small>${WNAME[x] || ''}</small></button>`).join('')}</div>
    <button class="btn btn-ghost pickfont" data-pickfont="${role}|${f.n}" aria-pressed="false">Use</button>
  </article>`;
}
function renderTypeGrid() {
  $('#fgrid').innerHTML = FONTS[typeTab].map(f => fontCard(typeTab, f)).join('');
  $$('.tabs [role=tab]').forEach(t => { const on = t.dataset.tab === typeTab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
  $('#tabNote').textContent = ROLES.find(r => r[0] === typeTab)[2];
  paintFontStatus(); syncUI();
}
function paintFontStatus() {
  $$('.fstat').forEach(s => {
    const st = FSTAT[s.dataset.fstat];
    if (st === undefined) { s.textContent = 'Checking…'; s.className = 'fstat'; }
    else if (st) { s.textContent = 'Verified · loaded'; s.className = 'fstat ok'; }
    else { s.textContent = `Not loaded here · fallback shown. Suggested alternative: ${s.dataset.alt} (a different font)`; s.className = 'fstat bad'; }
  });
}
async function verifyFonts() {
  const names = new Set(); Object.values(FONTS).forEach(l => l.forEach(f => names.add(f.n)));
  await Promise.all([...names].map(async n => { try { const r = await document.fonts.load(`400 16px "${n}"`); FSTAT[n] = r.length > 0; } catch (e) { FSTAT[n] = false; } }));
  paintFontStatus(); renderCombo();
}
function renderCombo() {
  const st = r => `font-family:${stack(r, CFG.font[r])};font-weight:${CFG.weight[r]}`;
  $('#slots').innerHTML = ROLES.map(([r, lbl]) => `<button class="slot" data-gotab="${r}"><span class="slot-l">${lbl}</span><b style="${st(r)}">${CFG.font[r]}</b><small>weight ${CFG.weight[r]} ${WNAME[CFG.weight[r]] || ''}${FSTAT[CFG.font[r]] === false ? ' · fallback' : ''}</small></button>`).join('');
  $('#comboSample').innerHTML = `<span class="cs-acc" style="${st('accent')}">NEW DROP · EDISI 01</span><h3 style="${st('heading')}">Koleksi favoritmu, sekarang lebih dekat.</h3><p style="${st('body')}">Figur anime pilihan dari UMKM Indonesia, dikurasi untuk kolektor dan dikemas aman.</p><code style="${st('mono')}">${tok().primary} · SKU FG-0420-A · 1/7</code>`;
  $$('[data-preset]').forEach(b => { const p = PRESETS[+b.dataset.preset]; b.setAttribute('aria-pressed', ROLES.every(([r]) => CFG.font[r] === p.f[r])); });
}
function renderPresets() {
  $('#presets').innerHTML = PRESETS.map((p, i) => `<button class="chip" data-preset="${i}" aria-pressed="false" title="${ROLES.map(([r]) => p.f[r]).join(' / ')}">${p.n}<small>${p.o === 'file' ? 'file' : 'suggested'}</small></button>`).join('');
}
document.addEventListener('click', e => {
  const t = e.target.closest('.tabs [role=tab]'); if (t) { typeTab = t.dataset.tab; renderTypeGrid(); return; }
  const g = e.target.closest('[data-gotab]'); if (g) { typeTab = g.dataset.gotab; renderTypeGrid(); $('#fgrid').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'nearest' }); return; }
  const pr = e.target.closest('[data-preset]'); if (pr) { const p = PRESETS[+pr.dataset.preset]; ROLES.forEach(([r]) => { CFG.font[r] = p.f[r]; CFG.weight[r] = defW(r, p.f[r]); }); applyFonts(); syncUI(); renderCombo(); renderTypeGrid(); refreshMD(); toast(`Preset “${p.n}” applied. Each font is still independently selectable.`); return; }
  const pf = e.target.closest('[data-pickfont]'); if (pf) { const [r, n] = pf.dataset.pickfont.split('|'); const w = +pf.closest('.fcard').dataset.w; CFG.font[r] = n; CFG.weight[r] = w; applyFonts(); syncUI(); renderCombo(); refreshMD(); return; }
  const wc = e.target.closest('[data-wchip]'); if (wc) { const [r, n, w] = wc.dataset.wchip.split('|'); const card = wc.closest('.fcard'); card.dataset.w = w; card.style.setProperty('--fcw', w); cardW[fkey(r, n)] = +w; if (CFG.font[r] === n) { CFG.weight[r] = +w; applyFonts(); renderCombo(); refreshMD(); } syncUI(); }
});
document.addEventListener('keydown', e => {
  const t = e.target.closest && e.target.closest('.tabs [role=tab]'); if (!t || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  const ids = ROLES.map(r => r[0]); let i = ids.indexOf(typeTab) + (e.key === 'ArrowRight' ? 1 : -1); typeTab = ids[(i + 4) % 4]; renderTypeGrid(); $(`.tabs [data-tab=${typeTab}]`).focus();
});
/* =====================================================================
   MOTION LIBRARY DATA  id|name|description|natural trigger|ms|recommended easing|use case|implementation
   ===================================================================== */
const MCATS = [
  ['entrance', 'A', 'Entrance'], ['hover', 'B', 'Hover & Pointer'], ['micro', 'C', 'Micro Interactions'], ['loading', 'D', 'Loading'],
  ['text', 'E', 'Text'], ['transition', 'F', 'Page & Section Transitions'], ['character', 'G', '3D Character']
];
const RAW = {
  entrance: `fade-in|Fade In|Opacity rises from 0 to 1. The gentlest way to bring content in.|On Load, On Scroll|500|ease-out|Long text, images, secondary sections|opacity 0 to 1
fade-up|Fade Up|Content drifts upward while fading in. The everyday entrance for cards and sections.|On Scroll|600|ease-out|Product cards, headings, feature blocks|translateY(+28px to 0) and opacity
fade-down|Fade Down|Content settles downward from above while fading in.|On Load|600|ease-out|Navigation bars, announcement banners, dropdowns|translateY(-28px to 0) and opacity
fade-left|Fade Left|Content slides in from the right, travelling left, while fading in.|On Scroll|600|ease-out|Side panels, alternating feature rows|translateX(+32px to 0) and opacity
fade-right|Fade Right|Content slides in from the left, travelling right, while fading in.|On Scroll|600|ease-out|Side panels, alternating feature rows|translateX(-32px to 0) and opacity
scale-in|Scale In|Element grows slightly from 80% to full size while fading in.|On Load, On Click|450|ease-out|Modals, popovers, cart drawers|scale(0.8 to 1) and opacity
zoom-in|Zoom In|The picture inside a frame zooms from enlarged back to its natural size.|On Scroll|900|ease-out|Product photography, hero images|inner image scale(1.8 to 1), frame clipped
blur-reveal|Blur Reveal|Content sharpens from a soft blur into focus.|On Load|700|ease-out|Hero titles, dreamy collectible photos|filter blur(10px to 0) and opacity
clip-reveal|Clip Reveal|A hard edge wipes across and uncovers the element.|On Scroll|800|ease-in-out|Banners, image headers, editorial blocks|clip-path inset(0 100% 0 0) to inset(0)
mask-reveal|Mask Reveal|A soft-edged gradient mask sweeps across and uncovers the element.|On Load, On Scroll|900|ease-in-out|Hero imagery, premium drop announcements|mask-position 100% to 0 on a 300% gradient mask
staggered|Staggered Children|Children enter one after another with a short delay between them.|On Scroll|600|ease-out|Product grids, feature lists, nav items|each child fade-up, 90ms delay per index
spring-entrance|Spring Entrance|Element rises with a springy overshoot and settles. Always uses a spring curve.|On Load, On Click|800|spring|Badges, floating action buttons, celebratory moments|translateY(+48px) scale(0.82) to rest with spring easing`,
  hover: `magnetic-hover|Magnetic Hover|The element is gently pulled toward the cursor and snaps back on leave.|On Hover|250|ease-out|Primary buttons, icon buttons, logo|translate toward pointer, max 14px, reset on leave
3d-tilt|3D Tilt|The card rotates in 3D to face the cursor.|On Hover|200|ease-out|Product cards, collectible showcase cards|perspective(900px) rotateX/rotateY up to 10deg from pointer position
perspective-lift|Perspective Lift|The card tips back and rises toward the viewer with a deeper shadow.|On Hover|300|ease-out|Featured drops, pricing and bundle cards|translateY(-10px) rotateX(10deg) scale(1.04) plus larger shadow
glow-follow|Glow Follow|A soft light follows the cursor behind the content of the card.|On Hover|150|linear|Dark cards, collector spotlight panels|radial-gradient positioned at pointer via CSS variables --x/--y
cursor-spotlight|Cursor Spotlight|The scene is dim and the cursor lights a circle of it.|On Hover|150|linear|Limited-edition teasers, “reveal” sections|overlay radial-gradient hole at pointer, 0.8 opacity dim
border-glow|Border Glow|Only the card border lights up near the cursor.|On Hover|150|linear|Category cards, subscription tiers|2px padded wrapper with pointer-positioned radial gradient
image-zoom|Image Zoom|The photo inside a fixed frame zooms in slowly.|On Hover|500|ease-out|Product thumbnails, gallery tiles|inner image scale(1 to 1.15), parent overflow hidden
product-card-lift|Product Card Lift|The card lifts straight up with a soft growing shadow.|On Hover|250|ease-out|Every product card on the collection grid|translateY(-10px) and box-shadow growth
floating-element|Floating Element|The element bobs gently and endlessly. Pauses on hover.|Continuous|3000|ease-in-out|Mascots, hero accents, platform gems|translateY(0 to -12px) and rotate(3deg), infinite alternate
interactive-parallax|Interactive Parallax|Layers shift by different amounts as the cursor moves, giving depth.|On Hover|200|ease-out|Hero scenes, drop banners|per-layer translate = pointer offset x depth factor`,
  micro: `button-press|Button Press|The button squashes on press and springs back.|On Click|200|spring|Every button|scale(1 to 0.92 to 1) with spring easing
elastic-bounce|Elastic Bounce|The element stretches and squashes like jelly.|On Click|700|ease-out|Add buttons, success states|keyframed scale(1.25,0.75) to scale(0.85,1.15) to rest
icon-spin|Icon Spin|The icon makes a full turn.|On Click|600|ease-in-out|Refresh, settings, sort controls|rotate(0 to 360deg)
heart-pop|Heart Pop|The heart fills, pops and sprays tiny sparks.|On Click|500|spring|Wishlist and favourite buttons|scale(1 to 1.5 to 1) plus six radial particles
toggle-morph|Toggle Morph|The switch knob stretches as it travels, then settles.|On Click|350|ease-in-out|Settings, filters, dark-mode switch|knob width expands during translate then returns
checkbox-animation|Checkbox Animation|The check mark draws itself with a stroked path.|On Click|350|ease-out|Compare, terms, filter lists|SVG stroke-dashoffset 24 to 0 and box fill
input-focus-glow|Input Focus Glow|A colour glow blooms around a focused field.|On Focus|250|ease-out|Search, checkout and form fields|box-shadow ring 0 to 4px using the primary colour at 25%
tooltip-reveal|Tooltip Reveal|A small label pops up and settles above the control.|On Hover|200|ease-out|Icon buttons, size and scale hints|opacity and translateY(6px to 0) with delay 80ms
notification-slide|Notification Slide|A toast slides in from the edge, waits, and leaves.|On Click|450|ease-out|Added to cart, saved, errors|translateX(120% to 0), auto-dismiss after 1.8s
cart-feedback|Cart Feedback|The button confirms, the cart icon wiggles and the badge bumps.|On Click|600|spring|Add to cart on product cards|label swap, icon rotate wiggle, badge scale(1 to 1.4 to 1)`,
  loading: `skeleton-shimmer|Skeleton Shimmer|Grey placeholders with a light sweep show where content will appear.|Continuous|1600|linear|Product grids and detail pages while data loads|background-position sweep on a 200% linear-gradient
circular-spinner|Circular Spinner|A classic ring spinner for short waits.|Continuous|900|linear|Buttons and short inline waits|border-top coloured ring rotate(360deg) infinite
orbit-loader|Orbit Loader|A small planet orbits a core, in line with the hero orbits.|Continuous|1800|linear|Full-section loading, brand moments|two rotating containers with offset dots
progress-bar|Progress Bar|A bar fills left to right with a live percentage.|Continuous|2400|ease-in-out|Uploads, checkout steps, preorder stock|width 0% to 100%, aria-valuenow updated
pulsing-dots|Pulsing Dots|Three dots pulse in sequence.|Continuous|1200|ease-in-out|Chat, search suggestions, payment waiting|scale and opacity pulse with 160ms offsets
collectible-figure-loading|Collectible Figure Loading|A figure silhouette fills with colour like it is being painted, then resets.|Continuous|2600|ease-in-out|Brand loading screen, unboxing screen|clipPath rect rising over a silhouette, label “Unboxing”
gradient-sweep|Gradient Sweep|A bar of brand colour sweeps across a track.|Continuous|1400|ease-in-out|Top-of-page route loading|translateX(-100% to 250%) on a gradient element`,
  text: `gradient-shimmer|Gradient Shimmer|A highlight of colour glides across the letters.|Continuous|3200|linear|Hero keywords, “limited” words|background-clip:text with animated background-position
typewriter|Typewriter|Letters are typed one by one with a caret.|On Load|1800|linear|Taglines, search placeholders, chat|JS timer adds one character per step, caret blink
character-stagger|Character Stagger|Every letter rises into place in sequence.|On Load|900|ease-out|Hero titles, section headings|per-letter translateY and opacity, 35ms offset
word-reveal|Word Reveal|Each word slides up out of a hidden line.|On Scroll|700|ease-out|Headlines and short paragraphs|per-word translateY(100% to 0) inside overflow:hidden
text-scramble|Text Scramble|Random characters resolve into the final text.|On Load|1200|linear|Drop names, countdown reveals, tech labels|JS cycles random glyphs, locking one per frame group
blur-to-focus|Blur-to-Focus|The whole line sharpens from a blur.|On Load|900|ease-out|Short hero statements, taglines|filter blur(12px to 0), opacity and slight scale
wave-text|Wave Text|Letters bob in a continuous wave.|Continuous|1800|ease-in-out|Playful labels, “NEW” banners|per-letter translateY keyframes with 70ms offsets
split-text-entrance|Split Text Entrance|Letters arrive from above and below alternately.|On Load|900|ease-out|Big hero statements, campaign headlines|odd letters translateY(-60%), even letters translateY(60%)`,
  transition: `fade-transition|Fade Transition|The old page fades out as the new one fades in.|On Click|400|ease-in-out|Default route change, safest option|opacity cross-fade between screens
slide-transition|Slide Transition|The new page pushes the old one sideways.|On Click|500|ease-in-out|Step flows, checkout, onboarding|translateX push, both screens move
blur-transition|Blur Transition|The old page blurs away and the new one sharpens in. Matches the original site.|On Click|600|ease-out|Main navigation between sections|filter blur plus opacity on both screens
scale-transition|Scale Transition|The old page recedes while the new one grows into place.|On Click|500|ease-out|Opening a product, modal-like pages|scale(1 to 1.1) out, scale(0.9 to 1) in, with fade
shared-element-transition|Shared Element Transition|The product image glides from the list into the detail page.|On Click|700|ease-in-out|Product list to product detail|FLIP: measure both rects and animate transform between them
horizontal-section-reveal|Horizontal Section Reveal|New content is uncovered in horizontal stripes, left to right.|On Click|700|ease-in-out|Switching collections, campaign pages|three bands, clip-path inset reveal, 110ms stagger
scroll-based-reveal|Scroll-Based Reveal|Blocks appear as they scroll into view. Scroll the box.|On Scroll|600|ease-out|Long collection and story pages|IntersectionObserver adds .in, translateY and opacity
depth-parallax|Depth Parallax|Layers scroll at different speeds for depth. Scroll the box.|On Scroll|0|linear|Hero banners, drop landing pages|translateY = scrollTop x depth for each layer
smooth-section-morph|Smooth Section Morph|A rounded card expands into the full next section.|On Click|800|ease-in-out|Card to full section, featured drops|clip-path inset round 50% to inset(0) with scale`,
  character: `idle-breathing|Idle Breathing|The chest and shoulders rise and fall slowly.|Continuous|3600|ease-in-out|Hero figure at rest|chest scale(1.02, 1.035), 3.6s loop
natural-blinking|Natural Blinking|Eyes close briefly at irregular intervals, sometimes twice.|Continuous|180|ease-in-out|Hero figure, mascot|eye scaleY to 0.03 for 180ms, random 2.4 to 5.4s gap
eye-tracking|Eye Tracking|The pupils follow the cursor.|On Hover|120|ease-out|Hero figure|pupil translate toward pointer, max 4px
head-movement|Head Movement|The head turns and tilts toward the cursor.|On Hover|250|ease-out|Hero figure, mascot greetings|head rotateY up to 17deg, rotateZ up to 6deg
body-sway|Body Sway|The whole figure sways gently from its base.|Continuous|4200|ease-in-out|Idle state while the visitor is reading|rotate(-2.5deg to 2.5deg) around the feet
floating-idle|Floating Idle|The figure hovers above its base and the shadow breathes.|Continuous|3400|ease-in-out|Hero and drop banners|translateY(0 to -12px), shadow scale(1 to 0.8)
interactive-rotation|Interactive Rotation|Drag to turn the figure like a collectible on a turntable.|On Drag|0|linear|Product detail 360 view, hero|pointer drag drives rotateY with inertia
hover-reaction|Hover Reaction|The figure hops, blushes and closes its eyes in a happy arc.|On Hover|500|spring|Hero figure, easter-egg moments|translateY hop, happy eye arcs, blush opacity`
};
const ANIM = [];
MCATS.forEach(([cat]) => RAW[cat].split('\n').forEach(l => { const [id, name, desc, trig, ms, ease, use, impl] = l.split('|'); ANIM.push({ id, cat, name, desc, trig, ms: +ms, ease, use, impl }); }));
const byId = id => ANIM.find(a => a.id === id);
const FOLLOW = a => a.cat === 'entrance' || a.cat === 'text' || (a.cat === 'transition' && !['scroll-based-reveal', 'depth-parallax'].includes(a.id));
/* =====================================================================
   MOTION ENGINE
   ===================================================================== */
function wa(el, frames, base, o = {}) {
  if (!el) return null; const m = mo();
  if (m.rm) { const f = frames.filter(x => 'opacity' in x).map(x => ({ opacity: x.opacity })); if (f.length < 2) return null; return el.animate(f, { duration: 160, fill: 'both' }); }
  return el.animate(frames, { duration: Math.max(1, base * m.D), easing: o.easing || m.e, delay: (o.delay || 0) * m.D, fill: o.fill || 'both', iterations: o.iter || 1, direction: o.dir || 'normal' });
}
const clr = h => h.getAnimations({ subtree: true }).forEach(a => a.cancel());
const sc = (cls = '') => `<div class="sc t ${cls}"><span class="sc-img">${figSVG('bob')}</span><i></i><i></i></div>`;
const px = n => n + 'px';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/* ---- entrance frames (also exported into DESIGN.md) ---- */
const ENT = {
  'fade-in': I => [{ opacity: 0 }, { opacity: 1 }],
  'fade-up': I => [{ opacity: 0, transform: `translateY(${px(+(28 * I).toFixed(1))})` }, { opacity: 1, transform: 'none' }],
  'fade-down': I => [{ opacity: 0, transform: `translateY(${px(+(-28 * I).toFixed(1))})` }, { opacity: 1, transform: 'none' }],
  'fade-left': I => [{ opacity: 0, transform: `translateX(${px(+(32 * I).toFixed(1))})` }, { opacity: 1, transform: 'none' }],
  'fade-right': I => [{ opacity: 0, transform: `translateX(${px(+(-32 * I).toFixed(1))})` }, { opacity: 1, transform: 'none' }],
  'scale-in': I => [{ opacity: 0, transform: `scale(${+(1 - .2 * I).toFixed(2)})` }, { opacity: 1, transform: 'scale(1)' }],
  'zoom-in': I => [{ transform: `scale(${+(1 + .8 * I).toFixed(2)})` }, { transform: 'scale(1)' }],
  'blur-reveal': I => [{ opacity: 0, filter: `blur(${px(+(10 * I).toFixed(1))})` }, { opacity: 1, filter: 'blur(0px)' }],
  'clip-reveal': I => [{ clipPath: 'inset(0 100% 0 0 round 16px)' }, { clipPath: 'inset(0 0 0 0 round 16px)' }],
  'mask-reveal': I => [{ maskPosition: '100% 0', webkitMaskPosition: '100% 0' }, { maskPosition: '0% 0', webkitMaskPosition: '0% 0' }],
  staggered: I => [{ opacity: 0, transform: `translateY(${px(+(28 * I).toFixed(1))})` }, { opacity: 1, transform: 'none' }],
  'spring-entrance': I => [{ opacity: 0, transform: `translateY(${px(+(48 * I).toFixed(1))}) scale(${+(1 - .18 * I).toFixed(2)})` }, { opacity: 1, transform: 'none' }]
};
function runEntrance(id, targets, scope) {
  const a = byId(id), I = mo().I; const list = typeof targets === 'string' ? $$(targets, scope) : targets;
  list.forEach(t => t.getAnimations().forEach(x => x.cancel()));
  list.forEach((t, i) => wa(t, ENT[id](I), a.ms, { delay: id === 'staggered' ? i * 90 : 0, easing: id === 'spring-entrance' ? SPRING : undefined }));
}

/* ---- text animations ---- */
const splitChars = (el, txt) => { el.innerHTML = [...txt].map(c => c === ' ' ? ' ' : `<span class="ch">${c}</span>`).join(''); return $$('.ch', el); };
const splitWords = (el, txt) => { el.innerHTML = txt.split(' ').map(w => `<span class="wd"><span class="wi">${w}</span></span>`).join(' '); return $$('.wi', el); };
function runText(id, el) {
  const txt = el.dataset.txt, m = mo(), a = byId(id), I = m.I;
  clearInterval(el._iv); el.getAnimations({ subtree: true }).forEach(x => x.cancel()); el.classList.remove('shim');
  el.textContent = txt;
  if (m.rm) { el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180 }); return; }
  const D = a.ms * m.D;
  if (id === 'gradient-shimmer') { void el.offsetWidth; el.classList.add('shim'); el.style.animationDuration = D + 'ms'; }
  else if (id === 'typewriter') { let n = 0; el.innerHTML = '<span class="tw"></span><span class="caret"></span>'; const tw = $('.tw', el); const step = D / txt.length; el._iv = setInterval(() => { n++; tw.textContent = txt.slice(0, n); if (n >= txt.length) clearInterval(el._iv); }, Math.max(16, step)); }
  else if (id === 'character-stagger') splitChars(el, txt).forEach((c, i) => wa(c, [{ opacity: 0, transform: `translateY(${px(14 * I)})` }, { opacity: 1, transform: 'none' }], 500, { delay: i * 35 }));
  else if (id === 'word-reveal') splitWords(el, txt).forEach((w, i) => wa(w, [{ transform: 'translateY(105%)' }, { transform: 'none' }], 650, { delay: i * 110 }));
  else if (id === 'text-scramble') { const G = '!<>-_\\/[]{}=+*^?#ABCDEFGHJKLMNPQRSTUVWXYZ'; const t0 = performance.now(); el._iv = setInterval(() => { const p = (performance.now() - t0) / D; const k = Math.floor(p * txt.length * 1.15); el.textContent = [...txt].map((c, i) => c === ' ' || i < k ? c : G[Math.floor(Math.random() * G.length)]).join(''); if (p >= 1) { clearInterval(el._iv); el.textContent = txt; } }, 40); }
  else if (id === 'blur-to-focus') wa(el, [{ opacity: 0, filter: `blur(${px(12 * I)})`, transform: 'scale(1.06)' }, { opacity: 1, filter: 'blur(0px)', transform: 'none' }], a.ms);
  else if (id === 'wave-text') { splitChars(el, txt).forEach((c, i) => wa(c, [{ transform: 'translateY(0)' }, { transform: `translateY(${px(-9 * I)})` }, { transform: 'translateY(0)' }], 900, { delay: i * 70, iter: 2 })); }
  else if (id === 'split-text-entrance') splitChars(el, txt).forEach((c, i) => wa(c, [{ opacity: 0, transform: `translateY(${i % 2 ? '' : '-'}${60 * Math.min(I, 1.4)}%)` }, { opacity: 1, transform: 'none' }], 700, { delay: i * 30 }));
}

/* ---- page transitions ---- */
const scrHTML = (n, cls) => n === 'a'
  ? `<div class="scr ${cls}" data-s="a"><div class="s-nav"><i></i><i></i><i></i></div><div class="s-row"><div class="s-copy"><b>Beranda</b><i></i><i></i></div><div class="shr" data-fig>${figSVG('long')}</div></div></div>`
  : `<div class="scr ${cls}" data-s="b"><div class="s-nav"><i></i><i></i><i></i></div><div class="s-row rev"><div class="shr big" data-fig>${figSVG('long')}</div><div class="s-copy"><b>Kaze Guardian</b><i></i><i></i><div class="s-bands"><u></u><u></u><u></u></div></div></div></div>`;
function runTrans(id, A, B, done) {
  const m = mo(), I = m.I, ms = byId(id).ms;
  const show = el => { el.style.display = 'flex'; el.style.zIndex = 2; }; const hide = el => { el.style.display = 'none'; el.style.zIndex = 1; };
  [A, B].forEach(e => e.getAnimations({ subtree: true }).forEach(x => x.cancel()));
  show(B); A.style.zIndex = 1;
  let ans = [];
  const dd = Math.min(100, 45 * I) + '%';
  const f = {
    'fade-transition': () => [wa(A, [{ opacity: 1 }, { opacity: 0 }], ms), wa(B, [{ opacity: 0 }, { opacity: 1 }], ms)],
    'slide-transition': () => [wa(A, [{ transform: 'none', opacity: 1 }, { transform: `translateX(-${dd})`, opacity: 0 }], ms), wa(B, [{ transform: `translateX(${dd})`, opacity: 0 }, { transform: 'none', opacity: 1 }], ms)],
    'blur-transition': () => [wa(A, [{ opacity: 1, filter: 'blur(0)' }, { opacity: 0, filter: `blur(${px(12 * I)})` }], ms), wa(B, [{ opacity: 0, filter: `blur(${px(12 * I)})` }, { opacity: 1, filter: 'blur(0)' }], ms)],
    'scale-transition': () => [wa(A, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: `scale(${1 + .12 * I})` }], ms), wa(B, [{ opacity: 0, transform: `scale(${1 - .12 * I})` }, { opacity: 1, transform: 'none' }], ms)],
    'shared-element-transition': () => {
      const fa = $('[data-fig]', A), fb = $('[data-fig]', B), ra = fa.getBoundingClientRect(), rb = fb.getBoundingClientRect();
      const dx = ra.left - rb.left, dy = ra.top - rb.top, sx = ra.width / rb.width, sy = ra.height / rb.height;
      fa.style.visibility = 'hidden'; setTimeout(() => fa.style.visibility = '', ms * m.D + 60);
      return [wa(A, [{ opacity: 1 }, { opacity: 0 }], ms * .8), wa(B, [{ opacity: 0 }, { opacity: 1 }], ms * .5), wa(fb, [{ transformOrigin: '0 0', transform: `translate(${dx}px,${dy}px) scale(${sx},${sy})` }, { transformOrigin: '0 0', transform: 'none' }], ms)];
    },
    'horizontal-section-reveal': () => [wa(A, [{ opacity: 1 }, { opacity: .2 }], ms), ...$$('.s-bands u,.s-row>*', B).map((u, i) => wa(u, [{ clipPath: 'inset(0 100% 0 0)', opacity: 0 }, { clipPath: 'inset(0 0 0 0)', opacity: 1 }], ms * .7, { delay: i * 110 })), wa(B, [{ opacity: 0 }, { opacity: 1 }], ms * .3)],
    'smooth-section-morph': () => [wa(A, [{ opacity: 1 }, { opacity: 0 }], ms), wa(B, [{ clipPath: 'inset(28% 28% 28% 28% round 50%)', opacity: .4, transform: 'scale(.9)' }, { clipPath: 'inset(0% 0% 0% 0% round 0%)', opacity: 1, transform: 'none' }], ms)]
  }[id];
  ans = (f ? f() : []).filter(Boolean);
  const fin = () => { hide(A); B.style.zIndex = 2; done && done(); };
  if (ans.length) Promise.all(ans.map(x => x.finished)).then(fin).catch(() => { }); else fin();
}

/* =====================================================================
   POINTER / HOVER EFFECTS (shared by the library demos and the live preview)
   ===================================================================== */
const HOV = {
  'magnetic-hover': el => { const mv = e => { const r = el.getBoundingClientRect(); const I = mo().I; el.style.transition = 'transform .15s ease-out'; el.style.transform = `translate(${clamp((e.clientX - r.left - r.width / 2) * .22 * I, -16 * I, 16 * I)}px,${clamp((e.clientY - r.top - r.height / 2) * .22 * I, -16 * I, 16 * I)}px)`; }; const lv = () => { el.style.transition = `transform ${300 * mo().D}ms ${SPRING}`; el.style.transform = ''; }; el.addEventListener('pointermove', mv); el.addEventListener('pointerleave', lv); return () => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerleave', lv); el.style.transform = el.style.transition = ''; }; },
  '3d-tilt': el => { const mv = e => { if (mo().rm) return; const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, k = 10 * mo().I; el.style.transition = 'transform .08s linear'; el.style.transform = `perspective(900px) rotateX(${((.5 - y) * 2 * k).toFixed(1)}deg) rotateY(${((x - .5) * 2 * k).toFixed(1)}deg) scale(1.02)`; }; const lv = () => { el.style.transition = `transform ${250 * mo().D}ms ease-out`; el.style.transform = ''; }; el.addEventListener('pointermove', mv); el.addEventListener('pointerleave', lv); return () => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerleave', lv); el.style.transform = el.style.transition = ''; }; },
  'perspective-lift': el => { el.classList.add('fx-plift'); return () => el.classList.remove('fx-plift'); },
  'product-card-lift': el => { el.classList.add('fx-lift'); return () => el.classList.remove('fx-lift'); },
  'image-zoom': el => { el.classList.add('fx-izoom'); return () => el.classList.remove('fx-izoom'); },
  'floating-element': el => { el.classList.add('fx-float'); return () => el.classList.remove('fx-float'); },
  'glow-follow': el => { el.classList.add('fx-glow'); const mv = e => { const r = el.getBoundingClientRect(); el.style.setProperty('--x', (e.clientX - r.left) + 'px'); el.style.setProperty('--y', (e.clientY - r.top) + 'px'); }; el.addEventListener('pointermove', mv); return () => { el.classList.remove('fx-glow'); el.removeEventListener('pointermove', mv); }; },
  'cursor-spotlight': el => { el.classList.add('fx-spot'); const mv = e => { const r = el.getBoundingClientRect(); el.style.setProperty('--x', (e.clientX - r.left) + 'px'); el.style.setProperty('--y', (e.clientY - r.top) + 'px'); }; el.addEventListener('pointermove', mv); return () => { el.classList.remove('fx-spot'); el.removeEventListener('pointermove', mv); }; },
  'border-glow': el => { el.classList.add('fx-bglow'); const mv = e => { const r = el.getBoundingClientRect(); el.style.setProperty('--x', (e.clientX - r.left) + 'px'); el.style.setProperty('--y', (e.clientY - r.top) + 'px'); }; el.addEventListener('pointermove', mv); return () => { el.classList.remove('fx-bglow'); el.removeEventListener('pointermove', mv); }; },
  'interactive-parallax': el => { const L = $$('[data-depth]', el); const mv = e => { if (mo().rm) return; const r = el.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width - .5, ny = (e.clientY - r.top) / r.height - .5, I = mo().I; L.forEach(l => { const d = +l.dataset.depth; l.style.transition = 'transform .12s linear'; l.style.transform = `translate(${(nx * d * I).toFixed(1)}px,${(ny * d * I).toFixed(1)}px)`; }); }; const lv = () => L.forEach(l => { l.style.transition = 'transform .4s ease-out'; l.style.transform = ''; }); el.addEventListener('pointermove', mv); el.addEventListener('pointerleave', lv); return () => { el.removeEventListener('pointermove', mv); el.removeEventListener('pointerleave', lv); L.forEach(l => l.style.transform = l.style.transition = ''); }; }
};
const hcard = (extra = '') => `<div class="hcard ${extra}"><div class="hc-img" ><span class="hc-bg" data-depth="6"></span><span class="hc-fig" data-depth="22">${figSVG('spike')}</span><span class="hc-tag" data-depth="-10">NEW</span></div><div class="hc-b"><b>Moon Ronin</b><small>Rp 620.000</small></div></div>`;

/* =====================================================================
   MICRO INTERACTIONS (shared by demos and live preview)
   ===================================================================== */
const MIC = {
  'button-press': c => wa(c.btn, [{ transform: 'scale(1)' }, { transform: 'scale(.9)', offset: .35 }, { transform: 'scale(1)' }], 260, { easing: SPRING }),
  'elastic-bounce': c => wa(c.btn, [{ transform: 'scale(1,1)' }, { transform: `scale(${1 + .25 * mo().I},${1 - .25 * mo().I})`, offset: .2 }, { transform: `scale(${1 - .15 * mo().I},${1 + .15 * mo().I})`, offset: .45 }, { transform: 'scale(1.06,.96)', offset: .7 }, { transform: 'scale(1,1)' }], 700, { easing: 'ease-out' }),
  'icon-spin': c => wa($('svg,.ico', c.btn) || c.btn, [{ transform: 'rotate(0)' }, { transform: `rotate(${360 * Math.max(1, mo().I)}deg)` }], 600),
  'heart-pop': c => { const h = c.heart || c.btn; h.classList.toggle('on'); wa(h, [{ transform: 'scale(1)' }, { transform: `scale(${1 + .5 * mo().I})`, offset: .4 }, { transform: 'scale(1)' }], 450, { easing: SPRING }); if (mo().rm) return; for (let i = 0; i < 6; i++) { const p = document.createElement('i'); p.className = 'spark'; h.appendChild(p); const a = i / 6 * Math.PI * 2, d = 22 * mo().I; p.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) scale(0)`, opacity: 0 }], { duration: 500 * mo().D, easing: 'ease-out' }).onfinish = () => p.remove(); } },
  'toggle-morph': c => { const t = c.toggle || c.btn; t.classList.toggle('on'); const k = $('.knob', t); if (k) wa(k, [{ width: '22px' }, { width: `${22 + 14 * mo().I}px`, offset: .5 }, { width: '22px' }], 350, { easing: 'ease-in-out' }); else wa(t, [{ borderRadius: '999px', width: '' }, { borderRadius: '50%' }, { borderRadius: '999px' }], 600); },
  'checkbox-animation': c => { const t = c.check || c.btn; t.classList.toggle('on'); const p = $('path', t); if (p) { p.getAnimations().forEach(x => x.cancel()); if (t.classList.contains('on')) wa(p, [{ strokeDashoffset: 24 }, { strokeDashoffset: 0 }], 350); } wa(t, [{ transform: 'scale(1)' }, { transform: 'scale(.88)', offset: .4 }, { transform: 'scale(1)' }], 300); },
  'input-focus-glow': c => { const i = c.input; if (i) i.focus(); else MIC['button-press'](c); },
  'tooltip-reveal': c => MIC['button-press'](c),
  'notification-slide': c => { const host = c.host; const n = document.createElement('div'); n.className = 'ntf'; n.innerHTML = '<b>✓</b> Masuk keranjang'; host.appendChild(n); const a = wa(n, [{ transform: 'translateX(120%)', opacity: 0 }, { transform: 'none', opacity: 1 }], 450); setTimeout(() => { const b = wa(n, [{ transform: 'none', opacity: 1 }, { transform: 'translateX(120%)', opacity: 0 }], 350); (b ? b.finished : Promise.resolve()).then(() => n.remove()); }, 1800 * mo().D); MIC['button-press'](c); },
  'cart-feedback': c => { const b = c.btn, lab = $('.lab', b) || b, old = lab.dataset.o || lab.textContent; lab.dataset.o = old; lab.textContent = 'Added ✓'; b.classList.add('ok'); clearTimeout(b._t); b._t = setTimeout(() => { lab.textContent = old; b.classList.remove('ok'); }, 1400); if (c.cart) wa(c.cart, [{ transform: 'scale(1)' }, { transform: `scale(${1 + .4 * mo().I})`, offset: .4 }, { transform: 'scale(1)' }], 500, { easing: SPRING }); const ic = $('svg', b); if (ic) wa(ic, [{ transform: 'rotate(0)' }, { transform: `rotate(${-18 * mo().I}deg)`, offset: .3 }, { transform: `rotate(${14 * mo().I}deg)`, offset: .6 }, { transform: 'rotate(0)' }], 600); }
};
const cartSvg = '<svg viewBox="0 0 24 24" class="ico" aria-hidden="true"><path d="M3 4h2l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 8H6"/><circle cx="9.5" cy="20" r="1.2"/><circle cx="17" cy="20" r="1.2"/></svg>';
const heartSvg = '<svg viewBox="0 0 24 24" class="ico" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.5-9.2C1 8 3.4 5 6.6 5c2 0 3.6 1.1 5.4 3.2C13.8 6.1 15.4 5 17.4 5c3.2 0 5.6 3 4.1 6.8C19.500 16.400 12 21 12 21z"/></svg>';

/* =====================================================================
   DEMO FACTORIES
   ===================================================================== */
const DEMO = {};
// A. entrance
ANIM.filter(a => a.cat === 'entrance').forEach(a => {
  DEMO[a.id] = {
    html: () => a.id === 'staggered' ? `<div class="stg">${[0, 1, 2, 3].map(() => sc('t mini')).join('')}</div>` : a.id === 'zoom-in' ? `<div class="sc t zf"><span class="sc-img">${figSVG('bob')}</span><i></i><i></i></div>` : sc(a.id === 'mask-reveal' ? 'mk' : ''),
    run: h => runEntrance(a.id, a.id === 'zoom-in' ? '.sc-img svg' : '.t', h)
  };
});
// B. hover
const HOVER_HTML = {
  'magnetic-hover': () => `<button class="btn btn-primary mgb">Add to cart</button>`,
  'floating-element': () => `<div class="hcard small">${'<div class="hc-img"><span class="hc-fig">' + figSVG('spike') + '</span></div>'}</div>`,
  'interactive-parallax': () => hcard('parx')
};
ANIM.filter(a => a.cat === 'hover').forEach(a => { DEMO[a.id] = { html: () => (HOVER_HTML[a.id] || (() => hcard()))() }; });
DEMO['magnetic-hover'].bind = h => { const b = $('.mgb', h); const mv = e => { const r = b.getBoundingClientRect(), I = mo().I; b.style.transition = 'transform .12s ease-out'; b.style.transform = `translate(${clamp((e.clientX - r.left - r.width / 2) * .3 * I, -22 * I, 22 * I)}px,${clamp((e.clientY - r.top - r.height / 2) * .3 * I, -14 * I, 14 * I)}px)`; }; const lv = () => { b.style.transition = `transform ${350 * mo().D}ms ${SPRING}`; b.style.transform = ''; }; h.addEventListener('pointermove', mv); h.addEventListener('pointerleave', lv); h._off.push(() => { h.removeEventListener('pointermove', mv); h.removeEventListener('pointerleave', lv); }); };
// C. micro
const MICRO_HTML = {
  'button-press': () => `<button class="btn btn-primary mbtn">Press me</button>`,
  'elastic-bounce': () => `<button class="btn btn-primary mbtn">Tambah</button>`,
  'icon-spin': () => `<button class="btn btn-ghost mbtn">${'<svg viewBox="0 0 24 24" class="ico"><path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4"/></svg>'} Refresh</button>`,
  'heart-pop': () => `<button class="heart" aria-label="Wishlist">${heartSvg}</button>`,
  'toggle-morph': () => `<button class="tgl" role="switch" aria-checked="false" aria-label="Toggle"><span class="knob"></span></button>`,
  'checkbox-animation': () => `<button class="cbx" role="checkbox" aria-checked="false"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.500" stroke-dasharray="24" stroke-dashoffset="24"/></svg><span>Bandingkan</span></button>`,
  'input-focus-glow': () => `<input class="inp" placeholder="Cari figur… (klik)" aria-label="Contoh kolom">`,
  'tooltip-reveal': () => `<button class="btn btn-ghost mbtn tipb" data-tip="Skala 1/7 · 18,5 cm">Detail</button>`,
  'notification-slide': () => `<button class="btn btn-primary mbtn">Tampilkan notifikasi</button>`,
  'cart-feedback': () => `<button class="btn btn-primary mbtn cfb">${cartSvg}<span class="lab">Tambah</span></button>`
};
ANIM.filter(a => a.cat === 'micro').forEach(a => {
  DEMO[a.id] = {
    html: () => MICRO_HTML[a.id](), bind: h => {
      const t = $('button,input', h), ctx = { btn: $('.mbtn,.heart,.cbx,.tgl', h) || t, heart: $('.heart', h), toggle: $('.tgl', h), check: $('.cbx', h), input: $('.inp', h), host: h, cart: null };
      if (a.id === 'cart-feedback') { h.insertAdjacentHTML('beforeend', `<span class="cartb">${cartSvg}<b>0</b></span>`); ctx.cart = $('.cartb', h); }
      const fn = e => { if (a.id === 'input-focus-glow' || a.id === 'tooltip-reveal') return; if (a.id === 'cart-feedback') { const n = $('b', ctx.cart); n.textContent = +n.textContent + 1; } MIC[a.id](ctx); };
      h.addEventListener('click', e => { if (e.target.closest('button')) fn(e); });
    }
  };
});
// D. loading
const LOAD_HTML = {
  'skeleton-shimmer': () => `<div class="skl"><i class="sk-i"></i><i class="sk-l"></i><i class="sk-l s"></i></div>`,
  'circular-spinner': () => `<span class="spin" role="img" aria-label="Loading"></span>`,
  'orbit-loader': () => `<span class="orbl" role="img" aria-label="Loading"><i class="core"></i><i class="o1"><b></b></i><i class="o2"><b></b></i></span>`,
  'progress-bar': () => `<div class="pbar"><div class="pb-t"><i></i></div><b class="pb-n">0%</b></div>`,
  'pulsing-dots': () => `<span class="pdots" role="img" aria-label="Loading"><i></i><i></i><i></i></span>`,
  'collectible-figure-loading': () => `<div class="cfl"><div class="cfl-b"><svg class="cfl-g base" viewBox="0 0 200 220" aria-hidden="true"><use href="#cflFig"/></svg><svg class="cfl-g fill" viewBox="0 0 200 220" aria-hidden="true"><use href="#cflFig"/></svg></div><small>Unboxing…</small></div>`,
  'gradient-sweep': () => `<div class="gsw"><i></i></div>`
};
ANIM.filter(a => a.cat === 'loading').forEach(a => {
  DEMO[a.id] = { html: LOAD_HTML[a.id], bind: h => { if (a.id === 'progress-bar') { const n = $('.pb-n', h); const t0 = performance.now(); const iv = setInterval(() => { if (!h.isConnected) return clearInterval(iv); if (!h.closest('.live') || mo().rm) return; const d = 2400 * mo().D; const p = ((performance.now() - t0) % d) / d; n.textContent = Math.round(p * 100) + '%'; }, 80); h._off.push(() => clearInterval(iv)); } } };
});
// E. text
const TX = { 'gradient-shimmer': 'Limited Edition', typewriter: 'Koleksi favoritmu.', 'character-stagger': 'Figur Kolektor', 'word-reveal': 'Koleksi favoritmu, sekarang lebih dekat', 'text-scramble': 'MOON RONIN 1/7', 'blur-to-focus': 'Sekarang lebih dekat', 'wave-text': 'NEW ARRIVAL', 'split-text-entrance': 'Edisi Terbatas' };
ANIM.filter(a => a.cat === 'text').forEach(a => {
  DEMO[a.id] = { html: () => `<div class="tx" data-txt="${TX[a.id]}">${TX[a.id]}</div>`, run: h => runText(a.id, $('.tx', h)) };
});
// F. transitions
ANIM.filter(a => a.cat === 'transition').forEach(a => {
  if (a.id === 'scroll-based-reveal') DEMO[a.id] = { html: () => `<div class="sbx"><div class="sbk">${figSVG('long')}<b>Kaze Guardian</b><i></i></div><div class="sbk">${figSVG('bob')}<b>Sora Pilot</b><i></i></div><div class="sbk">${figSVG('spike')}<b>Moon Ronin</b><i></i></div><div class="sbk">${figSVG('long')}<b>Neon Idol</b><i></i></div></div>`, bind: h => { const box = $('.sbx', h); const io2 = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('in', e.isIntersecting || mo().rm)), { root: box, threshold: .35 }); $$('.sbk', box).forEach(b => io2.observe(b)); h._off.push(() => io2.disconnect()); } };
  else if (a.id === 'depth-parallax') DEMO[a.id] = { html: () => `<div class="sbx dpx"><div class="dp-in"><div class="dp-l l1" data-d=".55"></div><div class="dp-l l2" data-d=".3">${figSVG('spike')}</div><div class="dp-l l3" data-d=".1"><b>Scroll</b></div></div></div>`, bind: h => { const box = $('.sbx', h); const L = $$('.dp-l', box); const fn = () => { if (mo().rm) return; L.forEach(l => l.style.transform = `translateY(${(box.scrollTop * +l.dataset.d * mo().I).toFixed(1)}px)`); }; box.addEventListener('scroll', fn, { passive: true }); h._off.push(() => box.removeEventListener('scroll', fn)); } };
  else DEMO[a.id] = {
    html: () => `<div class="pg">${scrHTML('a', '')}${scrHTML('b', '')}</div>`,
    reset: h => { const [A, B] = $$('.scr', h); A.style.display = 'flex'; B.style.display = 'none'; A.style.zIndex = 2; h._side = 0; },
    run: h => { const [A, B] = $$('.scr', h); const from = h._side ? B : A, to = h._side ? A : B; h._side = h._side ? 0 : 1; runTrans(a.id, from, to); }
  };
});
// G. character
function charSVG(back) {
  const eye = x => `<g class="ch-eye" ><ellipse cx="${x}" cy="82" rx="7" ry="9" fill="#fff"/><circle class="pupil" cx="${x}" cy="83" r="5" fill="#1F2937"/><circle cx="${x - 2}" cy="80" r="1.8" fill="#fff"/></g>`;
  return `<svg viewBox="0 0 200 240" class="chr" aria-hidden="true">
  <g class="ch-sh"><ellipse cx="100" cy="228" rx="58" ry="9" fill="rgba(0,0,0,.22)"/></g>
  <g class="ch-all"><g class="ch-bodyg"><rect class="c-dark" x="82" y="172" width="16" height="50" rx="8"/><rect class="c-dark" x="102" y="172" width="16" height="50" rx="8"/>
    <rect class="c-body" x="56" y="124" width="14" height="52" rx="7"/><rect class="c-body" x="130" y="124" width="14" height="52" rx="7"/>
    <path class="c-body" d="M70 120Q100 110 130 120L138 178Q100 190 62 178Z"/><circle class="c-skin" cx="63" cy="178" r="7"/><circle class="c-skin" cx="137" cy="178" r="7"/>
    <path d="M86 130l14 12 14-12" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/></g>
  <g class="ch-head"><rect class="c-skin" x="92" y="104" width="16" height="14" rx="5"/>
    <ellipse class="c-skin" cx="100" cy="76" rx="35" ry="37"/>
    ${back ? `<path class="c-hair" d="M64 76Q60 30 100 28Q140 30 136 76Q136 112 100 114Q64 112 64 76Z"/>` : `<path class="c-hair" d="M63 78Q58 28 100 26Q142 28 137 78L142 112Q122 100 120 64Q100 70 80 64Q78 100 58 112Z"/>
    ${eye(86)}${eye(114)}<ellipse class="blush" cx="76" cy="94" rx="7" ry="4" fill="#FF8FA8" opacity=".5"/><ellipse class="blush" cx="124" cy="94" rx="7" ry="4" fill="#FF8FA8" opacity=".5"/>
    <path class="mouth" d="M94 98Q100 103 106 98" stroke="#111827" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path class="happy" d="M79 84q7-8 14 0M107 84q7-8 14 0" stroke="#111827" stroke-width="3" fill="none" stroke-linecap="round" opacity="0"/>`}</g></g></svg>`;
}
const CHAR_HTML = { 'interactive-rotation': () => `<div class="turn"><div class="tt3"><div class="face f">${charSVG()}</div><div class="face bk">${charSVG(true)}</div></div><i class="plat"></i></div>` };
ANIM.filter(a => a.cat === 'character').forEach(a => {
  DEMO[a.id] = {
    html: () => (CHAR_HTML[a.id] ? CHAR_HTML[a.id]() : `<div class="chw cw-${a.id}">${charSVG()}</div>`),
    bind: h => {
      const w = $('.chw', h);
      if (a.id === 'natural-blinking') { let tm; const blink = () => { if (!h.isConnected) return; const eyes = $$('.ch-eye', h); if (h.closest('.live') && !mo().rm) { eyes.forEach(e => e.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(.04)' }, { transform: 'scaleY(1)' }], { duration: 180 * mo().D })); if (Math.random() < .25) setTimeout(() => eyes.forEach(e => e.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(.04)' }, { transform: 'scaleY(1)' }], { duration: 180 * mo().D })), 280); } tm = setTimeout(blink, 2400 + Math.random() * 3000); }; tm = setTimeout(blink, 700); h._off.push(() => clearTimeout(tm)); }
      if (a.id === 'eye-tracking') { const mv = e => { const r = h.getBoundingClientRect(); const nx = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1), ny = clamp((e.clientY - r.top) / r.height * 2 - 1, -1, 1); $$('.pupil', h).forEach(p => p.style.transform = `translate(${(nx * 4 * mo().I).toFixed(1)}px,${(ny * 3.5 * mo().I).toFixed(1)}px)`); }; h.addEventListener('pointermove', mv); h._off.push(() => h.removeEventListener('pointermove', mv)); }
      if (a.id === 'head-movement') { const hd = $('.ch-head', h); const mv = e => { const r = h.getBoundingClientRect(); const nx = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1), ny = clamp((e.clientY - r.top) / r.height * 2 - 1, -1, 1); hd.style.transform = `rotate(${(nx * 6 * mo().I).toFixed(1)}deg) translate(${(nx * 4 * mo().I).toFixed(1)}px,${(ny * 2).toFixed(1)}px)`; hd.style.transition = 'transform .15s ease-out'; }; const lv = () => hd.style.transform = ''; h.addEventListener('pointermove', mv); h.addEventListener('pointerleave', lv); h._off.push(() => { h.removeEventListener('pointermove', mv); h.removeEventListener('pointerleave', lv); }); }
      if (a.id === 'hover-reaction') { const all = $('.ch-all', h); const on = () => { if (mo().rm) { h.classList.add('happy-on'); return; } h.classList.add('happy-on'); wa(all, [{ transform: 'translateY(0)' }, { transform: `translateY(${-14 * mo().I}px)`, offset: .4 }, { transform: 'translateY(0)' }], 500, { easing: SPRING }); }; const off = () => h.classList.remove('happy-on'); h.addEventListener('pointerenter', on); h.addEventListener('pointerleave', off); h._off.push(() => { h.removeEventListener('pointerenter', on); h.removeEventListener('pointerleave', off); }); }
      if (a.id === 'interactive-rotation') { const t = $('.tt3', h); let yaw = 0, vel = 0, drag = false, lx = 0, raf; const set = () => t.style.transform = `rotateY(${yaw}deg)`; const tick = () => { if (!h.isConnected) return; if (!drag && Math.abs(vel) > .05) { yaw += vel; vel *= .94; set(); } raf = requestAnimationFrame(tick); }; tick(); h.style.touchAction = 'pan-y'; h.style.cursor = 'grab'; const d = e => { drag = true; lx = e.clientX; vel = 0; h.setPointerCapture(e.pointerId); h.style.cursor = 'grabbing'; }, m = e => { if (!drag) return; const dx = e.clientX - lx; lx = e.clientX; yaw += dx * .8 * mo().I; vel = dx * .8 * mo().I; set(); }, u = () => { drag = false; h.style.cursor = 'grab'; }; h.addEventListener('pointerdown', d); h.addEventListener('pointermove', m); h.addEventListener('pointerup', u); h.addEventListener('pointercancel', u); h._off.push(() => { cancelAnimationFrame(raf); h.removeEventListener('pointerdown', d); h.removeEventListener('pointermove', m); h.removeEventListener('pointerup', u); }); }
    }
  };
});

/* ---- mount + arm ---- */
function mountDemo(a, h) {
  (h._off || []).forEach(f => f()); h._off = []; clearInterval(h._iv);
  const D = DEMO[a.id]; h.dataset.aid = a.id; h.innerHTML = D.html(a); h.dataset.hint = '';
  if (D.bind) D.bind(h, a);
  if (a.cat === 'hover' && a.id !== 'magnetic-hover') { const t = $('.hcard', h); h._off.push(HOV[a.id](t)); }
  if (a.cat === 'hover' || a.cat === 'micro' || a.cat === 'character') h.dataset.hint = ({ hover: 'Hover over it', micro: a.id === 'input-focus-glow' ? 'Click the field' : a.id === 'tooltip-reveal' ? 'Hover the button' : 'Click it', character: ['natural-blinking', 'idle-breathing', 'body-sway', 'floating-idle'].includes(a.id) ? 'Plays continuously' : a.id === 'interactive-rotation' ? 'Drag sideways' : 'Hover over it' })[a.cat];
  if (a.cat === 'loading') h.dataset.hint = 'Plays continuously';
  if (a.cat === 'transition' && !FOLLOW(a)) h.dataset.hint = 'Scroll inside the box';
  if (D.reset) D.reset(h);
  armDemo(h, a);
}
function armDemo(h, a) {
  const D = DEMO[a.id]; if (!D.run || !FOLLOW(a)) return;
  (h._off2 || []).forEach(f => f()); h._off2 = []; clearInterval(h._iv); const trig = CFG.trig, run = () => D.run(h);
  h.dataset.hint = 'Trigger: ' + TRIGS[trig];
  if (a.cat === 'transition') { h.dataset.hint = 'Trigger: ' + TRIGS[trig] + (trig === 'on-load' ? ' · use Replay' : ''); }
  if (trig === 'on-load') setTimeout(run, 60);
  if (trig === 'on-hover') { h.addEventListener('pointerenter', run); h._off2.push(() => h.removeEventListener('pointerenter', run)); h.style.cursor = ''; }
  if (trig === 'on-click') { h.addEventListener('click', run); h._off2.push(() => h.removeEventListener('click', run)); }
  if (trig === 'on-scroll') { const io2 = new IntersectionObserver(es => { if (es[0].isIntersecting) run(); }, { threshold: .6 }); io2.observe(h); h._off2.push(() => io2.disconnect()); }
  if (trig === 'continuous') { const loop = () => { if (!h.isConnected) return clearInterval(h._iv); if (h.closest('.live')) run(); }; setTimeout(run, 60); h._iv = setInterval(loop, a.ms * mo().D + (a.cat === 'transition' ? 1100 : 1500)); }
}
function rearmMotion() { $$('.demo[data-aid]').forEach(h => { const a = byId(h.dataset.aid); if (a && DEMO[a.id].run) { armDemo(h, a); } });  $$('.mcard[data-aid]').forEach(c => { const a = byId(c.dataset.aid); paintSpec(c, a); }); }

/* =====================================================================
   MOTION EXPLORER UI
   ===================================================================== */
let mcat = 'entrance'; const CMP = [];
const sd = a => `${Math.round(a.ms * mo().D)} ms`;
function specList(a) {
  return `<dl class="mspec"><div><dt>Trigger</dt><dd class="s-trig">${FOLLOW(a) ? `${TRIGS[CFG.trig]} <small>(setting) · natural: ${a.trig}</small>` : a.trig}</dd></div>
  <div><dt>Duration</dt><dd class="s-dur">${a.ms ? `${sd(a)} <small>(base ${a.ms} ms)</small>` : 'Follows input'}</dd></div>
  <div><dt>Easing</dt><dd class="s-ease">${a.id === 'spring-entrance' ? 'Spring (fixed)' : EASES[CFG.ease][0] + ' <small>(setting)</small>'} <small>· recommended: ${a.ease}</small></dd></div>
  <div><dt>Use case</dt><dd>${a.use}</dd></div></dl>`;
}
function paintSpec(c, a) { const w = $('.mspec', c); if (w) w.outerHTML = specList(a); const ch = $('.chip-t', c); if (ch) ch.textContent = a.ms ? sd(a) : 'live'; }
function animCard(a, inTray) {
  const lbl = MCATS.find(c => c[0] === a.cat);
  return `<article class="mcard ${inTray ? 'cmpcard' : ''}" data-aid="${a.id}" data-cat="${a.cat}">
    <header><div><h3>${a.name}</h3><p class="lbl">${lbl[1]} · ${lbl[2]}</p></div><span class="chip-t">${a.ms ? sd(a) : 'live'}</span></header>
    <div class="demo" data-mount="${a.id}"></div>
    <p class="mdesc">${a.desc}</p>
    ${specList(a)}
    <div class="foot">${inTray ? `<button class="ghost-btn" data-uncompare="${a.id}">Remove</button>` : `<button class="btn btn-ghost btn-sm" data-pick="${a.id}" data-pick-cat="${a.cat}" aria-pressed="false">Select</button><button class="ghost-btn" data-compare="${a.id}" aria-pressed="false">+ Compare</button>`}${DEMO[a.id].run && FOLLOW(a) ? `<button class="ghost-btn" data-replayA="${a.id}">▶ Replay</button>` : ''}</div>
  </article>`;
}
function renderMotionTabs() {
  $('#mtabs').innerHTML = MCATS.map(([id, L, n]) => `<button role="tab" data-mcat="${id}" aria-selected="${id === mcat}"><b>${L}</b> ${n}<small>${ANIM.filter(a => a.cat === id).length}</small></button>`).join('');
}
function renderMotionGrid() {
  $$('#mgridx .demo').forEach(h => { (h._off || []).forEach(f => f()); (h._off2 || []).forEach(f => f()); clearInterval(h._iv); });
  $('#mgridx').innerHTML = ANIM.filter(a => a.cat === mcat).map(a => animCard(a)).join('');
  $$('#mgridx .mcard').forEach(c => { visIO.observe(c); mountDemo(byId(c.dataset.aid), $('.demo', c)); });
  renderMotionTabs(); syncUI(); syncCompareBtns();
  const L = MCATS.find(c => c[0] === mcat); $('#mcatnote').textContent = { entrance: 'How content arrives. Entrances follow your Trigger, Duration, Intensity and Easing settings.', hover: 'Pointer-driven effects. Each one reacts to your cursor right here.', micro: 'Small acknowledgements for clicks, focus and hover. Try each one.', loading: 'Waiting states. These loop continuously and pause when off-screen.', text: 'Type in motion. Text animations follow your Trigger setting.', transition: 'Moving between pages and sections. Use Replay or your chosen trigger.', character: 'Character behaviours. These are 2.5D SVG previews of what the live WebGL hero does.' }[mcat];
}
const visIO = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('live', e.isIntersecting)), { rootMargin: '80px' });
function syncCompareBtns() { $$('[data-compare]').forEach(b => b.setAttribute('aria-pressed', CMP.includes(b.dataset.compare))); }
function renderCompare() {
  const tray = $('#mcompare');
  $$('#mcompare .demo').forEach(h => { (h._off || []).forEach(f => f()); (h._off2 || []).forEach(f => f()); clearInterval(h._iv); });
  if (!CMP.length) { tray.innerHTML = `<p class="muted cmp-empty">Press <b>+ Compare</b> on up to three animations to see them side by side here, each with its own live demo and specs.</p>`; return; }
  tray.innerHTML = `<div class="cmp-grid">${CMP.map(id => animCard(byId(id), true)).join('')}</div>`;
  $$('#mcompare .mcard').forEach(c => { visIO.observe(c); mountDemo(byId(c.dataset.aid), $('.demo', c)); });
}
function onSel(cat) { const a = byId(CFG.sel[cat]); if (cat === 'entrance') rearmPreview(true); if (cat === 'hover') bindPreviewHover(); if (cat === 'text') runPreviewText(); if (cat === 'micro') $('#pvRoot').dataset.micro = CFG.sel.micro; if (cat === 'transition') $('#pvRoot').dataset.trans = CFG.sel.transition; }
document.addEventListener('click', e => {
  const t = e.target.closest('[data-mcat]'); if (t) { mcat = t.dataset.mcat; renderMotionGrid(); return; }
  const p = e.target.closest('[data-pick]'); if (p) { setCfg('sel.' + p.dataset.pickCat, p.dataset.pick); toast(`${byId(p.dataset.pick).name} selected for ${MCATS.find(c => c[0] === p.dataset.pickCat)[2]}`); return; }
  const c = e.target.closest('[data-compare]'); if (c) { const id = c.dataset.compare; const i = CMP.indexOf(id); if (i > -1) CMP.splice(i, 1); else { if (CMP.length >= 3) { toast('Compare holds up to 3 animations. Remove one first.'); return; } CMP.push(id); } renderCompare(); syncCompareBtns(); return; }
  const u = e.target.closest('[data-uncompare]'); if (u) { CMP.splice(CMP.indexOf(u.dataset.uncompare), 1); renderCompare(); syncCompareBtns(); return; }
  const r = e.target.closest('[data-replayA]'); if (r) { const h = $('.demo', r.closest('.mcard')); const D = DEMO[r.dataset.replaya]; if (D.reset) { h.getAnimations({ subtree: true }).forEach(anim => anim.cancel()); D.reset(h); } D.run(h); }
});
/* =====================================================================
   LIVE PREVIEW (a small working storefront driven by CFG)
   ===================================================================== */
const PV_PRODUCTS = PRODUCTS.slice(0, 4);
function pvCard(p, i) {
  return `<article class="prod pcx" style="--fig-body:${p.body};--fig-hair:${p.hair}" tabindex="0">
    <div class="pimg"><span class="ptag" data-depth="-10">${p.tag}</span><span class="figw" data-depth="18">${figSVG(p.style)}</span></div>
    <div class="pbody"><span class="pcat">${p.cat} · skala ${p.scale}</span><h3>${p.name}</h3>
      <div class="prow"><span class="price">${rp(p.price)}</span><div class="pact"><button class="heart" aria-label="Wishlist ${p.name}">${heartSvg}</button><button class="btn btn-primary btn-sm padd tipb" data-price="${p.price}" data-tip="Tambah ke keranjang">${cartSvg}<span class="lab">Tambah</span></button></div></div></div></article>`;
}
function renderPreview() {
  $('#pvShop').innerHTML = PV_PRODUCTS.map(pvCard).join('');
  $('#pvTitle').dataset.txt = 'Koleksi favoritmu, sekarang lebih dekat.'; $('#pvTitle').textContent = $('#pvTitle').dataset.txt;
  $('#pvFig').innerHTML = figSVG('long'); $('#pvFig2').innerHTML = figSVG('long');
  $('#pvRoot').dataset.micro = CFG.sel.micro; $('#pvRoot').dataset.trans = CFG.sel.transition;
  renderPvTypo(); mountPvExamples(); bindPreviewHover(); pvArm();
}
function renderPvTypo() {
  const rows = [['Display · H1', 'heading', 'font-family:var(--font-head);font-weight:var(--fw-head);font-size:34px;line-height:1.05', 'Figur Anime Kolektor'], ['Heading · H2', 'heading', 'font-family:var(--font-head);font-weight:var(--fw-head);font-size:22px', 'Koleksi Terbaru'], ['Body', 'body', 'font-family:var(--font-body);font-weight:var(--fw-body);font-size:16px', 'Figur pilihan untuk kolektor, dikemas aman.'], ['Accent', 'accent', 'font-family:var(--font-accent);font-weight:var(--fw-accent);font-size:15px;letter-spacing:.04em', 'EDISI TERBATAS · PRE-ORDER'], ['Mono', 'mono', 'font-family:var(--font-mono);font-weight:var(--fw-mono);font-size:14px', 'SKU FG-0420-A · #2563EB']];
  $('#pvTypo').innerHTML = rows.map(([l, r, st, tx]) => `<div class="tyrow"><span class="tyl">${l}<small data-fontname="${r}"></small></span><span style="${st}">${tx}</span></div>`).join('');
  paintTypoNames();
}
function paintTypoNames() { $$('[data-fontname]').forEach(s => { const r = s.dataset.fontname; s.textContent = `${CFG.font[r]} ${CFG.weight[r]}`; }); const m = $('#pvTypo [data-fontname=mono]'); }
function mountPvExamples() {
  const cats = [['entrance', 'Entrance'], ['hover', 'Hover'], ['micro', 'Micro'], ['text', 'Text'], ['transition', 'Transition']];
  $('#pvEx').innerHTML = cats.map(([c, l]) => `<div class="exg"><small>${l}</small><b data-exn="${c}"></b><div class="demo mini" data-excat="${c}"></div></div>`).join('');
  cats.forEach(([c]) => mountEx(c));
}
function mountEx(c) { const a = byId(CFG.sel[c]), h = $(`[data-excat=${c}]`); if (!h) return; $(`[data-exn=${c}]`).textContent = a.name; const t = h.closest('.exg'); t.classList.add('live'); mountDemo(a, h); }
let pvHoverOff = [];
function bindPreviewHover() { pvHoverOff.forEach(f => f()); pvHoverOff = []; $$('#pvShop .pcx').forEach(c => pvHoverOff.push(HOV[CFG.sel.hover](c))); }
function runPreviewText() { runText(CFG.sel.text, $('#pvTitle')); }
function runPreviewEntrance() { runEntrance(CFG.sel.entrance, $$('#pvShop .pcx'), document); const hc = $('#pvHeroCopy'); }
let pvOff = [], pvIv;
function pvArm() {
  pvOff.forEach(f => f()); pvOff = []; clearInterval(pvIv);
  const trig = CFG.trig, hero = $('#pvHero'), cards = $$('#pvShop .pcx'), ttl = $('#pvTitle'); $('#pvTrig').textContent = TRIGS[trig];
  const all = () => { runPreviewText(); runPreviewEntrance(); };
  const on = (el, ev, fn) => { el.addEventListener(ev, fn); pvOff.push(() => el.removeEventListener(ev, fn)); };
  if (trig === 'on-load') { const io2 = new IntersectionObserver(es => { if (es[0].isIntersecting) { all(); io2.disconnect(); } }, { threshold: .3 }); io2.observe($('#pvRoot')); pvOff.push(() => io2.disconnect()); }
  if (trig === 'on-scroll') { const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { if (e.target === ttl) runPreviewText(); else runEntrance(CFG.sel.entrance, [e.target]); } }), { threshold: .5 }); io2.observe(ttl); cards.forEach(c => io2.observe(c)); pvOff.push(() => io2.disconnect()); }
  if (trig === 'on-hover') { on(ttl, 'pointerenter', runPreviewText); cards.forEach(c => on(c, 'pointerenter', () => runEntrance(CFG.sel.entrance, [c]))); }
  if (trig === 'on-click') { on(ttl, 'click', runPreviewText); cards.forEach(c => on(c, 'click', e => { if (!e.target.closest('button')) runEntrance(CFG.sel.entrance, [c]); })); }
  if (trig === 'continuous') { pvIv = setInterval(() => { if (!$('#pvRoot').isConnected) return clearInterval(pvIv); const r = $('#pvRoot').getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) all(); }, 4500 * mo().D); }
  $('#pvHint').textContent = { 'on-load': 'Entrance and headline play once when the preview scrolls into view.', 'on-scroll': 'Cards and headline replay each time they scroll into view.', 'on-hover': 'Hover a card or the headline to play it.', 'on-click': 'Click a card or the headline to play it.', continuous: 'Entrance and headline loop automatically.' }[trig];
}
function rearmPreview(play) { if (!$('#pvShop')) return; pvArm(); if (play) { runPreviewEntrance(); } if (play === true) { /* entrance changed */ } $$('[data-excat]').forEach(h => { const a = byId(h.dataset.aid); if (DEMO[a.id].run) armDemo(h, a); }); }
/* preview views + page transition */
let pvView = 'home', pvBusy = false, pvCartCount = 0, pvCartTotal = 0;
function updatePvCart() {
  const money = new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(pvCartTotal);
  const label = $('#pvCartLabel'), desc = $('#pvCartDesc'), total = $('#pvCartTotal'), checkout = $('#pvCheckoutTotal');
  if (label) label.textContent = pvCartCount ? pvCartCount + ' item di keranjang' : 'Keranjang kamu masih kosong.';
  if (desc) desc.textContent = pvCartCount ? 'Item pilihanmu siap dilanjutkan ke checkout.' : 'Tambahkan figur dari halaman produk untuk mulai belanja.';
  if (total) total.textContent = money; if (checkout) checkout.textContent = money;
}
function goView(v, force) {
  if (v === pvView || pvBusy) return; const A = $(`.pv-view[data-v=${pvView}]`), B = $(`.pv-view[data-v=${v}]`), box = $('#pvViews'); if (!A || !B) return;
  $$('[data-view]').forEach(b => b.toggleAttribute('aria-current', b.dataset.view === v));
  let id = CFG.sel.transition; if (['scroll-based-reveal', 'depth-parallax'].includes(id) || (id === 'shared-element-transition' && (!$('[data-fig]', A) || !$('[data-fig]', B)))) id = 'fade-transition';
  if (mo().rm) { A.style.display = 'none'; B.style.display = 'flex'; pvView = v; updatePvCart(); return; }
  pvBusy = true; box.style.minHeight = A.offsetHeight + 'px'; box.classList.add('trans');
  runTrans(id, A, B, () => { box.classList.remove('trans'); box.style.minHeight = ''; A.style.display = 'none'; pvView = v; pvBusy = false; updatePvCart(); if (v === 'home') box.scrollIntoView({ block: 'nearest' }); });
}
/* scroll-driven page transitions (scroll-based reveal / depth parallax) */
function pvScroll() {
  const id = CFG.sel.transition, root2 = $('#pvRoot');
  if (id === 'scroll-based-reveal') $$('#pvRoot .pv-sec').forEach(s => { const r = s.getBoundingClientRect(); s.classList.toggle('sr-in', r.top < innerHeight * .88 && r.bottom > 0); });
  if (id === 'depth-parallax') { const r = root2.getBoundingClientRect(); const p = -r.top; $$('#pvRoot [data-pl]').forEach(l => l.style.transform = `translateY(${(p * +l.dataset.pl * mo().I).toFixed(1)}px)`); }
}
addEventListener('scroll', () => { requestAnimationFrame(pvScroll); }, { passive: true });
document.addEventListener('click', e => {
  const v = e.target.closest('[data-view]'); if (v) { goView(v.dataset.view); return; }
  const add = e.target.closest('.padd'); if (add) {
    const card = add.closest('.pcx'), n = $('#pvCartN'); pvCartCount++; pvCartTotal += +(add.dataset.price || 459000); n.textContent = pvCartCount; updatePvCart();
    MIC[CFG.sel.micro]({ btn: add, heart: $('.heart', card), toggle: add, check: add, input: $('.pv-search'), host: $('.pvsite'), cart: $('#pvCart') });
    if (CFG.sel.micro !== 'cart-feedback') { const lab = $('.lab', add); }
    return;
  }
  const hh = e.target.closest('#pvShop .heart'); if (hh) { MIC['heart-pop']({ heart: hh, btn: hh }); return; }
  const detailAdd = e.target.closest('[data-pvdetailadd]'); if (detailAdd) { pvCartCount++; pvCartTotal += 459000; $('#pvCartN').textContent = pvCartCount; updatePvCart(); toast('Kaze Guardian masuk keranjang'); goView('cart'); return; }
  const bid = e.target.closest('[data-bid]'); if (bid) { toast('Bid demo diajukan untuk ' + bid.dataset.bid); bid.textContent = 'Bid terkirim ✓'; bid.disabled = true; return; }
  const order = e.target.closest('#pvPlaceOrder'); if (order) { $('#pvOrderStatus').textContent = 'Pesanan demo berhasil dibuat. Tidak ada transaksi nyata.'; return; }
  const rb = e.target.closest('[data-pvplay]'); if (rb) { const k = rb.dataset.pvplay; if (k === 'entrance') runPreviewEntrance(); if (k === 'text') runPreviewText(); if (k === 'trans') goView(pvView === 'home' ? 'coll' : 'home'); }
});

/* =====================================================================
   DESIGN.md GENERATOR  (single source: MD, used by Copy and Download)
   ===================================================================== */
let MD = '';
const cssList = o => Object.entries(o).map(([k, v]) => `  ${k}: ${v};`).join('\n');
function cssTokens(k, m) {
  const t = tok(k, m);
  return cssList({ '--color-background': t.bg, '--color-surface': t.panel, '--color-card': t.card, '--color-primary': t.primary, '--color-on-primary': t.onPrimary, '--color-secondary': t.secondary, '--color-on-secondary': t.onSecondary, '--color-accent': t.accent, '--color-on-accent': t.onAccent, '--color-border': t.border, '--color-text': t.text, '--color-text-muted': t.muted });
}
function gfUrl() {
  const fam = ROLES.map(([r]) => { const f = findFont(r, CFG.font[r]); const ws = [...new Set([CFG.weight[r], ...[400, 500, 700].filter(w => f.w.includes(w))])].sort((a, b) => a - b); return { n: f.n, ws }; });
  const uniq = {}; fam.forEach(f => { uniq[f.n] = [...new Set([...(uniq[f.n] || []), ...f.ws])].sort((a, b) => a - b); });
  return 'https://fonts.googleapis.com/css2?' + Object.entries(uniq).map(([n, ws]) => `family=${n.replace(/ /g, '+')}${ws.length > 1 || ws[0] !== 400 ? ':wght@' + ws.join(';') : ''}`).join('&') + '&display=swap';
}
function buildMD() {
  const m = mo(), I = m.I, D = m.D, P = PAL[CFG.pal], t = tok(), a = id => byId(id);
  const S_ = CFG.sel, sel = { en: a(S_.entrance), ho: a(S_.hover), mi: a(S_.micro), tx: a(S_.text), tr: a(S_.transition), lo: a(S_.loading), ch: a(S_.character) };
  const ms = x => Math.round(x.ms * D);
  const easeCss = CFG.ease === 'spring' ? 'linear(0, .009, .035 2.1%, .141, .281 6.7%, .723 12.9%, .938 16.7%, 1.017, 1.077, 1.121, 1.149 24.3%, 1.159, 1.163, 1.161, 1.154 29.9%, 1.129 32.8%, 1.051 39.6%, 1.017 43.1%, .991, .977 51%, .974 53.8%, .975 57.1%, .997 69.8%, 1.003 76.9%, 1) /* fallback: cubic-bezier(.34, 1.56, .64, 1) */' : EASES[CFG.ease][1];
  const fontRows = ROLES.map(([r, lbl]) => { const f = findFont(r, CFG.font[r]); const st = FSTAT[f.n] === undefined ? 'not checked' : FSTAT[f.n] ? 'verified loaded' : 'did not load in the explorer; suggested alternative: ' + f.alt; return `| ${lbl} | \`${f.n}\` | ${CFG.weight[r]} (${WNAME[CFG.weight[r]] || ''}) | ${f.w.join(', ')} | ${SRC_LABEL[f.src]} | ${st} |`; });
  const cr = (x, y) => ratio(x, y).toFixed(2) + ':1';
  const lines = [];
  const L = (...x) => lines.push(...x);
  L('# My Figurin Design System', '', `> Developer handoff generated from the My Figurin Design System Explorer on ${new Date().toISOString().slice(0, 10)}.`, `> Configuration: **${P.name}** · **${CFG.mode} mode** · ${CFG.font.heading} / ${CFG.font.body} / ${CFG.font.accent} / ${CFG.font.mono} · ${sel.en.name} entrance · ${sel.ho.name} hover · ${sel.tr.name} page transition.`, '');
  L('## 1. Design Overview', '', 'My Figurin is an Indonesian online store for anime collectible figures, curated from local small businesses (UMKM) for collectors. The visual language is modern Japanese-inspired and kawaii-soft: premium but approachable.', '',
    '- Anime collectible aesthetic with soft, rounded surfaces (cards 22px, buttons fully rounded).', '- Clean spacing, strong hierarchy and carefully controlled gradients (hero glow only).', '- A 3D collectible figure on a floating, slowly rotating platform is the hero focus.', '- Palette, appearance mode, typography and motion are four independent choices.', '',
    '| Setting | Selected value |', '|---|---|', `| Color palette | ${P.name} |`, `| Appearance mode | ${CFG.mode} |`, `| Gradient style | ${CFG.gradient === 'on' ? 'Gradient' : 'Non-gradient'} |`, `| Heading font | ${CFG.font.heading} ${CFG.weight.heading} |`, `| Body font | ${CFG.font.body} ${CFG.weight.body} |`, `| Accent font | ${CFG.font.accent} ${CFG.weight.accent} |`, `| Monospace font | ${CFG.font.mono} ${CFG.weight.mono} |`,
    `| Entrance | ${sel.en.name} |`, `| Hover | ${sel.ho.name} |`, `| Micro interaction | ${sel.mi.name} |`, `| Text animation | ${sel.tx.name} |`, `| Page transition | ${sel.tr.name} |`, `| Loading | ${sel.lo.name} |`, `| 3D character behaviour | ${sel.ch.name} |`,
    `| Motion duration | ${CFG.dur} (x${D}) |`, `| Motion intensity | ${CFG.int} (x${I}) |`, `| Easing | ${EASES[CFG.ease][0]} |`, `| Trigger | ${TRIGS[CFG.trig]} |`, `| Reduced motion | ${CFG.reduce ? 'ON' : 'off (follows the visitor\'s system preference in production)'} |`, '');
  L('## 2. Selected Color Palette', '', `**${P.name}**`, '', P.char, '', `- Source: \`Color.txt\` (palette name preserved exactly).`, `- The file defines this palette natively in **${P.native} mode**. Values marked "file" below are copied verbatim; every other value was derived by the design team from the palette to complete the token set.`, `- Typography reference stored with this palette in the file: ${P.ref}. This is a reference only; fonts are selected independently (see section 5).`, '',
    '| Token | Light | Dark | Origin |', '|---|---|---|---|', ...TOKS.map(([n, key]) => { const lt = tok(CFG.pal, 'light'), dk = tok(CFG.pal, 'dark'); const o = FILE_KEYS.includes(key) ? `file (${P.native} mode), derived in the other mode` : 'derived'; return `| ${n} | \`${lt[key]}\` | \`${dk[key]}\` | ${o} |`; }), '');
  L('## 3. Appearance Mode', '', `- **Active mode: ${CFG.mode}.**`, `- Both modes ship for every palette. Set \`data-mode="light"\` or \`data-mode="dark"\` on \`<html>\` and set \`color-scheme\` to match.`, '- Mode and palette are independent: changing the mode must never reset the palette, fonts or motion settings.', `- Dark mode is a re-tuned interpretation, not an inversion: primaries are lifted for contrast, backgrounds are tinted with the palette hue, and cards sit one step above surfaces (background < surface < card).`, '- Default: follow `prefers-color-scheme`, then remember the visitor\'s manual choice.', '');
  L('## 4. Color Tokens', '', `Active tokens (${P.name}, ${CFG.mode}):`, '', '| Semantic token | Value | Role |', '|---|---|---|',
    `| \`--color-background\` | \`${t.bg}\` | Page background |`, `| \`--color-surface\` | \`${t.panel}\` | Panels, inputs, secondary areas |`, `| \`--color-card\` | \`${t.card}\` | Product cards, elevated containers |`, `| \`--color-primary\` | \`${t.primary}\` | Main buttons, links, active states |`, `| \`--color-on-primary\` | \`${t.onPrimary}\` | Text on primary (${cr(t.onPrimary, t.primary)}) |`, `| \`--color-secondary\` | \`${t.secondary}\` | Cart badge, highlights, selected chips |`, `| \`--color-on-secondary\` | \`${t.onSecondary}\` | Text on secondary (${cr(t.onSecondary, t.secondary)}) |`, `| \`--color-accent\` | \`${t.accent}\` | Special labels, focus rings, sparkles |`, `| \`--color-border\` | \`${t.border}\` | Hairlines and card outlines |`, `| \`--color-text\` | \`${t.text}\` | Primary text (${cr(t.text, t.bg)} on background) |`, `| \`--color-text-muted\` | \`${t.muted}\` | Secondary text (${cr(t.muted, t.bg)} on background) |`, '',
    '```css', `:root,\n:root[data-mode="light"] {\n${cssTokens(CFG.pal, 'light')}\n}`, '', `:root[data-mode="dark"] {\n${cssTokens(CFG.pal, 'dark')}\n}`, '```', '');
  L('## 5. Typography System', '', '| Role | Family | Weight | Available weights | Source | Status |', '|---|---|---|---|---|---|', ...fontRows, '',
    '```css', `:root {\n  --font-heading: ${stack('heading', CFG.font.heading)};\n  --font-body: ${stack('body', CFG.font.body)};\n  --font-accent: ${stack('accent', CFG.font.accent)};\n  --font-mono: ${stack('mono', CFG.font.mono)};\n  --fw-heading: ${CFG.weight.heading};\n  --fw-body: ${CFG.weight.body};\n  --fw-accent: ${CFG.weight.accent};\n  --fw-mono: ${CFG.weight.mono};\n}`, '```', '',
    'Load the fonts from Google Fonts:', '', '```html', `<link rel="preconnect" href="https://fonts.googleapis.com">`, `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`, `<link href="${gfUrl()}" rel="stylesheet">`, '```', '',
    '**Type scale**', '', '| Use | Font | Size | Line height |', '|---|---|---|---|', `| Hero title | Heading ${CFG.weight.heading} | clamp(44px, 6vw, 80px) | 1.08 |`, `| Section heading | Heading ${CFG.weight.heading} | clamp(32px, 4vw, 52px) | 1.08 |`, `| Card title | Heading ${CFG.weight.heading} | 21px | 1.2 |`, `| Body | Body ${CFG.weight.body} | 16px | 1.55 |`, `| Badges, eyebrow, ribbons | Accent ${CFG.weight.accent} | 12-14px, uppercase, +0.08em | 1.2 |`, `| HEX, SKU, scale, size | Mono ${CFG.weight.mono} | 13-14px | 1.4 |`, '',
    `Heading, body, accent and mono fonts are never bound to a palette. Any palette can be combined with any font choice.`, '');
  const combo = PRESETS.find(p => ROLES.every(([r]) => p.f[r] === CFG.font[r]));
  L('## 6. Font Combinations', '', `**Current combination${combo ? ` (matches preset “${combo.n}”)` : ' (custom)'}:** ${CFG.font.heading} (heading) + ${CFG.font.body} (body) + ${CFG.font.accent} (accent) + ${CFG.font.mono} (mono).`, '', 'Suggested presets. Every font remains independently selectable.', '', '| Preset | Heading | Body | Accent | Mono | Origin |', '|---|---|---|---|---|---|', ...PRESETS.map(p => `| ${p.n} | ${p.f.heading} | ${p.f.body} | ${p.f.accent} | ${p.f.mono} | ${p.o === 'file' ? 'Fonts named in Color.txt' : 'Suggested addition'} |`), '',
    ROLES.some(([r]) => FSTAT[CFG.font[r]] === false) ? '> **Font availability:** ' + ROLES.filter(([r]) => FSTAT[CFG.font[r]] === false).map(([r]) => `\`${CFG.font[r]}\` did not load in the explorer; the suggested alternative is \`${findFont(r, CFG.font[r]).alt}\` (a different font, not the original)`).join('; ') + '.' : '> All four selected fonts were verified as loaded in the explorer.', '');
  L('## 7. Animation Library', '', `64 animations in 7 categories. Durations are base values; multiply by the duration factor (x${D}) for the selected setting. ★ marks the current selection.`, '');
  MCATS.forEach(([cid, letter, name]) => { L(`### ${letter}. ${name}`, '', '| Animation | Trigger | Base duration | Recommended easing | Use case |', '|---|---|---|---|---|', ...ANIM.filter(x => x.cat === cid).map(x => `| ${CFG.sel[cid] === x.id ? '★ ' : ''}${x.name} | ${x.trig} | ${x.ms ? x.ms + ' ms' : 'input-driven'} | ${x.ease} | ${x.use} |`), ''); });
  L('## 8. Selected Motion Configuration', '', '| Setting | Value |', '|---|---|', `| Duration | ${CFG.dur} (x${D}) |`, `| Intensity | ${CFG.int} (x${I}) |`, `| Easing | ${EASES[CFG.ease][0]} |`, `| Trigger | ${TRIGS[CFG.trig]} |`, `| Reduced motion | ${CFG.reduce ? 'ON: transforms removed, opacity-only 160 ms fades' : 'off'} |`, '',
    '| Category | Selected | Computed duration | Trigger | Easing |', '|---|---|---|---|---|', ...[['Entrance', sel.en], ['Hover', sel.ho], ['Micro interaction', sel.mi], ['Text', sel.tx], ['Page transition', sel.tr], ['Loading', sel.lo], ['3D character', sel.ch]].map(([n, x]) => `| ${n} | ${x.name} | ${x.ms ? ms(x) + ' ms' : 'input-driven'} | ${FOLLOW(x) ? TRIGS[CFG.trig] : x.trig} | ${x.id === 'spring-entrance' ? 'spring' : FOLLOW(x) || x.cat === 'hover' ? EASES[CFG.ease][0] : x.ease} |`), '',
    '```css', `:root {\n  --motion-duration-scale: ${D};\n  --motion-intensity: ${I};\n  --motion-easing: ${easeCss};\n  --motion-micro: ${Math.round(220 * D)}ms;\n  --motion-page: ${Math.round(600 * D)}ms;\n  --motion-loop: ${(6 * D).toFixed(1)}s;\n}`, '```', '');
  L('## 9. Interaction Specifications', '', `**Entrance: ${sel.en.name}.** ${sel.en.desc}`, '', `- Trigger: ${TRIGS[CFG.trig]} (natural: ${sel.en.trig}). Duration ${ms(sel.en)} ms. Easing ${sel.en.id === 'spring-entrance' ? 'spring' : EASES[CFG.ease][0]}.`, `- Implementation: ${sel.en.impl}.`, '', '```js', `element.animate(${JSON.stringify(ENT[sel.en.id](I))}, {\n  duration: ${ms(sel.en)},\n  easing: "${sel.en.id === 'spring-entrance' ? 'spring' : EASES[CFG.ease][1].split(' ')[0]}",\n  fill: "both"${sel.en.id === 'staggered' ? ',\n  delay: index * ' + Math.round(90 * D) : ''}\n});`, '```', '',
    `**Hover: ${sel.ho.name}.** ${sel.ho.desc}`, '', `- Trigger: ${sel.ho.trig}. Base ${sel.ho.ms} ms (${ms(sel.ho)} ms at this setting). Intensity x${I}.`, `- Implementation: ${sel.ho.impl}. Disable on touch pointers and when reduced motion is on.`, '',
    `**Micro interaction: ${sel.mi.name}.** ${sel.mi.desc}`, '', `- Trigger: ${sel.mi.trig}. Base ${sel.mi.ms} ms (${ms(sel.mi)} ms). Implementation: ${sel.mi.impl}.`, '',
    `**Text animation: ${sel.tx.name}.** ${sel.tx.desc}`, '', `- Trigger: ${TRIGS[CFG.trig]} (natural: ${sel.tx.trig}). ${ms(sel.tx)} ms. Implementation: ${sel.tx.impl}. Keep the real text in the DOM (aria-label on the wrapper) so screen readers read it once.`, '',
    `**Loading: ${sel.lo.name}.** ${sel.lo.desc}`, '', `- ${sel.lo.impl}. Loop ${ms(sel.lo)} ms.`, '');
  L('## 10. Page Transition Specifications', '', `**Selected: ${sel.tr.name}.** ${sel.tr.desc}`, '', `- Trigger: ${sel.tr.trig}. Duration: ${ms(sel.tr)} ms (base ${sel.tr.ms} ms).`, `- Easing: ${FOLLOW(sel.tr) ? EASES[CFG.ease][0] : sel.tr.ease}.`, `- Implementation: ${sel.tr.impl}.`, `- Intensity x${I} scales distance, blur radius and scale delta.`, '- Both outgoing and incoming screens are mounted during the transition; the incoming screen is non-interactive until it ends; focus moves to the new page heading.', `- Reduced motion: replace with a ${160} ms opacity cross-fade, or an instant swap.`, '- Alternatives evaluated: ' + ANIM.filter(x => x.cat === 'transition' && x.id !== sel.tr.id).map(x => x.name).join(', ') + '.', '');
  L('## 11. 3D Character Experience', '', 'The hero is a real-time Three.js (r160) collectible figure (`rin_tohsaka_figure.glb`, Draco-compressed GLB) on a floating, rotating display platform. The character is the only focal element: no control panels or bordered buttons around it.', '',
    '- **Scene:** soft studio PMREM environment + hemisphere, key, fill, rim, and top spotlight, plus a blurred contact shadow under the platform for ambient depth.', `- **Colors:** pedestal surface = card \`${t.card}\`; glowing rings, sparks and rim light = primary \`${t.primary}\` and secondary \`${t.secondary}\`. The stage updates live with palette and mode while keeping the GLB textures faithful.`, '- **Idle:** subtle floating (±0.08 units), gentle breathing scale and sway, platform rotation, orbiting accents.', '- **Rotation & Tilt:** drag or swipe horizontally to spin 360° with inertia and vertically for subtle tilt; arrow keys rotate/tilt; double-click or press R to reset; it eases back to front after 3.5 s of inactivity.', '- **Showcase Spin:** click the figure or press Enter/Space for a quick showcase spin and gentle hop.', '- **Parallax:** subtle camera and figure gaze response following cursor movement.', `- **Selected behaviour highlight: ${sel.ch.name}.** ${sel.ch.desc} (${sel.ch.impl}).`, '- **Fallback:** if WebGL or GLB loading is unavailable, show the static SVG figure.', '- **Performance:** pixel ratio capped at 2, render loop paused when off-screen.', `- Reduced motion: ${CFG.reduce ? 'ON, so the figure stays static and only responds to drag.' : 'when the visitor prefers reduced motion, stop floating, sway, parallax and platform spin; keep manual drag.'}`, '');
  L('## 12. Component Design Guidelines', '', `- **Buttons:** fully rounded (999px). Primary: \`--color-primary\` fill, \`--color-on-primary\` label, soft primary-tinted shadow. Ghost: transparent with 1.5px inset border. Min height 44px. Label font: body ${CFG.weight.body + 200 > 700 ? 700 : CFG.weight.body + 200}.`, `- **Navigation:** sticky, 72px tall, background \`--color-background\` at 92%, 1px \`--color-border\` bottom line, logo left, links center, search + cart right.`, '- **Hero:** two columns (copy / 3D figure), soft radial primary glow at the figure, secondary glow bottom-left.', '- **Product card:** radius 22px, 1px border, image area 250px with a secondary-tinted radial glow, badge top-left (accent font), name in heading font, price in heading font, add-to-cart button bottom-right.', `- **Badges:** accent font ${CFG.weight.accent}, uppercase, radius 999px, 12px. Variants: Terbaru, Terbatas, Pre-order, Best seller.`, '- **Chips:** pill filters; the selected chip uses primary fill.', '- **Inputs:** surface fill, pill radius, 42px high; focus ring uses the accent color.', '- **Toasts:** card color, bottom center, 2.2s.', `- **Interactive states:** hover = ${sel.ho.name}; press = scale .97; focus-visible = 3px accent outline with 3px offset; disabled = 45% opacity, no pointer events.`, '- **Iconography:** 1.8px rounded-stroke line icons, 20 to 28px, `currentColor`.', '');
  L('## 13. Responsive Design', '', '| Breakpoint | Layout |', '|---|---|', '| ≥ 1041px | Max width 1200px. Hero 2 columns. Product grid 3 columns. |', '| ≤ 1040px | Nav links hidden. Hero stacks. Product grid 2 columns. Explorer grids 1 column. |', '| ≤ 760px | Section padding 72px. Search hidden. Hero figure max height 520px. Footer 2 columns. |', '| ≤ 520px | Product grid and trust badges 1 column. Gutter 18px. |', '', '- Nothing may overflow horizontally at 390px.', '- Touch: hover effects are disabled for touch pointers; the 3D figure supports one-finger horizontal drag while vertical scroll stays native (`touch-action: pan-y`).', '- Tap targets at least 44 x 44px.', '- Fluid type with `clamp()`; do not set fixed pixel headings on mobile.', '');
  const rt = ratio(t.text, t.bg), rp2 = ratio(t.onPrimary, t.primary), rm = ratio(t.muted, t.bg);
  L('## 14. Accessibility', '', `Measured contrast for the selected palette in ${CFG.mode} mode (WCAG 2.x):`, '', '| Pair | Ratio | Result |', '|---|---|---|', `| Text on background | ${rt.toFixed(2)}:1 | ${aaTag(rt)} |`, `| On-primary on primary | ${rp2.toFixed(2)}:1 | ${aaTag(rp2)} |`, `| On-secondary on secondary | ${ratio(t.onSecondary, t.secondary).toFixed(2)}:1 | ${aaTag(ratio(t.onSecondary, t.secondary))} |`, `| Muted text on background | ${rm.toFixed(2)}:1 | ${aaTag(rm)} |`, '',
    '**Reduced motion**', '', `- Explorer setting: **${CFG.reduce ? 'ON' : 'off'}**.`, '- Always honour `@media (prefers-reduced-motion: reduce)`: no parallax, tilt, float, spin, blur or scroll-linked movement.', '- Replace movement with opacity-only changes of about 160 ms, or show the final state instantly.', '- Loops (shimmer, orbit, float) stop; spinners keep a static indicator plus a text label.', '- Never rely on motion alone to communicate state.', '',
    '```css', '@media (prefers-reduced-motion: reduce) {', '  *, *::before, *::after {', '    animation-duration: 1ms !important;', '    animation-iteration-count: 1 !important;', '    transition-duration: 1ms !important;', '    scroll-behavior: auto !important;', '  }', '}', '```', '',
    '**Other requirements**', '', '- Visible `:focus-visible` outline on every interactive element.', '- The 3D canvas is a focusable image with an aria-label; arrow keys rotate it and Enter blinks.', '- Animated text keeps its full text in an `aria-label`; split spans are `aria-hidden`.', '- Loaders expose `role="status"` / `aria-label`; toasts use `aria-live="polite"`.', '- Do not convey meaning by color alone (badges also carry text).', '');
  L('## 15. Implementation Notes', '', '- Apply tokens as CSS custom properties on `:root`; switch palette/mode by setting `data-palette` and `data-mode` attributes, and keep fonts and motion in their own variable groups so changing one never resets another.', `- Palette id: \`${CFG.pal}\` · mode: \`${CFG.mode}\` · motion: \`${CFG.dur}/${CFG.int}/${CFG.ease}/${CFG.trig}\` · reduced motion: \`${CFG.reduce}\`.`, '- Use the Web Animations API (`element.animate`) for entrances, text and transitions so duration, easing and intensity can be applied from one config object.', '- Use `IntersectionObserver` for scroll triggers; pause continuous loops when elements are off-screen.', '- Three.js r160 from a CDN with module fallbacks; lazy-initialise when the hero is visible.', '- Use `color-mix()` for tints and glows derived from primary and secondary.', '', '**Known limits of the explorer this file came from**', '', '- The page-transition, hover, micro-interaction and text demos are real, running code and can be ported directly.', '- The 3D character demos in the motion library are 2.5D SVG previews of the behaviours; the real WebGL implementation is the hero figure.', '- Dark-mode values and tokens not listed in `Color.txt` are design decisions and should be reviewed by the team.', '');
  return lines.join('\n');
}
function djb(s) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(16).padStart(8, '0'); }
function refreshMD() {
  MD = buildMD(); const ta = $('#mdText'); if (!ta) return;
  ta.value = MD; const n = MD.split('\n').length;
  $('#mdStats').textContent = `${n} lines · ${(new Blob([MD]).size / 1024).toFixed(1)} KB · config ${djb(MD.replace(/^> Developer handoff.*$/m, ''))}`;
}
function mdStatus(msg, ok) { const s = $('#mdStatus'); s.textContent = msg; s.dataset.ok = ok === undefined ? '' : ok; }
async function copyMD() {
  refreshMD(); let ok = false;
  try { await navigator.clipboard.writeText(MD); ok = true; } catch (e) { /* fall through */ }
  if (!ok) { const ta = $('#mdText'); ta.focus(); ta.select(); ta.setSelectionRange(0, MD.length); try { ok = document.execCommand('copy'); } catch (e) { ok = false; } }
  if (ok) mdStatus(`Copied DESIGN.md to your clipboard (${MD.split('\n').length} lines, ${CFG.pal} · ${CFG.mode}).`, true);
  else { const ta = $('#mdText'); ta.focus(); ta.select(); mdStatus('Copying is blocked inside this embedded preview, so nothing was copied. The full text is now selected below: press Ctrl+C (Cmd+C on Mac).', false); }
}
function downloadMD() {
  refreshMD();
  const url = URL.createObjectURL(new Blob([MD], { type: 'text/markdown;charset=utf-8' }));
  const a = document.createElement('a'); a.href = url; a.download = 'DESIGN.md'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 5000);
  mdStatus(`Download of DESIGN.md requested (${MD.split('\n').length} lines). I can't confirm it from inside the page: if no file appears, your browser blocks downloads in embedded previews. Use Copy instead.`, '');
}
function syncWeightSelects() {
  ROLES.forEach(([r]) => { const el = $(`[data-sel="weight.${r}"]`); if (!el) return; const ws = findFont(r, CFG.font[r]).w; el.innerHTML = ws.map(w => `<option value="${w}">${w} · ${WNAME[w] || ''}</option>`).join(''); el.value = String(CFG.weight[r]); });
}
function fillSelects() {
  const f = (id, role) => { $(id).innerHTML = FONTS[role].map(x => `<option value="${x.n}">${x.n}</option>`).join(''); };
  f('#selH', 'heading'); f('#selB', 'body'); f('#selA', 'accent'); f('#selM', 'mono');
  const a = (id, c) => { $(id).innerHTML = ANIM.filter(x => x.cat === c).map(x => `<option value="${x.id}">${x.name}</option>`).join(''); };
  a('#selEn', 'entrance'); a('#selHo', 'hover'); a('#selMi', 'micro'); a('#selLo', 'loading'); a('#selTx', 'text'); a('#selTr', 'transition'); a('#selCh', 'character');
  $('#cfgPal').innerHTML = PKEYS.map(k => `<button class="wizard-palette" data-cfg="pal" data-val="${k}" aria-pressed="false"><span class="dots"><i style="background:${PAL[k].light.primary}"></i><i style="background:${PAL[k].light.secondary}"></i><i style="background:${PAL[k].dark.bg}"></i></span><b>${PAL[k].name}</b></button>`).join('');
  syncWeightSelects();
}
function renderSwitch() {
  $('.pal-switch').innerHTML = PKEYS.map(k => `<button data-cfg="pal" data-val="${k}" aria-pressed="false" aria-label="Palette ${PAL[k].name}" title="${PAL[k].name}" style="background:linear-gradient(135deg,${PAL[k].light.primary} 50%,${PAL[k].light.secondary} 50%)"></button>`).join('');
}

/* ---------- guided setup flow ---------- */
let wizardStep = 1;
function showWizardStep(n) {
  wizardStep = Math.max(1, Math.min(4, n));
  document.querySelectorAll('[data-wpanel]').forEach(p => { const on = +p.dataset.wpanel === wizardStep; p.hidden = !on; p.classList.toggle('is-active', on); });
  document.querySelectorAll('[data-wstep]').forEach(b => { const on = +b.dataset.wstep === wizardStep; b.classList.toggle('is-active', on); if (on) b.setAttribute('aria-current','step'); else b.removeAttribute('aria-current'); });
  $('#wizardCounter').textContent = 'STEP 0' + wizardStep + ' / 04';
  if (wizardStep === 3) renderWizardMotion();
  if (wizardStep === 4) renderReview();
  syncUI();
  $('#setupWizard').scrollTo({top:0,behavior:CFG.reduce ? 'auto' : 'smooth'});
}
function finishWizard() {
  if (wizardStep !== 4) return;
  document.body.classList.add('preview-open');
  $('#hero').classList.remove('setup-mode');
  $('#setupWizard').hidden = true;
  $('#wizardOutput').hidden = false;
  $('#storePreview').hidden = false;
  $('#export').hidden = false;
  syncUI(); refreshMD();
  $('#storePreview').scrollIntoView({behavior: CFG.reduce ? 'auto' : 'smooth', block:'start'});
}

/* Guided wizard: reuse the motion library's real demos for the active selection. */
let wizardMotionCat = 'entrance';
function renderWizardMotion(cat = wizardMotionCat) {
  const host = $('#wizardMotionDemo');
  if (!host) return;
  const a = byId(CFG.sel[cat]);
  if (!a || !DEMO[a.id]) return;
  wizardMotionCat = cat;
  mountDemo(a, host);
  $('#wizardMotionName').textContent = a.name;
  $('#wizardMotionDesc').textContent = a.desc;
  $('#wizardMotionHint').textContent = CFG.reduce ? 'Reduced motion aktif.' : (host.dataset.hint || 'Tekan Replay untuk mengulang.');
  $('#wizardMotionReplay').disabled = !DEMO[a.id].run && !DEMO[a.id].bind;
}
function replayWizardMotion() {
  const host = $('#wizardMotionDemo');
  const a = byId(CFG.sel[wizardMotionCat]);
  if (!a) return;
  const D = DEMO[a.id];
  if (D.run) {
    if (D.reset) {
      host.getAnimations({ subtree: true }).forEach(anim => anim.cancel());
      D.reset(host);
    }
    D.run(host);
  } else mountDemo(a, host);
}
$$('[data-wpanel="3"] select[data-sel^="sel."]').forEach(s => {
  const cat = s.dataset.sel.split('.')[1];
  s.addEventListener('focus', () => { if (wizardMotionCat !== cat) renderWizardMotion(cat); });
  s.addEventListener('change', () => renderWizardMotion(cat));
});
$('#wizardMotionReplay').addEventListener('click', replayWizardMotion);
$$('[data-wpanel="3"] [data-cfg], [data-wpanel="3"] select:not([data-sel^="sel."])').forEach(el => {
  el.addEventListener(el.tagName === 'SELECT' ? 'change' : 'click', () => renderWizardMotion());
});

/* ---------- wire up ---------- */
renderShop();
document.querySelectorAll('[data-replay]').forEach(b => b.addEventListener('click', () => replay(b.dataset.replay)));
document.querySelectorAll('[data-scroll]').forEach(a => a.addEventListener('click', e => {
  const id = a.getAttribute('href').slice(1); if (!document.getElementById(id)) return;
  e.preventDefault(); scrollToId(id);
}));
$('#chips').addEventListener('click', e => {
  const c = e.target.closest('.chip'); if (!c) return;
  activeCat = c.dataset.cat;
  $$('.chip').forEach(x => x.setAttribute('aria-pressed', x === c));
  applyFilter();
});
$('#q').addEventListener('input', e => { query = e.target.value.trim().toLowerCase(); applyFilter(); });
$('#cartBtn').addEventListener('click', () => toast(cart ? `Keranjang berisi ${cart} figur` : 'Keranjang masih kosong'));
$('#sNext').addEventListener('click', () => {
  const box = $('#sscroll'); const target = $('#sec3');
  animateScroll(box.scrollTop, target.offsetTop, 650 * M, v => box.scrollTop = v);
});
bindMagnetic($('#magDemo'));
document.querySelectorAll('.hero .magnetic').forEach(bindMagnetic);
bindTilt($('#tiltDemo'), 8);
initReveals();
observeReveals();
initParallax();
tick(); setInterval(tick, 1000);
init3D();
fillSelects(); renderSwitch(); renderPalettes(); renderMatrix(); renderPresets(); renderTypeGrid(); renderCombo();
renderMotionGrid(); renderCompare(); renderPreview();
$('#copyMd').addEventListener('click', copyMD); $('#dlMd').addEventListener('click', downloadMD);
$('#startPreview').addEventListener('click', () => { $('#hero').classList.add('setup-mode'); $('#landingContent').hidden = true; $('#setupWizard').hidden = false; showWizardStep(1); });
$('#exitWizard').addEventListener('click', () => { $('#setupWizard').hidden = true; $('#hero').classList.remove('setup-mode'); $('#landingContent').hidden = false; });
$('#finishSetup').addEventListener('click', finishWizard);
$('#editSetup').addEventListener('click', () => { document.body.classList.remove('preview-open'); $('#wizardOutput').hidden = true; $('#storePreview').hidden = true; $('#export').hidden = true; $('#hero').classList.add('setup-mode'); $('#landingContent').hidden = true; $('#setupWizard').hidden = false; showWizardStep(4); $('#hero').scrollIntoView({behavior:'auto'}); });
applyTheme(); applyFonts(); applyMotion(); syncUI(); refreshMD(); verifyFonts();
