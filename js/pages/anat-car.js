import * as THREE from 'three';
import { Mesh, Group, Vector3, setSeed, materials, rbox, cyl, at, lathe, tubeAlong, torus, pins, dsub, rod, chip, pcb, screwRing, makeBuilder, ghostExtrude, finBlock, fanRotor, carWheel } from './anat-kit.js';

// ═══════════════════════════════════════════════════════════════════════════
// Voiture électrique : modèles 3D procéduraux (x = avant, y = haut, z = largeur).
// ═══════════════════════════════════════════════════════════════════════════
export function buildCar() {
  setSeed(21);
  const M = materials(), { fam, mk, put, anchorTo } = makeBuilder();
  const HV = new THREE.MeshStandardMaterial({ color: 0xe8742a, roughness: 0.5, metalness: 0.1 });
  const sage = new THREE.MeshStandardMaterial({ color: 0x3f9a72, metalness: 0.35, roughness: 0.45 });
  const caseMat = new THREE.MeshStandardMaterial({ color: 0x59636e, metalness: 0.85, roughness: 0.38 });

  // ── Décor : carrosserie fantôme, longerons, quatre roues ──
  mk('frame');
  put('frame', ghostExtrude([[-232, 22], [-236, 66], [-218, 96], [-150, 104], [-104, 140], [26, 144], [96, 108], [196, 94], [230, 64], [234, 22]], 176, 0.06), [0, 0, 0], [0, 0, 0]);
  [-72, 72].forEach(z => put('frame', rbox(300, 8, 10, 1.5, M.aluDark), [0, 14, z], [0, 14, z]));
  [-120, 0, 120].forEach(x => put('frame', rbox(10, 8, 150, 1.5, M.aluDark), [x, 14, 0], [x, 14, 0]));
  [[140, 94], [140, -94], [-140, 94], [-140, -94]].forEach(w => {
    const wh = carWheel(M, 38, 26); wh.position.set(w[0], 38, w[1]); if (w[1] < 0) wh.rotation.y = Math.PI;
    put('frame', wh, [w[0], 38, w[1] * 0.98], [w[0], 38, w[1] * 1.28]);
  });

  // ── Batterie haute tension : plateau, douze modules, bornes, plaque de refroidissement ──
  mk('batt');
  const bt = new Group();
  bt.add(rbox(262, 6, 152, 2, M.aluDark));
  [[0, 74], [0, -74]].forEach(q => bt.add(at(rbox(262, 12, 4, 1, M.alu), 0, 4, q[1])));
  [[130, 0], [-130, 0]].forEach(q => bt.add(at(rbox(4, 12, 152, 1, M.alu), q[0], 4, 0)));
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
    const m = new Group();
    m.add(at(rbox(56, 13, 44, 2.5, sage), 0, 9.5, 0));
    [-16, 16].forEach(x => m.add(at(cyl(2.6, 2.6, 3, M.copper, 12), x, 17, -14)));
    m.add(at(rbox(46, 0.5, 30, 0.2, M.black), 0, 16.2, 6));
    bt.add(at(m, -96 + i * 64, 0, -48 + j * 48));
  }
  [-48, 0, 48].forEach(z => bt.add(at(rbox(250, 2, 4, 0.6, M.copper), 0, 17.5, z + 22)));
  bt.add(at(dsub(M, 15), 128, 10, 0)); bt.children[bt.children.length - 1].rotation.y = Math.PI / 2;
  put('batt', bt, [0, 20, 0], [0, -30, 0]); anchorTo('batt', bt, [90, 18, 74]);

  // ── BMS : carte de gestion de batterie ──
  mk('bms');
  const bms = new Group();
  bms.add(pcb(M, '#1b3d2c', '#7fd3a8', 96, 60));
  for (let i = 0; i < 4; i++) bms.add(at(chip(M, 16, 12, 2.2), -30 + i * 20, 1.5, -12));
  bms.add(at(chip(M, 24, 24, 3), 28, 1.5, 12));
  for (let i = 0; i < 8; i++) bms.add(at(rbox(4.6, 3, 3, 0.5, M.tan), -36 + i * 7, 3, 22));
  bms.add(at(dsub(M, 15), -30, 0, 31.5));
  put('bms', bms, [-30, 40, -40], [-50, 118, -78]); anchorTo('bms', bms, [40, 4, 28]);

  // ── Moteur électrique : carter à ailettes de refroidissement, arbre, bornes triphasées ──
  mk('motor');
  const mo = new Group();
  const prof = [[0, -38], [30, -38], [34, -34]]; for (let i = 0; i < 12; i++) { prof.push([34, -30 + i * 5.4]); prof.push([37, -28 + i * 5.4]); } prof.push([34, 34], [30, 38], [0, 38]);
  const hous = lathe(prof, M.alu, 48); hous.rotation.x = Math.PI / 2; mo.add(hous);
  const shaft = cyl(6, 6, 96, M.steel, 20); shaft.rotation.x = Math.PI / 2; mo.add(shaft);
  mo.add(at(rbox(30, 14, 18, 2, M.aluDark), 0, 40, 0));
  [-8, 0, 8].forEach(z => mo.add(at(cyl(2.2, 2.2, 8, M.copper, 12), 0, 48, z)));
  const gb = new Group(); gb.add(at(rbox(40, 62, 62, 8, caseMat), 0, 0, 0)); gb.add(at(cyl(10, 10, 10, M.steel, 28), 0, 0, 34)); gb.children[1].rotation.x = Math.PI / 2;
  gb.position.set(0, 0, -52); mo.add(gb);
  put('motor', mo, [-140, 40, 0], [-205, 34, 0]); anchorTo('motor', mo, [0, 30, 36]);

  // ── Onduleur : boîtier usiné à ailettes, barres de cuivre, connecteurs haute tension orange ──
  mk('inv');
  const iv = new Group();
  iv.add(finBlock(92, 26, 66, 9, M.aluDark, 7));
  [-24, 0, 24].forEach(x => iv.add(at(rbox(7, 3, 36, 0.6, M.copper), x, 15, -2)));
  [-26, 26].forEach(x => { const c = cyl(7, 7, 12, HV, 24); c.rotation.x = Math.PI / 2; c.position.set(x, 0, 38); iv.add(c); iv.add(at(torus(7.2, 1, M.black), x, 0, 44)); iv.children[iv.children.length - 1].rotation.x = 0; });
  [-34, 34].forEach(x => [-26, 26].forEach(z => iv.add(screwRing(M, x * 1.25, z * 1.1, 13.4))));
  put('inv', iv, [-140, 84, 0], [-205, 128, 0]); anchorTo('inv', iv, [30, 18, 30]);

  // ── Chargeur embarqué ──
  mk('obc');
  const oc = new Group();
  oc.add(finBlock(76, 24, 54, 8, M.alu, 6));
  oc.add(at(rbox(18, 14, 8, 1.5, M.black), -26, 0, 30));
  [-10, 12].forEach(x => { const c = cyl(5, 5, 8, HV, 20); c.rotation.x = Math.PI / 2; c.position.set(x, 0, 31); oc.add(c); });
  [[-34, -22], [34, -22], [34, 22], [-34, 22]].forEach(q => oc.add(screwRing(M, q[0], q[1], 12.6)));
  put('obc', oc, [150, 46, -50], [200, 70, -110]); anchorTo('obc', oc, [20, 14, 28]);

  // ── Convertisseur DC/DC ──
  mk('dcdc');
  const dc = new Group();
  dc.add(rbox(56, 20, 44, 2.5, new THREE.MeshStandardMaterial({ color: 0x9aa3ad, metalness: 0.85, roughness: 0.32 })));
  for (let i = -3; i <= 3; i++) dc.add(at(rbox(44, 5, 2.4, 0.5, M.alu), 0, 12, i * 5.6));
  dc.add(at(dsub(M, 9), 0, 0, 24.5)); dc.add(at(cyl(4, 4, 6, M.copper, 16), -22, 12, 14));
  put('dcdc', dc, [150, 44, 42], [195, 128, 70]); anchorTo('dcdc', dc, [20, 4, 22]);

  // ── Boîtier de distribution haute tension (PDU) ──
  mk('pdu');
  const pu = new Group();
  pu.add(rbox(66, 24, 50, 3, new THREE.MeshStandardMaterial({ color: 0x2f3a45, metalness: 0.7, roughness: 0.45 })));
  for (let i = 0; i < 4; i++) { const c = cyl(5.4, 5.4, 9, HV, 22); c.rotation.x = Math.PI / 2; c.position.set(-24 + i * 16, 0, 29); pu.add(c); pu.add(at(torus(5.6, 1, M.black), -24 + i * 16, 0, 33)); }
  [[-30, -20], [30, -20], [30, 20], [-30, 20]].forEach(q => pu.add(screwRing(M, q[0], q[1], 12.6)));
  pu.add(at(rbox(30, 1, 18, 0.4, M.alu), 0, 12.6, -6));
  put('pdu', pu, [60, 40, -58], [72, 152, -100]); anchorTo('pdu', pu, [0, 10, 28]);

  // ── Calculateur central : boîtier, connecteurs, radiateur ──
  mk('ecu');
  const ec = new Group();
  ec.add(rbox(86, 18, 62, 3, new THREE.MeshStandardMaterial({ color: 0x4a5560, metalness: 0.85, roughness: 0.36 })));
  for (let i = -4; i <= 4; i++) ec.add(at(rbox(70, 3.4, 1.8, 0.4, M.alu), 0, 10.4, i * 5.6));
  [-26, 0, 26].forEach(x => ec.add(at(dsub(M, 15), x, 0, 33.5)));
  put('ecu', ec, [80, 100, 0], [34, 196, 10]); anchorTo('ecu', ec, [34, 8, 30]);

  // ── Capteurs d'aide à la conduite : radar de pare-chocs, caméra de pare-brise, lidar de toit ──
  mk('adas');
  const rd = new Group();
  rd.add(rbox(18, 36, 70, 3, new THREE.MeshStandardMaterial({ color: 0x20262c, metalness: 0.5, roughness: 0.4 })));
  rd.add(at(rbox(2, 28, 62, 1, M.glass), 9, 0, 0));
  for (let i = 0; i < 3; i++) rd.add(at(rbox(1, 9, 50, 0.4, M.copper), 9.8, -9 + i * 9, 0));
  put('adas', rd, [222, 48, 0], [290, 52, 0]); anchorTo('adas', rd, [10, 0, 24]);
  const cm = new Group();
  cm.add(rbox(26, 20, 40, 3, M.black));
  const lnz = cyl(7, 8, 14, M.black, 24); lnz.rotation.z = Math.PI / 2; lnz.position.set(18, -2, 0); cm.add(lnz);
  const gls = cyl(5.6, 5.6, 1.6, M.glass, 24); gls.rotation.z = Math.PI / 2; gls.position.set(25.2, -2, 0); cm.add(gls);
  cm.add(at(rbox(30, 3, 46, 1, M.aluDark), -4, 11, 0));
  put('adas', cm, [100, 116, 0], [128, 232, 0]);
  const ld = new Group();
  ld.add(at(cyl(24, 26, 6, M.aluDark, 40), 0, 0, 0));
  ld.add(at(cyl(21, 21, 22, M.black, 40), 0, 14, 0));
  ld.add(at(cyl(21.4, 21.4, 9, M.glass, 40), 0, 17, 0));
  ld.add(at(cyl(22, 22, 3, M.aluDark, 40), 0, 27, 0));
  put('adas', ld, [-30, 148, 0], [-40, 268, 0]);

  // ── Prise de charge, borne de recharge et câble ──
  mk('chg');
  const st = new Group();
  st.add(at(rbox(40, 118, 30, 4, new THREE.MeshStandardMaterial({ color: 0xdfe5ea, metalness: 0.2, roughness: 0.4 })), 0, 0, 0));
  st.add(at(rbox(30, 34, 2, 1, M.black), 0, 24, 15.6)); st.add(at(rbox(26, 28, 0.6, 0.4, new THREE.MeshStandardMaterial({ color: 0x1d4468, emissive: 0x1d6fb0, emissiveIntensity: 0.9 })), 0, 24, 16.8));
  st.add(at(rbox(44, 6, 34, 1.5, M.aluDark), 0, -60, 0)); st.add(at(rbox(10, 12, 10, 1.5, new THREE.MeshStandardMaterial({ color: 0x3f9a72, roughness: 0.5 })), 0, 48, 16));
  st.add(at(rbox(34, 8, 14, 2, M.black), 0, -20, 19));
  const cable = tubeAlong([[0, -20, 24], [0, -50, 40], [-4, -56, 70], [-30, -30, 100], [-62, 10, 108]], 3.4, M.rubber, 48); st.add(cable);
  const plug = new Group(); plug.add(rbox(22, 24, 30, 5, new THREE.MeshStandardMaterial({ color: 0x20262c, metalness: 0.4, roughness: 0.5 }))); const nose = cyl(8, 8, 8, M.black, 28); nose.rotation.x = Math.PI / 2; nose.position.z = 18; plug.add(nose);
  plug.position.set(-62, 10, 120); plug.rotation.y = -0.25; st.add(plug);
  put('chg', st, [-204, 60, 148], [-204, 60, 246]); anchorTo('chg', st, [0, 36, 16]);
  const port = new Group();
  port.add(rbox(44, 44, 8, 3, M.aluDark));
  const ring = lathe([[16, -2], [18, 0], [18, 8], [16.4, 8], [16.4, 0]], M.black, 40); ring.rotation.x = Math.PI / 2; ring.position.z = 4; port.add(ring);
  const pp = []; [[0, 6], [-6.5, 6], [6.5, 6], [-4, -5], [4, -5]].forEach(q => pp.push([q[0], q[1], 7]));
  port.add(pins(M.gold, pp, 1.9, 6, true)); const sk = cyl(11, 11, 4, M.black, 28); sk.rotation.x = Math.PI / 2; sk.position.z = 5; port.add(sk);
  put('chg', port, [-206, 72, 90], [-206, 72, 130]);

  // ── Faisceaux haute tension orange ──
  mk('harn');
  const loom = (pts, conns) => {
    const g = new Group(); g.add(tubeAlong(pts, 4.2, HV, 60));
    conns.forEach(c => { const k = rbox(12, 14, 12, 2.5, new THREE.MeshStandardMaterial({ color: 0x20262c, metalness: 0.4, roughness: 0.5 })); k.position.set(...c); g.add(k); });
    pts.slice(1, -1).forEach(p => { const t = torus(5.6, 0.9, M.aluDark); t.position.set(...p); g.add(t); });
    return g;
  };
  const l1 = loom([[0, 0, 0], [20, 10, 14], [60, 14, 26], [100, 4, 10], [130, -6, 0]], [[0, 0, 0], [130, -6, 0]]);
  put('harn', l1, [30, 38, 72], [40, 80, 150]); anchorTo('harn', l1, [60, 14, 26]);
  const l2 = loom([[0, 0, 0], [-24, 12, 6], [-60, 16, -8], [-96, 8, 4]], [[0, 0, 0], [-96, 8, 4]]);
  put('harn', l2, [-70, 36, -68], [-84, 70, -150]);

  // ── Refroidissement : radiateur, ventilateur, vase d'expansion, durites ──
  mk('therm');
  const rv = new Group();
  rv.add(at(rbox(14, 76, 134, 2, M.aluDark), 0, 0, 0));
  for (let i = 0; i < 30; i++) rv.add(at(rbox(12, 70, 0.9, 0.2, M.alu), 0, 0, -62 + i * 4.3));
  [-66, 66].forEach(z => rv.add(at(rbox(18, 80, 10, 2, M.black), 0, 0, z)));
  const fn = fanRotor(M, 30, 9); fn.rotation.z = Math.PI / 2; fn.position.x = -16; rv.add(fn);
  rv.add(at(torus(32, 2, M.black), -16, 0, 0)); rv.children[rv.children.length - 1].rotation.set(0, 0, Math.PI / 2); rv.children[rv.children.length - 1].rotation.order = 'XYZ';
  rv.children[rv.children.length - 1].rotation.set(0, Math.PI / 2, 0);
  const bot = cyl(9, 9, 24, new THREE.MeshStandardMaterial({ color: 0xd9e2ea, roughness: 0.3, transparent: true, opacity: 0.85 }), 24); bot.position.set(-40, 30, -48); rv.add(bot);
  rv.add(at(cyl(4.4, 4.4, 5, M.black, 16), -40, 44, -48));
  const hose = new THREE.MeshStandardMaterial({ color: 0x2c5f8f, roughness: 0.6 });
  rv.add(tubeAlong([[-6, 26, 60], [-30, 30, 50], [-50, 20, 20], [-60, 10, -20]], 3, hose, 30));
  rv.add(tubeAlong([[-6, -26, 60], [-30, -30, 56], [-56, -20, 30], [-70, -14, -10]], 3, hose, 30));
  put('therm', rv, [206, 58, 0], [262, 60, 0]); anchorTo('therm', rv, [8, 24, 44]);

  return { fam, M };
}
