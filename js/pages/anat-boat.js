import * as THREE from 'three';
import { Mesh, Group, Vector3, setSeed, materials, rbox, cyl, at, lathe, tubeAlong, torus, pins, dsub, rod, chip, pcb, screwRing, makeBuilder, ghostMat, ghostExtrude, finBlock, fanRotor } from './anat-kit.js';

// ═══════════════════════════════════════════════════════════════════════════
// Navire de service électrique-hybride : modèles 3D procéduraux
// (x = avant, y = haut, z = travers ; la coque descend sous y = 0).
// ═══════════════════════════════════════════════════════════════════════════

// Coque : sections transversales en U le long de l'axe, plus fine à l'étrave
const hullHalf = u => u < 0.45 ? 78 - 20 * Math.pow((0.45 - u) / 0.45, 2) : 78 * (1 - Math.pow((u - 0.45) / 0.55, 2.6));
const hullDepth = u => u < 0.55 ? 52 + 6 * Math.sin(Math.PI * u) : 58 - 40 * Math.pow((u - 0.55) / 0.45, 1.6);
const hullTop = u => 8 + 24 * Math.pow(u, 3.2);
const hullPoint = (u, s) => {
  const x = -280 + 560 * u, ph = Math.PI * s, w = hullHalf(u), d = hullDepth(u), t = hullTop(u);
  return new Vector3(x, t - (t + d) * Math.pow(Math.sin(ph), 0.92), -w * Math.cos(ph));
};
function hullMesh() {
  const N = 44, K = 18, pos = [], idx = [];
  for (let i = 0; i <= N; i++) for (let j = 0; j <= K; j++) { const p = hullPoint(i / N, j / K); pos.push(p.x, p.y, p.z); }
  for (let i = 0; i < N; i++) for (let j = 0; j < K; j++) { const a = i * (K + 1) + j, b = a + 1, c = a + K + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return new Mesh(g, ghostMat(0.13));
}
function hullLines() {
  const g = new Group(), m = new THREE.LineBasicMaterial({ color: 0x9fc0e0, transparent: true, opacity: 0.5 });
  const line = pts => new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), m);
  for (let u = 0.04; u <= 1.001; u += 0.08) { const p = []; for (let j = 0; j <= 24; j++) p.push(hullPoint(u, j / 24)); g.add(line(p)); }
  [0, 0.2, 0.4, 0.6, 0.8, 1].forEach(s => { const p = []; for (let i = 0; i <= 44; i++) p.push(hullPoint(i / 44, s)); g.add(line(p)); });
  return g;
}

// Hélice à quatre pales (axe x)
function shipProp(M, R) {
  const g = new Group(), sh = new THREE.Shape();
  sh.moveTo(0, 2); sh.bezierCurveTo(-8, R * 0.3, -10, R * 0.75, -2, R); sh.bezierCurveTo(6, R * 0.95, 11, R * 0.5, 3, 2); sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 1.8, bevelEnabled: false }), mat = new THREE.MeshStandardMaterial({ color: 0xb59a52, metalness: 1, roughness: 0.28 });
  for (let i = 0; i < 4; i++) { const b = new Mesh(geo, mat); b.rotation.set(0, 0.55, 0); const w = new Group(); w.add(b); w.rotation.x = i * Math.PI / 2; g.add(w); }
  const hub = lathe([[0.1, -9], [7, -7], [9, 0], [9, 8], [5, 13], [0.1, 15]], new THREE.MeshStandardMaterial({ color: 0xb59a52, metalness: 1, roughness: 0.3 }), 28); hub.rotation.z = -Math.PI / 2; g.add(hub);
  return g;
}

