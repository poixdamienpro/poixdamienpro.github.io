// ═══════════════════════════════════════════════════════════════════════════
// PAGE « UN ANNUAIRE, TOUS LES DOMAINES » : vues éclatées 3D (three.js, auto-hébergé)
// d'un satellite, d'une voiture électrique, d'un avion et d'un drone. Repères numérotés,
// panneau explicatif et lien vers la famille de produits du catalogue.
// Aucune donnée du catalogue : la page est publique, sans nom d'entreprise ni chiffre.
// Textes dans anat-texts.js (FR/EN) ; modèles dans anat-*.js ; outils dans anat-kit.js.
// ═══════════════════════════════════════════════════════════════════════════
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/RoomEnvironment.js';
import { buildSatellite, applyExplode } from './anat-satellite.js';
import { buildCar } from './anat-car.js';
import { buildPlane } from './anat-plane.js';
import { buildDrone } from './anat-drone.js';
import { buildBoat } from './anat-boat.js';
import { buildRocket } from './anat-rocket.js';
import { buildTrain } from './anat-train.js';
import { TXT, VEH, ORDER } from './anat-texts.js';

const BUILD = { sat: buildSatellite, car: buildCar, plane: buildPlane, drone: buildDrone, boat: buildBoat, rocket: buildRocket, train: buildTrain };

