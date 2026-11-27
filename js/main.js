import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { TERRA, BRASIL } from './mapa.js';

/* =========================================================
   CONFIG
   ========================================================= */
const WHATSAPP = '5513997362010';
const WHATS_MSG = 'Olá! Vim pelo site do Luciano Bravo e quero falar com a equipe.';

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lowEnd = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4 || !!(navigator.connection && navigator.connection.saveData);
let isMobile = matchMedia('(max-width: 860px)').matches;
if (reduceMotion) document.documentElement.classList.add('reduce');
const $ = s => document.querySelector(s);
const waLink = msg => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

$('#ano').textContent = new Date().getFullYear();

document.querySelectorAll('[data-whats]').forEach(a => {
  a.href = waLink(a.dataset.msg || WHATS_MSG); a.target = '_blank'; a.rel = 'noopener';
});

/* ---------- cotações (atualiza com a API pública; mantém os valores de referência se falhar) ---------- */
async function cotacoes() {
  try {
    const r = await fetch('https://open.er-api.com/v6/latest/USD');
    if (!r.ok) return;
    const { rates } = await r.json();
    if (!rates || !rates.BRL) return;
    document.querySelectorAll('.fx__item').forEach(el => {
      const c = el.dataset.cur, v = rates.BRL / rates[c];
      if (!isFinite(v)) return;
      el.querySelector('i').textContent = 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits: c === 'JPY' ? 3 : 2, maximumFractionDigits: c === 'JPY' ? 3 : 2 });
    });
  } catch (e) { /* mantém os valores de referência */ }
}

/* ---------- faixas: duplica para o loop não ter emenda ---------- */
document.querySelectorAll('.marquee__track').forEach(t => {
  [...t.children].forEach(n => { const c = n.cloneNode(true); c.setAttribute('aria-hidden', 'true'); t.appendChild(c); });
});
cotacoes();

/* ---------- menu ---------- */
const nav = $('.nav'), menuBtn = $('.nav__menu');
menuBtn.addEventListener('click', () => { const open = nav.classList.toggle('is-open'); menuBtn.setAttribute('aria-expanded', open); });
document.querySelectorAll('.nav__links a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false'); }));

