// ═══════════════════════════════════════════════════════════════════════════
// PAGE D'ACCUEIL (circuit) : chaque station montre le modèle 3D d'un véhicule
// (satellite, voiture, avion, drone) où l'équipement de la station est mis en
// évidence, au lieu d'un pictogramme. Un seul moteur WebGL sert toutes les
// stations : on rend dans un canvas hors page puis on recopie dans le cadre.
// Modèles : js/pages/anat-*.js (les mêmes que la page « anatomie »).
// ═══════════════════════════════════════════════════════════════════════════
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/RoomEnvironment.js';
import { buildSatellite, applyExplode } from './pages/anat-satellite.js';
import { buildCar } from './pages/anat-car.js';
import { buildPlane } from './pages/anat-plane.js';
import { buildDrone } from './pages/anat-drone.js';
import { buildBoat } from './pages/anat-boat.js';
import { buildRocket } from './pages/anat-rocket.js';
import { buildTrain } from './pages/anat-train.js';
import { TXT, VEH, COMMON } from './pages/anat-texts.js';

const BUILD = { sat: buildSatellite, car: buildCar, plane: buildPlane, drone: buildDrone, boat: buildBoat, rocket: buildRocket, train: buildTrain };
// Les cinq familles communes (énergie, distribution, calcul, action, régulation), nommées sous le modèle
const FAMS = { fr: 'énergie · distribution · calcul · action · régulation', en: 'energy · distribution · computing · action · regulation' };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lang = () => (typeof getLang === 'function' && getLang() === 'en') ? 'en' : 'fr';

const views = [...document.querySelectorAll('canvas.model3d')].map((cv, i) => {
  const frame = cv.closest('.frame');
  return { cv, ctx: cv.getContext('2d'), frame, station: cv.closest('.station'), cap: frame.querySelector('.cap3d'),
    veh: cv.dataset.veh, focus: COMMON[cv.dataset.veh] || [], ex: reduce ? 1 : 0, amt: reduce ? 1 : 0, az: 0, idle: true, vis: false, phase: i * 1.7, drag: null };
});

let renderer = null, envTex = null, running = false;
const scenes = {};
const cam = new THREE.PerspectiveCamera(26, 1, 10, 6000);
const _v = new THREE.Vector3(), _t = new THREE.Vector3();

// Matériaux propres à chaque famille (pour atténuer les familles non choisies)
function setupFamilies(fam) {
  Object.entries(fam).forEach(([k, f]) => {
    const map = new Map(); f.mats = []; f.dim = 1; f.glow = 0;
    const clone = m => {
      if (!map.has(m)) {
        const c = m.clone(); c.userData.base = c.color ? c.color.clone() : null; c.userData.env = c.envMapIntensity;
        if (c.emissive && c.color) { c.emissive.copy(c.color); if (c.map) c.emissiveMap = c.map; }
        map.set(m, c); f.mats.push(c);
      }
      return map.get(m);
    };
    f.group.traverse(o => { if (!o.isMesh) return; o.userData.fam = k; o.material = Array.isArray(o.material) ? o.material.map(clone) : clone(o.material); });
  });
}

function sceneFor(veh) {
  if (scenes[veh]) return scenes[veh];
  const b = BUILD[veh](); setupFamilies(b.fam);
  const scene = new THREE.Scene();
  scene.environment = envTex; scene.environmentIntensity = 0.8;
  const key = new THREE.DirectionalLight(0xfff0dc, 2.6); key.position.set(260, 480, 340); scene.add(key);
  const fill = new THREE.DirectionalLight(0x6fa4d8, 1.2); fill.position.set(-380, 160, 120); scene.add(fill);
  const rim = new THREE.DirectionalLight(0xf0975c, 1.5); rim.position.set(-120, 240, -420); scene.add(rim);
  scene.add(new THREE.AmbientLight(0x8fa8c4, 0.25));
  const root = new THREE.Group(); Object.values(b.fam).forEach(f => root.add(f.group)); scene.add(root);
  return (scenes[veh] = { scene, root, fam: b.fam });
}

// Met en évidence la famille de la station (les autres s'assombrissent), de 0 (rien) à 1 (plein effet)
function applyFocus(sc, focus, amt) {
  Object.entries(sc.fam).forEach(([k, f]) => {
    const on = focus.includes(k), full = k === 'frame' ? 0.78 : (on ? 1 : 0.27), dim = 1 + (full - 1) * amt, glow = on ? 0.3 * amt : 0;
    if (Math.abs(f.dim - dim) < 0.002 && Math.abs(f.glow - glow) < 0.002) return;
    f.dim = dim; f.glow = glow;
    f.mats.forEach(m => { if (m.userData.base) m.color.copy(m.userData.base).multiplyScalar(dim); m.envMapIntensity = (m.userData.env == null ? 1 : m.userData.env) * dim; m.emissiveIntensity = glow; });
  });
}