// Textes fixes de la page, repérés par data-pk dans le HTML
const PAGE = {
  fr: {
    eyebrow: 'UN SEUL ANNUAIRE, TOUS LES DOMAINES',
    h1: 'Satellite, voiture, avion, drone, navire : <em>chaque équipement a son fournisseur.</em>',
    sub: 'Un véhicule n\'est jamais fabriqué par un seul industriel : il assemble les équipements de nombreux fabricants spécialisés. Explorez les vues éclatées pour voir ce que fait chaque équipement, ce qu\'on compare avant de choisir, et où le trouver sur Buy-inner.',
    cta_join: 'Créer un compte gratuit →', cta_services: 'Découvrir nos services', cta_cat: 'Explorer le catalogue →',
    s1_eyebrow: 'VUES ÉCLATÉES', s1_h2: 'Quatre domaines, les mêmes familles d\'équipements',
    s1_p: 'Dans l\'espace, sur la route ou dans les airs, on retrouve les mêmes briques : énergie, calcul, communication, capteurs, actionneurs, câblage et gestion thermique. Chaque famille est réunie sur Buy-inner avec des fiches techniques présentées de la même façon.',
    s2_eyebrow: 'CE QUE ÇA CHANGE POUR VOTRE PROJET', s2_h2: 'Moins de temps à chercher, plus de temps à concevoir',
    v1_t: 'Un seul endroit', v1_d: 'Au lieu de chercher fabricant par fabricant, vous parcourez les équipements par fonction, comme sur ces vues éclatées.',
    v2_t: 'Des fiches comparables', v2_d: 'Mêmes rubriques d\'une fiche à l\'autre, avec, lorsqu\'il existe, le lien vers la documentation officielle du fabricant.',
    v3_t: 'Du choix au devis', v3_d: 'Une fois l\'équipement repéré, vous contactez directement le fabricant, ou vous déposez un appel d\'offres confidentiel.',
    v4_t: 'Gratuit pour l\'acheteur', v4_d: 'L\'annuaire et le catalogue sont accessibles avec un compte gratuit, créé en quelques minutes.',
    s3_eyebrow: 'UN EXEMPLE DE PARCOURS', s3_h2: 'Vous préparez un projet embarqué : nanosatellite, véhicule, drone…',
    st1_t: 'Vous listez les équipements à acheter', st1_d: 'Calculateur, batteries, moteurs, antenne, capteurs : chaque famille correspond à un repère de la vue éclatée.',
    st2_t: 'Vous comparez famille par famille', st2_d: 'Les fabricants référencés sont côte à côte, selon les critères qui comptent pour votre projet.',
    st3_t: 'Vous contactez les fabricants retenus', st3_d: 'Demande de devis ciblée, ou appel d\'offres déposé une seule fois et protégé par un accord de confidentialité.',
    fin_h: 'Vous fabriquez l\'un de ces équipements ?', fin_p: 'Les ingénieurs et acheteurs qui préparent un véhicule cherchent exactement ce que vous produisez. Soyez trouvé au bon endroit.', fin_cta: 'Référencer mon entreprise →',
    fin_more: 'EN SAVOIR PLUS', l_services: 'Nos services', l_spatial: 'Fournisseurs du secteur spatial', l_how: 'Comment ça marche',
  },
  en: {
    eyebrow: 'ONE DIRECTORY, EVERY FIELD',
    h1: 'Satellite, car, aircraft, drone, ship: <em>every piece of equipment has its supplier.</em>',
    sub: 'A vehicle is never built by a single manufacturer: it assembles equipment from many specialised makers. Explore the exploded views to see what each unit does, what you compare before choosing, and where to find it on Buy-inner.',
    cta_join: 'Create a free account →', cta_services: 'Discover our services', cta_cat: 'Explore the catalogue →',
    s1_eyebrow: 'EXPLODED VIEWS', s1_h2: 'Five fields, the same equipment families',
    s1_p: 'In space, on the road or in the air, you find the same building blocks: energy, computing, communication, sensors, actuators, cabling and thermal management. Each family is gathered on Buy-inner with technical sheets presented the same way.',
    s2_eyebrow: 'WHAT IT CHANGES FOR YOUR PROJECT', s2_h2: 'Less time searching, more time designing',
    v1_t: 'One place', v1_d: 'Instead of searching maker by maker, you browse equipment by function, just like on these exploded views.',
    v2_t: 'Comparable sheets', v2_d: 'Same headings from one sheet to the next, with a link to the manufacturer\'s official documentation where one exists.',
    v3_t: 'From choice to quote', v3_d: 'Once you have spotted the equipment, you contact the manufacturer directly, or post a confidential request for tender.',
    v4_t: 'Free for buyers', v4_d: 'The directory and the catalogue are available with a free account, created in a few minutes.',
    s3_eyebrow: 'AN EXAMPLE JOURNEY', s3_h2: 'You are preparing an on-board project: nanosatellite, vehicle, drone…',
    st1_t: 'You list the equipment to buy', st1_d: 'Computer, batteries, motors, antenna, sensors: each family matches a marker on the exploded view.',
    st2_t: 'You compare family by family', st2_d: 'Listed manufacturers sit side by side, on the criteria that matter for your project.',
    st3_t: 'You contact the manufacturers you shortlist', st3_d: 'A targeted quote request, or a tender posted once and protected by a non-disclosure agreement.',
    fin_h: 'Do you make one of these units?', fin_p: 'Engineers and buyers preparing a vehicle are looking for exactly what you produce. Be found in the right place.', fin_cta: 'List my company →',
    fin_more: 'LEARN MORE', l_services: 'Our services', l_spatial: 'Space sector suppliers', l_how: 'How it works',
  },
};

const XUI = {
  fr: { free: 'Vue libre', guided: 'Vue guidée', full: 'Plein écran', exitFull: 'Quitter le plein écran', hintFree: 'Glissez pour tourner · molette pour zoomer · clic droit pour déplacer' },
  en: { free: 'Free view', guided: 'Guided view', full: 'Full screen', exitFull: 'Exit full screen', hintFree: 'Drag to rotate · wheel to zoom · right-click to pan' },
};
const lang = () => (typeof getLang === 'function' && getLang() === 'en') ? 'en' : 'fr';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(2, '0');
function applyStatic() {
  const D = PAGE[lang()];
  document.querySelectorAll('[data-pk]').forEach(el => { const v = D[el.dataset.pk]; if (v != null) el.innerHTML = v; });
}

