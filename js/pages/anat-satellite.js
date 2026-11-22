import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/RoundedBoxGeometry.js';
import { Mesh, Group, Vector3, setSeed, materials, cellTexture, rbox, cyl, at, lathe, tubeAlong, torus, pins, dsub, rod, chip, pcb, screwRing } from './anat-kit.js';

// ═══════════════════════════════════════════════════════════════════════════
// Satellite : modèles 3D procéduraux des équipements (repère : y = axe du satellite, ailes selon x).
// ═══════════════════════════════════════════════════════════════════════════
// ── Fabrique des familles ────────────────────────────────────────────────
// Chaque famille : { group, parts:[{obj, a:[x,y,z] assemblé, e:[x,y,z] éclaté}], anchor:Vector3 }
export function buildSatellite() {
  setSeed(5);
  const M = materials(), fam = {};
  const mk = (k) => (fam[k] = { group: new Group(), parts: [], anchorObj: null });
  const anchorTo = (k, obj, off) => { const o = new THREE.Object3D(); o.position.set(...off); obj.add(o); fam[k].anchorObj = o; };
  const put = (k, obj, a, e) => { fam[k].group.add(obj); fam[k].parts.push({ obj, a, e }); obj.position.set(...e); return obj; };

  // Ossature : montants + anneau de séparation
  mk('frame');
  [[-54, -54], [54, -54], [-54, 54]].forEach(q => put('frame', rbox(5, 360, 5, 1, M.aluDark), [q[0], 110, q[1]], [q[0], 110, q[1]]));
  const ring = new Group();
  ring.add(torus(48, 4.5, M.aluDark)); ring.add(at(torus(48, 3, M.alu), 0, 8, 0));
  for (let i = 0; i < 12; i++) { const b = cyl(2.2, 2.2, 3, M.steel, 6); const a = i / 12 * Math.PI * 2; b.position.set(Math.cos(a) * 48, 11, Math.sin(a) * 48); ring.add(b); }
  put('frame', ring, [0, -34, 0], [0, -92, 0]);

  // ── Panneaux solaires : deux ailes de trois panneaux, bras et charnières ──
  mk('solar');
  const cellTex = cellTexture(), cellMat = new THREE.MeshPhysicalMaterial({ map: cellTex, color: 0xa9bde0, roughness: 0.34, metalness: 0.3, clearcoat: 0.35, clearcoatRoughness: 0.25, envMapIntensity: 0.4 });
  const backMat = new THREE.MeshStandardMaterial({ color: 0x59636e, roughness: 0.65, metalness: 0.15 });
  const rimMat = M.alu;
  [-1, 1].forEach(sg => {
    for (let i = 0; i < 3; i++) {
      const p = new Group();
      p.add(new Mesh(new RoundedBoxGeometry(66, 118, 3.2, 2, 0.8), [backMat, backMat, backMat, backMat, cellMat, backMat]));
      [[0, 59.4, 68, 1.4], [0, -59.4, 68, 1.4]].forEach(r => p.add(at(rbox(r[2], r[3], 4, 0.4, rimMat), r[0], r[1], 0)));
      [-33.2, 33.2].forEach(x => p.add(at(rbox(1.4, 118, 4, 0.4, rimMat), x, 0, 0)));
      put('solar', p, [sg * (86 + i * 68), 150, 0], [sg * (126 + i * 76), 150, 0]);
      if (sg === 1 && i === 1) anchorTo('solar', p, [0, 10, 2]);
    }
    // bras de fixation + charnières
    const arm = new Group();
    const tube = cyl(2.4, 2.4, 60, M.alu, 16); tube.rotation.z = Math.PI / 2; arm.add(tube);
    arm.add(at(rbox(10, 18, 8, 1.5, M.aluDark), -sg * 26, 0, 0));
    [-30, 30].forEach(y => { const t = cyl(1.9, 1.9, 40, M.alu, 12); t.rotation.z = Math.PI / 2; t.position.y = y; arm.add(t); });
    put('solar', arm, [sg * 76, 150, -4], [sg * 88, 150, -4]);
    [0, 1].forEach(i => {
      const h = new Group();
      [-46, 46].forEach(y => h.add(at(cyl(2.1, 2.1, 14, M.steel, 16), 0, y, -2)));
      put('solar', h, [sg * (121 + i * 68), 150, 0], [sg * (164 + i * 76), 150, 0]);
    });
  });

  // ── Contrôle thermique : radiateur peint + couverture isolante dorée (MLI) ──
  mk('therm');
  const rad = new Group();
  rad.add(new Mesh(new RoundedBoxGeometry(150, 172, 3.4, 2, 0.8), M.white));
  for (let i = 0; i < 6; i++) rad.add(at(rbox(146, 1.6, 1, 0.3, new THREE.MeshStandardMaterial({ color: 0x9aa8b6, metalness: 0.5, roughness: 0.4 })), 0, -70 + i * 28, 1.9));
  [-72, 72].forEach(x => rad.add(at(rbox(3, 172, 7, 0.8, M.aluDark), x, 0, -1)));
  put('therm', rad, [0, 160, -56], [0, 170, -104]); anchorTo('therm', rad, [58, 40, 2]);
  const gm = new THREE.PlaneGeometry(196, 206, 80, 80), pa = gm.attributes.position;
  for (let i = 0; i < pa.count; i++) {
    const x = pa.getX(i), y = pa.getY(i);
    pa.setZ(i, Math.sin(x * 0.16 + Math.sin(y * 0.11) * 2) * Math.cos(y * 0.13 + Math.sin(x * 0.09) * 1.7) * 2.8 + Math.sin(x * 0.42 + y * 0.27) * 0.9 + Math.sin(x * 0.95 - y * 0.7) * 0.35);
  }
  gm.computeVertexNormals();
  const mli = new Group(); mli.add(new Mesh(gm, M.mli));
  const tape = new THREE.MeshStandardMaterial({ color: 0x9a5d1f, roughness: 0.6, metalness: 0.2 });
  [[0, 103, 198, 3], [0, -103, 198, 3]].forEach(t => mli.add(at(rbox(t[2], t[3], 1.2, 0.4, tape), t[0], t[1], 2.4)));
  put('therm', mli, [0, 166, -82], [0, 176, -138]);

  // ── Propulsion : réservoir sphérique enveloppé, tuyères, lignes d'alimentation ──
  mk('prop');
  const tankGeo = new THREE.SphereGeometry(33, 72, 56), tp = tankGeo.attributes.position, v = new Vector3();
  for (let i = 0; i < tp.count; i++) { v.fromBufferAttribute(tp, i); const n = 1 + Math.sin(v.x * 0.35) * Math.sin(v.y * 0.3 + v.z * 0.2) * 0.012 + Math.sin(v.x * 0.8 + v.z * 0.9) * 0.004; tp.setXYZ(i, v.x * n, v.y * n, v.z * n); }
  tankGeo.computeVertexNormals();
  const tank = new Group(); tank.add(new Mesh(tankGeo, M.mli));
  [-0.45, 0.4].forEach(a => { const t = torus(33.4 * Math.cos(a), 1.5, M.black); t.position.y = 33 * Math.sin(a); tank.add(t); });
  tank.add(at(cyl(3.2, 3.2, 12, M.alu, 6), 0, 36, 0)); tank.add(at(cyl(1.8, 1.8, 8, M.steel, 12), 0, 44, 0));
  put('prop', tank, [0, 16, 0], [0, 16, 0]); anchorTo('prop', tank, [22, 4, 24]);
  const bell = (rt, re, len, mat) => lathe([[rt * 1.05, 0], [rt, -len * 0.08], [rt * 1.5, -len * 0.3], [re * 0.78, -len * 0.7], [re, -len], [re - 0.7, -len], [re * 0.76 - 0.7, -len * 0.7], [rt * 1.45 - 0.7, -len * 0.3], [rt - 0.7, -len * 0.08], [rt * 1.05 - 0.7, 0]], mat);
  const main = new Group();
  main.add(bell(5, 26, 40, M.nozzle)); main.add(at(cyl(9, 9, 8, M.aluDark, 28), 0, 4, 0));
  for (let i = 0; i < 10; i++) { const b = cyl(1.2, 1.2, 2, M.steel, 6), a = i / 10 * Math.PI * 2; b.position.set(Math.cos(a) * 9, 8.4, Math.sin(a) * 9); main.add(b); }
  put('prop', main, [0, -18, 0], [0, -50, 0]);
  [[-42, -42], [42, -42], [42, 42], [-42, 42]].forEach(q => {
    const th = new Group(); th.add(bell(1.8, 6, 15, M.nozzle)); th.add(at(rbox(9, 9, 9, 1.2, M.alu), 0, 4, 0));
    put('prop', th, [q[0], -6, q[1]], [q[0] * 1.15, -28, q[1] * 1.15]);
  });
  [[-42, -42], [42, 42]].forEach(q => put('prop', tubeAlong([[0, 0, 0], [q[0] * 0.3, -8, q[1] * 0.3], [q[0] * 0.7, -12, q[1] * 0.7], [q[0], -6, q[1]]], 1.5, M.copper, 24), [0, -2, 0], [0, -14, 0]));

  // ── Batteries : plateau, neuf éléments, barrettes de liaison, connecteur ──
  mk('batt');
  const bt = new Group();
  bt.add(rbox(98, 5, 98, 1.5, M.aluDark));
  [[0, 48.5, 98, 3], [0, -48.5, 98, 3]].forEach(w => bt.add(at(rbox(w[2], 9, w[3], 0.8, M.alu), w[0], 4, w[1])));
  [[48.5, 0], [-48.5, 0]].forEach(w => bt.add(at(rbox(3, 9, 92, 0.8, M.alu), w[0], 4, w[1])));
  const sleeve = new THREE.MeshStandardMaterial({ color: 0x3f9a72, metalness: 0.35, roughness: 0.45 });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const c = new Group();
    c.add(at(cyl(12.5, 12.5, 34, sleeve, 40), 0, 19.5, 0));
    c.add(at(cyl(11.4, 11.4, 1.4, M.steel, 40), 0, 37, 0)); c.add(at(cyl(4, 4, 2.2, M.steel, 20), 0, 38.4, 0));
    c.add(at(cyl(12.7, 12.7, 3.5, M.black, 40), 0, 33, 0));
    bt.add(at(c, (i - 1) * 29, 0, (j - 1) * 29));
  }
  [-29, 0, 29].forEach(z => bt.add(at(rbox(66, 0.9, 6, 0.3, M.copper), 0, 40.2, z)));
  [-34, 34].forEach(x => bt.add(at(cyl(2.2, 2.2, 4, M.brass, 6), x, 42, 0)));
  bt.add(at(dsub(M, 15), 0, 6, 51.5));
  put('batt', bt, [0, 52, 0], [0, 78, 0]); anchorTo('batt', bt, [44, 22, 44]);

  // ── Distribution d'énergie : boîtier usiné + radiateur + connecteurs ──
  mk('pdu');
  const pd = new Group();
  const pdMat = new THREE.MeshStandardMaterial({ color: 0xb69a52, metalness: 0.8, roughness: 0.38 });
  pd.add(rbox(92, 16, 92, 2.5, pdMat));
  for (let i = -3; i <= 3; i++) pd.add(at(rbox(62, 6, 2.6, 0.5, M.alu), 0, 11, i * 8));
  [[-42, -42], [42, -42], [42, 42], [-42, 42], [0, -42], [0, 42]].forEach(q => pd.add(screwRing(M, q[0], q[1], 8.6)));
  [-26, 0, 26].forEach(x => pd.add(at(dsub(M, 15), x, 0, 48.5)));
  pd.add(at(rbox(14, 7, 6, 1, M.black), 44, 0, 20)); pd.children[pd.children.length - 1].rotation.y = Math.PI / 2;
  put('pdu', pd, [0, 112, 0], [0, 128, 0]); anchorTo('pdu', pd, [26, 0, 49]);

  // ── Calculateur de bord : carte, processeur sous capot doré, mémoires, blindage, embase PC/104 ──
  mk('obc');
  const ob = new Group();
  ob.add(pcb(M, '#2b2358', '#a79bdc', 92, 92));
  const cpu = chip(M, 26, 26, 3.2, false); cpu.position.set(-4, 1.5, -4); ob.add(cpu);
  ob.add(at(rbox(18, 1.6, 18, 0.5, M.gold), -4, 6.4, -4));
  [[-30, 24], [26, 24]].forEach(q => ob.add(at(chip(M, 22, 11, 2.4), q[0], 1.5, q[1])));
  ob.add(at(rbox(30, 9, 22, 1.4, M.alu), 28, 6, -28)); for (let i = 0; i < 5; i++) ob.add(at(rbox(26, 0.8, 1.2, 0.2, M.aluDark), 28, 10.6, -35 + i * 4.6));
  for (let i = 0; i < 9; i++) ob.add(at(rbox(4.6, 3, 3, 0.5, M.tan), -34 + i * 5.6, 3, -38));
  [[-30, -30], [30, 30]].forEach(q => ob.add(at(cyl(3.2, 3.2, 6, M.copper, 16), q[0], 4.5, q[1])));
  const hd = rbox(66, 6, 6, 0.6, M.black); hd.position.set(0, 4.5, 38); ob.add(hd);
  const hp = []; for (let i = 0; i < 24; i++) { hp.push([-30 + i * 2.6, 4.6, 36.2], [-30 + i * 2.6, 4.6, 39.8]); }
  ob.add(pins(M.gold, hp, 0.4, 3.8));
  [[-42, -42], [42, -42], [42, 42], [-42, 42]].forEach(q => ob.add(at(cyl(3, 3, 12, M.brass, 6), q[0], -7.5, q[1])));
  ob.add(at(dsub(M, 15), -24, 0, 48.5));
  put('obc', ob, [0, 140, 0], [0, 172, 0]); anchorTo('obc', ob, [44, 4, 32]);

  // ── Mémoires : deux rangées de puces, condensateurs, connecteur ──
  mk('mem');
  const me = new Group();
  me.add(pcb(M, '#0f4a4a', '#7fd3d3', 92, 92));
  for (let i = 0; i < 4; i++) { me.add(at(chip(M, 20, 14, 2.2), -26 + i * 17.5, 1.5, -18)); me.add(at(chip(M, 20, 14, 2.2), -26 + i * 17.5, 1.5, 6)); }
  for (let i = 0; i < 10; i++) me.add(at(rbox(4.6, 3, 3, 0.5, M.tan), -38 + i * 8.4, 3, 28));
  [[-42, -42], [42, -42], [42, 42], [-42, 42]].forEach(q => me.add(at(cyl(3, 3, 8, M.brass, 6), q[0], -5.5, q[1])));
  me.add(at(dsub(M, 9), 26, 0, 48.5));
  put('mem', me, [0, 156, 0], [0, 208, 0]); anchorTo('mem', me, [44, 2, 26]);

  // ── Communication RF : boîtier blindé, connecteurs SMA, parabole sur mât ──
  mk('rf');
  const rf = new Group();
  rf.add(pcb(M, '#5a2a14', '#e8a070', 92, 92));
  rf.add(at(rbox(58, 15, 42, 1.6, M.alu), -6, 9, -4));
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) rf.add(screwRing(M, -28 + i * 17, -18 + j * 28, 16.9));
  rf.add(at(rbox(58, 1.2, 4, 0.4, M.aluDark), -6, 16.6, -4));
  [-18, 16].forEach(x => {
    const s = new Group();
    const nut = cyl(3.6, 3.6, 3, M.gold, 6); nut.rotation.x = Math.PI / 2; s.add(at(nut, 0, 0, 0));
    const body = cyl(2.7, 2.7, 9, M.brass, 20); body.rotation.x = Math.PI / 2; s.add(at(body, 0, 0, 5));
    const die = cyl(1.5, 1.5, 3, M.white, 14); die.rotation.x = Math.PI / 2; s.add(at(die, 0, 0, 10.5));
    const pin = cyl(0.5, 0.5, 4, M.gold, 8); pin.rotation.x = Math.PI / 2; s.add(at(pin, 0, 0, 12)); rf.add(at(s, x, 8, 52));
  });
  put('rf', rf, [0, 172, 0], [0, 245, 0]);
  const dish = new Group();
  const prof = []; for (let i = 0; i <= 16; i++) { const r = i / 16 * 34; prof.push([r, r * r / (4 * 24)]); }
  const shell = prof.slice().reverse().map(p => [p[0], p[1] - 0.9]);
  dish.add(lathe(prof.concat(shell), M.alu, 64));
  const horn = lathe([[0.6, 0], [2.2, 4], [4.8, 10], [5.2, 10.2], [4.4, 10.2], [1.8, 4], [0.6, 0]], M.gold, 24); horn.position.y = 26; dish.add(horn);
  [0, 2.1, 4.2].forEach(a => dish.add(rod([Math.cos(a) * 33, 12, Math.sin(a) * 33], [0, 27, 0], 0.6, M.aluDark)));
  dish.rotation.set(0.5, 0, -0.55);
  const boom = new Group();
  const mast = cyl(1.7, 1.7, 80, M.alu, 14); mast.position.y = 40; boom.add(mast);
  boom.add(at(rbox(10, 6, 10, 1.2, M.aluDark), 0, 3, 0));
  boom.add(at(dish, 0, 84, 0)); anchorTo('rf', dish, [0, 8, 0]);
  boom.rotation.z = 0.55;
  put('rf', boom, [-40, 174, -8], [-62, 250, -8]);

  // ── Charge utile : platine, télescope à pare-soleil à ailettes, lentille, électronique ──
  mk('pay');
  const pl = new Group();
  pl.add(rbox(92, 5, 92, 1.5, M.aluDark));
  [[-40, -40], [40, -40], [40, 40], [-40, 40], [0, -40], [0, 40]].forEach(q => pl.add(screwRing(M, q[0], q[1], 3.2)));
  const body = lathe([[29, 0], [29, 54], [30.5, 55], [30.5, 62], [29, 62.5]], M.alu, 72);
  body.position.y = 2.5; pl.add(body);
  [14, 30, 46].forEach(y => pl.add(at(torus(29.4, 1.3, M.aluDark), 0, 2.5 + y, 0)));
  const hood = lathe([[30, 62], [36.5, 66], [36.5, 98], [35.2, 98], [35.2, 68], [29.4, 63.5], [30, 62]], M.alu, 72);
  hood.position.y = 2.5; pl.add(hood);
  const inner = lathe([[34.8, 68], [34.8, 97.5], [35.2, 97.5], [35.2, 68]], M.black, 72); inner.position.y = 2.5; pl.add(inner);
  for (let i = 0; i < 4; i++) pl.add(at(torus(33.6, 0.7, M.black), 0, 2.5 + 72 + i * 6.5, 0));
  const lens = cyl(27, 27, 2.4, M.glass, 64); lens.position.y = 2.5 + 64; pl.add(lens);
  pl.add(at(torus(27.2, 1.1, M.gold), 0, 2.5 + 65.4, 0));
  const eb = new Group();
  eb.add(rbox(26, 22, 28, 2.4, new THREE.MeshStandardMaterial({ color: 0x4a5560, metalness: 0.8, roughness: 0.4 })));
  for (let i = 0; i < 6; i++) eb.add(at(rbox(1.6, 20, 28, 0.4, M.alu), 14.2 + 0, 0, -12 + i * 4.8 - 0));
  eb.children.slice(1).forEach(f => { f.scale.set(1, 1, 1); });
  eb.add(at(dsub(M, 9), 0, 0, 16.5));
  pl.add(at(eb, 46 - 12, 13.5, -6));
  put('pay', pl, [0, 196, 0], [0, 292, 0]); anchorTo('pay', pl, [26, 70, 26]);

  // ── Contrôle d'attitude : trois roues à réaction orthogonales, platine, magnétocoupleur ──
  mk('adcs');
  const wheel = () => {
    const w = new Group();
    w.add(lathe([[24, -7], [24, 5], [26.5, 5], [26.5, 7], [20, 7], [20, -4], [0.1, -4]], M.alu, 56));
    w.add(at(torus(17, 3.2, M.steel), 0, 1.2, 0));
    w.add(at(cyl(6.5, 6.5, 9, M.aluDark, 28), 0, 0.5, 0));
    for (let i = 0; i < 6; i++) { const s = rbox(11, 1.8, 2.4, 0.4, M.aluDark), a = i / 6 * Math.PI * 2; s.position.set(Math.cos(a) * 11.5, 1.2, Math.sin(a) * 11.5); s.rotation.y = -a; w.add(s); }
    for (let i = 0; i < 8; i++) { const b = cyl(1.2, 1.2, 1.2, M.steel, 6), a = i / 8 * Math.PI * 2; b.position.set(Math.cos(a) * 23, 7.4, Math.sin(a) * 23); w.add(b); }
    w.add(at(dsub(M, 9), 0, -1, 29)); w.children[w.children.length - 1].scale.set(0.7, 0.7, 0.7);
    return w;
  };
  const plate = rbox(112, 5, 86, 1.5, new THREE.MeshStandardMaterial({ color: 0x8a6f48, metalness: 0.85, roughness: 0.4 })); put('adcs', plate, [0, 70, 36], [-24, 42, 138]);
  const wz = wheel(); put('adcs', wz, [-34, 82, 36], [-60, 56, 128]); anchorTo('adcs', wz, [0, 7, 0]);
  const wx = wheel(); wx.rotation.z = -Math.PI / 2; put('adcs', wx, [10, 96, 20], [-6, 70, 112]);
  const wy = wheel(); wy.rotation.x = Math.PI / 2; put('adcs', wy, [-26, 96, 56], [-26, 70, 160]);
  const mag = lathe([[0, -48], [5.4, -48], [5.4, -44], [4.8, -44]].concat(Array.from({ length: 33 }, (_, i) => [i % 2 ? 6.4 : 5.4, -42 + i * 2.6])).concat([[5.4, 44], [5.4, 48], [0, 48]]), M.copper, 28);
  mag.rotation.z = Math.PI / 2; put('adcs', mag, [-24, 60, 70], [-24, 30, 148]);

  // ── Capteurs d'attitude : viseur d'étoiles à baffle et capteur solaire à dôme ──
  mk('sens');
  const st = new Group();
  const stMat = new THREE.MeshStandardMaterial({ color: 0x3a3358, metalness: 0.8, roughness: 0.4 });
  st.add(rbox(34, 26, 34, 2.8, stMat));
  [[-19, -12], [19, -12], [19, 12], [-19, 12]].forEach(q => { st.add(at(rbox(7, 3, 7, 0.8, stMat), q[0] * 1.15, -11, q[1] * 1.4)); });
  const baf = lathe([[10.5, 13], [12, 16], [19, 50], [18.2, 50], [11.2, 17], [9.8, 13.5]], new THREE.MeshStandardMaterial({ color: 0x14101f, metalness: 0.7, roughness: 0.5 }), 56); st.add(baf);
  [24, 32, 40].forEach(y => st.add(at(torus(10.8 + (y - 13) * 0.23, 0.6, M.black), 0, y, 0)));
  st.add(at(cyl(9.4, 9.4, 1.8, M.glass, 40), 0, 14, 0));
  st.add(at(dsub(M, 9), 0, -2, 19.5));
  put('sens', st, [-30, 124, 70], [-34, 188, 112]); anchorTo('sens', st, [0, 22, 0]);
  const sun = new Group();
  sun.add(rbox(18, 4, 18, 1, M.gold));
  const dome = new Mesh(new THREE.SphereGeometry(6.4, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2), M.glass); dome.position.y = 2; sun.add(dome);
  put('sens', sun, [-82, 118, 48], [-96, 236, 58]);

  // ── Câblage : tresse principale, fils colorés vers chaque carte, colliers ──
  mk('harn');
  const trunk = [[-70, -56, 12], [-72, 0, 6], [-66, 60, 14], [-72, 120, 8], [-68, 190, 12], [-70, 260, 8], [-68, 330, 10]];
  const hz = new Group();
  hz.add(tubeAlong(trunk, 3.2, M.rubber, 90));
  const cols = [0xf0975c, 0xe6e0d0, 0x8fb4d6, 0xc94a3d];
  for (let i = 0; i < 8; i++) { const t = torus(3.6, 0.7, M.aluDark); t.position.set(-70, -40 + i * 46, 9); hz.add(t); }
  anchorTo('harn', hz, [-70, 150, 9]);
  put('harn', hz, [0, -2, 0], [0, 0, 0]);
  [[52, 78, 0], [112, 128, 3], [140, 172, 1], [156, 208, 2], [172, 245, 0]].forEach((w, i) => {
    const br = new Group();
    br.add(tubeAlong([[-70, -22, 9], [-64, -8, 13], [-54, 0, 16]], 1.4, new THREE.MeshStandardMaterial({ color: cols[w[2]], roughness: 0.5 }), 20));
    br.add(at(rbox(7, 10, 12, 1.2, M.black), -50, 0, 16));
    put('harn', br, [0, w[0], 0], [0, w[1], 0]);
  });

  // Ancrages dans le repère de chaque famille (groupe à l'origine) : on les recale au moment de l'éclatement
  return { fam, M };
}

// Positionne toutes les pièces selon le degré d'éclatement ex ∈ [0,1]
export function applyExplode(fam, ex) {
  Object.values(fam).forEach(f => f.parts.forEach(p => p.obj.position.set(p.a[0] + (p.e[0] - p.a[0]) * ex, p.a[1] + (p.e[1] - p.a[1]) * ex, p.a[2] + (p.e[2] - p.a[2]) * ex)));
}
