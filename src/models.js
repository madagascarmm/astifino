import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const { PI, sin, cos, abs, max, min, sqrt, hypot } = Math;
export const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const cat = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
// secciones [z, y, rx, arriba, abajo] a lo largo de +z
export function loft(secs, { n = 4, nr = 16, color, pow = 1, cap = true } = {}) {
  const rings = []; for (let i = 0; i < secs.length - 1; i++) for (let k = 0; k < n; k++) { const t = k / n, g = j => secs[max(0, min(secs.length - 1, j))]; rings.push([0, 1, 2, 3, 4].map(q => cat(g(i - 1)[q], g(i)[q], g(i + 1)[q], g(i + 2)[q], t))); } rings.push(secs[secs.length - 1]);
  const P = [], U = [], I = [], w = nr + 1; rings.forEach((r, i) => { for (let k = 0; k <= nr; k++) { const a = k / nr * PI * 2, c = cos(a), s = sin(a), e = v => Math.sign(v) * abs(v) ** pow; P.push(e(s) * max(.002, r[2]), r[1] + (c > 0 ? r[3] : r[4]) * e(c), r[0]); U.push(k / nr, i / (rings.length - 1)); } });
  for (let i = 0; i < rings.length - 1; i++) for (let k = 0; k < nr; k++) { const a = i * w + k; I.push(a, a + w, a + 1, a + 1, a + w, a + w + 1); }
  if (cap) for (const e of [0, rings.length - 1]) { const c = P.length / 3, r = rings[e]; P.push(0, r[1] + (r[3] - r[4]) / 2, r[0]); U.push(.5, .5); for (let k = 0; k < nr; k++) e ? I.push(e * w + k, c, e * w + k + 1) : I.push(k + 1, c, k); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
  const N = g.attributes.normal; for (let i = 0; i < rings.length; i++) { const a = i * w, b = a + nr, v = V(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z); }
  if (color) paint(g, color); return g;
}
export function paint(g, color) { const p = g.attributes.position, c = new Float32Array(p.count * 3), o = new T.Color(); for (let i = 0; i < p.count; i++) { const r = typeof color === 'function' ? color(p.getX(i), p.getY(i), p.getZ(i), o) || o : o.set(color); c[i * 3] = r.r; c[i * 3 + 1] = r.g; c[i * 3 + 2] = r.b; } g.setAttribute('color', new T.BufferAttribute(c, 3)); return g; }
const down = g => g.rotateX(PI / 2); // +z pasa a ser hacia abajo
const limb = (secs, o) => down(loft(secs.map(s => [s[0], s[2] || 0, s[1], s[3] || s[1], s[3] || s[1]]), Object.assign({ n: 3, nr: 10 }, o)));
export function rim(m, col, k = .5, p = 2.6) {
  m.userData.k = { value: k }; m.userData.glow = { value: new T.Color(0, 0, 0) };
  m.onBeforeCompile = s => { s.uniforms.uRim = { value: new T.Color(col) }; s.uniforms.uRimK = m.userData.k; s.uniforms.uGlow = m.userData.glow;
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uRim,uGlow;uniform float uRimK;').replace('#include <opaque_fragment>', `float rr=pow(1.-saturate(abs(dot(normalize(vViewPosition),normal))),${p.toFixed(2)});outgoingLight+=uRim*uRimK*rr+uGlow*(.25+rr);\n#include <opaque_fragment>`); };
  m.customProgramCacheKey = () => 'rim' + p; return m;
}
const std = (o, r = [0xffd9a0, .25]) => rim(new T.MeshStandardMaterial(Object.assign({ roughness: .8 }, o)), r[0], r[1], r[2]);
const mesh = (g, m, par, x = 0, y = 0, z = 0, sh = true) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = sh; o.receiveShadow = sh; par && par.add(o); return o; };
const grp = (par, x = 0, y = 0, z = 0) => { const g = new T.Group(); g.position.set(x, y, z); par && par.add(g); return g; };
const hash = (x, y, z) => { const s = sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5; return s - Math.floor(s); };
const noise = (x, y, z) => { const i = Math.floor, a = i(x), b = i(y), c = i(z), f = t => t * t * (3 - 2 * t), u = f(x - a), v = f(y - b), w = f(z - c); let r = 0; for (let k = 0; k < 8; k++) { const p = k & 1, q = k >> 1 & 1, s = k >> 2; r += hash(a + p, b + q, c + s) * (p ? u : 1 - u) * (q ? v : 1 - v) * (s ? w : 1 - w); } return r; };

const COATS = {
  astifino: { c: (o, n) => o.set(0x1b1513).offsetHSL(0, 0, (n - .5) * .02), leg: 0x120d0c, rim: [0xc98a66, .17], hair: 0x0c0808 },
  jaramago: { c: (o, n, y) => o.set(0x8a4320).lerp(new T.Color(0x3d1a0d), max(0, min(1, (1 - y) * .9 + (n - .5) * .5))), leg: 0x33160c, rim: [0xffc080, .16], hair: 0x4a2011 },
  nubarron: { c: (o, n, y) => o.set(0x8d8c92).lerp(new T.Color(0x26242a), max(0, min(1, (n - .42) * 3 + (1.05 - y) * .7))), leg: 0x1c1a1e, rim: [0xffd0a0, .15], hair: 0x1c1a1e },
  requeson: { c: (o, n, y) => o.set(0xd4b98c).lerp(new T.Color(0x9a7a50), max(0, min(1, (1.05 - y) * .9 + (n - .5) * .5))), leg: 0x7a5d3c, rim: [0xfff0d0, .14], hair: 0xa8865a },
};
export function makeBull(id, kg) {
  const C = COATS[id] || COATS.astifino, k = kg ? 1 + (kg - 518) / 1150 : 1;
  const coat = (x, y, z, o) => { C.c(o, noise(x * 7 + 9, y * 7, z * 5 + 3), y); return o; };
  const m = std({ vertexColors: true, roughness: .5 }, [C.rim[0], C.rim[1], 3.4]), mk = std({ vertexColors: true, roughness: .5 }, [0xffe0b0, .2]);
  const root = new T.Group(), body = grp(root); body.scale.setScalar(k);
  const trunk = loft([[-1.2, 1.1, .05, .06, .12], [-1.12, 1.06, .2, .2, .26], [-.92, 1.02, .31, .33, .36], [-.6, 1.0, .33, .32, .37], [-.2, .97, .38, .33, .43], [.15, .98, .41, .39, .48], [.46, 1.04, .41, .52, .52], [.72, 1.1, .35, .54, .52], [.95, 1.12, .27, .42, .46], [1.15, 1.1, .2, .3, .36], [1.3, 1.07, .15, .2, .22]], { n: 8, nr: 40, color: coat });
  { // músculo: paletilla, anca, costillar, ijar y lomo
    const P = trunk.attributes.position, g = (d, s) => Math.exp(-d * d / (s * s)); for (let i = 0; i < P.count; i++) { let x = P.getX(i), y = P.getY(i), z = P.getZ(i); const sx = Math.sign(x), ax = abs(x), q = min(1, ax * 6); let o = 0;
      o += .075 * g(z - .56 - (y - .95) * .35, .2) * g(y - .98, .32) + .035 * g(z - .8, .14) * g(y - .82, .2); o -= .035 * g(z - .33 - (y - .95) * .3, .08) * g(y - 1, .35); o += .085 * g(z + .86, .2) * g(y - .98, .28); o -= .06 * g(z + .56, .13) * g(y - 1.08, .2); o += .005 * sin(z * 38) * g(z - .02, .28) * g(y - .98, .24); o -= .03 * g(z - 1.02, .1) * g(y - 1.05, .3);
      x += sx * q * o; if (ax < .12 && y > 1.2) y -= .022 * (1 - ax / .12) * g(z + .35, .5); if (y < .75) y -= .03 * g(z - .55, .25) * (1 - min(1, ax * 4)); P.setXYZ(i, x, y, z); } trunk.computeVertexNormals(); const N = trunk.attributes.normal; for (let r = 0; r * 41 + 40 < P.count - 2; r++) { const a = r * 41, b = a + 40, v = V(N.getX(a) + N.getX(b), N.getY(a) + N.getY(b), N.getZ(a) + N.getZ(b)).normalize(); N.setXYZ(a, v.x, v.y, v.z); N.setXYZ(b, v.x, v.y, v.z); } }
  mesh(trunk, m, body);
  // cabeza
  const neck = grp(body, 0, 1.12, 1.08), head = grp(neck, 0, 0, .12);
  const hc = (x, y, z, o) => { coat(x, 1.1 + y, z, o); if (z > .44) o.lerp(new T.Color(0x2a1d1a), min(1, (z - .44) * 14)); return o; };
  mesh(loft([[-.12, 0, .13, .13, .16], [0, .02, .175, .15, .18], [.13, .01, .17, .14, .17], [.28, -.01, .125, .115, .14], [.42, -.02, .105, .09, .115], [.52, -.02, .115, .085, .1], [.58, -.025, .09, .06, .075], [.6, -.03, .04, .03, .04]], { n: 5, nr: 20, color: hc, pow: .86 }), m, head);
  const tuft = new T.IcosahedronGeometry(.1, 2); tuft.scale(1.15, .55, 1.1); paint(tuft, C.hair); mesh(tuft, m, head, 0, .155, .05);
  const eye = new T.MeshStandardMaterial({ color: 0x1a0d08, roughness: .04, metalness: .5, emissive: 0x140804 });
  for (const s of [-1, 1]) {
    const pts = [V(.1, .11, -.02), V(.28, .11, -.01), V(.45, .15, .05), V(.54, .26, .17), V(.52, .4, .31), V(.45, .52, .4)].map(p => (p.x *= s, p)), cv = new T.CatmullRomCurve3(pts), g = new T.TubeGeometry(cv, 30, 1, 10, false), P = g.attributes.position, c = V(), o = V();
    const col = []; for (let i = 0; i <= 30; i++) { const t = i / 30, r = .06 * (1 - t) ** .62 + .002; cv.getPointAt(t, c); for (let j = 0; j <= 10; j++) { const q = i * 11 + j; o.fromBufferAttribute(P, q).sub(c).normalize().multiplyScalar(r).add(c); P.setXYZ(q, o.x, o.y, o.z); const cc = new T.Color(0xe9d9b6).lerp(new T.Color(0x1d1512), max(0, min(1, (t - .55) * 2.6))); if (t < .08) cc.set(0x8f7a58); col.push(cc.r, cc.g, cc.b); } } g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); mesh(g, mk, head);
    mesh(new T.SphereGeometry(.031, 14, 12), eye, head, s * .15, .045, .165, false);
    const lid = new T.SphereGeometry(.036, 10, 8, 0, PI * 2, 0, PI * .5); paint(lid, C.hair); const l = mesh(lid, m, head, s * .143, .05, .158, false); l.rotation.set(.5, 0, -s * .7);
    const ear = loft([[0, 0, .02, .02, .02], [.08, 0, .055, .02, .02], [.18, 0, .045, .014, .014], [.25, 0, .008, .006, .006]], { n: 3, nr: 8, color: C.hair }); const e = grp(head, s * .16, .07, -.02); e.rotation.set(.1, s * 1.75, s * -.25); mesh(ear, m, e); head['ear' + (s > 0 ? 'L' : 'R')] = e;
    const nos = new T.SphereGeometry(.02, 8, 6); paint(nos, 0x050303); mesh(nos, m, head, s * .055, .015, .572, false);
  }
  // patas
  const legs = []; for (const [x, z, f] of [[.21, .62, 1], [-.21, .62, 1], [.2, -.84, 0], [-.2, -.84, 0]]) {
    const hip = grp(body, x, f ? .86 : .92, z), kn = grp(hip, 0, f ? -.42 : -.46, f ? .02 : -.06);
    const leg = (a, b, cc, o) => (o.set(C.leg), coat(0, 1.05, 0, new T.Color()), o.lerp(C.c(new T.Color(), .5, 1.1), max(0, min(1, b * 3.2 + 1))), o);
    mesh(limb(f ? [[-.16, .1, 0, .16], [.05, .11, 0, .15], [.25, .085, 0, .105], [.4, .066, -.01, .072], [.46, .05, 0, .054], [.5, .015, 0, .016]] : [[-.2, .13, .02, .24], [.02, .135, .02, .23], [.22, .105, .01, .15], [.42, .068, .045, .085], [.5, .05, .06, .06], [.55, .015, .06, .016]], { color: leg }), m, hip);
    mesh(limb(f ? [[-.085, .014, 0, .016], [-.05, .052, 0, .056], [0, .064, 0, .069], [.1, .05, 0, .054], [.3, .043, 0, .047], [.36, .056, 0, .06], [.385, .05, -.01, .055]] : [[-.09, .014, .02, .016], [-.05, .05, .015, .06], [0, .061, .0, .078], [.1, .05, .005, .058], [.3, .044, .0, .048], [.38, .056, 0, .06], [.405, .05, -.01, .055]], { color: C.leg }), m, kn);
    mesh(limb([[0, .05, -.01, .055], [.06, .06, -.03, .075]], { color: 0x1a1210 }), m, kn, 0, f ? -.38 : -.4, 0); legs.push({ hip, kn, f });
  }
  const tail = []; let tp = grp(body, 0, 1.22, -1.16); tp.rotation.x = .25; for (let i = 0; i < 6; i++) { tail.push(tp); const L = .15, g = limb(i < 5 ? [[0, .03 - i * .003], [L, .028 - i * .003]] : [[0, .02], [.07, .05], [.2, .035], [.27, .004]], { nr: 7, color: i < 5 ? C.leg : C.hair }); mesh(g, m, tp); tp = grp(tp, 0, -L, 0); }
  // palitos de colores
  const sticks = []; for (let i = 0; i < 8; i++) { const g = grp(body, (i % 2 ? 1 : -1) * (.07 + (i >> 1) * .035), 1.5 - (i >> 1) * .02, .45 - (i >> 1) * .13); g.rotation.set(-.9 - (i % 3) * .12, 0, (i % 2 ? -1 : 1) * .5); const st = stick(i >> 1); g.add(st); g.visible = false; sticks.push(g); }
  return { root, body, neck, head, legs, tail, sticks, mat: m, eye, k, ph: 0, tv: 0 };
}
const PAPER = [[0xe5127d, 0xffd23e], [0x1f9bb8, 0xfff4dc], [0xffd23e, 0xd8442a], [0x58a84a, 0xfff4dc]];
export function stick(i = 0) { const c = PAPER[i % 4], gs = []; const rod = new T.CylinderGeometry(.011, .011, .66, 6); rod.translate(0, .33, 0); gs.push(paint(rod, 0xd9b98a)); for (let k = 0; k < 8; k++) { const r = new T.ConeGeometry(.034, .075, 8, 1, true); r.translate(0, .16 + k * .058, 0); gs.push(paint(r, c[k % 2])); } const g = mergeGeometries(gs.map(x => x.toNonIndexed())); const m = new T.Mesh(g, stick.m || (stick.m = std({ vertexColors: true, side: T.DoubleSide }))); m.castShadow = true; return m; }