/* ---------- vídeos: carrega o player só no clique ---------- */
document.querySelectorAll('.vid').forEach(b => b.addEventListener('click', () => {
  if (b.querySelector('iframe')) return;
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.id}?autoplay=1&rel=0`;
  f.title = b.querySelector('.vid__t').textContent;
  f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
  f.allowFullscreen = true;
  b.appendChild(f);
}));

/* ---------- formulário → WhatsApp ---------- */
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const msg = `Olá! Vim pelo site do Luciano Bravo.\nNome: ${d.get('nome')}\nEmpresa: ${d.get('empresa')}\nFaturamento anual: ${d.get('fat')}\nQuero falar com um especialista sobre capital internacional.`;
  window.open(waLink(msg), '_blank', 'noopener');
});

/* =========================================================
   CENA 3D: a Rota do Capital em um mapa de partículas douradas
   ========================================================= */
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = t => t * t * (3 - 2 * t);
const fract = x => x - Math.floor(x);
const rnd = (() => { let s = 11; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();

const K = .13;
const proj = (lat, lon, y = 0) => new THREE.Vector3(lon * K, y, -lat * K);

const canvas = $('#cena');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' });
} catch (e) {
  canvas.style.display = 'none';
  document.querySelectorAll('.chapter').forEach(c => c.classList.add('is-active'));
  document.body.style.background = "#07070a url('assets/original/bg-gold.png') center / cover no-repeat fixed";
}

if (renderer) {
  const PIX = Math.min(devicePixelRatio || 1, lowEnd ? 1 : 1.6);
  renderer.setPixelRatio(PIX);
  renderer.setSize(innerWidth, innerHeight);
  renderer.setClearColor(0x060607, 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, .1, 300);
  const world = new THREE.Group();
  scene.add(world);
  const CENTER = new THREE.Vector2(-1.5, -1.2); // centro do "palco" no plano do mapa

  const sprite = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.3, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();

  /* ---------- mapa em matriz de pontos (grade regular de 1°) ---------- */
  const parse = s => s.split(';').map(p => p.split(',').map(n => +n / 10));
  const land = parse(TERRA), br = parse(BRASIL);
  const all = [...land.map(p => [...p, 0]), ...br.map(p => [...p, 1])];
  const pos = new Float32Array(all.length * 3), seed = new Float32Array(all.length), isBr = new Float32Array(all.length);
  all.forEach(([la, lo, b], i) => {
    const v = proj(la, lo);
    pos.set([v.x, 0, v.z], i * 3);
    seed[i] = rnd(); isBr[i] = b;
  });
  const mapGeo = new THREE.BufferGeometry();
  mapGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  mapGeo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  mapGeo.setAttribute('aBr', new THREE.BufferAttribute(isBr, 1));
  const mapVS = `attribute float aSeed, aBr; uniform float uTime, uBr, uPix, uDim, uRefl; uniform vec2 uC;
      varying vec3 vC; varying float vA;
      void main(){
        vec3 p = position; p.y *= uRefl;
        vec4 mv = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * mv;
        float r = length(position.xz - uC);
        float fade = 1. - smoothstep(12., 27., r);                 // bordas dissolvem no escuro
        float tw = .8 + .2 * sin(uTime * 1.2 + aSeed * 40.);
        float wave = .5 + .5 * sin(r * 1.4 - uTime * 1.1);        // onda de luz partindo do Brasil
        float s = mix(1.35, 1.9 + .5 * uBr, aBr);
        gl_PointSize = clamp(s * uPix * (16. / -mv.z), 1.6, 6.5 * uPix);
        vec3 gold = vec3(.78, .58, .3), hot = vec3(1.15, .88, .52);
        vC = mix(gold * (.6 + .22 * wave), hot * (.6 + .35 * uBr * tw), aBr);
        vA = fade * mix(.78, 1., aBr) * uDim;
      }`;
  const mapFS = `varying vec3 vC; varying float vA;
      void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(vC, smoothstep(.5, .28, d) * vA); }`;
  const mapUni = () => ({ uTime: { value: 0 }, uBr: { value: .8 }, uPix: { value: PIX }, uDim: { value: 1 }, uRefl: { value: 1 }, uC: { value: CENTER } });
  const mapMat = new THREE.ShaderMaterial({ uniforms: mapUni(), vertexShader: mapVS, fragmentShader: mapFS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  world.add(new THREE.Points(mapGeo, mapMat));

  /* ---------- rotas: São Paulo ↔ EUA, Europa, Oriente Médio e Ásia ---------- */
  const SP = [-23.55, -46.63];
  const DEST = [[40.7, -74], [25.8, -80.2], [41.9, -87.6], [51.5, -.1], [50.1, 8.7], [47.4, 8.5], [48.9, 2.35], [25.2, 55.3], [24.7, 46.7], [25.3, 51.5], [1.35, 103.8], [35.7, 139.7], [22.3, 114.2]];
  const SEG = 90, routes = [];
  const rPos = [], rT = [], rOff = [], rSp = [];
  const A = proj(...SP, 0);
  DEST.forEach(d => {
    const B = proj(...d, 0);
    const dist = A.distanceTo(B);
    const C = A.clone().lerp(B, .5); C.y = dist * .3;
    const pts = new THREE.QuadraticBezierCurve3(A, C, B).getPoints(SEG);
    const off = rnd(), sp = .55 + rnd() * .3;
    routes.push({ pts, off, sp });
    for (let j = 0; j < SEG; j++) {
      rPos.push(pts[j].x, pts[j].y, pts[j].z, pts[j + 1].x, pts[j + 1].y, pts[j + 1].z);
      rT.push(j / SEG, (j + 1) / SEG); rOff.push(off, off); rSp.push(sp, sp);
    }
  });
  const rGeo = new THREE.BufferGeometry();
  rGeo.setAttribute('position', new THREE.Float32BufferAttribute(rPos, 3));
  rGeo.setAttribute('aT', new THREE.Float32BufferAttribute(rT, 1));
  rGeo.setAttribute('aOff', new THREE.Float32BufferAttribute(rOff, 1));
  rGeo.setAttribute('aSp', new THREE.Float32BufferAttribute(rSp, 1));
  const rVS = `attribute float aT, aOff, aSp; uniform float uRefl; varying float vT, vO, vS;
      void main(){ vT = aT; vO = aOff; vS = aSp; vec3 p = position; p.y *= uRefl; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`;
  const rFS = `uniform float uTime, uK, uDir, uAlpha; varying float vT, vO, vS;
      void main(){
        float t = uDir > 0. ? vT : 1. - vT;          // ida: Brasil → mundo | volta: mundo → Brasil
        float x = fract(uTime * .11 * vS + vO) * 1.35;
        float d = t - x;
        float tail = d < 0. ? pow(max(0., 1. + d / .22), 4.) : 0.;
        float ends = smoothstep(0., .04, vT) * smoothstep(1., .96, vT);
        vec3 c = mix(vec3(1.25, .9, .45), vec3(2., 1.6, 1.), tail);
        gl_FragColor = vec4(c * (.28 + tail * 1.4), (.1 + tail) * uK * uAlpha * (.4 + .6 * ends));
      }`;
  const rUni = alpha => ({ uTime: { value: 0 }, uK: { value: 1 }, uDir: { value: 1 }, uAlpha: { value: alpha }, uRefl: { value: 1 } });
  const rMat = new THREE.ShaderMaterial({ uniforms: rUni(1), vertexShader: rVS, fragmentShader: rFS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  world.add(new THREE.LineSegments(rGeo, rMat));

  /* reflexo na "mesa de vidro": rotas espelhadas e bem apagadas */
  const rMatRef = new THREE.ShaderMaterial({ uniforms: rUni(.16), vertexShader: rVS, fragmentShader: rFS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  rMatRef.uniforms.uRefl.value = -1;
  world.add(new THREE.LineSegments(rGeo, rMatRef));

  const headPos = new Float32Array(routes.length * 3);
  const headGeo = new THREE.BufferGeometry(); headGeo.setAttribute('position', new THREE.BufferAttribute(headPos, 3));
  const headMat = new THREE.PointsMaterial({ map: sprite, color: new THREE.Color(2.2, 1.75, 1.05), size: .34, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  world.add(new THREE.Points(headGeo, headMat));

  /* marcadores: hub em São Paulo e praças financeiras */
  const cityGeo = new THREE.BufferGeometry().setFromPoints(DEST.map(d => proj(...d, .02)));
  const cityMat = new THREE.PointsMaterial({ map: sprite, color: new THREE.Color(1.6, 1.25, .7), size: .3, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  world.add(new THREE.Points(cityGeo, cityMat));
  const hub = new THREE.Sprite(new THREE.SpriteMaterial({ map: sprite, color: new THREE.Color(2.4, 1.9, 1.1), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
  hub.position.copy(proj(...SP, .03)); hub.scale.setScalar(.55);
  world.add(hub);
  const rings = [0, 1, 2].map(i => {
    const m = new THREE.Mesh(new THREE.RingGeometry(.2, .215, 96), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.8, 1.4, .75), transparent: true, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }));
    m.rotation.x = -Math.PI / 2; m.position.copy(proj(...SP, .01)); world.add(m); return m;
  });

  /* poça de luz suave sob o Brasil */
  const poolTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 256;
    const g = c.getContext('2d'), gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, 'rgba(217,173,91,.16)'); gr.addColorStop(.4, 'rgba(160,110,40,.05)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    return new THREE.CanvasTexture(c);
  })();
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), new THREE.MeshBasicMaterial({ map: poolTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  pool.rotation.x = -Math.PI / 2; pool.position.copy(proj(...SP, -.05)); pool.position.x += 1.5; pool.position.z -= 1;
  world.add(pool);

  /* ---------- profundidade: partículas desfocadas (bokeh) ---------- */
  const nB = lowEnd ? 40 : 90, bp = new Float32Array(nB * 3), bs = new Float32Array(nB);
  for (let i = 0; i < nB; i++) { bp.set([(rnd() - .5) * 40, 1 + rnd() * 9, (rnd() - .5) * 26], i * 3); bs[i] = rnd(); }
  const bGeo = new THREE.BufferGeometry(); bGeo.setAttribute('position', new THREE.BufferAttribute(bp, 3)); bGeo.setAttribute('aS', new THREE.BufferAttribute(bs, 1));
  const bMat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uPix: { value: PIX } },
    vertexShader: `attribute float aS; uniform float uTime, uPix; varying float vA;
      void main(){ vec3 p = position; p.y += sin(uTime * .25 + aS * 6.28) * .4; vec4 mv = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * mv; float z = -mv.z;
        gl_PointSize = clamp((6. + aS * 14.) * uPix * (10. / z), 2., 70.);
        vA = (.05 + .1 * aS) * smoothstep(2., 8., z); }`,
    fragmentShader: `varying float vA; void main(){ float d = length(gl_PointCoord - .5); if (d > .5) discard; float ring = smoothstep(.5, .42, d) * (.55 + .45 * smoothstep(.2, .45, d)); gl_FragColor = vec4(vec3(1., .78, .45), ring * vA); }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
  });
  world.add(new THREE.Points(bGeo, bMat));

  /* ---------- bloom ---------- */
  let composer = null;
  if (!lowEnd) {
    composer = new EffectComposer(renderer);
    composer.setPixelRatio(PIX); composer.setSize(innerWidth, innerHeight);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), .7, .5, .62));
    composer.addPass(new OutputPass());
  }

  /* =========================================================
     ROTEIRO: s = 0 hero | 1..4 rota | 5 palestras
     ========================================================= */
  const chapters = [...document.querySelectorAll('.chapter')];
  const KEY_EL = [$('#topo'), ...chapters, $('#palestras')];
  const spX = SP[1] * K, spZ = -SP[0] * K;
  //          camX, camY, camZ, lookX, lookY, lookZ, xOff, rotas, brasil, dir, dim
  const KF = [
    [-1, 11, 14, -2, 0, -1.8, 3.5, .9, .7, 1, 1],                   // hero
    [spX + 1.8, 4.2, spZ + 6.5, spX + .3, 0, spZ - .6, 5, .15, 1, 1, .9],  // 01 Brasil
    [spX - .5, 9, spZ + 4.5, spX, 0, spZ - 1.2, -5, .3, .9, 1, .95],  // 02 estruturação
    [3, 16, 13.5, 3, 0, -2.6, 4.5, 1.4, .6, 1, 1],                  // 03 conexão: o mundo
    [spX + 2.5, 7.5, spZ + 9, spX + 1.2, 0, spZ - 2.2, -5, 1.5, 1.15, -1, .95], // 04 capital volta ao Brasil
    [0, 22, 19, 0, 0, -1, 0, .5, .6, -1, .32],                      // palestras em diante
  ];

  let keyScroll = [];
  function measure() {
    isMobile = matchMedia('(max-width: 860px)').matches;
    keyScroll = KEY_EL.map((el, i) => {
      if (i === 0) return 0;
      const r = el.getBoundingClientRect();
      if (i === KEY_EL.length - 1) return r.top + scrollY - innerHeight * .4;
      return r.top + scrollY + r.height / 2 - innerHeight / 2;
    });
  }
  measure();
  addEventListener('load', measure);
  new ResizeObserver(() => { measure(); if (window.__lenis) window.__lenis.resize(); }).observe($('main'));
  addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight); if (composer) composer.setSize(innerWidth, innerHeight); measure();
  });
  function stageAt(y) {
    let i = 0;
    while (i < keyScroll.length - 2 && y > keyScroll[i + 1]) i++;
    return i + clamp((y - keyScroll[i]) / Math.max(1, keyScroll[i + 1] - keyScroll[i]), 0, 1);
  }
  function frameAt(s) {
    const i = Math.min(Math.floor(s), KF.length - 2), t = smooth(s - i);
    return KF[i].map((v, j) => lerp(v, KF[i + 1][j], t));
  }

  const hud = $('.hud'), hudNum = $('#hudNum'), hudName = $('#hudName'), hudFill = $('#hudFill');
  let lastIdx = -1;
  function updateHud(s) {
    hud.classList.toggle('is-on', s > .6 && s < 4.5);
    const idx = clamp(Math.round(s) - 1, 0, 3);
    if (idx !== lastIdx) { lastIdx = idx; hudNum.textContent = String(idx + 1).padStart(2, '0'); hudName.textContent = chapters[idx].dataset.name; }
    chapters.forEach((c, j) => c.classList.toggle('is-active', Math.abs(s - (j + 1)) < .5));
    hudFill.style.height = `${clamp((s - 1) / 3, 0, 1) * 100}%`;
  }

  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  addEventListener('pointermove', e => { mouse.tx = e.clientX / innerWidth - .5; mouse.ty = e.clientY / innerHeight - .5; }, { passive: true });
  const cur = frameAt(0).slice();
  const clock = new THREE.Clock();
  let visible = true;
  document.addEventListener('visibilitychange', () => { visible = !document.hidden; });
  const look = new THREE.Vector3();

  function tick() {
    requestAnimationFrame(tick);
    if (!visible) return;
    const dt = Math.min(clock.getDelta(), .05), time = clock.elapsedTime;
    const s = stageAt(scrollY), tgt = frameAt(s);
    const kk = reduceMotion ? 1 : 1 - Math.pow(.0025, dt);
    for (let i = 0; i < cur.length; i++) cur[i] = lerp(cur[i], tgt[i], kk);
    const [cx, cy, cz, lx, ly, lz, xOff, routeK, brK, dir, dim] = cur;

    mouse.x = lerp(mouse.x, mouse.tx, .04); mouse.y = lerp(mouse.y, mouse.ty, .04);
    const mob = isMobile ? 1 : 0;
    const sway = reduceMotion ? 0 : Math.sin(time * .08) * .7;
    camera.position.set(cx + sway + mouse.x * 1, cy - mouse.y * .6 + mob * 3, cz + mob * 7);
    look.set(lx, ly, lz); camera.lookAt(look);
    world.position.x = mob ? 0 : xOff;
    renderer.toneMappingExposure = .4 + .7 * dim;

    const u = mapMat.uniforms; u.uTime.value = time; u.uBr.value = brK; u.uDim.value = dim;
    [rMat, rMatRef].forEach(m => { m.uniforms.uTime.value = time; m.uniforms.uK.value = routeK; m.uniforms.uDir.value = dir; });
    headMat.opacity = clamp(routeK, 0, 1);
    bMat.uniforms.uTime.value = time;
    hub.scale.setScalar(.5 + .08 * Math.sin(time * 2));
    rings.forEach((r, i) => { const p = fract(time * .35 + i / 3); r.scale.setScalar(1 + p * 5); r.material.opacity = (1 - p) * (1 - p) * clamp(brK, 0, 1.3) * .7; });

    routes.forEach((r, i) => {
      const x = fract(time * .11 * r.sp + r.off) * 1.35;
      const tt = Math.min(x, 1), idx = Math.round((dir > 0 ? tt : 1 - tt) * SEG);
      const q = r.pts[clamp(idx, 0, SEG)];
      const out = x > 1 ? 1e4 : 0;
      headPos[i * 3] = q.x + out; headPos[i * 3 + 1] = q.y; headPos[i * 3 + 2] = q.z;
    });
    headGeo.attributes.position.needsUpdate = true;

    updateHud(s);
    if (composer) composer.render(); else renderer.render(scene, camera);
  }
  tick();
}

