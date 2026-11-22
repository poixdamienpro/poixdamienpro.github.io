import * as THREE from 'three';
import { Mesh, Group, Vector3, setSeed, materials, rbox, cyl, at, lathe, tubeAlong, torus, pins, dsub, rod, chip, pcb, screwRing, makeBuilder, ghostMat, edgesOf, ghostExtrude, finBlock, fanRotor, carWheel } from './anat-kit.js';

// ═══════════════════════════════════════════════════════════════════════════
// Avion de ligne bimoteur : modèles 3D procéduraux (x = avant, y = haut, z = envergure).
// ═══════════════════════════════════════════════════════════════════════════
export function buildPlane() {
  setSeed(33);
  const M = materials(), { fam, mk, put, anchorTo } = makeBuilder();
  const orange = new THREE.MeshStandardMaterial({ color: 0xf26a1b, roughness: 0.45, metalness: 0.1 });
  const lru = new THREE.MeshStandardMaterial({ color: 0x59636e, metalness: 0.85, roughness: 0.36 });
  const axisX = g => { g.rotation.z = -Math.PI / 2; return g; };      // un groupe construit selon y part vers +x

  // ── Décor : fuselage fantôme avec couples, ailes, empennage, moteurs, trains ──
  mk('frame');
  const skin = lathe([[8, -312], [22, -272], [40, -190], [46, -120], [46, 200], [42, 262], [26, 312], [7, 346], [0.1, 352]], ghostMat(0.07), 64);
  put('frame', axisX(skin), [0, 0, 0], [0, 0, 0]);
  const ribs = new Group();
  for (let x = -250; x <= 300; x += 36) {
    const r = x > 200 ? 46 - (x - 200) * 0.34 : x < -120 ? 46 - (-120 - x) * 0.2 : 46;
    const t = new Mesh(new THREE.TorusGeometry(r, 0.8, 8, 56), M.aluDark); t.rotation.y = Math.PI / 2; t.position.x = x; ribs.add(t);
  }
  [0.3, 1.1, 1.9, 2.7, 3.5, 4.3, 5.1, 5.9].forEach(a => { const s = rod([-250, Math.sin(a) * 44, Math.cos(a) * 44], [300, Math.sin(a) * 40, Math.cos(a) * 40], 0.5, M.aluDark); ribs.add(s); });
  put('frame', ribs, [0, 0, 0], [0, 0, 0]);
  put('frame', at(rbox(540, 3, 62, 1, M.aluDark), 20, -14, 0), [0, 0, 0], [0, 0, 0]);
  put('frame', at(rbox(20, 12, 54, 2, M.glass), 296, 16, 0), [0, 0, 0], [0, 0, 0]);
  [1, -1].forEach(sg => {
    const sh = new THREE.Shape([new THREE.Vector2(64, 36), new THREE.Vector2(-64, 340), new THREE.Vector2(-104, 340), new THREE.Vector2(-156, 36)]);
    const g = new THREE.ExtrudeGeometry(sh, { depth: 7, bevelEnabled: false }); g.translate(0, 0, -3.5);
    const w = edgesOf(new Mesh(g, ghostMat(0.14)), 20, 0.45); w.rotation.x = sg * Math.PI / 2; w.position.y = -26;
    put('frame', w, [0, 0, 0], [0, 0, 0]);
    const st = new THREE.Shape([new THREE.Vector2(-252, 22), new THREE.Vector2(-306, 138), new THREE.Vector2(-334, 138), new THREE.Vector2(-342, 22)]);
    const g2 = new THREE.ExtrudeGeometry(st, { depth: 5, bevelEnabled: false }); g2.translate(0, 0, -2.5);
    const hs = edgesOf(new Mesh(g2, ghostMat(0.14)), 20, 0.45); hs.rotation.x = sg * Math.PI / 2; hs.position.y = 22;
    put('frame', hs, [0, 0, 0], [0, 0, 0]);
    // moteur
    const eng = new Group();
    eng.add(lathe([[22, 62], [27, 54], [29, 10], [25, -48], [14, -76], [11, -76], [13, -50], [20, -8], [22, 40]], M.alu, 56));
    const fn = fanRotor(M, 22, 22); fn.position.y = 50; eng.add(fn);
    eng.add(lathe([[0.1, 64], [4, 58], [8, 50], [8, 48], [0.1, 48]], M.white, 28));
    eng.add(lathe([[8, -70], [5, -92], [0.1, -100], [2, -90], [9, -70]], M.nozzle, 28));
    const nac = axisX(eng); nac.position.set(46, -58, sg * 138);
    put('frame', nac, [0, 0, 0], [0, 0, 0]);
    put('frame', at(rbox(40, 24, 8, 2, M.aluDark), 40, -40, sg * 138), [0, 0, 0], [0, 0, 0]);
  });
  const fin = ghostExtrude([[-236, 40], [-306, 156], [-334, 156], [-340, 40]], 6, 0.14); put('frame', fin, [0, 0, 0], [0, 0, 0]);
  [[250, 0], [-20, 74], [-20, -74]].forEach(g => {
    const leg = new Group(); leg.add(at(cyl(3.4, 3.4, 52, M.steel, 14), 0, -22, 0)); leg.add(at(cyl(2, 2, 36, M.alu, 12), 0, -26, 0));
    [-1, 1].forEach(s => { const wh = carWheel(M, 17, 12); wh.position.set(0, -72, s * 11); leg.add(wh); });
    leg.position.set(g[0], -40, g[1]); put('frame', leg, [0, 0, 0], [0, 0, 0]);
  });

  // ── Avionique : baie de calculateurs ──
  mk('calc');
  const rk = new Group();
  rk.add(rbox(66, 36, 58, 3, M.aluDark));
  for (let i = 0; i < 4; i++) {
    const u = new Group(); u.add(rbox(8, 28, 12, 1.4, lru)); u.add(at(dsub(M, 15), 5, 0, 0)); u.children[1].rotation.y = Math.PI / 2; u.children[1].scale.set(0.55, 0.55, 0.55);
    u.add(at(rbox(1.2, 6, 8, 0.4, M.aluDark), 5, 10, 0));
    rk.add(at(u, 36, 0, -21 + i * 14));
  }
  [-30, 30].forEach(z => rk.add(at(rbox(60, 3, 3, 0.6, M.alu), 0, 19, z)));
  put('calc', rk, [232, -24, 0], [240, -132, 44]); anchorTo('calc', rk, [38, 6, 22]);

  // ── Navigation inertielle ──
  mk('nav');
  const nv = new Group();
  nv.add(rbox(42, 26, 42, 4, new THREE.MeshStandardMaterial({ color: 0xb69a52, metalness: 0.8, roughness: 0.38 })));
  const gy = cyl(10, 10, 6, M.steel, 28); gy.position.y = 16; nv.add(gy); nv.add(at(torus(11, 1.2, M.black), 0, 19, 0));
  nv.add(at(dsub(M, 15), 0, -2, 23)); nv.add(at(rbox(54, 4, 54, 1.4, M.aluDark), 0, -15, 0));
  [[-23, -23], [23, -23], [23, 23], [-23, 23]].forEach(q => nv.add(screwRing(M, q[0] * 1.1, q[1] * 1.1, -12.6)));
  put('nav', nv, [190, -22, 0], [178, -196, -34]); anchorTo('nav', nv, [20, 14, 20]);

  // ── Sondes : tubes de Pitot chauffés et girouette d'incidence ──
  mk('capt');
  [1, -1].forEach(sg => {
    const p = new Group();
    const tube = lathe([[0.1, 0], [2.2, 4], [2.4, 40], [3.8, 44], [3.8, 62], [3, 64]], M.steel, 20); tube.rotation.z = -Math.PI / 2; tube.position.x = -2; p.add(tube);
    p.add(at(rbox(14, 8, 8, 1.5, M.aluDark), -6, 0, 0));
    const vane = rbox(14, 8, 1.2, 0.4, M.alu); vane.position.set(-22, 12, 0); p.add(vane);
    put('capt', p, [286, 4, sg * 41], [312, 22, sg * 120]);
    if (sg === 1) anchorTo('capt', p, [30, 0, 0]);
  });

  // ── Communication : radôme SATCOM et antenne lame ──
  mk('com');
  const dome = new Group();
  dome.add(lathe([[34, 0], [36, 2], [34, 14], [26, 22], [12, 26], [0.1, 27]], M.white, 48));
  dome.add(at(rbox(80, 3, 80, 1.5, M.aluDark), 0, -1.5, 0));
  [[-34, -34], [34, -34], [34, 34], [-34, 34]].forEach(q => dome.add(screwRing(M, q[0], q[1], 0.4)));
  const dish = lathe([[0.1, 0], [8, 1.4], [14, 5.2]].concat([[14, 5], [8, 0.6], [0.1, -0.8]]), M.alu, 32); dish.position.y = 9; dish.rotation.x = -0.5; dome.add(dish);
  put('com', dome, [40, 46, 0], [40, 160, 0]); anchorTo('com', dome, [20, 18, 14]);
  const bl = new Group(); bl.add(rbox(50, 4, 40, 1.5, M.aluDark)); const fin2 = rbox(26, 28, 3, 0.8, M.white); fin2.position.set(2, 16, 0); fin2.rotation.z = -0.25; bl.add(fin2);
  put('com', bl, [150, 46, 0], [160, 140, 36]);

  // ── Distribution électrique ──
  mk('pdu');
  const pd = new Group();
  pd.add(rbox(48, 28, 42, 3, new THREE.MeshStandardMaterial({ color: 0x2f3a45, metalness: 0.7, roughness: 0.45 })));
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) pd.add(at(rbox(10, 12, 12, 1.4, new THREE.MeshStandardMaterial({ color: 0x1f6aa5, roughness: 0.5 })), -12 + i * 12, 20, -9 + j * 18));
  pd.add(at(dsub(M, 15), 0, -4, 24)); pd.add(at(rbox(24, 1, 16, 0.4, M.alu), 0, 14.6, 0));
  put('pdu', pd, [120, -22, 0], [126, -134, 62]); anchorTo('pdu', pd, [20, 10, 22]);

  // ── Batterie de bord ──
  mk('batt');
  const bt = new Group();
  bt.add(rbox(48, 34, 30, 3, new THREE.MeshStandardMaterial({ color: 0x3a4652, metalness: 0.6, roughness: 0.45 })));
  bt.add(at(rbox(10, 4, 22, 1.5, M.black), 0, 19, 0)); const hnd = torus(8, 1.4, M.steel); hnd.rotation.set(0, 0, 0); hnd.position.y = 22; bt.add(hnd);
  [-12, 12].forEach(x => { bt.add(at(cyl(2.6, 2.6, 5, M.copper, 14), x, 19, -9)); bt.add(at(cyl(2.6, 2.6, 5, M.steel, 14), x, 19, 9)); });
  bt.add(at(rbox(40, 12, 0.6, 0.2, M.white), 0, 0, 15.4));
  put('batt', bt, [90, -26, -20], [58, -194, -62]); anchorTo('batt', bt, [24, 4, 16]);

  // ── Contrôle thermique : échangeur du système de conditionnement d'air ──
  mk('therm');
  const ex = new Group();
  ex.add(finBlock(60, 22, 44, 12, M.alu, 5)); ex.add(at(rbox(66, 6, 50, 1.5, M.aluDark), 0, -14, 0));
  const duct = tubeAlong([[30, 4, 0], [48, 8, 0], [62, 18, 10], [64, 30, 24]], 5, new THREE.MeshStandardMaterial({ color: 0xd0d6dc, roughness: 0.5, metalness: 0.4 }), 30); ex.add(duct);
  const tb = cyl(10, 10, 16, M.steel, 28); tb.rotation.z = Math.PI / 2; tb.position.set(-40, 4, 0); ex.add(tb); ex.add(at(torus(10.6, 1.4, M.black), -33, 4, 0)); ex.children[ex.children.length - 1].rotation.y = Math.PI / 2;
  put('therm', ex, [-10, -26, 0], [-26, -134, -70]); anchorTo('therm', ex, [10, 14, 20]);

  // ── Vannes carburant (aile) ──
  mk('vanne');
  const vg = new Group();
  const pipe = cyl(4, 4, 150, M.steel, 20); pipe.rotation.x = Math.PI / 2; vg.add(pipe);
  [-40, 36].forEach(z => {
    const v = new Group(); v.add(at(cyl(9, 9, 16, M.alu, 28), 0, 0, 0)); v.add(at(rbox(18, 16, 14, 2.5, M.aluDark), 0, 14, 0)); v.add(at(cyl(4, 4, 8, M.copper, 16), 0, 24, 0));
    const fl = torus(8, 1.8, M.steel); fl.rotation.set(0, 0, 0); v.add(fl);
    v.position.z = z; vg.add(v);
    [-1, 1].forEach(s => { const f = cyl(7, 7, 2.6, M.steel, 20); f.rotation.x = Math.PI / 2; f.position.set(0, 0, z + s * 10); vg.add(f); });
  });
  put('vanne', vg, [-20, -22, 160], [-38, -92, 238]); anchorTo('vanne', vg, [0, 20, -40]);

  // ── Actionneurs de gouvernes ──
  mk('act');
  const act = () => {
    const g = new Group();
    g.add(at(cyl(7, 7, 52, M.aluDark, 28), 0, 0, 0)); g.add(at(cyl(2.8, 2.8, 36, M.steel, 16), 0, 40, 0));
    g.add(at(rbox(12, 8, 12, 2, M.alu), 0, -28, 0)); g.add(at(rbox(12, 8, 12, 2, M.alu), 0, 60, 0));
    g.add(at(rbox(9, 10, 10, 1.6, M.black), 10, -8, 0)); g.add(at(torus(7.4, 1.2, M.copper), 0, 12, 0)); g.children[g.children.length - 1].rotation.x = Math.PI / 2;
    return g;
  };
  const a1 = act(); a1.rotation.x = Math.PI / 2; put('act', a1, [-112, -22, 256], [-150, -100, 318]); anchorTo('act', a1, [10, 8, 0]);
  const a2 = act(); put('act', a2, [-300, 70, 0], [-346, 100, 0]);

  // ── Moteur-générateur (démarreur-générateur) ──
  mk('motor');
  const sg = new Group();
  const prof = [[0, -22], [20, -22]]; for (let i = 0; i < 9; i++) { prof.push([20, -16 + i * 4]); prof.push([23, -14 + i * 4]); } prof.push([20, 22], [0, 22]);
  sg.add(lathe(prof, M.copper, 40));
  sg.add(at(cyl(26, 26, 5, M.aluDark, 40), 0, -24, 0)); sg.add(at(cyl(6, 6, 14, M.steel, 20), 0, -30, 0)); sg.add(at(dsub(M, 9), 0, 4, 26));
  for (let i = 0; i < 6; i++) { const b = cyl(1.6, 1.6, 2.2, M.steel, 6), a = i / 6 * Math.PI * 2; b.position.set(Math.cos(a) * 24, -26, Math.sin(a) * 24); sg.add(b); }
  put('motor', sg, [44, -92, 138], [26, -196, 168]); anchorTo('motor', sg, [18, 6, 18]);

  // ── Enregistreur de vol (mémoires) ──
  mk('fdr');
  const fd = new Group();
  fd.add(rbox(50, 24, 28, 5, orange)); fd.add(at(rbox(40, 5, 0.6, 0.2, M.white), 0, 5, 14.2)); fd.add(at(rbox(40, 5, 0.6, 0.2, M.white), 0, -5, 14.2));
  const bc = cyl(3.4, 3.4, 22, M.black, 18); bc.rotation.z = Math.PI / 2; bc.position.set(-38, 0, 0); fd.add(bc);
  fd.add(at(dsub(M, 15), 0, 0, -16)); fd.children[fd.children.length - 1].rotation.y = Math.PI;
  [-18, 18].forEach(x => { fd.add(at(rbox(6, 28, 6, 1, M.aluDark), x, 0, 0)); });
  put('fdr', fd, [-256, 8, 0], [-346, 22, 74]); anchorTo('fdr', fd, [20, 8, 14]);

  // ── Câblage : tresse sous plafond et connecteurs circulaires ──
  mk('harn');
  const hg = new Group();
  hg.add(tubeAlong([[300, 36, 18], [200, 38, 22], [100, 40, 18], [0, 40, 24], [-100, 38, 18], [-200, 36, 22], [-262, 30, 16]], 4.2, M.rubber, 120));
  for (let x = -240; x <= 280; x += 40) { const t = torus(5.6, 0.9, M.aluDark); t.rotation.y = Math.PI / 2; t.position.set(x, 38, 20 + (x % 80 === 0 ? 2 : 0)); hg.add(t); }
  [260, 20, -180].forEach(x => {
    const c = new Group(); const b = cyl(8, 8, 12, M.alu, 28); b.rotation.z = Math.PI / 2; c.add(b); const rg = torus(8.6, 1.4, M.steel); rg.rotation.y = Math.PI / 2; rg.position.x = 4; c.add(rg);
    c.add(at(cyl(6, 6, 6, M.black, 24), 8, 0, 0)); c.children[2].rotation.z = Math.PI / 2; c.position.set(x, 38, 20); hg.add(c);
  });
  [[200, 140], [-60, -140]].forEach(b => hg.add(tubeAlong([[b[0], 38, 22], [b[0] + 6, 20, 60], [b[0] + 8, 0, b[1] * 0.5], [b[0] + 10, -12, b[1]]], 2.4, M.rubber, 30)));
  put('harn', hg, [0, 0, 0], [0, 40, 40]); anchorTo('harn', hg, [100, 40, 18]);

  return { fam, M };
}
