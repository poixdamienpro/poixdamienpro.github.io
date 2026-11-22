import * as THREE from 'three';
import { Mesh, Group, Vector3, setSeed, materials, rbox, cyl, at, lathe, tubeAlong, torus, pins, dsub, rod, chip, pcb, screwRing, makeBuilder, ghostMat, edgesOf, finBlock, fanRotor } from './anat-kit.js';

// ═══════════════════════════════════════════════════════════════════════════
// Lanceur spatial à deux étages : modèles 3D procéduraux (y = axe du lanceur).
// ═══════════════════════════════════════════════════════════════════════════
export function buildRocket() {
  setSeed(73);
  const M = materials(), { fam, mk, put, anchorTo } = makeBuilder();
  const dark = new THREE.MeshStandardMaterial({ color: 0x59636e, metalness: 0.85, roughness: 0.38 });
  const orange = new THREE.MeshStandardMaterial({ color: 0xe8742a, roughness: 0.55 });
  const tile = new THREE.MeshStandardMaterial({ color: 0x3a3f45, roughness: 0.8, metalness: 0.1 });
  const ghostCyl = (r, h, y, op) => { const g = new THREE.CylinderGeometry(r, r, h, 56, 1, true); const m = edgesOf(new Mesh(g, ghostMat(op || 0.08)), 20, 0.3); m.position.y = y; return m; };

  // ── Décor : réservoirs fantômes, coiffe, propulseurs d'appoint, tuyère et couples ──
  mk('frame');
  put('frame', ghostCyl(34, 190, 120), [0, 0, 0], [0, 0, 0]);              // étage principal
  put('frame', ghostCyl(30, 84, 262), [0, 0, 0], [0, 40, 0]);              // étage supérieur
  const fair = lathe([[30, 0], [30, 36], [27, 70], [19, 100], [8, 120], [0.1, 126]], ghostMat(0.16), 56); fair.position.y = 304;
  put('frame', fair, [0, 0, 0], [0, 96, 0]);
  [[304, 30], [340, 27], [372, 19], [398, 8]].forEach(r => put('frame', at(torus(r[1], 0.8, M.aluDark), 0, r[0], 0), [0, 0, 0], [0, r[0] + 96 - 304, 0]));
  [-1, 1].forEach(s => {
    const b = new Group(); b.add(ghostCyl(15, 150, 75)); b.add(at(lathe([[15, 0], [12, 14], [6, 26], [0.1, 32]], ghostMat(0.1), 32), 0, 150, 0));
    b.add(at(lathe([[8, 0], [14, -16], [18, -28]], M.nozzle, 28), 0, 0, 0));
    put('frame', b, [s * 56, 0, 0], [s * 120, -10, 0]);
  });
  const noz = lathe([[6, 0], [5, -6], [12, -26], [26, -52], [30, -62], [29.4, -62], [25.4, -52], [11.4, -26], [4.4, -6], [5.6, 0]], M.nozzle, 56); noz.position.y = 20;
  put('frame', noz, [0, 0, 0], [0, -34, 0]);
  [0, 70, 190, 232, 300].forEach((y, i) => put('frame', at(torus(34.4, 0.9, M.aluDark), 0, y, 0), [0, 0, 0], [0, y + (y > 220 ? 40 : 0) + (y > 290 ? 56 : 0), 0]));

  // ── Batteries de bord ──
  mk('batt');
  const bt = new Group(); bt.add(rbox(44, 28, 32, 3, new THREE.MeshStandardMaterial({ color: 0x3f9a72, metalness: 0.35, roughness: 0.45 })));
  [-12, 12].forEach(x => bt.add(at(cyl(3, 3, 4, M.copper, 12), x, 16, 0))); bt.add(at(rbox(34, 0.6, 20, 0.2, M.black), 0, 14.2, 0)); bt.add(at(rbox(48, 3, 36, 1, M.aluDark), 0, -15, 0));
  put('batt', bt, [26, 236, 12], [96, 252, 46]); anchorTo('batt', bt, [18, 16, 14]);

  // ── Distribution d'énergie ──
  mk('pdu');
  const pd = new Group(); pd.add(rbox(48, 24, 36, 3, dark)); for (let i = 0; i < 3; i++) pd.add(at(rbox(10, 10, 10, 1.2, new THREE.MeshStandardMaterial({ color: 0x1f6aa5, roughness: 0.5 })), -14 + i * 14, 17, 0));
  pd.add(at(dsub(M, 15), 0, 0, 20));
  put('pdu', pd, [-28, 236, 8], [-104, 262, 64]); anchorTo('pdu', pd, [16, 14, 12]);

  // ── Calculateur de vol ──
  mk('obc');
  const oc = new Group(); oc.add(rbox(56, 20, 44, 3, dark)); for (let i = -3; i <= 3; i++) oc.add(at(rbox(44, 3, 1.6, 0.4, M.alu), 0, 11, i * 5.4)); [-18, 0, 18].forEach(x => oc.add(at(dsub(M, 15), x, 0, 25)));
  put('obc', oc, [0, 244, -28], [22, 300, -112]); anchorTo('obc', oc, [20, 11, 22]);

  // ── Navigation inertielle ──
  mk('nav');
  const nv = new Group(); nv.add(rbox(36, 28, 36, 4, new THREE.MeshStandardMaterial({ color: 0xb69a52, metalness: 0.8, roughness: 0.38 })));
  const gy = cyl(10, 10, 6, M.steel, 28); gy.position.y = 17; nv.add(gy); nv.add(at(torus(11, 1.2, M.black), 0, 20, 0)); nv.add(at(dsub(M, 9), 0, -2, 20)); nv.add(at(rbox(44, 3, 44, 1, M.aluDark), 0, -15, 0));
  put('nav', nv, [22, 254, 22], [112, 334, 12]); anchorTo('nav', nv, [14, 18, 14]);

  // ── Enregistreur de données ──
  mk('mem');
  const me = new Group(); me.add(rbox(40, 16, 28, 4, orange)); me.add(at(rbox(30, 4, 0.6, 0.2, M.white), 0, 3, 14.2)); me.add(at(dsub(M, 9), 0, 0, -16)); me.children[me.children.length - 1].rotation.y = Math.PI;
  put('mem', me, [-22, 250, -20], [-112, 344, -62]); anchorTo('mem', me, [14, 9, 14]);

  // ── Télémesure : bague d'antennes patch sous la coiffe ──
  mk('com');
  const cm = new Group(); cm.add(at(torus(31, 2.6, M.aluDark), 0, 0, 0));
  for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2 + 0.4, p = rbox(16, 3, 12, 1.5, M.white); p.position.set(Math.cos(a) * 31, 0, Math.sin(a) * 31); p.rotation.y = -a; cm.add(p); cm.add(at(rbox(10, 1, 8, 0.4, M.gold), Math.cos(a) * 32.4, 0, Math.sin(a) * 32.4)); cm.children[cm.children.length - 1].rotation.y = -a; }
  put('com', cm, [0, 336, 0], [0, 400, 0]); anchorTo('com', cm, [22, 0, 22]);

  // ── Capteurs de pression et de température ──
  mk('sens');
  const sn = new Group();
  [[0, 0], [16, 8], [-14, 12]].forEach((q, i) => {
    const t = new Group(); t.add(at(cyl(5, 5, 10, M.steel, 6), 0, 5, 0)); t.add(at(cyl(3, 3, 16, M.alu, 16), 0, 18, 0)); t.add(at(cyl(2, 2, 6, M.gold, 12), 0, 28, 0));
    sn.add(at(t, q[0], 0, q[1]));
  });
  sn.add(tubeAlong([[0, 28, 0], [10, 40, 6], [24, 44, 14]], 1.2, M.rubber, 20));
  put('sens', sn, [20, 198, 8], [96, 214, 74]); anchorTo('sens', sn, [0, 20, 0]);

  // ── Actionneurs d'orientation de la tuyère ──
  mk('act');
  [-1, 1].forEach((s, i) => {
    const a = new Group(); a.add(at(cyl(6, 6, 46, M.aluDark, 28), 0, 0, 0)); a.add(at(cyl(2.4, 2.4, 34, M.steel, 16), 0, 36, 0)); a.add(at(rbox(10, 8, 10, 2, M.alu), 0, -26, 0)); a.add(at(rbox(10, 8, 10, 2, M.alu), 0, 54, 0));
    a.add(at(rbox(8, 12, 9, 1.4, M.black), 9, -6, 0)); a.add(at(torus(6.4, 1, M.copper), 0, 8, 0));
    a.rotation.z = s * 0.14;
    put('act', a, [s * 22, 44, 0], [s * 84, 6, s * 38]); if (i === 0) anchorTo('act', a, [8, 10, 0]);
  });

  // ── Vannes de propulsion : bloc de vannes et lignes d'alimentation ──
  mk('vanne');
  const vg = new Group(); const pm = new THREE.MeshStandardMaterial({ color: 0x9fb3c8, metalness: 0.9, roughness: 0.3 });
  vg.add(at(cyl(7, 7, 40, pm, 24), 0, 0, 0));
  [-12, 12].forEach(y => { const v = new Group(); v.add(at(cyl(10, 10, 16, M.alu, 28), 0, 0, 0)); v.add(at(rbox(14, 14, 12, 2, M.aluDark), 0, 0, 14)); v.add(at(cyl(2, 2, 10, M.copper, 10), 0, 0, 24)); v.rotation.z = Math.PI / 2; vg.add(at(v, 0, y, 0)); });
  [-1, 1].forEach(s => { const f = cyl(10, 10, 3, M.steel, 24); f.position.y = s * 22; vg.add(f); });
  vg.add(tubeAlong([[0, -20, 0], [14, -34, 18], [30, -40, 30]], 3.6, pm, 24));
  put('vanne', vg, [0, 70, 26], [36, 62, 104]); anchorTo('vanne', vg, [8, 12, 12]);

  // ── Moteurs de pompes électriques ──
  mk('motor');
  const mo = new Group();
  const prof = [[0, -22], [14, -22], [17, -18]]; for (let i = 0; i < 7; i++) { prof.push([17, -14 + i * 5]); prof.push([19.4, -12 + i * 5]); } prof.push([17, 18], [14, 22], [0, 22]);
  mo.add(lathe(prof, M.alu, 36)); mo.add(at(cyl(5, 5, 30, M.steel, 16), 0, 30, 0));
  const vo = lathe([[0.1, 0], [16, 2], [18, 12], [10, 20], [0.1, 22]], new THREE.MeshStandardMaterial({ color: 0x9fb3c8, metalness: 0.9, roughness: 0.3 }), 32); vo.position.y = 42; mo.add(vo);
  mo.add(at(dsub(M, 9), 0, -2, 20));
  put('motor', mo, [-24, 60, -22], [-104, 78, -96]); anchorTo('motor', mo, [14, 6, 14]);

  // ── Protection thermique : jupe de tuiles autour du fond de l'étage ──
  mk('therm');
  const th = new Group();
  th.add(lathe([[38, 0], [38, 14], [34, 24], [34, 24.8], [37.4, 14], [37.4, 0]], tile, 56));
  for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2, t = rbox(8, 1.4, 9, 0.3, new THREE.MeshStandardMaterial({ color: 0xd8a93a, metalness: 0.9, roughness: 0.35 })); t.position.set(Math.cos(a) * 38.4, 7 + (i % 2) * 1, Math.sin(a) * 38.4); t.rotation.y = -a; t.rotation.z = Math.PI / 2; th.add(t); }
  put('therm', th, [0, 14, 0], [0, -2, 0]); anchorTo('therm', th, [34, 8, 14]);

  // ── Câblage et connecteurs : harnais d'étage et connecteurs de séparation ──
  mk('harn');
  const hz = new Group();
  hz.add(tubeAlong([[0, 0, 0], [-2, 70, 3], [2, 140, -2], [0, 210, 2], [-2, 290, 0]], 3, M.rubber, 90));
  for (let y = 20; y < 290; y += 36) { const t = torus(4.4, 0.8, M.aluDark); t.position.set(0, y, 0); hz.add(t); }
  [40, 160, 270].forEach(y => { const c = new Group(); c.add(cyl(7, 7, 12, M.alu, 28)); const rg = torus(7.4, 1.4, M.steel); c.add(rg); c.add(at(cyl(5, 5, 4, M.black, 20), 0, 8, 0)); c.position.set(0, y, 0); hz.add(c); });
  put('harn', hz, [38, 10, 0], [130, 10, 0]); anchorTo('harn', hz, [0, 160, 0]);

  return { fam, M };
}