export function buildBoat() {
  setSeed(61);
  const M = materials(), { fam, mk, put, anchorTo } = makeBuilder();
  const cab = new THREE.MeshStandardMaterial({ color: 0x59636e, metalness: 0.8, roughness: 0.4 });
  const cabLight = new THREE.MeshStandardMaterial({ color: 0xd9dee3, metalness: 0.3, roughness: 0.5 });
  const lamp = c => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.9, roughness: 0.4 });
  const yellow = new THREE.MeshStandardMaterial({ color: 0xe6b422, roughness: 0.5, metalness: 0.2 });
  const sage = new THREE.MeshStandardMaterial({ color: 0x3f9a72, metalness: 0.35, roughness: 0.45 });

  // ── Décor : coque fantôme avec couples, pont, rouf, safran ──
  mk('frame');
  const hull = hullMesh(); put('frame', hull, [0, 0, 0], [0, 0, 0]);
  put('frame', hullLines(), [0, 0, 0], [0, 0, 0]);
  // pont : contour de la coque à la hauteur du plat-bord
  const outline = [], N2 = 40;
  for (let i = 0; i <= N2; i++) { const p = hullPoint(i / N2, 0); outline.push(new THREE.Vector2(p.x, p.z)); }
  for (let i = N2; i >= 0; i--) { const p = hullPoint(i / N2, 1); outline.push(new THREE.Vector2(p.x, p.z)); }
  const dg = new THREE.ExtrudeGeometry(new THREE.Shape(outline), { depth: 2.4, bevelEnabled: false });
  const deck = new Mesh(dg, ghostMat(0.2)); deck.rotation.x = Math.PI / 2; deck.position.y = 8;
  deck.add(new THREE.LineSegments(new THREE.EdgesGeometry(dg, 20), new THREE.LineBasicMaterial({ color: 0xbcd6ec, transparent: true, opacity: 0.55 })));
  put('frame', deck, [0, 0, 0], [0, 0, 0]);
  put('frame', ghostExtrude([[20, 8], [20, 62], [44, 92], [150, 92], [176, 62], [176, 8]], 112, 0.12), [0, 0, 0], [0, 0, 0]);
  put('frame', at(rbox(8, 70, 34, 2, M.aluDark), -262, -34, 0), [0, 0, 0], [0, 0, 0]);
  [-1, 1].forEach(s => put('frame', at(rbox(300, 1.6, 1.6, 0.4, M.alu), -40, 24, s * 64), [0, 0, 0], [0, 0, 0]));

  // ── Batteries de propulsion : bâti, six modules, barres de liaison ──
  mk('batt');
  const bt = new Group();
  bt.add(rbox(132, 6, 66, 2, M.aluDark));
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
    const m = new Group(); m.add(at(rbox(38, 30, 26, 3, sage), 0, 18, 0)); [-10, 10].forEach(x => m.add(at(cyl(3, 3, 3, M.copper, 12), x, 34.5, 0)));
    m.add(at(rbox(30, 0.6, 18, 0.2, M.black), 0, 33.4, 0)); bt.add(at(m, -42 + i * 42, 0, -15 + j * 31));
  }
  [-15, 16].forEach(z => bt.add(at(rbox(124, 2.4, 4, 0.6, M.copper), 0, 35.6, z)));
  [-64, 64].forEach(x => bt.add(at(rbox(4, 40, 66, 1, M.alu), x, 18, 0)));
  bt.add(at(dsub(M, 15), 0, 8, 35));
  put('batt', bt, [60, -30, 0], [64, -118, 0]); anchorTo('batt', bt, [50, 30, 34]);

  // ── Tableau électrique principal ──
  mk('pdu');
  const sw = new Group();
  sw.add(rbox(56, 94, 36, 3, cab));
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    sw.add(at(rbox(9, 8, 5, 1, M.black), -17 + c * 11.4, 22 - r * 14, 19)); sw.add(at(rbox(2, 5, 4, 0.5, M.alu), -17 + c * 11.4, 24 - r * 14, 22));
  }
  [-14, 14].forEach(x => { const m = cyl(7, 7, 2, M.white, 28); m.rotation.x = Math.PI / 2; m.position.set(x, 36, 19); sw.add(m); sw.add(at(rbox(0.8, 6, 0.6, 0.2, M.black), x, 37, 20.4)); });
  [-18, -6, 6, 18].forEach((x, i) => { const l = cyl(1.8, 1.8, 2, lamp([0x3fd07a, 0xe6b422, 0xe6402c, 0x3fd07a][i]), 14); l.rotation.x = Math.PI / 2; l.position.set(x, -34, 19); sw.add(l); });
  sw.add(at(rbox(4, 20, 3, 1, M.alu), 24, 0, 20));
  sw.add(at(rbox(60, 4, 40, 1.5, M.aluDark), 0, -48, 0));
  put('pdu', sw, [-20, 54, -36], [-64, 100, -112]); anchorTo('pdu', sw, [22, 30, 20]);

  // ── Automate et supervision ──
  mk('plc');
  const pl = new Group();
  pl.add(rbox(46, 74, 30, 3, cabLight));
  pl.add(at(rbox(32, 22, 2, 1, M.black), 0, 20, 16)); pl.add(at(rbox(28, 18, 0.6, 0.4, new THREE.MeshStandardMaterial({ color: 0x1d4468, emissive: 0x1d7fc8, emissiveIntensity: 1 })), 0, 20, 17.2));
  for (let r = 0; r < 4; r++) pl.add(at(rbox(36, 5, 3, 0.6, [0x2f6aa5, 0xc23b2d, 0x3a4652, 0xe6b422][r] && new THREE.MeshStandardMaterial({ color: [0x2f6aa5, 0xc23b2d, 0x3a4652, 0xe6b422][r], roughness: 0.5 })), 0, -2 - r * 8, 16.5));
  [-12, 0, 12].forEach((x, i) => { const l = cyl(1.8, 1.8, 2, lamp([0x3fd07a, 0xe6b422, 0x3fd07a][i]), 14); l.rotation.x = Math.PI / 2; l.position.set(x, -36, 16.5); pl.add(l); });
  pl.add(at(dsub(M, 9), 0, 38, 15)); pl.children[pl.children.length - 1].scale.set(0.8, 0.8, 0.8);
  pl.add(at(rbox(52, 4, 34, 1.5, M.aluDark), 0, -39, 0));
  put('plc', pl, [120, 44, -34], [154, 128, -104]); anchorTo('plc', pl, [16, 22, 17]);

  // ── Variateur de fréquence ──
  mk('drive');
  const dr = new Group();
  dr.add(rbox(48, 74, 32, 3, cab));
  for (let i = 0; i < 9; i++) dr.add(at(rbox(36, 1.6, 2, 0.4, M.aluDark), 0, -4 + i * 4, 17));
  [-10, 10].forEach(y => { const f = fanRotor(M, 9, 7); f.rotation.x = Math.PI / 2; f.position.set(0, y * 2 + 22, 17); dr.add(f); });
  [-12, 0, 12].forEach(x => dr.add(at(cyl(3, 3, 8, M.copper, 12), x, 38, 8)));
  dr.add(at(rbox(40, 4, 8, 1, M.black), 0, -26, 17));
  dr.add(at(rbox(54, 4, 36, 1.5, M.aluDark), 0, -39, 0));
  put('drive', dr, [-110, 34, 38], [-158, 112, 108]); anchorTo('drive', dr, [18, 26, 18]);

  // ── Moteur de propulsion, arbre et hélice ──
  mk('motor');
  const mo = new Group();
  const prof = [[0, -46], [26, -46], [30, -42]]; for (let i = 0; i < 12; i++) { prof.push([30, -38 + i * 6.6]); prof.push([33, -35 + i * 6.6]); } prof.push([30, 42], [26, 46], [0, 46]);
  const hs = lathe(prof, M.alu, 48); hs.rotation.z = -Math.PI / 2; mo.add(hs);
  mo.add(at(rbox(38, 14, 22, 2, M.aluDark), 0, 38, 0)); [-8, 0, 8].forEach(z => mo.add(at(cyl(2.2, 2.2, 8, M.copper, 12), 0, 46, z)));
  [-30, 30].forEach(x => mo.add(at(rbox(18, 10, 64, 2, M.aluDark), x, -30, 0)));
  const shaft = cyl(5, 5, 130, M.steel, 24); shaft.rotation.z = Math.PI / 2; shaft.position.x = -112; mo.add(shaft);
  const cp = cyl(10, 10, 6, M.steel, 28); cp.rotation.z = Math.PI / 2; cp.position.x = -50; mo.add(cp);
  const prop = shipProp(M, 38); prop.position.x = -184; mo.add(prop);
  put('motor', mo, [-150, -18, 0], [-236, -34, 0]); anchorTo('motor', mo, [0, 30, 34]);

  // ── Vannes et circuits : collecteur à trois vannes à volant ──
  mk('vanne');
  const vg = new Group();
  const pm = new THREE.MeshStandardMaterial({ color: 0x4a6a8a, metalness: 0.8, roughness: 0.4 });
  const pipe = cyl(6, 6, 130, pm, 24); pipe.rotation.x = Math.PI / 2; vg.add(pipe);
  [-42, 0, 42].forEach(z => {
    const v = new Group();
    v.add(at(cyl(10, 10, 20, M.alu, 28), 0, 0, 0)); v.add(at(cyl(5, 5, 14, M.aluDark, 20), 0, 17, 0));
    v.add(at(cyl(1.6, 1.6, 22, M.steel, 10), 0, 30, 0)); const hw = torus(11, 1.6, new THREE.MeshStandardMaterial({ color: 0xc23b2d, roughness: 0.5 })); hw.position.y = 42; v.add(hw);
    for (let k = 0; k < 4; k++) { const sp = rbox(20, 1.4, 1.4, 0.3, new THREE.MeshStandardMaterial({ color: 0xc23b2d })); sp.position.y = 42; sp.rotation.y = k * Math.PI / 4; v.add(sp); }
    [-1, 1].forEach(s => { const f = cyl(10, 10, 3, M.steel, 24); f.rotation.x = Math.PI / 2; f.position.set(0, 0, s * 12); v.add(f); });
    v.position.z = z; vg.add(v);
  });
  [-1, 1].forEach(s => { const f = cyl(10, 10, 3, M.steel, 24); f.rotation.x = Math.PI / 2; f.position.z = s * 66; vg.add(f); });
  vg.add(tubeAlong([[0, 0, 0], [20, -8, 20], [44, -18, 40], [70, -20, 40]], 4, pm, 24));
  put('vanne', vg, [0, -14, 40], [8, -66, 116]); anchorTo('vanne', vg, [0, 42, 0]);

  // ── Radar, antennes satellite et VHF sur mât ──
  mk('com');
  const mt = new Group();
  mt.add(at(cyl(2.6, 3.4, 84, M.alu, 16), 0, 42, 0));
  mt.add(at(cyl(7, 7, 8, M.aluDark, 24), 0, 66, 0));
  const bar = new Group(); bar.add(rbox(96, 4, 9, 1.5, M.white)); [-48, 48].forEach(x => bar.add(at(rbox(3, 7, 11, 1, M.white), x, 0, 0))); bar.position.y = 74; mt.add(bar);
  mt.add(at(lathe([[18, 0], [20, 3], [17, 14], [9, 21], [0.1, 23]], M.white, 40), 0, 28, 0)); mt.children[mt.children.length - 1].position.set(0, 20, -22); mt.children[mt.children.length - 1].scale.set(0.9, 0.9, 0.9);
  [[0, 40, 22], [0, 40, -22]].forEach((p, i) => { const w = rod([p[0], 20, p[2] + 0], [p[0], 90 + i * 6, p[2]], 0.9, M.black); mt.add(w); });
  put('com', mt, [100, 92, 0], [110, 168, 0]); anchorTo('com', mt, [0, 74, 0]);

  // ── Navigation : compas à dôme et centrale inertielle ──
  mk('nav');
  const nv = new Group();
  nv.add(at(cyl(14, 17, 18, new THREE.MeshStandardMaterial({ color: 0xb59a52, metalness: 0.9, roughness: 0.3 }), 32), 0, 9, 0));
  nv.add(at(torus(15, 1.6, M.gold), 0, 19, 0));
  const dome = new Mesh(new THREE.SphereGeometry(13, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), M.glass); dome.position.y = 19; nv.add(dome);
  nv.add(at(cyl(9, 9, 1.2, M.white, 32), 0, 20, 0)); nv.add(at(rbox(1.2, 0.6, 12, 0.2, M.black), 0, 21, 0));
  const im = new Group(); im.add(rbox(26, 12, 26, 3, new THREE.MeshStandardMaterial({ color: 0xb69a52, metalness: 0.8, roughness: 0.38 }))); im.add(at(dsub(M, 9), 0, 0, 14)); im.position.set(36, 6, 0); nv.add(im);
  put('nav', nv, [140, 94, 14], [186, 160, 50]); anchorTo('nav', nv, [0, 24, 0]);

  // ── Sondeur : transducteurs sous la coque ──
  mk('sonar');
  const sn = new Group();
  sn.add(at(rbox(40, 5, 40, 2, M.aluDark), 0, 0, 0));
  [[-13, -13], [13, -13], [13, 13], [-13, 13]].forEach(q => sn.add(screwRing(M, q[0], q[1], 2.9)));
  sn.add(at(cyl(14, 14, 20, M.alu, 36), 0, -12, 0));
  sn.add(at(new Mesh(new THREE.SphereGeometry(14, 32, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x2a3036, roughness: 0.4, metalness: 0.2 })), 0, -22, 0));
  const ed = new Group(); ed.add(at(cyl(7, 7, 14, M.steel, 24), 0, -7, 0)); ed.add(at(torus(8, 1.4, M.alu), 0, 0, 0)); ed.add(at(cyl(5, 5, 2, M.black, 24), 0, -14.6, 0)); ed.position.set(34, 0, 0); sn.add(ed);
  sn.add(at(dsub(M, 9), 0, 6, 21));
  put('sonar', sn, [200, -46, 0], [244, -128, 44]); anchorTo('sonar', sn, [0, -14, 14]);

  // ── Connecteurs sous-marins et câbles ──
  mk('conn');
  const cn = new Group();
  const wet = () => {
    const g = new Group(), barrel = lathe([[0.1, 0], [7.4, 0], [8, 2], [8, 22], [6.4, 24], [6.4, 30], [4, 32], [0.1, 32]], new THREE.MeshStandardMaterial({ color: 0xb8c0c8, metalness: 0.9, roughness: 0.3 }), 32);
    barrel.rotation.z = -Math.PI / 2; g.add(barrel);
    g.add(at(torus(8.4, 1.4, M.rubber), 10, 0, 0)); g.children[g.children.length - 1].rotation.y = Math.PI / 2;
    g.add(at(torus(8.4, 1.4, M.rubber), 16, 0, 0)); g.children[g.children.length - 1].rotation.y = Math.PI / 2;
    const bt2 = lathe([[5, 0], [6, 10], [3.6, 26], [3, 34]], M.rubber, 20); bt2.rotation.z = Math.PI / 2; bt2.position.x = 0; g.add(bt2);
    const pp = []; for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; pp.push([33, Math.cos(a) * 3.4, Math.sin(a) * 3.4]); } pp.push([33, 0, 0]);
    const pm2 = pins(M.gold, pp, 0.7, 5); pm2.rotation.z = -Math.PI / 2; g.add(pm2);
    return g;
  };
  const w1 = wet(); w1.position.set(-30, 0, 0); cn.add(w1);
  const w2 = wet(); w2.rotation.y = Math.PI; w2.position.set(30, 0, 0); cn.add(w2);
  cn.add(tubeAlong([[-60, 0, 0], [-90, -10, 12], [-120, 8, 20]], 3.4, M.rubber, 20)); cn.add(tubeAlong([[60, 0, 0], [92, -8, -14], [120, 6, -22]], 3.4, M.rubber, 20));
  const jb = new Group(); jb.add(rbox(44, 26, 30, 4, yellow)); [-10, 10].forEach(x => { const p = cyl(5, 5, 8, M.alu, 20); p.rotation.x = Math.PI / 2; p.position.set(x, 0, 18); jb.add(p); }); jb.position.set(0, -34, 0); cn.add(jb);
  put('conn', cn, [-60, -38, -40], [-70, -138, -72]); anchorTo('conn', cn, [0, 8, 0]);

  // ── Refroidissement : échangeur à plaques à l'eau de mer et pompe ──
  mk('therm');
  const ex = new Group();
  for (let i = 0; i < 16; i++) ex.add(at(rbox(40, 58, 1.4, 0.3, i % 2 ? M.steel : M.alu), 0, 0, -16 + i * 2.1));
  [-1, 1].forEach(s => ex.add(at(rbox(46, 64, 5, 1.5, M.aluDark), 0, 0, s * 21)));
  [[-18, -26], [18, -26], [18, 26], [-18, 26]].forEach(q => { const r2 = cyl(1.4, 1.4, 48, M.steel, 10); r2.rotation.x = Math.PI / 2; r2.position.set(q[0], q[1], 0); ex.add(r2); });
  [[-14, 34], [14, 34]].forEach(q => { const pi = cyl(4.4, 4.4, 14, M.steel, 20); pi.position.set(q[0], q[1] + 14, -14); ex.add(pi); });
  const pump = new Group(); pump.add(at(cyl(14, 14, 16, new THREE.MeshStandardMaterial({ color: 0x2c5f8f, metalness: 0.7, roughness: 0.4 }), 32), 0, 0, 0)); const mt2 = cyl(8, 8, 26, M.aluDark, 24); mt2.rotation.z = Math.PI / 2; mt2.position.x = 22; pump.add(mt2); pump.position.set(-52, -22, 0); ex.add(pump);
  put('therm', ex, [-60, -8, 62], [-110, -86, 128]); anchorTo('therm', ex, [0, 20, 22]);

  // ── Robot sous-marin et bras manipulateur ──
  mk('rov');
  const rv = new Group();
  [-18, 18].forEach(z => rv.add(at(rbox(80, 6, 6, 1.5, yellow), 0, -6, z)));
  [-36, 36].forEach(x => { rv.add(at(rbox(6, 6, 42, 1.5, yellow), x, -6, 0)); rv.add(at(rbox(6, 26, 6, 1.5, yellow), x, 7, -18)); rv.add(at(rbox(6, 26, 6, 1.5, yellow), x, 7, 18)); });
  rv.add(at(rbox(76, 12, 38, 4, new THREE.MeshStandardMaterial({ color: 0xf26a1b, roughness: 0.6 })), 0, 24, 0));
  [[-26, 0, -22], [26, 0, -22], [-26, 0, 22], [26, 0, 22]].forEach(q => { const th = new Group(); const b = cyl(7, 7, 14, M.aluDark, 24); b.rotation.x = Math.PI / 2; th.add(b); th.add(at(torus(8, 1, M.black), 0, 0, 7)); th.children[th.children.length - 1].rotation.x = 0; th.position.set(q[0], 0, q[2]); rv.add(th); });
  const cam = cyl(7, 7, 12, M.black, 24); cam.rotation.z = Math.PI / 2; cam.position.set(44, 6, 0); rv.add(cam); rv.add(at(cyl(5.2, 5.2, 1.4, M.glass, 24), 50.4, 6, 0)); rv.children[rv.children.length - 1].rotation.z = Math.PI / 2;
  const arm = new Group();
  arm.add(at(cyl(6, 6, 10, M.aluDark, 24), 0, 0, 0));
  arm.add(rod([0, 0, 0], [26, 18, 0], 3.4, M.alu)); arm.add(rod([26, 18, 0], [50, -6, 0], 3, M.alu));
  [[0, 0, 0], [26, 18, 0], [50, -6, 0]].forEach(p => arm.add(at(sphereJoint(M), p[0], p[1], p[2])));
  [-1, 1].forEach(s => arm.add(rod([50, -6, 0], [64, -16, s * 6], 1.6, M.steel)));
  arm.position.set(36, -6, 0); rv.add(arm);
  put('rov', rv, [-230, 26, 0], [-292, 124, 0]); anchorTo('rov', rv, [0, 30, 0]);

  return { fam, M };
}
function sphereJoint(M) { return new Mesh(new THREE.SphereGeometry(5, 20, 14), M.aluDark); }
