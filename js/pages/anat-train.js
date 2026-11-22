import * as THREE from 'three';
import { Mesh, Group, Vector3, setSeed, materials, rbox, cyl, at, lathe, tubeAlong, torus, pins, dsub, rod, chip, pcb, screwRing, makeBuilder, ghostMat, edgesOf, ghostExtrude, finBlock, fanRotor } from './anat-kit.js';

// ═══════════════════════════════════════════════════════════════════════════
// Train électrique (motrice) : modèles 3D procéduraux (x = avant, y = haut, z = largeur).
// ═══════════════════════════════════════════════════════════════════════════
function trainWheel(M, R) {   // roue ferroviaire à boudin, axe z
  const g = new Group();
  const w = lathe([[R * 0.22, -7], [R, -7], [R, 5], [R + 4, 6], [R + 4, 9], [R, 10], [R * 0.22, 10]], M.steel, 48); w.rotation.x = Math.PI / 2; g.add(w);
  const web = cyl(R * 0.7, R * 0.7, 3, M.aluDark, 40); web.rotation.x = Math.PI / 2; web.position.z = -3; g.add(web);
  const disc = cyl(R * 0.62, R * 0.62, 2.6, M.alu, 40); disc.rotation.x = Math.PI / 2; disc.position.z = -9; g.add(disc);
  return g;
}