function captions() {
  views.forEach(v => {
    const t = TXT[lang()].v[v.veh];
    v.cap.innerHTML = '<b>' + t.tab + '</b> · ' + FAMS[lang()];
    v.cv.setAttribute('role', 'img'); v.cv.setAttribute('aria-label', t.tab + ' : ' + v.focus.map(k => t.parts[k].name).join(', '));
  });
}

function draw(v, t) {
  const sc = sceneFor(v.veh), c = VEH[v.veh].cam;
  const active = v.station.classList.contains('active');
  v.ex += ((reduce || active ? 1 : 0) - v.ex) * 0.045;
  v.amt += ((reduce || active ? 1 : 0) - v.amt) * 0.05;
  applyExplode(sc.fam, v.ex); applyFocus(sc, v.focus, v.amt);
  sc.root.rotation.y = v.idle && !reduce ? Math.sin(t * 0.00032 + v.phase) * 0.18 : 0;
  sc.root.updateMatrixWorld(true);

  const dpr = Math.min(window.devicePixelRatio || 1, 2), W = Math.max(2, Math.round(v.cv.clientWidth * dpr)), H = Math.max(2, Math.round(v.cv.clientHeight * dpr));
  if (v.cv.width !== W || v.cv.height !== H) { v.cv.width = W; v.cv.height = H; }
  renderer.setSize(W, H, false); cam.aspect = W / H;
  // cible : centre du véhicule, attirée vers l'équipement mis en évidence
  _t.set(...c.target);
  const _c = new THREE.Vector3(); let nA = 0;
  v.focus.forEach(k => { const a = sc.fam[k] && sc.fam[k].anchorObj; if (a) { a.getWorldPosition(_v); _c.add(_v); nA++; } });
  if (nA) _t.lerp(_c.multiplyScalar(1 / nA), 0.25 * v.amt);
  const k = 2 * Math.tan(cam.fov * Math.PI / 360), d = Math.max(c.fitH * 1.02 / k, c.fitW * 0.88 / (k * cam.aspect)) * (1 - 0.08 * v.amt);
  const az = Math.PI / 4 + v.az, ph = c.pol;
  cam.position.set(_t.x + d * Math.sin(ph) * Math.sin(az), _t.y + d * Math.cos(ph), _t.z + d * Math.sin(ph) * Math.cos(az));
  cam.lookAt(_t); cam.updateProjectionMatrix();
  renderer.render(sc.scene, cam);
  v.ctx.clearRect(0, 0, W, H); v.ctx.drawImage(renderer.domElement, 0, 0, W, H);
}

function frameLoop(t) {
  if (!running) return;
  requestAnimationFrame(frameLoop);
  views.forEach(v => { if (v.vis) draw(v, t); });
}
function updateRunning() {
  const on = views.some(v => v.vis) && !document.hidden;
  if (on && !running) { running = true; requestAnimationFrame(frameLoop); } else if (!on) running = false;
}

function init() {
  try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { return false; }
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const pm = new THREE.PMREMGenerator(renderer);
  envTex = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  return true;
}

if (views.length && init()) {
  views.forEach(v => {
    v.frame.classList.add('has3d');
    // glisser pour tourner autour du véhicule (la page continue de défiler à la verticale)
    v.cv.style.touchAction = 'pan-y';
    v.cv.addEventListener('pointerdown', e => { v.drag = e.clientX; v.idle = false; try { v.cv.setPointerCapture(e.pointerId); } catch (_) {} });
    v.cv.addEventListener('pointermove', e => { if (v.drag == null) return; v.az = Math.max(-1.1, Math.min(1.1, v.az + (e.clientX - v.drag) * 0.007)); v.drag = e.clientX; });
    ['pointerup', 'pointercancel'].forEach(n => v.cv.addEventListener(n, () => { v.drag = null; }));
  });
  captions();
  // on ne rend que les cadres proches de l'écran
  const io = new IntersectionObserver(es => {
    es.forEach(en => { const v = views.find(x => x.frame === en.target); if (v) v.vis = en.isIntersecting; });
    updateRunning();
  }, { rootMargin: '25% 0px' });
  views.forEach(v => io.observe(v.frame));
  document.addEventListener('visibilitychange', updateRunning);
  window.onLangChange = captions;
}