// ── État ───────────────────────────────────────────────────────────────────
const S = { free: false, v: 'sat', current: null, touched: false, fam: null, ex: 0, exTarget: 1, idle: true, sway: 1 };
const built = {};
let renderer, scene, camera, controls, root, raycaster, mouse, stage, marks = {}, leads = {}, lblPos = {}, running = false, timer = null;
const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const parts = () => VEH[S.v].parts;
const numOf = k => parts().findIndex(p => p[0] === k) + 1;
const T = () => TXT[lang()];
const nameOf = k => T().v[S.v].parts[k].name;

// ── Libellés, repères, panneau ─────────────────────────────────────────────
function renderLabels() {
  const side = VEH[S.v].side;
  $('sat-lcol').innerHTML = side.L.map(k => '<button type="button" class="sat-lbl" data-k="' + k + '"><span class="n">' + pad(numOf(k)) + '</span>' + esc(nameOf(k)) + '</button>').join('');
  $('sat-rcol').innerHTML = side.R.map(k => '<button type="button" class="sat-lbl" data-k="' + k + '"><span class="n">' + pad(numOf(k)) + '</span>' + esc(nameOf(k)) + '</button>').join('');
  layoutLabels();
}
function layoutLabels() {
  if (!stage) return;
  const sr = stage.getBoundingClientRect();
  document.querySelectorAll('.sat-lbl').forEach(el => {
    const r = el.getBoundingClientRect(), left = el.parentElement.id === 'sat-lcol';
    lblPos[el.dataset.k] = [(left ? r.right + 6 : r.left - 6) - sr.left, r.top + r.height / 2 - sr.top];
  });
}
function renderChips() {
  $('sat-chips').setAttribute('aria-label', T().ui.chipsLabel);
  $('sat-chips').innerHTML = parts().map(p => '<button type="button" class="sat-chip" data-k="' + p[0] + '" aria-pressed="false"><span class="n">' + pad(numOf(p[0])) + '</span>' + esc(nameOf(p[0])) + '</button>').join('');
}
function renderPanel(k) {
  const p = T().v[S.v].parts[k], cat = parts().find(x => x[0] === k)[1], rootp = window.ROOT_PREFIX || '', ui = T().ui;
  $('sat-panel-body').innerHTML =
    '<div class="sat-p-head"><span class="sat-p-n">' + pad(numOf(k)) + '</span><h3 class="sat-p-t">' + esc(p.name) + '</h3></div>' +
    '<p class="sat-p-role">' + esc(p.role) + '</p>' +
    '<span class="section-eyebrow">' + esc(ui.cmpTitle) + '</span>' +
    '<ul class="sat-p-list">' + p.cmp.map(c => '<li>' + esc(c) + '</li>').join('') + '</ul>' +
    '<div class="sat-p-cta">' +
    '<a class="cat-cta cat-cta-solid member-only" href="' + rootp + 'pages/catalogue.html?cat=' + encodeURIComponent(cat) + '">' + esc(ui.see) + '</a>' +
    '<a class="cat-cta cat-cta-solid guest-only" href="' + rootp + 'pages/compte-acheteur.html#signup">' + esc(ui.join) + '</a></div>';
}
function renderTabs() {
  $('sat-tabs').innerHTML = ORDER.map(id => '<button type="button" role="tab" class="sat-tab" data-v="' + id + '" aria-selected="' + (id === S.v) + '">' + esc(T().v[id].tab) + '</button>').join('');
  const v = T().v[S.v];
  $('sat-lead').textContent = v.lead; $('sat-sector').textContent = v.sector;
}
function select(k) {
  S.current = k;
  document.querySelectorAll('.sat-chip,.sat-lbl,.sat-mk').forEach(el => {
    const on = el.dataset.k === k; el.classList.toggle('on', on);
    if (el.classList.contains('sat-chip')) el.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  Object.keys(leads).forEach(j => leads[j].classList.toggle('on', j === k));
  renderPanel(k);
}
function renderAll() {
  document.title = T().doc; applyStatic();
  $('sat-hint').textContent = S.free ? XUI[lang()].hintFree : T().ui.hint;
  $('sat-explode').textContent = S.exTarget ? T().ui.assemble : T().ui.explode;
  $('sat-free').textContent = S.free ? XUI[lang()].guided : XUI[lang()].free; $('sat-free').setAttribute('aria-pressed', S.free ? 'true' : 'false');
  $('sat-full').textContent = document.fullscreenElement ? XUI[lang()].exitFull : XUI[lang()].full;
  $('sat-canvas').setAttribute('aria-label', T().v[S.v].fig);
  renderTabs(); renderChips(); renderLabels(); select(S.current || parts()[0][0]);
}

// ── Défilement automatique tant que le visiteur n'a rien touché ──
const stopAuto = () => { if (timer) clearInterval(timer); timer = null; };
function startAuto() {
  if (reduced || S.touched) return;
  stopAuto();
  timer = setInterval(() => { const i = parts().findIndex(p => p[0] === S.current); select(parts()[(i + 1) % parts().length][0]); }, 4600);
}
function user(k) { S.touched = true; stopAuto(); select(k); }

// ── Rendu ──
function fit() {
  if (!renderer) return;
  const w = stage.clientWidth, h = stage.clientHeight, c = VEH[S.v].cam;
  renderer.setSize(w, h, false); camera.aspect = w / h;
  const t = 2 * Math.tan(camera.fov * Math.PI / 360), d = Math.max((w < 760 ? c.fitH * 0.9 : c.fitH) / t, (w < 760 ? c.fitW * 0.84 : c.fitW) / (t * camera.aspect));
  const dir = camera.position.clone().sub(controls.target).normalize();
  camera.position.copy(controls.target).addScaledVector(dir, d);
  camera.updateProjectionMatrix(); layoutLabels();
}

const _v = new THREE.Vector3();
function frame(t) {
  if (!running) return;
  requestAnimationFrame(frame);
  S.ex += (S.exTarget - S.ex) * 0.055; applyExplode(S.fam, S.ex);
  S.sway += ((S.idle && !reduced ? 1 : 0) - S.sway) * 0.05;
  root.rotation.y = Math.sin(t * 0.00032) * 0.2 * S.sway;
  controls.update();
  root.updateMatrixWorld(true);
  Object.entries(S.fam).forEach(([k, f]) => {
    const target = k === 'frame' ? 0.78 : (S.current && k !== S.current ? 0.27 : 1), glow = k === S.current ? 0.32 : 0;
    if (Math.abs(f.dim - target) > 0.002 || Math.abs(f.glow - glow) > 0.002) {
      f.dim += (target - f.dim) * 0.14; f.glow += (glow - f.glow) * 0.14;
      f.mats.forEach(m => { if (m.userData.base) m.color.copy(m.userData.base).multiplyScalar(f.dim); m.envMapIntensity = (m.userData.env == null ? 1 : m.userData.env) * f.dim; m.emissiveIntensity = f.glow; });
    }
  });
  renderer.render(scene, camera);
  const w = stage.clientWidth, h = stage.clientHeight;
  parts().forEach(p => {
    const k = p[0], f = S.fam[k]; if (!f || !f.anchorObj || !marks[k]) return;
    f.anchorObj.getWorldPosition(_v); _v.project(camera);
    const x = (_v.x * 0.5 + 0.5) * w, y = (-_v.y * 0.5 + 0.5) * h;
    marks[k].style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
    const L = lblPos[k], ln = leads[k];
    if (L && ln) { ln.setAttribute('x1', x.toFixed(1)); ln.setAttribute('y1', y.toFixed(1)); ln.setAttribute('x2', L[0].toFixed(1)); ln.setAttribute('y2', L[1].toFixed(1)); }
  });
}
function setRunning(on) { if (on && !running) { running = true; requestAnimationFrame(frame); } else if (!on) running = false; }

function pick(e) {
  const r = renderer.domElement.getBoundingClientRect();
  mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  raycaster.setFromCamera(mouse, camera);
  const hit = raycaster.intersectObjects(root.children, true).find(h => h.object.userData.fam && h.object.userData.fam !== 'frame');
  return hit ? hit.object.userData.fam : null;
}

// Matériaux propres à chaque famille (pour les atténuer indépendamment)
function setupFamilies(fam) {
  Object.entries(fam).forEach(([k, f]) => {
    const map = new Map(); f.mats = []; f.dim = 1; f.glow = 0;
    const clone = m => {
      if (!map.has(m)) {
        const c = m.clone(); c.userData.base = c.color ? c.color.clone() : null; c.userData.env = c.envMapIntensity;
        if (c.emissive && c.color) { c.emissive.copy(c.color); if (c.map) c.emissiveMap = c.map; }   // la lueur garde la teinte de la matière
        map.set(m, c); f.mats.push(c);
      }
      return map.get(m);
    };
    f.group.traverse(o => { if (!o.isMesh) return; o.userData.fam = k; o.material = Array.isArray(o.material) ? o.material.map(clone) : clone(o.material); });
  });
}

// Marqueurs numérotés et traits de liaison du véhicule courant
function buildMarks() {
  marks = {}; leads = {}; lblPos = {};
  $('sat-leads').innerHTML = parts().map(p => '<line class="sat-lead" data-k="' + p[0] + '"/>').join('');
  parts().forEach(p => { leads[p[0]] = $('sat-leads').querySelector('[data-k="' + p[0] + '"]'); });
  $('sat-marks').innerHTML = parts().map((p, i) => '<button type="button" class="sat-mk" data-k="' + p[0] + '" aria-label="' + pad(i + 1) + '"><span>' + (i + 1) + '</span></button>').join('');
  parts().forEach(p => { marks[p[0]] = $('sat-marks').querySelector('[data-k="' + p[0] + '"]'); });
}

function loadVehicle(id) {
  S.v = id;
  if (!built[id]) {
    const b = BUILD[id](); setupFamilies(b.fam);
    const g = new THREE.Group(); Object.values(b.fam).forEach(f => g.add(f.group));
    built[id] = { fam: b.fam, root: g };
  }
  if (root) scene.remove(root);
  root = built[id].root; scene.add(root); S.fam = built[id].fam;
  S.ex = 0; S.exTarget = 1; S.idle = true; S.sway = 1; S.current = parts()[0][0];
  applyExplode(S.fam, 0);
  setFree(false, true);
  buildMarks(); renderAll();
}

// Position de départ de la caméra pour le véhicule courant
function resetCamera() {
  const c = VEH[S.v].cam;
  controls.target.set(...c.target);
  const R = 1400, ph = c.pol, th = Math.PI / 4;
  camera.position.set(c.target[0] + R * Math.sin(ph) * Math.sin(th), c.target[1] + R * Math.cos(ph), c.target[2] + R * Math.sin(ph) * Math.cos(th));
  controls.update(); fit();
}

// Vue guidée (rotation limitée, page qui défile) ou vue libre (360°, zoom, déplacement)
function setFree(on, silent) {
  S.free = on;
  controls.enableZoom = on; controls.enablePan = on;
  controls.minAzimuthAngle = on ? -Infinity : Math.PI / 4 - 0.85; controls.maxAzimuthAngle = on ? Infinity : Math.PI / 4 + 0.85;
  controls.minPolarAngle = on ? 0.05 : 0.55; controls.maxPolarAngle = on ? Math.PI - 0.05 : 1.45;
  controls.minDistance = on ? 120 : 0; controls.maxDistance = on ? 5000 : Infinity;
  if (on) { S.touched = true; S.idle = false; stopAuto(); } else { S.idle = true; resetCamera(); }
  if (!silent) renderAll();
}

function init3D() {
  stage = $('sat-stage');
  try {
    renderer = new THREE.WebGLRenderer({ canvas: $('sat-canvas'), antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (e) { return false; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(26, 1.4, 10, 6000);
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.8;
  const key = new THREE.DirectionalLight(0xfff0dc, 2.6); key.position.set(260, 480, 340); scene.add(key);
  const fill = new THREE.DirectionalLight(0x6fa4d8, 1.2); fill.position.set(-380, 160, 120); scene.add(fill);
  const rim = new THREE.DirectionalLight(0xf0975c, 1.5); rim.position.set(-120, 240, -420); scene.add(rim);
  scene.add(new THREE.AmbientLight(0x8fa8c4, 0.25));

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableZoom = false; controls.enablePan = false; controls.enableDamping = true; controls.dampingFactor = 0.08; controls.rotateSpeed = 0.55;
  renderer.domElement.style.touchAction = 'pan-y';
  raycaster = new THREE.Raycaster(); mouse = new THREE.Vector2();

  const cv = renderer.domElement; let down = null;
  cv.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; S.touched = true; stopAuto(); S.idle = false; });
  cv.addEventListener('pointerup', e => {
    if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 6) { const k = pick(e); if (k) user(k); }
    down = null;
  });
  let pending = false;
  cv.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || e.buttons || pending) return;
    pending = true; requestAnimationFrame(() => { pending = false; const k = pick(e); cv.style.cursor = k ? 'pointer' : 'grab'; if (k && k !== S.current) user(k); });
  });
  new ResizeObserver(fit).observe(stage);
  return true;
}