// ---------- traje ----------
function suitTex(hex, gold = '#f1c65a', dens = 1) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#' + new T.Color(hex).getHexString(); g.fillRect(0, 0, 256, 256); let s = hex | 1; const r = () => (s = (s * 16807) % 2147483647, (s & 65535) / 65535);
  g.lineCap = 'round'; for (let i = 0; i < 34 * dens; i++) { const x = r() * 256, y = r() * 256, q = 8 + r() * 13, d = r() < .5 ? 1 : -1, a0 = r() * 6; for (const [w, col] of [[4.6, '#7d5313'], [2.8, gold], [1, '#fff3c4']]) { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); for (let t = 0; t < 1; t += .05) { const a = a0 + d * t * 7, R = q * (1 - t * .85); g.lineTo(x + cos(a) * R, y + sin(a) * R); } g.stroke(); } }
  for (let i = 0; i < 260 * dens; i++) { g.fillStyle = r() < .5 ? '#fff0b8' : gold; g.beginPath(); g.arc(r() * 256, r() * 256, 1 + r() * 1.6, 0, 7); g.fill(); }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4; return t;
}
export function makeMan({ suit = 0x2f9e8f, hair = 0x1a0f0a, skin = 0xd9a07a, kind = 'torero' } = {}) {
  const root = new T.Group(), lift = grp(root), tex = suitTex(suit, kind === 'ban' ? '#e8e4da' : '#f1c65a'), plain = kind === 'maletilla';
  const mj = std({ map: plain ? null : tex, color: plain ? 0x8f7a5c : 0xffffff, roughness: .48, metalness: .18 }, [0xffe2a8, .3]), msu = std({ color: suit, roughness: .6 }), msk = std({ color: skin, roughness: .7 }, [0xffc090, .25]), mh = std({ color: hair, roughness: .7 }), mw = std({ color: 0xf7efe0 }), mst = std({ color: plain ? 0xe8dcc4 : 0xe77fa6 }), mbk = std({ color: 0x15100f, roughness: .7 }), mg = std({ color: 0xe7b548, roughness: .35, metalness: .55 }, [0xfff0c0, .4]);
  const mats = [mj, msu, msk, mh, mw, mst, mbk, mg];
  const hips = grp(lift, 0, .94, 0), torso = grp(hips);
  mesh(loft([[-.07, 0, .15, .1, .12], [.02, 0, .158, .1, .125], [.1, 0, .14, .09, .1]], { n: 3, color: 0xffffff }).rotateX(-PI / 2), msu, torso);
  mesh(loft([[.06, 0, .138, .092, .1], [.14, .0, .143, .095, .1], [.17, 0, .14, .09, .1]], { n: 3 }).rotateX(-PI / 2), plain ? mbk : mst, torso); // faja
  mesh(loft([[.15, 0, .146, .1, .11], [.28, .0, .17, .11, .125], [.42, 0, .188, .105, .12], [.5, 0, .165, .08, .085], [.55, 0, .07, .06, .06]], { n: 4, nr: 18 }).rotateX(-PI / 2), mj, torso);
  const shirt = mesh(loft([[.17, 0, .05, .02, .02], [.35, 0, .062, .02, .02], [.5, 0, .04, .02, .02]], { n: 3, nr: 8 }).rotateX(-PI / 2), mw, torso, 0, 0, .105, false); shirt.rotation.x = -.04; mesh(new T.BoxGeometry(.018, .3, .012), mbk, torso, 0, .33, .132, false);
  const neck = grp(torso, 0, .55, 0); mesh(new T.CylinderGeometry(.05, .06, .1, 12), msk, neck, 0, .0, .004); const head = grp(neck, 0, .03, .012); head.scale.setScalar(1.07);
  mesh(loft([[0, .01, .035, .045, .03], [.04, .005, .062, .078, .06], [.1, 0, .078, .085, .085], [.17, 0, .08, .085, .092], [.23, -.005, .06, .066, .075], [.255, -.01, .02, .02, .03]], { n: 4, nr: 16 }).rotateX(-PI / 2), msk, head);
  const nose = new T.ConeGeometry(.013, .045, 6); nose.rotateX(-.35); mesh(nose, msk, head, 0, .105, .092, false); for (const s of [-1, 1]) { mesh(new T.SphereGeometry(.0105, 8, 6), mbk, head, s * .03, .132, .079, false); const b = mesh(new T.BoxGeometry(.032, .007, .01), mh, head, s * .031, .154, .081, false); b.rotation.z = s * .12; head['brow' + (s > 0 ? 'L' : 'R')] = b; mesh(new T.SphereGeometry(.018, 8, 6), msk, head, s * .08, .115, 0, false); }
  const mouth = mesh(new T.BoxGeometry(.034, .006, .008), std({ color: 0x8a3a30 }), head, 0, .062, .078, false);
  const cap = new T.SphereGeometry(.1, 18, 12, 0, PI * 2, 0, PI * .56); cap.scale(.93, 1, 1.04); const hr = mesh(cap, mh, head, 0, .163, -.012); hr.rotation.x = -.3;
  const hat = grp(head, 0, .215, -.005); if (kind === 'picador') { mesh(new T.CylinderGeometry(.2, .2, .016, 24), std({ color: 0xd9c294 }), hat, 0, .01, 0); mesh(new T.SphereGeometry(.095, 16, 8, 0, PI * 2, 0, PI / 2), std({ color: 0xd9c294 }), hat, 0, .015, 0); mesh(new T.SphereGeometry(.03, 8, 6), mbk, hat, .1, .06, 0); } else if (plain) { const g = new T.SphereGeometry(.1, 14, 8, 0, PI * 2, 0, PI * .5); g.scale(1.05, .5, 1.15); mesh(g, std({ color: 0x5b5046 }), hat, 0, .0, .015); } else { const g = new T.CylinderGeometry(.088, .097, .075, 18); g.scale(1, 1, 1.06); mesh(g, mbk, hat, 0, .02, 0); for (const s of [-1, 1]) { const e = new T.SphereGeometry(.036, 10, 8); e.scale(1.15, .95, 1.1); mesh(e, mbk, hat, s * .104, .012, 0); } mesh(new T.SphereGeometry(.022, 8, 6), mbk, head, 0, .07, -.1); }
  const arms = []; for (const s of [1, -1]) { // s=1: izquierda (+x)
    const sh = V(s * .19, .47, 0), up = grp(lift), lo = grp(lift); mesh(limb([[-.02, .058], [.06, .062], [.18, .05], [.28, .042]], { nr: 10 }), mj, up); if (!plain) { const h = new T.SphereGeometry(.078, 12, 8); h.scale(1.05, .62, 1.1); mesh(h, mg, up, 0, .015, 0); for (let i = -2; i <= 2; i++) mesh(new T.SphereGeometry(.014, 6, 5), mg, up, s * .055, -.04, i * .026, false); }
    mesh(limb([[-.01, .043], [.1, .041], [.22, .033]], { nr: 9 }), mj, lo); mesh(limb([[.2, .035], [.235, .035]], { nr: 9 }), mw, lo); const hd = new T.SphereGeometry(.036, 10, 8); hd.scale(.85, 1.35, .75); mesh(hd, msk, lo, 0, -.275, 0); arms.push({ up, lo, sh, s }); }
  const legs = []; for (const s of [1, -1]) { const hp = grp(hips, s * .082, -.02, 0), kn = grp(hp, 0, -.43, 0); mesh(limb([[-.05, .088, 0, .105], [.08, .088, 0, .1], [.28, .066, 0, .074], [.45, .054, 0, .058]], { nr: 12 }), mj, hp); mesh(limb([[-.02, .054], [.08, .053], [.1, .05]], { nr: 10 }), mj, kn); mesh(limb([[.09, .046, -.004], [.19, .05, -.012], [.33, .034], [.43, .03]], { nr: 10 }), plain ? mj : mst, kn); const ft = loft([[-.06, 0, .03, .04, .03], [0, 0, .036, .045, .03], [.08, -.008, .04, .03, .022], [.16, -.015, .03, .014, .014], [.185, -.018, .01, .008, .01]], { n: 3, nr: 10 }); mesh(ft, mbk, kn, 0, -.46, .0); if (!plain) { const t = new T.SphereGeometry(.02, 6, 5); mesh(t, mg, kn, s * .05, -.1, 0, false); } legs.push({ hp, kn, s }); }
  return { root, lift, hips, torso, neck, head, hat, arms, legs, mats, ph: 0, kind, mouth };
}
const _a = V(), _b = V(), _c = V(), _d = V(), _q = new T.Quaternion(), DN = V(0, -1, 0);
export function reach(man, i, target, pole) { // target en el espacio de root
  const A = man.arms[i], L1 = .28, L2 = .275; man.hips.updateMatrix(); man.torso.updateMatrix(); _a.copy(A.sh).applyMatrix4(man.torso.matrix).applyMatrix4(man.hips.matrix);
  _b.copy(target).sub(_a); let d = _b.length(); const M = L1 + L2 - .003; if (d > M) { _b.multiplyScalar(M / d); d = M; } _b.normalize(); const k = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = sqrt(max(0, L1 * L1 - k * k)); _c.copy(pole || V(A.s * .5, -.7, -.6)); _c.addScaledVector(_b, -_c.dot(_b)).normalize();
  _d.copy(_a).addScaledVector(_b, k).addScaledVector(_c, h); A.up.position.copy(_a); A.up.quaternion.setFromUnitVectors(DN, _c.copy(_d).sub(_a).normalize()); A.lo.position.copy(_d); A.lo.quaternion.setFromUnitVectors(DN, _c.copy(_a).addScaledVector(_b, d).sub(_d).normalize());
}
// ---------- caballo ----------
function quilt() { const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#d3a246'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 16; i++) for (let j = 0; j < 16; j++) { const x = (i + (j % 2) / 2) * 32 + 16, y = j * 32 + 16, d = g.createRadialGradient(x - 4, y - 5, 1, x, y, 21); d.addColorStop(0, 'rgba(255,232,164,.75)'); d.addColorStop(1, 'rgba(120,76,18,.28)'); g.fillStyle = d; g.beginPath(); g.moveTo(x, y - 24); g.lineTo(x + 16, y); g.lineTo(x, y + 24); g.lineTo(x - 16, y); g.fill(); } g.strokeStyle = 'rgba(92,54,12,.7)'; g.lineWidth = 2; for (let k = -16; k < 32; k++) { g.beginPath(); g.moveTo(k * 32, 0); g.lineTo(k * 32 + 341, 512); g.moveTo(k * 32, 0); g.lineTo(k * 32 - 341, 512); g.stroke(); } g.fillStyle = '#7b1f3a'; g.fillRect(0, 0, 512, 14); g.fillRect(0, 498, 512, 14); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.wrapS = T.RepeatWrapping; t.repeat.set(2, 1); return t; }
export function makeHorse() {
  const root = new T.Group(), body = grp(root), c = (x, y, z, o) => o.set(0x7a5238).offsetHSL(0, 0, (noise(x * 5, y * 5, z * 5) - .5) * .05), m = std({ vertexColors: true, roughness: .6 });
  mesh(loft([[-1.0, 1.3, .06, .1, .14], [-.9, 1.28, .22, .24, .26], [-.6, 1.25, .28, .27, .31], [-.1, 1.22, .28, .24, .33], [.4, 1.25, .26, .28, .34], [.68, 1.3, .2, .28, .3], [.8, 1.34, .1, .16, .16]], { n: 4, nr: 20, color: c }), m, body);
  const nk = grp(body, 0, 1.42, .62); nk.rotation.x = -.78; mesh(loft([[-.1, 0, .13, .22, .22], [.25, .02, .1, .16, .16], [.62, .03, .085, .12, .11], [.74, .02, .06, .07, .07]], { n: 4, color: c }), m, nk); const hd = grp(nk, 0, .03, .68); hd.rotation.x = 1.5; mesh(loft([[-.08, 0, .06, .07, .09], [.06, 0, .085, .09, .11], [.3, 0, .062, .07, .08], [.46, 0, .058, .05, .06], [.52, 0, .03, .03, .03]], { n: 4, color: c }), m, hd);
  const bl = new T.BoxGeometry(.2, .085, .02); paint(bl, 0x5c1630); mesh(bl, m, hd, 0, .075, .07).rotation.x = -.4; for (const s of [-1, 1]) { const e = new T.ConeGeometry(.026, .11, 7); paint(e, 0x5a3a26); mesh(e, m, hd, s * .05, .12, -.05); }
  const mane = loft([[-.05, .22, .025, .05, .05], [.3, .18, .03, .06, .05], [.66, .15, .02, .04, .04]], { n: 3, nr: 8, color: 0x1d1210 }); mesh(mane, m, nk);
  const peto = loft([[-.98, 1.02, .34, .34, .52], [-.6, 1.02, .42, .36, .56], [0, 1.02, .43, .34, .57], [.5, 1.02, .42, .38, .56], [.82, 1.05, .34, .36, .5]], { n: 4, nr: 24, pow: .7, cap: false, color: (x, y, z, o) => o.set(0xffffff) }); const pm = std({ map: quilt(), side: T.DoubleSide, roughness: .92 }); mesh(peto, pm, body);
  const legs = []; for (const [x, z] of [[.16, .55], [-.16, .55], [.16, -.72], [-.16, -.72]]) { const hip = grp(body, x, 1.0, z), kn = grp(hip, 0, -.48, 0); mesh(limb([[-.1, .1, 0, .13], [.2, .075, 0, .09], [.48, .05]], { color: 0x6a4630 }), m, hip); mesh(limb([[-.02, .05], [.2, .036], [.38, .045], [.42, .06], [.48, .065]], { color: 0x1f1411 }), m, kn); legs.push({ hip, kn }); }
  const tail = mesh(limb([[0, .03], [.2, .07], [.55, .05], [.8, .01]], { color: 0x1d1210 }), m, body, 0, 1.4, -1.0); tail.rotation.x = .25;
  const man = makeMan({ suit: 0x6b5a8c, kind: 'picador' }); man.root.position.set(0, .62, -.1); body.add(man.root); for (const l of man.legs) { l.hp.rotation.set(-.9, 0, l.s * .62); l.kn.rotation.x = .85; }
  const lance = grp(body, -.3, 1.6, .1); const rod = new T.CylinderGeometry(.017, .02, 2.7, 8); rod.rotateX(PI / 2); rod.translate(0, 0, .55); mesh(rod, std({ color: 0xc9975a }), lance); const tip = new T.SphereGeometry(.04, 8, 6); mesh(tip, std({ color: 0x8a8f96, metalness: .6, roughness: .4 }), lance, 0, 0, 1.88);
  return { root, body, legs, man, lance, neck: nk, ph: 0 };
}
// ---------- tela (verlet) ----------
// Tela pesada: estructura, cizalla y flexión, rozamiento con el aire según la cara que lo empuja y un ruedo de vuelo con más peso.
// La muleta va cosida a un palo (borde de arriba rígido). El capote lo sujetan las dos manos y el resto cuelga y vuela.
export class Cloth {
  constructor(w, h, c1, c2, nx = 13, ny = 10, o = {}) {
    Object.assign(this, { w, h, nx, ny, rod: !!o.rod, drag: o.drag || 2.4, damp: o.damp || .992 }); const n = nx * ny; this.p = new Float32Array(n * 3); this.q = new Float32Array(n * 3); this.im = new Float32Array(n); const g = this.g = new T.PlaneGeometry(1, 1, nx - 1, ny - 1); this.dx = w / (nx - 1); this.dy = h / (ny - 1); this.dd = Math.hypot(this.dx, this.dy);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) this.im[j * nx + i] = j === ny - 1 ? 1 / (o.hem || 1.8) : 1;
    const C = this.C = []; const add = (a, b, L, k) => C.push(a, b, L, k);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const k = j * nx + i; if (i < nx - 1) add(k, k + 1, this.dx, 1); if (j < ny - 1) add(k, k + nx, this.dy, 1); if (i < nx - 1 && j < ny - 1) { add(k, k + nx + 1, this.dd, .7); add(k + 1, k + nx, this.dd, .7); } if (i < nx - 2) add(k, k + 2, this.dx * 2, o.bend || .22); if (j < ny - 2) add(k, k + nx * 2, this.dy * 2, o.bend || .22); }
    this.Ca = new Float32Array(C);
    const mk = (c, side) => rim(new T.MeshStandardMaterial({ color: c, roughness: .72, side, shadowSide: T.DoubleSide }), 0xffc8a0, .18); this.m1 = mk(c1, T.FrontSide); this.m2 = mk(c2, T.BackSide); this.obj = new T.Group(); const a = new T.Mesh(g, this.m1), b = new T.Mesh(g, this.m2); a.castShadow = true; a.frustumCulled = b.frustumCulled = false; a.receiveShadow = b.receiveShadow = true; this.obj.add(a, b); this.first = true; this.pa = V(); this.pb = V(); this.pin = [];
  }
  // A: la mano que sujeta (borde cerca del cuerpo). B: la otra punta del palo, o la otra mano del capote.
  step(dt, A, B, wind, cols) {
    const { p, q, nx, ny, dx, dy, im } = this, n = nx * ny, Ca = this.Ca;
    if (this.first) { this.first = false; this.pa.copy(A); this.pb.copy(B); for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const k = (j * nx + i) * 3, t = i / (nx - 1); p[k] = q[k] = A.x + (B.x - A.x) * t; p[k + 1] = q[k + 1] = A.y + (B.y - A.y) * t - j * dy; p[k + 2] = q[k + 2] = A.z + (B.z - A.z) * t; } }
    const h = min(dt, .033), N = 3, nm = this.g.attributes.normal ? this.g.attributes.normal.array : null, a0 = this.pa.clone(), b0 = this.pb.clone(), mid = this.rod ? 0 : Math.round((nx - 1) * .36);
    for (let it = 0; it < N; it++) {
      const s = h / N, s2 = s * s, u = (it + 1) / N, ax = a0.x + (A.x - a0.x) * u, ay = a0.y + (A.y - a0.y) * u, az = a0.z + (A.z - a0.z) * u, bx = b0.x + (B.x - b0.x) * u, by = b0.y + (B.y - b0.y) * u, bz = b0.z + (B.z - b0.z) * u;
      for (let i = 0; i < n; i++) { if (i < nx && this.fijo(i, mid)) continue; const k = i * 3; const dm = this.damp; let vx = (p[k] - q[k]) * dm, vy = (p[k + 1] - q[k + 1]) * dm, vz = (p[k + 2] - q[k + 2]) * dm; q[k] = p[k]; q[k + 1] = p[k + 1]; q[k + 2] = p[k + 2];
        let fx = 0, fy = -9.8, fz = 0; if (nm) { const rx = vx / s - wind.x, ry = vy / s - wind.y, rz = vz / s - wind.z, Nx = nm[k], Ny = nm[k + 1], Nz = nm[k + 2], d = (rx * Nx + ry * Ny + rz * Nz) * this.drag * im[i]; fx -= Nx * d + rx * .08; fy -= Ny * d + ry * .08; fz -= Nz * d + rz * .08; }
        p[k] += vx + fx * s2; p[k + 1] += vy + fy * s2; p[k + 2] += vz + fz * s2; }
      // los agarres
      for (let i = 0; i < nx; i++) { if (!this.fijo(i, mid)) continue; const k = i * 3; let t; if (this.rod) { t = i / (nx - 1); p[k] = ax + (bx - ax) * t; p[k + 1] = ay + (by - ay) * t; p[k + 2] = az + (bz - az) * t; } else if (i <= 1) { t = i / Math.max(1, mid); p[k] = ax + (bx - ax) * t; p[k + 1] = ay + (by - ay) * t; p[k + 2] = az + (bz - az) * t; } else { t = (i - mid) * dx; const L = Math.hypot(bx - ax, by - ay, bz - az) || 1; p[k] = bx + (bx - ax) / L * t; p[k + 1] = by + (by - ay) / L * t; p[k + 2] = bz + (bz - az) / L * t; } q[k] = p[k]; q[k + 1] = p[k + 1]; q[k + 2] = p[k + 2]; }
      for (let r = 0; r < 5; r++) { for (let c = 0; c < Ca.length; c += 4) { const a = Ca[c] * 3, b = Ca[c + 1] * 3, ia = Ca[c] < nx && this.fijo(Ca[c], mid) ? 0 : im[Ca[c]], ib = Ca[c + 1] < nx && this.fijo(Ca[c + 1], mid) ? 0 : im[Ca[c + 1]], w = ia + ib; if (!w) continue; const x = p[b] - p[a], y = p[b + 1] - p[a + 1], z = p[b + 2] - p[a + 2], d = Math.sqrt(x * x + y * y + z * z) || 1e-6, e = (d - Ca[c + 2]) / d * Ca[c + 3] / w; p[a] += x * e * ia; p[a + 1] += y * e * ia; p[a + 2] += z * e * ia; p[b] -= x * e * ib; p[b + 1] -= y * e * ib; p[b + 2] -= z * e * ib; }
        for (const c of cols) for (let i = nx; i < n; i++) { const k = i * 3, x = p[k] - c.x, y = p[k + 1] - c.y, z = p[k + 2] - c.z, d = Math.sqrt(x * x + y * y + z * z); if (d < c.r) { const e = c.r / (d || 1); p[k] = c.x + x * e; p[k + 1] = c.y + y * e; p[k + 2] = c.z + z * e; } } }
      for (let i = nx; i < n; i++) if (p[i * 3 + 1] < .025) { p[i * 3 + 1] = .025; q[i * 3] += (p[i * 3] - q[i * 3]) * .6; q[i * 3 + 2] += (p[i * 3 + 2] - q[i * 3 + 2]) * .6; }
    }
    this.pa.copy(A); this.pb.copy(B); this.g.attributes.position.array.set(p); this.g.attributes.position.needsUpdate = true; this.g.computeVertexNormals();
  }
  fijo(i, mid) { return this.rod || i <= 1 || i === mid || i === mid + 1; }
}
