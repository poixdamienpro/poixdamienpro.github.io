import * as THREE from 'three';
import { Mesh, Group, Vector3, setSeed, materials, canvasTex, rbox, cyl, at, lathe, tubeAlong, torus, pins, dsub, rod, chip, pcb, screwRing, makeBuilder, finBlock, fanRotor, propeller } from './anat-kit.js';

// ═══════════════════════════════════════════════════════════════════════════
// Drone quadricoptère : modèles 3D procéduraux (x = avant, y = haut, z = côté).
// ═══════════════════════════════════════════════════════════════════════════
export function buildDrone() {
  setSeed(47);
  const M = materials(), { fam, mk, put, anchorTo } = makeBuilder();
  const carbonTex = canvasTex(128, 128, (g) => {
    g.fillStyle = '#2a3037'; g.fillRect(0, 0, 128, 128);
    for (let i = -128; i < 256; i += 8) { g.fillStyle = (i / 8) % 2 ? '#3b434c' : '#2f363e'; g.save(); g.translate(i, 0); g.rotate(0.785); g.fillRect(0, -40, 4, 260); g.restore(); }
    for (let i = -128; i < 256; i += 8) { g.fillStyle = 'rgba(120,132,146,.35)'; g.save(); g.translate(i, 0); g.rotate(-0.785); g.fillRect(0, -40, 2, 260); g.restore(); }
  });
  carbonTex.wrapS = carbonTex.wrapT = THREE.RepeatWrapping; carbonTex.repeat.set(3, 3);
  const carbon = new THREE.MeshStandardMaterial({ map: carbonTex, metalness: 0.35, roughness: 0.4 });
  const anod = new THREE.MeshStandardMaterial({ color: 0xc23b2d, metalness: 0.85, roughness: 0.32 });
  const yellow = new THREE.MeshStandardMaterial({ color: 0xe6b422, roughness: 0.5, metalness: 0.1 });
  const quads = [[1, 1], [1, -1], [-1, 1], [-1, -1]];

  // ── Décor : plaques et bras en fibre de carbone, entretoises, patins ──
  mk('frame');
  const plate = (y) => {
    const sh = new THREE.Shape([[-58, -36], [58, -36], [74, -16], [74, 16], [58, 36], [-58, 36], [-74, 16], [-74, -16]].map(p => new THREE.Vector2(p[0], p[1])));
    const g = new THREE.ExtrudeGeometry(sh, { depth: 3, bevelEnabled: false }); g.translate(0, 0, -1.5);
    const m = new Mesh(g, carbon); m.rotation.x = Math.PI / 2; m.position.y = y; return m;
  };
  put('frame', plate(0), [0, 0, 0], [0, -6, 0]);
  put('frame', plate(66), [0, 0, 0], [0, 176, 0]);
  quads.forEach(q => {
    const arm = new Group(); arm.add(rbox(150, 8, 14, 1.5, carbon)); arm.add(at(rbox(150, 2, 18, 1, M.aluDark), 0, -5, 0));
    arm.position.set(q[0] * 54, 1, q[1] * 54); arm.rotation.y = -Math.atan2(q[1], q[0]);
    put('frame', arm, [0, 0, 0], [0, 0, 0]);
    [[q[0] * 46, q[1] * 26]].forEach(p => put('frame', at(cyl(3.4, 3.4, 50, M.alu, 16), 0, 0, 0), [p[0], 30, p[1]], [p[0], 100, p[1]]));
  });
  [-1, 1].forEach(s => {
    const sk = new Group();
    sk.add(tubeAlong([[-86, -44, 0], [-60, -48, 0], [60, -48, 0], [86, -44, 0], [96, -30, 0]], 2.6, carbon, 40));
    [-48, 48].forEach(x => sk.add(at(rbox(7, 40, 7, 1.2, carbon), x, -24, 0)));
    put('frame', sk, [0, 0, s * 44], [0, -40, s * 78]);
  });

  // ── Moteurs brushless et hélices (quatre) ──
  mk('motor');
  quads.forEach((q, i) => {
    const m = new Group();
    m.add(at(rbox(34, 5, 34, 2, M.aluDark), 0, 0, 0));
    const st = [[0, 0], [11, 0]]; for (let k = 0; k < 12; k++) { st.push([11, 2 + k * 0.9]); st.push([13, 2.4 + k * 0.9]); } st.push([11, 14], [0, 14]);
    m.add(at(lathe(st, M.copper, 36), 0, 2, 0));
    const bell = lathe([[0.1, 17], [15.5, 17], [16, 15], [16, 2], [15, 0], [14, 0], [14.6, 2], [14.6, 14.6], [0.1, 15.5]], anod, 48); bell.position.y = 6; m.add(bell);
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2, v = rbox(3, 7, 2.4, 0.6, M.black); v.position.set(Math.cos(a) * 16.1, 14, Math.sin(a) * 16.1); v.rotation.y = -a; m.add(v); }
    m.add(at(cyl(2.2, 2.2, 24, M.steel, 14), 0, 18, 0));
    const pr = propeller(M, 72); pr.position.y = 28; pr.rotation.y = i * 0.9; m.add(pr);
    [[-13, -13], [13, -13], [13, 13], [-13, 13]].forEach(p => m.add(screwRing(M, p[0], p[1], 2.9)));
    put('motor', m, [q[0] * 96, 12, q[1] * 96], [q[0] * 134, 70, q[1] * 134]);
    if (i === 0) anchorTo('motor', m, [14, 14, 14]);
  });

  // ── Variateurs (ESC) ──
  mk('esc');
  quads.forEach((q, i) => {
    const e = new Group();
    e.add(pcb(M, '#3a1c1c', '#e8a070', 46, 24));
    for (let k = 0; k < 6; k++) e.add(at(chip(M, 6.4, 6, 2.6), -16 + k * 6.4, 1.5, k % 2 ? 5 : -5));
    [-14, 14].forEach(x => e.add(at(cyl(4.4, 4.4, 9, M.black, 20), x, 6, 0)));
    [-14, 14].forEach(x => e.add(at(cyl(4.5, 4.5, 1, M.alu, 20), x, 10.6, 0)));
    [-20, 0, 20].forEach(x => e.add(at(rbox(5, 1.4, 5, 0.4, M.copper), x, 1.8, 10)));
    e.rotation.y = -Math.atan2(q[1], q[0]);
    put('esc', e, [q[0] * 60, 10, q[1] * 60], [q[0] * 92, 112, q[1] * 92]);
    if (i === 0) anchorTo('esc', e, [0, 6, 10]);
  });

  // ── Batterie LiPo ──
  mk('batt');
  const bt = new Group();
  bt.add(rbox(88, 26, 44, 4, new THREE.MeshStandardMaterial({ color: 0x1d4f8c, roughness: 0.55, metalness: 0.1 })));
  bt.add(at(rbox(60, 0.6, 30, 0.2, M.white), 0, 13.4, 0));
  [-26, 26].forEach(x => bt.add(at(rbox(4, 28, 46, 1, M.black), x, 0, 0)));
  const xt = rbox(18, 10, 14, 1.5, yellow); xt.position.set(52, 0, 8); bt.add(xt);
  [-3, 3].forEach(z => bt.add(at(cyl(1.4, 1.4, 6, M.gold, 10), 62, 0, 8 + z))); bt.children[bt.children.length - 1].rotation.z = Math.PI / 2; bt.children[bt.children.length - 2].rotation.z = Math.PI / 2;
  bt.add(tubeAlong([[44, 0, -2], [52, 2, -10], [58, 4, -14]], 1.2, new THREE.MeshStandardMaterial({ color: 0xc23b2d }), 12));
  bt.add(at(rbox(10, 5, 14, 1, M.white), 52, -6, -14));
  put('batt', bt, [0, -26, 0], [0, -128, 0]); anchorTo('batt', bt, [30, 10, 22]);

  // ── Calculateur de vol ──
  mk('fc');
  const fc = new Group();
  fc.add(pcb(M, '#1b2a3d', '#7ab0e8', 40, 40));
  fc.add(at(chip(M, 11, 11, 2.4), -2, 1.5, 4)); fc.add(at(chip(M, 5, 5, 1.8), 10, 1.5, -10)); fc.add(at(chip(M, 7, 5, 1.8), -12, 1.5, -10));
  fc.add(at(rbox(9, 3, 7, 0.8, M.alu), 0, 3, 19)); fc.add(at(rbox(12, 5, 4, 0.8, M.white), -12, 3.5, -18)); fc.add(at(rbox(12, 5, 4, 0.8, M.white), 8, 3.5, -18));
  for (let k = 0; k < 6; k++) fc.add(at(rbox(3, 2, 3, 0.5, M.tan), -14 + k * 5.6, 2.6, 12));
  [[-15, -15], [15, -15], [15, 15], [-15, 15]].forEach(p => { fc.add(at(cyl(2.6, 2.6, 4, M.rubber, 14), p[0], 0, p[1])); });
  put('fc', fc, [0, 26, 0], [0, 86, 0]); anchorTo('fc', fc, [16, 3, 16]);

  // ── Calculateur embarqué d'intelligence artificielle ──
  mk('ai');
  const ai = new Group();
  ai.add(pcb(M, '#0f2f3a', '#5fc4d6', 76, 54));
  const sink = finBlock(40, 8, 40, 10, new THREE.MeshStandardMaterial({ color: 0x20262c, metalness: 0.8, roughness: 0.4 }), 9); sink.position.set(-8, 6, 0); ai.add(sink);
  const fn = fanRotor(M, 13, 7); fn.position.set(-8, 17, 0); ai.add(fn); ai.add(at(torus(15, 1.4, M.black), -8, 17, 0));
  ai.add(at(rbox(18, 13, 20, 1.5, M.alu), 28, 7, -12)); ai.add(at(rbox(14, 9, 13, 1.2, M.aluDark), 30, 6, 10));
  for (let k = 0; k < 10; k++) ai.add(at(rbox(3, 2, 3, 0.5, M.tan), -32 + k * 5, 2.6, 24));
  ai.add(at(chip(M, 12, 12, 2.4), 22, 1.5, 22));
  put('ai', ai, [0, 44, 0], [0, 150, 0]); anchorTo('ai', ai, [-8, 17, 0]);

  // ── Navigation : antenne GNSS sur mât et centrale inertielle ──
  mk('imu');
  const gn = new Group();
  gn.add(at(cyl(1.7, 1.7, 44, M.alu, 14), 0, 22, 0));
  gn.add(at(cyl(15, 15, 3, M.aluDark, 36), 0, 45, 0)); gn.add(at(cyl(13, 13, 6, M.white, 36), 0, 49, 0)); gn.add(at(rbox(14, 1, 14, 0.4, M.tan), 0, 52.4, 0));
  const imu = new Group(); imu.add(rbox(22, 8, 22, 2, M.black)); [[-9, -9], [9, -9], [9, 9], [-9, 9]].forEach(p => imu.add(at(cyl(3, 3, 6, M.rubber, 14), p[0], -6, p[1]))); imu.add(at(rbox(8, 1.6, 8, 0.4, M.gold), 0, 4.4, 0));
  gn.add(at(imu, 0, 6, 0));
  put('imu', gn, [-66, 10, 0], [-110, 80, 0]); anchorTo('imu', gn, [0, 50, 0]);

  // ── Radio : récepteur, émetteur vidéo et antennes ──
  mk('rf');
  const rf = new Group();
  rf.add(pcb(M, '#3a2a14', '#e8c070', 38, 26));
  rf.add(at(rbox(18, 5, 16, 1, M.alu), -4, 4, 0)); rf.add(at(chip(M, 8, 8, 2), 10, 1.5, 6)); rf.add(at(rbox(5, 3, 5, 0.6, M.gold), 15, 3, -8));
  [-1, 1].forEach(s => { rf.add(rod([18, 3, s * 8], [40, 3 + 6, s * 24], 0.9, M.black)); rf.add(at(cyl(1.6, 1.6, 10, M.white, 12), 40 + (s === 1 ? 2 : 0), 12, s * 24)); rf.children[rf.children.length - 1].rotation.x = 0; });
  put('rf', rf, [-60, 22, 36], [-120, 100, 96]); anchorTo('rf', rf, [40, 10, 22]);

  // ── Caméra à nacelle stabilisée trois axes ──
  mk('cam');
  const gb = new Group();
  gb.add(at(rbox(40, 5, 36, 1.5, M.aluDark), 0, 20, 0));
  [-14, 14].forEach(z => gb.add(at(cyl(5, 5, 6, M.rubber, 16), 0, 25, z)));
  const yoke = torus(24, 2.2, anod); yoke.rotation.set(0, 0, 0); yoke.rotation.y = Math.PI / 2; yoke.position.y = 0; gb.add(yoke);
  [-1, 1].forEach(s => { const mt = cyl(7.6, 7.6, 8, M.aluDark, 24); mt.rotation.x = Math.PI / 2; mt.position.set(0, 0, s * 24); gb.add(mt); gb.add(at(cyl(5, 5, 2, anod, 20), 0, 0, s * 28.6)); gb.children[gb.children.length - 1].rotation.x = Math.PI / 2; });
  const cam = new Group(); cam.add(rbox(32, 24, 28, 4, M.black));
  const ln = cyl(10.5, 10.5, 14, M.aluDark, 32); ln.rotation.z = Math.PI / 2; ln.position.x = 22; cam.add(ln);
  const gl = cyl(8.6, 8.6, 1.6, M.glass, 32); gl.rotation.z = Math.PI / 2; gl.position.x = 29.6; cam.add(gl);
  cam.add(at(torus(10.8, 1, M.gold), 26, 0, 0)); cam.children[cam.children.length - 1].rotation.y = Math.PI / 2;
  cam.add(at(rbox(1, 6, 10, 0.3, M.alu), -16, 4, 0));
  gb.add(cam);
  put('cam', gb, [92, -16, 0], [156, -64, 0]); anchorTo('cam', gb, [26, 4, 0]);

  // ── Capteurs d'évitement d'obstacles ──
  mk('sens');
  [-1, 1].forEach(s => {
    const sn = new Group();
    sn.add(pcb(M, '#1c3b2a', '#7fd3a8', 18, 38));
    [-9, 9].forEach(z => { sn.add(at(cyl(7.2, 7.2, 8, M.alu, 28), 0, 4, z)); sn.add(at(cyl(5.4, 5.4, 0.8, M.black, 28), 0, 8.2, z)); });
    sn.add(at(rbox(8, 4, 8, 0.8, M.black), -5, 3, 0));
    sn.rotation.z = -Math.PI / 2; sn.position.y = 0; const w = new Group(); w.add(sn); w.rotation.y = s * 0.0;
    put('sens', w, [108, 8, s * 28], [176, 38, s * 78]);
    if (s === 1) anchorTo('sens', w, [10, 0, 9]);
  });

  // ── Carte de distribution d'énergie ──
  mk('pdu');
  const pd = new Group();
  pd.add(pcb(M, '#3a1414', '#e89070', 62, 48));
  [-22, 22].forEach(x => [-14, 14].forEach(z => pd.add(at(rbox(14, 0.8, 12, 0.3, M.copper), x, 1.9, z))));
  [-14, 14].forEach(x => pd.add(at(cyl(5.4, 5.4, 10, M.black, 22), x, 6, 0)));
  pd.add(at(rbox(12, 6, 10, 1, M.black), 0, 4, 18)); pd.add(at(rbox(10, 8, 8, 1, yellow), -30, 5, 0));
  pd.add(tubeAlong([[-34, 3, 0], [-52, 1, -3], [-66, -1, 0]], 1.8, new THREE.MeshStandardMaterial({ color: 0xc23b2d }), 12));
  put('pdu', pd, [0, 10, 0], [0, 34, 0]); anchorTo('pdu', pd, [22, 2, 14]);

  // ── Câblage : fils de phase de chaque moteur, vers les variateurs ──
  mk('harn');
  quads.forEach((q, i) => {
    const w = new Group();
    const cols = [0xc23b2d, 0x1d1f22, 0xe6b422];
    cols.forEach((c, k) => w.add(tubeAlong([[0, 0, (k - 1) * 3], [q[0] * 26, 8, q[1] * 26 + (k - 1) * 3], [q[0] * 52, 4, q[1] * 52], [q[0] * 70, 0, q[1] * 70]], 1.5, new THREE.MeshStandardMaterial({ color: c, roughness: 0.55 }), 24)));
    [[0, 0, 0], [q[0] * 70, 0, q[1] * 70]].forEach(p => w.add(at(rbox(7, 7, 7, 1.2, M.black), p[0], p[1], p[2])));
    put('harn', w, [q[0] * 20, 6, q[1] * 20], [q[0] * 70, 56, q[1] * 70]);
    if (i === 0) anchorTo('harn', w, [q[0] * 36, 6, q[1] * 36]);
  });

  return { fam, M };
}