function switchTo(id) {
  if (id === S.v || !BUILD[id]) return;
  S.touched = false; stopAuto();
  loadVehicle(id);
  history.replaceState(null, '', '#' + id);
  startAuto();
}

window.onLangChange = () => { if ($('sat-canvas')) renderAll(); };

document.addEventListener('DOMContentLoaded', async () => {
  await loadLayout();
  const ok = init3D();
  const start = ORDER.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'sat';
  if (!ok) { $('sat-stage').innerHTML = '<p class="sat-nogl"></p>'; S.v = start; renderAll(); document.querySelector('.sat-nogl').textContent = T().ui.noGl; return; }
  loadVehicle(start);
  document.addEventListener('click', e => {
    const t = e.target.closest('.sat-tab'); if (t) { switchTo(t.dataset.v); return; }
    const b = e.target.closest('.sat-chip,.sat-lbl,.sat-mk'); if (b) user(b.dataset.k);
  });
  $('sat-free').addEventListener('click', () => setFree(!S.free));
  $('sat-full').addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen(); else $('sat-fig').requestFullscreen && $('sat-fig').requestFullscreen(); });
  document.addEventListener('fullscreenchange', () => { renderAll(); fit(); });
  $('sat-explode').addEventListener('click', () => {
    S.exTarget = S.exTarget ? 0 : 1; S.touched = true; stopAuto();
    $('sat-explode').textContent = T().ui[S.exTarget ? 'assemble' : 'explode']; $('sat-explode').setAttribute('aria-pressed', S.exTarget ? 'true' : 'false');
  });
  document.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const b = e.target.closest('.sat-lbl,.sat-mk'); if (b && b.dataset.k !== S.current) user(b.dataset.k); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) setRunning(false); });
  window.addEventListener('hashchange', () => { const h = location.hash.slice(1); if (ORDER.includes(h)) switchTo(h); });
  new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { setRunning(true); startAuto(); } else { setRunning(false); stopAuto(); } }), { threshold: 0.25 }).observe($('sat-fig'));
});
