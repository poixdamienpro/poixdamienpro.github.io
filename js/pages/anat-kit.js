// ═══════════════════════════════════════════════════════════════════════════
// Boîte à outils 3D partagée par les maquettes (satellite, voiture, avion, train).
// Aucune ressource externe : géométries (boîtes arrondies, révolutions, tubes)
// et textures (cellules solaires, circuits imprimés) sont générées ici.
// Repère : y vers le haut = axe du satellite ; ailes selon x ; unités ~ mm/2.
// ═══════════════════════════════════════════════════════════════════════════
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/RoundedBoxGeometry.js';

export const { Mesh, Group, Vector3 } = THREE;
let seed = 5;
export const setSeed = n => { seed = n; };
export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

// ── Matériaux partagés (clonés par famille côté page pour pouvoir les atténuer) ──
export function materials() {
  const m = (color, metalness, roughness, extra) => new THREE.MeshStandardMaterial(Object.assign({ color, metalness, roughness }, extra || {}));
  return {
    alu: m(0xc7cfd7, 0.92, 0.3), aluDark: m(0x808b96, 0.9, 0.4), steel: m(0x9aa3ad, 1, 0.25),
    black: m(0x15191d, 0.25, 0.5), rubber: m(0x1b1e22, 0, 0.9), white: m(0xe9edf0, 0.1, 0.45),
    gold: m(0xdcae45, 1, 0.26), copper: m(0xb87333, 1, 0.28), brass: m(0xb59a52, 0.9, 0.35),
    tan: m(0xb59b6a, 0.1, 0.7), nozzle: m(0x565c66, 0.95, 0.35), bronze: m(0x6e5a3c, 0.9, 0.4),
    mli: m(0xd9a93a, 1, 0.3, { side: THREE.DoubleSide }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0x143a5c, metalness: 0.2, roughness: 0.04, clearcoat: 1, clearcoatRoughness: 0.04, reflectivity: 1 }),
  };
}

// ── Textures ───────────────────────────────────────────────────────────────
export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
export const cellTexture = () => canvasTex(330, 590, (g, W, H) => {
  g.fillStyle = '#1a2738'; g.fillRect(0, 0, W, H);
  const cols = 3, rows = 6, mg = 9, cw = (W - mg * (cols + 1)) / cols, ch = (H - mg * (rows + 1)) / rows;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = mg + c * (cw + mg), y = mg + r * (ch + mg), k = 14;
    const gr = g.createLinearGradient(x, y, x + cw, y + ch);
    gr.addColorStop(0, '#2467b8'); gr.addColorStop(0.5, '#133f7c'); gr.addColorStop(1, '#0b2a57');
    g.fillStyle = gr; g.beginPath();
    g.moveTo(x + k, y); g.lineTo(x + cw - k, y); g.lineTo(x + cw, y + k); g.lineTo(x + cw, y + ch - k);
    g.lineTo(x + cw - k, y + ch); g.lineTo(x + k, y + ch); g.lineTo(x, y + ch - k); g.lineTo(x, y + k); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(160,185,220,.28)'; g.lineWidth = 1;
    for (let f = y + 10; f < y + ch - 6; f += 9) { g.beginPath(); g.moveTo(x + 3, f); g.lineTo(x + cw - 3, f); g.stroke(); }
    g.strokeStyle = 'rgba(225,232,242,.85)'; g.lineWidth = 2.4;
    [0.33, 0.66].forEach(p => { g.beginPath(); g.moveTo(x + cw * p, y + 2); g.lineTo(x + cw * p, y + ch - 2); g.stroke(); });
  }
});
export const pcbTexture = (base, accent) => canvasTex(512, 512, (g) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = accent; g.lineWidth = 2.2; g.globalAlpha = 0.5;
  for (let i = 0; i < 80; i++) {
    let x = rnd() * 512, y = rnd() * 512; g.beginPath(); g.moveTo(x, y);
    for (let k = 0; k < 4; k++) { if (rnd() < 0.5) x += (rnd() - 0.5) * 180; else y += (rnd() - 0.5) * 180; g.lineTo(x, y); }
    g.stroke();
  }
  g.globalAlpha = 0.85; g.fillStyle = accent;
  for (let i = 0; i < 160; i++) { g.beginPath(); g.arc(rnd() * 512, rnd() * 512, 2.4, 0, 6.3); g.fill(); }
  g.globalAlpha = 0.55; g.fillStyle = '#ece7da';
  for (let i = 0; i < 34; i++) g.fillRect(rnd() * 470, rnd() * 500, 12 + rnd() * 34, 2);
});
export const markTexture = () => canvasTex(128, 64, (g) => {
  g.fillStyle = '#16191c'; g.fillRect(0, 0, 128, 64); g.fillStyle = '#9ba3ab';
  [14, 28, 42].forEach((y, i) => g.fillRect(14, y, 60 - i * 10, 4));
  g.beginPath(); g.arc(104, 14, 5, 0, 6.3); g.fill();
});