/* =========================================================
   SCROLL SUAVE + TEXTOS
   ========================================================= */
const onScroll = () => nav.classList.toggle('is-scrolled', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

if (window.Lenis && !reduceMotion) {
  const lenis = new Lenis({ lerp: .09, smoothWheel: true });
  window.__lenis = lenis;
  document.querySelectorAll('a[href^="#"]:not([data-whats])').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'); if (id.length < 2) return;
    const el = document.querySelector(id); if (!el) return;
    e.preventDefault(); lenis.scrollTo(el, { offset: -70 });
  }));
  if (window.gsap && window.ScrollTrigger) {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  } else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
}

if (window.gsap && window.ScrollTrigger && !reduceMotion) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.from('.hero__title .line > span', { yPercent: 110, duration: 1.2, ease: 'power4.out', stagger: .12, delay: .15 });
  gsap.from(['.hero .tag', '.hero__sub', '.hero__ctas'], { y: 24, opacity: 0, duration: 1, ease: 'power3.out', stagger: .08, delay: .5 });
  gsap.from('.hero__foto', { y: 60, opacity: 0, duration: 1.4, ease: 'power3.out', delay: .3 });
  gsap.utils.toArray('.reveal').forEach(el => gsap.to(el, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } }));
  document.querySelectorAll('[data-count]').forEach(el => {
    const end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0), o = { v: 0 };
    gsap.to(o, { v: end, duration: 2, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%' },
      onUpdate: () => { el.textContent = o.v.toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec }); } });
  });
} else {
  document.querySelectorAll('.reveal').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
}