export function buildTrain() {
  setSeed(87);
  const M = materials(), { fam, mk, put, anchorTo } = makeBuilder();
  const cab = new THREE.MeshStandardMaterial({ color: 0x59636e, metalness: 0.85, roughness: 0.38 });
  const light = new THREE.MeshStandardMaterial({ color: 0xd9dee3, metalness: 0.3, roughness: 0.5 });
  const HV = new THREE.MeshStandardMaterial({ color: 0xe8742a, roughness: 0.5 });
  const carbon = new THREE.MeshStandardMaterial({ color: 0x20262c, metalness: 0.4, roughness: 0.5 });

  // ── Décor : caisse fantôme, châssis, deux bogies à essieux et roues, attelages ──
  mk('frame');
  put('frame', ghostExtrude([[-262, 52], [-262, 176], [186, 176], [244, 152], [264, 96], [264, 52]], 108, 0.07), [0, 0, 0], [0, 0, 0]);
  [-44, 44].forEach(z => put('frame', rbox(520, 8, 8, 1.4, M.aluDark), [0, 48, z], [0, 48, z]));
  [-200, -80, 40, 160, 240].forEach(x => put('frame', rbox(8, 8, 100, 1.4, M.aluDark), [x, 48, 0], [x, 48, 0]));
  // fenêtres
  for (let i = 0; i < 6; i++) [-1, 1].forEach(s => put('frame', rbox(38, 22, 1.4, 0.6, M.glass), [-210 + i * 52, 128, s * 54.8], [-210 + i * 52, 128, s * 54.8]));
  [-150, 150].forEach(bx => {
    const bg = new Group();
    [-42, 42].forEach(z => bg.add(at(rbox(130, 12, 10, 2, cab), 0, 28, z)));
    [-40, 40].forEach(x => bg.add(at(rbox(10, 12, 92, 2, cab), x, 28, 0)));
    [-40, 40].forEach(x => { const ax = cyl(5, 5, 106, M.steel, 20); ax.rotation.x = Math.PI / 2; ax.position.set(x, 0, 0); bg.add(ax); [-46, 46].forEach(z => { const w = trainWheel(M, 40); w.position.set(x, 0, z); if (z < 0) w.rotation.y = Math.PI; bg.add(w); }); });
    [-30, 30].forEach(x => [-42, 42].forEach(z => bg.add(at(cyl(6, 6, 18, M.steel, 12), x, 16, z))));
    put('frame', bg, [bx, 44, 0], [bx * 1.06, 24, 0]);
  });
  [-1, 1].forEach(s => put('frame', at(rbox(22, 14, 22, 3, M.aluDark), s * 270, 56, 0), [0, 0, 0], [0, 0, 0]));

  // ── Pantographe et captage du courant ──
  mk('panto');
  const pt = new Group();
  [[-26, -26], [26, -26], [26, 26], [-26, 26]].forEach(q => pt.add(at(cyl(5, 5, 14, new THREE.MeshStandardMaterial({ color: 0xd9a54a, roughness: 0.5 }), 20), q[0], 7, q[1])));
  pt.add(at(rbox(66, 4, 66, 1.5, M.aluDark), 0, 15, 0));
  pt.add(rod([-18, 17, 0], [14, 58, 0], 2.6, M.alu)); pt.add(rod([18, 17, 0], [-14, 58, 0], 2.6, M.alu));
  pt.add(rod([14, 58, 0], [0, 96, 0], 2.2, M.alu)); pt.add(rod([-14, 58, 0], [0, 96, 0], 2.2, M.alu));
  pt.add(at(rbox(18, 3, 96, 1, M.aluDark), 0, 98, 0)); [-30, 30].forEach(z => pt.add(at(rbox(14, 3, 30, 0.6, carbon), 0, 101, z)));
  pt.add(at(rbox(6, 3, 100, 0.8, M.alu), -9, 96, 0)); pt.add(at(torus(4, 1, M.copper), 0, 58, 0));
  put('panto', pt, [-110, 178, 0], [-110, 296, 0]); anchorTo('panto', pt, [0, 98, 30]);

  // ── Convertisseur de traction ──
  mk('conv');
  const cv = new Group(); cv.add(finBlock(120, 34, 82, 12, cab, 8));
  [-30, 0, 30].forEach(x => cv.add(at(cyl(4, 4, 8, M.copper, 12), x, 22, -20)));
  cv.add(at(dsub(M, 15), -40, 0, 43)); cv.add(at(dsub(M, 15), 20, 0, 43)); [[-56, -36], [56, -36], [56, 36], [-56, 36]].forEach(q => cv.add(screwRing(M, q[0], q[1], 17.6)));
  put('conv', cv, [40, 38, 0], [40, -64, 0]); anchorTo('conv', cv, [30, 10, 42]);

  // ── Moteurs de traction (un par bogie) ──
  mk('motor');
  [-150, 150].forEach((bx, i) => {
    const m = new Group(); const prof = [[0, -30], [24, -30], [28, -26]]; for (let k = 0; k < 9; k++) { prof.push([28, -22 + k * 5]); prof.push([31, -20 + k * 5]); } prof.push([28, 24], [24, 28], [0, 28]);
    const hs = lathe(prof, M.alu, 40); hs.rotation.x = Math.PI / 2; m.add(hs); m.add(at(rbox(30, 34, 22, 4, cab), 0, 0, -44)); m.add(at(rbox(14, 8, 12, 2, M.black), 0, 32, 0)); [-6, 0, 6].forEach(z => m.add(at(cyl(1.8, 1.8, 6, M.copper, 10), 0, 38, z)));
    put('motor', m, [bx + 24, 40, 0], [bx * 1.4 + 24, -4, 0]); if (i === 1) anchorTo('motor', m, [0, 24, 30]);
  });

  // ── Batteries embarquées ──
  mk('batt');
  const bt = new Group(); bt.add(rbox(78, 30, 58, 3, cab));
  for (let i = 0; i < 4; i++) bt.add(at(rbox(14, 22, 44, 2, new THREE.MeshStandardMaterial({ color: 0x3f9a72, metalness: 0.35, roughness: 0.45 })), -26 + i * 17.4, 0, 0));
  [-34, 34].forEach(x => bt.add(at(rbox(4, 4, 62, 1, M.black), x, 12, 0))); bt.add(at(dsub(M, 15), 0, 0, 30));
  put('batt', bt, [-60, 36, 40], [-60, -66, 114]); anchorTo('batt', bt, [20, 8, 30]);

  // ── Alimentation auxiliaire (DC/DC) en toiture ──
  mk('dcdc');
  const dc = new Group(); dc.add(rbox(60, 22, 44, 3, light)); for (let i = -3; i <= 3; i++) dc.add(at(rbox(48, 3, 1.8, 0.4, M.alu), 0, 12, i * 5.6)); dc.add(at(dsub(M, 9), 0, 0, 24)); dc.add(at(cyl(4.6, 4.6, 8, HV, 20), -22, 13, 14));
  put('dcdc', dc, [120, 188, -22], [150, 296, -56]); anchorTo('dcdc', dc, [20, 10, 22]);

  // ── Armoire de distribution ──
  mk('pdu');
  const pd = new Group(); pd.add(rbox(40, 74, 30, 3, cab));
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) pd.add(at(rbox(8, 7, 4, 1, M.black), -11 + c * 11, 22 - r * 13, 16));
  [-10, 10].forEach(x => { const m = cyl(6, 6, 2, M.white, 24); m.rotation.x = Math.PI / 2; m.position.set(x, 30, 16); pd.add(m); }); pd.add(at(rbox(4, 18, 3, 1, M.alu), 16, 0, 17)); pd.add(at(rbox(44, 4, 34, 1.5, M.aluDark), 0, -38, 0));
  put('pdu', pd, [-205, 110, -34], [-254, 200, -120]); anchorTo('pdu', pd, [14, 20, 17]);

  // ── Calculateur de train : pupitre et écran ──
  mk('tcms');
  const tc = new Group(); tc.add(rbox(58, 22, 44, 4, cab)); tc.add(at(rbox(30, 22, 3, 1, M.black), 0, 24, 14)); tc.add(at(rbox(26, 18, 0.6, 0.4, new THREE.MeshStandardMaterial({ color: 0x1d4468, emissive: 0x1d7fc8, emissiveIntensity: 1 })), 0, 24, 15.6)); tc.children[tc.children.length - 1].rotation.x = -0.2;
  for (let i = 0; i < 4; i++) tc.add(at(rbox(8, 2, 6, 0.6, new THREE.MeshStandardMaterial({ color: [0xc23b2d, 0x3fd07a, 0xe6b422, 0x2f6aa5][i], roughness: 0.5 })), -18 + i * 12, 12, -8));
  tc.add(at(dsub(M, 15), 0, -2, 24));
  put('tcms', tc, [232, 104, 0], [276, 226, 34]); anchorTo('tcms', tc, [0, 24, 14]);

  // ── Communication et signalisation : antenne requin et antenne GSM-R ──
  mk('com');
  const cm = new Group(); cm.add(at(rbox(44, 4, 30, 1.5, M.aluDark), 0, 0, 0));
  const fin = new THREE.Shape([new THREE.Vector2(-18, 0), new THREE.Vector2(18, 0), new THREE.Vector2(10, 14), new THREE.Vector2(-8, 18)]);
  const fg = new THREE.ExtrudeGeometry(fin, { depth: 8, bevelEnabled: false }); fg.translate(0, 0, -4); const fm = new Mesh(fg, M.white); fm.position.y = 2; cm.add(fm);
  cm.add(at(lathe([[10, 0], [11, 3], [8, 9], [0.1, 12]], M.white, 28), 20, 2, 4)); cm.add(at(cyl(1.2, 1.2, 34, M.black, 8), -16, 20, 8));
  put('com', cm, [-195, 178, 26], [-215, 300, 66]); anchorTo('com', cm, [0, 12, 0]);

  // ── Capteurs d'essieu : vitesse et vibrations ──
  mk('sens');
  const sn = new Group(); sn.add(at(cyl(8, 8, 14, M.alu, 24), 0, 0, 0)); sn.add(at(torus(8.6, 1.2, M.black), 0, 6, 0)); sn.add(at(rbox(18, 14, 18, 2.5, new THREE.MeshStandardMaterial({ color: 0x2c5f8f, metalness: 0.7, roughness: 0.4 })), 0, 16, 0));
  sn.add(tubeAlong([[0, 22, 0], [-8, 34, 10], [-26, 36, 26]], 1.6, M.rubber, 20)); sn.add(at(dsub(M, 9), -26, 36, 28)); sn.children[sn.children.length - 1].scale.set(0.7, 0.7, 0.7);
  put('sens', sn, [150, 28, 52], [214, -40, 120]); anchorTo('sens', sn, [0, 18, 0]);

  // ── Actionneurs de freinage et de portes ──
  mk('act');
  const ba = new Group(); ba.add(at(cyl(10, 10, 40, M.aluDark, 28), 0, 0, 0)); ba.add(at(cyl(3, 3, 34, M.steel, 16), 0, 34, 0)); ba.add(at(rbox(12, 8, 12, 2, M.alu), 0, 54, 0));
  const vb = rbox(16, 14, 14, 2, M.alu); vb.position.set(14, -6, 0); ba.add(vb); ba.add(at(cyl(3, 3, 12, M.copper, 12), 14, 6, 0)); ba.add(at(torus(10.6, 1.2, M.copper), 0, 12, 0));
  ba.rotation.z = Math.PI / 2;
  put('act', ba, [-150, 22, 44], [-216, -46, 124]); anchorTo('act', ba, [0, 6, 12]);

  // ── Climatisation : groupe de toiture ──
  mk('therm');
  const hv = new Group(); hv.add(rbox(112, 26, 82, 5, light));
  [-22, 22].forEach(x => { hv.add(at(cyl(20, 20, 2, M.black, 40), x, 14, 0)); const f = fanRotor(M, 18, 7); f.position.set(x, 12, 0); hv.add(f); hv.add(at(torus(20, 1.4, M.aluDark), x, 14.4, 0)); });
  for (let i = 0; i < 6; i++) hv.add(at(rbox(1.6, 18, 78, 0.4, M.aluDark), -48 + i * 5.4, 0, 0)); hv.add(at(rbox(10, 6, 60, 1, M.aluDark), 52, 16, 0));
  put('therm', hv, [40, 190, 0], [50, 292, 0]); anchorTo('therm', hv, [22, 14, 22]);

  // ── Câblage : gaine de puissance sous la caisse et jumper d'extrémité ──
  mk('harn');
  const hz = new Group(); hz.add(tubeAlong([[-250, 0, 0], [-120, -2, 3], [0, 2, -2], [120, 0, 3], [250, -2, 0]], 5, M.rubber, 120));
  for (let x = -230; x <= 230; x += 46) { const t = torus(7, 1, M.aluDark); t.rotation.y = Math.PI / 2; t.position.set(x, 0, 0); hz.add(t); }
  [-230, 230].forEach(x => { const c = new Group(); const b = cyl(8, 8, 14, M.alu, 24); b.rotation.z = Math.PI / 2; c.add(b); c.add(at(torus(8.6, 1.4, M.steel), 7, 0, 0)); c.children[c.children.length - 1].rotation.y = Math.PI / 2; c.position.set(x, 0, 0); hz.add(c); });
  hz.add(tubeAlong([[262, 2, 0], [278, -14, 12], [282, -40, 20], [264, -60, 26]], 4, HV, 30));
  put('harn', hz, [0, 24, -40], [0, -92, -104]); anchorTo('harn', hz, [60, 0, 0]);

  return { fam, M };
}