// ── Briques de base ────────────────────────────────────────────────────────
export const rbox = (w, h, d, r, mat) => new Mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2 - 0.01, h / 2 - 0.01, d / 2 - 0.01)), mat);
export const cyl = (rt, rb, h, mat, seg) => new Mesh(new THREE.CylinderGeometry(rt, rb, h, seg || 40), mat);
export const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
export const lathe = (pts, mat, seg) => new Mesh(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg || 56), Object.assign(mat.clone(), { side: THREE.DoubleSide }));
export const tubeAlong = (pts, r, mat, seg) => new Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new Vector3(...p))), seg || 40, r, 8, false), mat);
export const torus = (R, t, mat) => { const o = new Mesh(new THREE.TorusGeometry(R, t, 12, 56), mat); o.rotation.x = Math.PI / 2; return o; };

export function pins(mat, positions, r, h, alongZ) {
  const geo = new THREE.CylinderGeometry(r, r, h, 8); if (alongZ) geo.rotateX(Math.PI / 2);
  const im = new THREE.InstancedMesh(geo, mat, positions.length), mx = new THREE.Matrix4();
  positions.forEach((p, i) => { mx.makeTranslation(p[0], p[1], p[2]); im.setMatrixAt(i, mx); });
  return im;
}
// Connecteur D-sub (sortie vers +z)
export function dsub(M, n) {
  const g = new Group(), half = Math.ceil(n / 2);
  g.add(rbox(24, 10, 5, 1.2, M.alu));
  g.add(at(rbox(19, 6, 2.2, 0.6, M.black), 0, 0, 2.6));
  const ps = [];
  for (let i = 0; i < n; i++) { const row = i < half ? 0 : 1, col = row ? i - half : i; ps.push([-8 + col * 2.3 + (row ? 1.15 : 0), row ? -1.4 : 1.4, 3.9]); }
  g.add(pins(M.gold, ps, 0.4, 2.4, true));
  [-1, 1].forEach(sg => { const c = cyl(1.1, 1.1, 6, M.steel, 12); c.rotation.x = Math.PI / 2; c.position.set(sg * 11.4, 0, 0); g.add(c); });
  return g;
}
// Tige entre deux points
export function rod(a, b, r, mat) {
  const A = new Vector3(...a), B = new Vector3(...b), d = B.clone().sub(A), o = cyl(r, r, d.length(), mat, 8);
  o.position.copy(A.clone().add(B).multiplyScalar(0.5)); o.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()); return o;
}
export function chip(M, w, d, h, marked) {
  const g = new Group();
  g.add(at(rbox(w, h, d, 0.5, M.black), 0, h / 2, 0));
  if (marked !== false) {
    const p = new Mesh(new THREE.PlaneGeometry(w * 0.82, d * 0.7), new THREE.MeshStandardMaterial({ map: markTexture(), roughness: 0.6, metalness: 0.1 }));
    p.rotation.x = -Math.PI / 2; p.position.y = h + 0.05; g.add(p);
  }
  return g;
}
export function pcb(M, tint, accent, w, d) {
  const top = new THREE.MeshStandardMaterial({ map: pcbTexture(tint, accent), roughness: 0.55, metalness: 0.2 });
  const edge = new THREE.MeshStandardMaterial({ color: 0x1c2024, roughness: 0.7, metalness: 0.1 });
  const b = new Mesh(new RoundedBoxGeometry(w, 3, d, 2, 0.7), [edge, edge, top, edge, edge, edge]);
  return b;
}
export function screwRing(M, x, z, y) { const s = cyl(1.9, 1.9, 1.4, M.steel, 6); s.position.set(x, y, z); return s; }


// ══════════════ Ajouts pour les véhicules ══════════════
// Constructeur de familles : chaque famille = groupe de pièces { obj, a (assemblé), e (éclaté) } + objet d'ancrage du repère
export function makeBuilder() {
  const fam = {};
  const mk = k => (fam[k] = { group: new Group(), parts: [], anchorObj: null });
  const put = (k, obj, a, e) => { fam[k].group.add(obj); fam[k].parts.push({ obj, a, e }); obj.position.set(...e); return obj; };
  const anchorTo = (k, obj, off) => { const o = new THREE.Object3D(); o.position.set(...off); obj.add(o); fam[k].anchorObj = o; };
  return { fam, mk, put, anchorTo };
}

// Coque « fantôme » : volume translucide + arêtes, pour situer les équipements dans le véhicule
export const ghostMat = op => new THREE.MeshPhysicalMaterial({ color: 0x8fb4d6, transparent: true, opacity: op || 0.07, roughness: 0.15, metalness: 0, side: THREE.DoubleSide, depthWrite: false });
export function edgesOf(mesh, ang, op) {
  mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, ang || 20), new THREE.LineBasicMaterial({ color: 0x9fc0e0, transparent: true, opacity: op || 0.38 })));
  return mesh;
}
// Profil (x,y) extrudé sur la largeur (z), centré
export function ghostExtrude(profile, depth, op) {
  const sh = new THREE.Shape(profile.map(p => new THREE.Vector2(p[0], p[1])));
  const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: false }); g.translate(0, 0, -depth / 2);
  return edgesOf(new Mesh(g, ghostMat(op)), 20);
}

// Bloc à ailettes (dissipateur) : plaque + nervures le long de x
export function finBlock(w, h, d, n, mat, fh) {
  const g = new Group(); fh = fh || 6;
  g.add(at(rbox(w, h, d, Math.min(2.5, h / 3), mat), 0, 0, 0));
  for (let i = 0; i < n; i++) g.add(at(rbox(w - 6, fh, 1.8, 0.4, mat), 0, h / 2 + fh / 2 - 0.5, -d / 2 + 5 + i * ((d - 10) / Math.max(1, n - 1))));
  return g;
}

// Ventilateur à pales (axe y)
export function fanRotor(M, r, n) {
  const g = new Group();
  g.add(at(cyl(r * 0.22, r * 0.22, 5, M.black, 24), 0, 0, 0));
  for (let i = 0; i < n; i++) {
    const b = rbox(r * 0.8, 0.9, r * 0.3, 0.3, M.black), a = i / n * Math.PI * 2;
    const arm = new Group(); b.position.x = r * 0.55; b.rotation.x = 0.45; arm.add(b); arm.rotation.y = a; g.add(arm);
  }
  g.add(at(torus(r, 0.8, M.black), 0, 0, 0));
  return g;
}

// Roue de voiture : pneu, jante à rayons, disque et étrier de frein (axe z)
export function carWheel(M, R, w) {
  const g = new Group(), half = w / 2;
  const tire = lathe([[R * 0.62, -half], [R * 0.9, -half], [R, -half * 0.55], [R, half * 0.55], [R * 0.9, half], [R * 0.62, half]], M.rubber, 48);
  tire.rotation.x = Math.PI / 2; g.add(tire);
  const rim = lathe([[R * 0.64, -half * 0.8], [R * 0.7, -half * 0.9], [R * 0.7, half * 0.9], [R * 0.64, half * 0.8]], M.alu, 48); rim.rotation.x = Math.PI / 2; g.add(rim);
  for (let i = 0; i < 5; i++) {
    const s = new Group(), a = i / 5 * Math.PI * 2;
    s.add(at(rbox(R * 0.58, 4.2, 3.4, 0.8, M.alu), R * 0.34, 0, half * 0.55)); s.rotation.z = a; g.add(s);
  }
  g.add(at(cyl(R * 0.17, R * 0.17, 5, M.alu, 24), 0, 0, half * 0.55)); g.children[g.children.length - 1].rotation.x = Math.PI / 2;
  const disc = cyl(R * 0.5, R * 0.5, 3, M.aluDark, 40); disc.rotation.x = Math.PI / 2; disc.position.z = -half * 0.25; g.add(disc);
  const cal = rbox(R * 0.3, R * 0.42, 8, 1.2, new THREE.MeshStandardMaterial({ color: 0xc23b2d, metalness: 0.5, roughness: 0.4 })); cal.position.set(R * 0.42, 0, -half * 0.25); g.add(cal);
  return g;
}

// Hélice bipale (drone), axe y
export function propeller(M, L) {
  const g = new Group(), sh = new THREE.Shape();
  sh.moveTo(0, -5); sh.bezierCurveTo(L * 0.2, -11, L * 0.6, -13, L, -5); sh.bezierCurveTo(L * 1.03, -2, L * 1.03, 2, L, 4); sh.bezierCurveTo(L * 0.55, 9, L * 0.18, 8, 0, 5); sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 1.1, bevelEnabled: false });
  const pm = new THREE.MeshStandardMaterial({ color: 0x3a4048, roughness: 0.35, metalness: 0.3 });
  for (let i = 0; i < 2; i++) { const b = new Mesh(geo, pm); b.rotation.set(Math.PI / 2, 0, 0); const w = new Group(); b.rotation.y = 0; w.add(b); w.rotation.y = i * Math.PI; w.rotation.z = 0; b.rotation.x = Math.PI / 2 + 0.22; g.add(w); }
  g.add(at(cyl(5, 5, 4, M.alu, 28), 0, 1, 0));
  return g;
}
