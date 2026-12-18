import { humano, zeroJ, SUERTES } from './torero.js';
// Lógica de la lidia. Sin gráficos: se puede ejecutar en node.
export const R = 21;
export const BUR = [0.7, 2.27, 3.84, 5.41];
export const PI = Math.PI, TAU = PI * 2;
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const wrap = a => { a = (a + PI) % TAU; return a < 0 ? a + PI : a - PI; };
const rad = d => d * PI / 180;
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

export const BULLS = [
  { id: 'astifino', name: 'Astifino', kg: 518, pelo: 'Negro zaino', vel: 1, giro: 1, fza: 1, sen: 16, txt: 'Equilibrado. Hace todo bien y nada regalado.' },
  { id: 'jaramago', name: 'Jaramago', kg: 467, pelo: 'Colorado', vel: 1.13, giro: 1.14, fza: .82, sen: 12, txt: 'Ligero y pronto. Se revuelve en un palmo, pero se agota.' },
  { id: 'nubarron', name: 'Nubarrón', kg: 604, pelo: 'Cárdeno', vel: .94, giro: .88, fza: 1.32, sen: 12, txt: 'Un camión. Tumba caballos, aunque le cuesta girar.' },
  { id: 'requeson', name: 'Requesón', kg: 495, pelo: 'Jabonero', vel: .97, giro: 1.02, fza: .92, sen: 34, txt: 'El listo. Aprende pronto que detrás del trapo hay un señor.' },
];
// react: lo que tarda en leerte. foot: lo rápido que quita el cuerpo. gap: lo cerca que se pasa al toro.
export const FOES = [
  { id: 'pardillo', read: .15, name: 'Nicasio Pardillo', alias: 'Pardillito', plaza: 'Portátil de Valdehigos', zafa: .25, react: .39, foot: 1.95, gap: 1.06, arte: .85, dist: 7.5, ego: 1, feint: .25, lunge: .58, wind: .15, suit: 0x2f9e8f, hair: 0x2a1a12, txt: 'Debuta con caballos y le tiemblan las medias. Reacciona tarde.' },
  { id: 'candiles', read: .35, name: 'Paco Candiles', alias: 'Candilejo', plaza: 'Plaza de Almendralón', zafa: .4, react: .34, foot: 2.3, gap: 1.1, arte: 1, dist: 7, ego: 1.7, feint: .4, lunge: .54, wind: .3, suit: 0xd8573c, hair: 0x15100e, txt: 'Torea para el tendido. En cuanto le aplauden, te da la espalda.' },
  { id: 'notario', read: 0.55, name: 'Fermín Oropel', alias: 'El Notario', plaza: 'Plaza de Montearroz', zafa: .6, react: .29, foot: 2.65, gap: 1.22, arte: .92, dist: 8, ego: .6, feint: .5, lunge: .5, wind: .2, suit: 0x6b7f94, hair: 0x4a4038, txt: 'Frío y correcto. No se fía nunca y no deja el cuerpo a la vista.' },
  { id: 'centella', read: 0.55, name: 'Lázaro Centella', alias: 'Centellita', plaza: 'Plaza de Puerto Claro', zafa: .7, react: .27, foot: 2.75, gap: 1.1, arte: 1.2, dist: 6, ego: 1.5, feint: .55, lunge: .47, wind: .75, suit: 0x8a3fb0, hair: 0x1a0f0a, txt: 'Se pasa los pitones por la faja. En esta plaza sopla el viento.' },
  { id: 'mudo', read: 0.75, name: 'Eusebio Callado', alias: 'El Mudo', plaza: 'Plaza de Ciudad Vieja', zafa: .85, react: .23, foot: 3.1, gap: 1.18, arte: 1.15, dist: 8.5, ego: .8, feint: .65, lunge: .44, wind: .35, suit: 0x24406e, hair: 0x6e6660, txt: 'Cita de lejos y no dice ni mu. Cambia la tela de mano sin avisar.' },
  { id: 'luna', read: 0.95, name: 'Baltasar Luna', alias: 'Maestro Luna', plaza: 'Monumental del Reino', zafa: 1, react: .2, foot: 3.25, gap: 1.18, arte: 1.3, dist: 7.5, ego: 1.05, feint: .75, lunge: .41, wind: .45, suit: 0xf0e6d2, hair: 0x8c8780, txt: 'Veinte años mandando. Si lo coges a él, te ponen una calle.' },
];
export const MALETILLA = { id: 'maletilla', name: 'El maletilla', alias: 'de prácticas', plaza: 'Plaza de tientas', zafa: .1, react: .55, foot: 1.1, gap: .94, arte: .5, dist: 7, ego: 1, feint: 0, lunge: .8, wind: 0, suit: 0x8f7a5c, hair: 0x3a2416, txt: '' };
export const DIFF = { suave: { react: 1.3, foot: .82, zafa: .6, dmg: .75, lunge: 1.2 }, normal: { react: 1, foot: 1, zafa: 1, dmg: 1, lunge: 1 }, dura: { react: .84, foot: 1.12, zafa: 1.25, dmg: 1.2, lunge: .88 } };

const F0 = v => v == null ? .5 : v;
const FUERA = new Set(['o', 'f', 'diff', 'up', 'ev', 'hist', 'rnd', 'J', 'ht', 'hb', 'red', 'practice', 'sVel', 'sGiro', 'sFza', 'windBase', 'pull', 'steer']);
export class Sim {
  constructor(o) {
    this.o = o; this.sd = (o.seed || 1) | 0; this.ht = !!o.ht; this.hb = o.hb !== false; this.manual = this.ht && o.manual !== false; this.lluvia = !!o.lluvia; this.lag = 0; this.llama = -9; this.J = zeroJ();
    this.rnd = () => { this.sd = this.sd + 0x6D2B79F5 | 0; const q = this.sd; let t = Math.imul(q ^ q >>> 15, 1 | q); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const b = o.bull, u = this.up = Object.assign({ fza: 0, vel: 0, giro: 0, sen: 0, tem: 0, pie: 0, val: 0, esp: 0 }, o.up), d = this.diff = DIFF[o.diff || 'normal'];
    this.ap = ({ requeson: 1.5, abogado: 1.7, ministro: 1.7 }[b.id] || 1) * (b.gAp || 1); this.rec = b.rec || 0; this.fij = b.fij || 0; // lo que aprende, lo largo que embiste, lo pegado que va a la tela
    this.sVel = b.vel * (1 + u.vel * .035); this.sGiro = b.giro * (1 + u.giro * .05) * (o.lluvia ? .93 : 1); this.sFza = b.fza * (1 + u.fza * .09);
    this.practice = o.mode === 'practice';
    this.f = Object.assign({}, o.foe); this.f.react *= d.react; this.f.foot *= d.foot; this.f.lunge *= d.lunge; this.f.zafa = Math.min(1.15, F0(this.f.zafa) * d.zafa); if (o.lluvia) this.f.foot *= .92;
    this.time = 0; this.ev = []; this.over = null; this.slow = 1; this.hist = [];
    this.bull = { x: 0, z: -R + 2.5, h: 0, v: 0, st: 'free', t: 0, pow: 0, vmax: 0, toss: 0, tside: 0, tcd: 0, al: 100, fz: 100, br: b.br0 || 28, se: clamp(b.sen + u.sen * 6, 0, 90), idle: 0, run: 0, sticks: 0, shake: 0, passed: 0 };
    this.pub = 20; this.faena = 0; this.avisos = 0; this.pass = 0; this.link = 0; this.lastPass = -9; this.tossN = 0; this.banN = 0; this.puyas = 0;
    this.stats = { pases: 0, derrotes: 0, cogidas: 0, sustos: 0, derribo: 0, pares: 0, banCog: 0, metros: 0, quites: 0, bestLink: 0, templados: 0, remates: 0, adornos: 0, tablas: 0, naturales: 0, pitos: 0, enganchones: 0 };
    this.petition = 0; this.petCh = 0; this.killN = 0;
    this.windDir = this.rnd() * TAU; this.wind = 0; this.gust = 0;
    this.windBase = o.wind == null ? this.f.wind : o.wind;
    this.foe = { x: 0, z: 4, h: PI, st: 'hide', t: 0, side: 1, valor: 3, conf: 12, cx: 0, cz: 0, cy: 0, vx: 0, vz: 0, capote: true, goal: null, low: 1, series: 0, y: 0, spin: 0, out: false, bur: 0, cited: 0, mv: 0, pose: 'stand' };
    Object.assign(this.foe, { valor: this.maxV(), cape: 1, rch: 1.1, sue: 0, go: false, tem: 0, tg: 0, steps: 0, view: PI, inv: 0 }); this.hideAt(0); this.pic = null; this.ban = null; this.tc = 0; this.tt = 0; this.gap = 0; this.kill = null;
    this.setTercio(this.practice ? 3 : o.desde || 1); if (o.desde > 1) { const B = this.bull; B.fz = o.desde === 3 ? 62 : 82; B.br = o.desde === 3 ? 52 : 40; if (o.desde === 3) { this.pub = 32; B.sticks = 3; } }
  }
  emit(t, d) { this.ev.push(Object.assign({ t }, d)); }
  hideAt(i) { const f = this.foe, a = BUR[i]; f.bur = i; f.x = Math.sin(a) * (R + .55); f.z = Math.cos(a) * (R + .55); }
  local(p, q = this.bull) { const dx = p.x - q.x, dz = p.z - q.z, s = Math.sin(q.h), c = Math.cos(q.h); return { lz: dx * s + dz * c, lx: -dx * c + dz * s, d: Math.hypot(dx, dz) }; }
  setTercio(n) {
    if (this.o.hasta && n > this.o.hasta && !this.over) return this.end('tercio');
    this.tercio = n; this.tt = 0; const f = this.foe;
    this.emit('tercio', { n });
    if (n === 1) {
      f.capote = true; f.out = false; f.st = 'hide'; f.t = -1.2; f.sue = 0; if (this.ht) this.hEnter(0, 5);
      const a = 1.5; this.pic = { x: Math.sin(a - 1.4) * (R - 1.9), z: Math.cos(a - 1.4) * (R - 1.9), h: a, st: 'wait', t: 0, push: 0, on: false, n: 0, fall: 0, a };
    } else if (n === 2) { f.out = true; if (f.st !== 'hide' && f.st !== 'down' && f.st !== 'air') this.flee(); if (this.pic && this.pic.st !== 'gone') this.pic.st = 'leave'; this.gap = 2.6; this.banLeft = 3; }
    else { f.capote = false; f.out = false; f.st = 'hide'; f.t = -1.5; f.sue = 0; f.rep = []; if (this.ht) this.practice ? this.hEnter(0, 3) : this.hEnter(); this.ban = null; this.faena = this.practice ? 0 : this.faena * .4; }
  }
  flee() { const f = this.foe; let best = 0, bd = 1e9; BUR.forEach((a, i) => { const d = Math.hypot(Math.sin(a) * R - f.x, Math.cos(a) * R - f.z); if (d < bd) { bd = d; best = i; } }); f.bur = best; f.st = 'flee'; f.t = 0; }
  step(dt, inp, J) {
    if (J) this.J = J; J = this.J;
    if (this.over) { this.over.t += dt; this.cloth(dt); return; }
    this.time += dt; this.tt += dt;
    const b = this.bull, f = this.foe;
    // viento
    const g = .5 + .5 * Math.sin(this.time * .9 + Math.sin(this.time * .37) * 2.2) * Math.sin(this.time * .53 + 1.3);
    this.wind = this.windBase * (.35 + g * .9); const gust = this.windBase > .12 && this.windBase * g > .30 && g > .62;
    if (gust && !this.gust) this.emit('racha'); this.gust = gust ? 1 : 0;
    this.bullStep(dt, inp);
    if (!this.red) this.hist.push(b.x, b.z, b.h, this.time); if (this.hist.length > 4 * 400) this.hist.splice(0, 4 * 100);
    if (this.pic) this.picStep(dt, inp);
    if (this.ban || this.tercio === 2) this.banStep(dt);
    if (this.kill) this.killStep(dt, inp, J); else if (this.ht) this.hStep(dt, J); else this.foeStep(dt);
    this.cloth(dt); this.meters(dt); this.flow(dt);
    // sentido: cuanto más sabes, más lento ves el embroque
    let s = 1; const tg = f.st === 'pass' ? f : this.ban && this.ban.st === 'run' ? this.ban : null;
    if (tg) { const L = this.local(tg), tta = L.lz / Math.max(4, b.v + (tg === f ? 0 : 5)); if (L.lz > .2 && tta < .6 && Math.abs(L.lx) < 2.6) s = this.ht ? (this.hb ? .86 : .84 - .015 * this.up.tem) : 1 - (.22 + .42 * b.se / 100); }
    if (this.kill && this.kill.ph === 'go') s = 1 - .35 * b.se / 100;
    if (this.hitStop > 0) { this.hitStop -= dt; s = .22; }
    this.slow = s;
  }
  past(delay) { const h = this.hist, t = this.time - delay; for (let i = h.length - 4; i >= 0; i -= 4) if (h[i + 3] <= t) return { x: h[i], z: h[i + 1], h: h[i + 2] }; return this.bull; }
  target() { const f = this.foe, b = this.bull; if (this.ban && (this.ban.st === 'run' || this.ban.st === 'cite' || this.ban.st === 'mano')) return this.ban; if (f.st === 'hide' || f.st === 'flee' || f.st === 'down' || f.st === 'air') { if (this.pic && this.pic.st === 'stand') return this.pic; return this.ban || null; }
    if (this.pic && this.pic.st === 'stand') { const a = this.local(f), c = this.local(this.pic); const ang = L => Math.abs(Math.atan2(L.lx, L.lz)); if (ang(c) < ang(a) - .15) return this.pic; } return f; }
  bullStep(dt, I) {
    const b = this.bull, fz = .72 + .28 * b.fz / 100; b.t += dt; b.tcd = Math.max(0, b.tcd - dt);
    if (b.toss > 0) b.toss = Math.max(0, b.toss - dt); else b.gana = 0;
    b.hum = !!(I.hum && !this.kill && (b.st === 'charge' || b.st === 'free' || b.st === 'brake' || b.st === 'recover')); if (b.hum) b.humT = this.time; // humillar: la cara por el suelo
    if ((I.tossL || I.tossR) && b.tcd <= 0 && b.st !== 'stun' && !this.kill) { b.gana = this.time - (b.humT || -9) < .35 ? 1 : 0; b.toss = .34; b.tcd = .6; b.tside = I.tossR ? 1 : -1; b.al = Math.max(0, b.al - 3); this.stats.derrotes++; this.emit('derrote'); }
    let turn = 0, tv = 0, acc = 7;
    const busy = this.kill;
    if (busy) { b.st = 'free'; b.v *= Math.exp(-6 * dt); b.al = Math.min(100, b.al + 10 * dt); const a = Math.atan2(this.foe.x - b.x, this.foe.z - b.z); b.h += clamp(wrap(a - b.h), -2 * dt, 2 * dt); }
    else if (b.st === 'free' || b.st === 'scrape') {
      if (I.hold && b.al > 8) {
        if (b.st !== 'scrape') { b.st = 'scrape'; b.t = 0; b.pow = 0; this.emit('escarba'); }
        const cap = clamp(b.al / 55, .25, 1); b.pow = Math.min(cap, b.pow + dt / .95); tv = 0; acc = 12; b.al = Math.min(100, b.al + 7 * dt);
        const tg = this.target();
        if (tg) { const s = b.se / 100, px = tg === this.foe ? lerp(tg.cx, tg.x, s) : tg.x, pz = tg === this.foe ? lerp(tg.cz, tg.z, s) : tg.z; const e = wrap(Math.atan2(px - b.x, pz - b.z) - b.h); if (!I.turn) b.h += clamp(e * 6, -rad(165) * this.sGiro, rad(165) * this.sGiro) * dt; }
        turn = I.turn * rad(60);
      } else if (b.st === 'scrape') {
        if (b.pow > .22) { b.st = 'charge'; b.t = 0; b.run = 0; b.passed = 0; b.v = Math.max(b.v, 4); b.vmax = lerp(6.2, 11.2, b.pow) * this.sVel * fz; b.al = Math.max(0, b.al - 14 - 16 * b.pow); b.fz = Math.max(0, b.fz - 1.2 / this.sFza); b.idle = 0; this.emit('embiste', { p: b.pow }); }
        else b.st = 'free';
      } else {
        tv = I.fwd > 0 ? 3.1 * I.fwd : 1.3 * I.fwd; turn = I.turn * rad(b.v > 1.5 ? 135 : 165) * this.sGiro;
        b.al = Math.min(100, b.al + (Math.abs(b.v) < .6 ? 21 : 13) * (.6 + .4 * b.fz / 100) * dt);
        if (I.brake && b.tcd <= 0 && I.turn) { b.h -= I.turn * rad(120) * dt; }
      }
    } else if (b.st === 'charge') {
      tv = b.vmax; acc = 15; b.run += b.v * dt; this.stats.metros += b.v * dt;
      turn = I.turn * rad(this.ht ? (this.hb ? 50 : 66) : 61) * this.sGiro * (1 - .022 * b.v);
      // el instinto: la tela tira de ti
      const tg = this.foe;
      this.eng = 0; if (this.manual && (tg.st === 'pass' || tg.st === 'cite')) { const c = this.local({ x: tg.cx, z: tg.cz }), lead = c.lz - 1.35; this.eng = c.lz > .5 && Math.abs(c.lx) < 1.4 + Math.max(0, lead) * .3 && lead > -.4 && lead < 3.2 ? 1 : 0; this.lead = lead; }
      b.sig = 0; if (this.manual && this.eng && (this.hb || I.sigue) && this.local(tg).d < 6.5) { const cs = Math.hypot(tg.vx, tg.vz), lo = (this.hb ? 4.1 : 2.9) * this.sVel * (1 + this.rec * .04); tv = Math.max(lo, Math.min(tv, cs * .95 + (this.hb ? 2.4 : 1.3) + Math.max(0, this.lead - .4) * 1.6)); acc = 24; turn *= this.hb ? 1.4 * (1 + this.fij * .07) : 2 * (1 + this.fij * .05); b.sig = 1; }
      if (b.hum) { tv *= .93; turn *= 1.2; if (b.sig) b.br = Math.min(100, b.br + 2.6 * dt); } // humillando sigue mejor la tela y gana bravura, pero va algo más despacio
      if (tg.st === 'pass' || tg.st === 'cite' || tg.st === 'zafa') { const dx = tg.cx - b.x, dz = tg.cz - b.z, d = Math.hypot(dx, dz), e = wrap(Math.atan2(dx, dz) - b.h); if (d < 9 && d > .8 && Math.abs(e) < 1.1) { const p = rad(40) * (1 - .85 * b.se / 100) * (this.gust ? .3 : 1) * (this.ht ? (this.manual ? (this.eng ? .55 + .75 * clamp(Math.hypot(tg.vx, tg.vz) / 2.5, 0, 1) : .25) : tg.go ? .6 + .65 * tg.tem : .85) * this.suerte().tira * (1 + this.up.tem * .05) : 1); this.pull = clamp(e * 3, -p, p); b.h += this.pull * dt; } else this.pull = 0; } else this.pull = 0;
      if (I.brake && b.t > .15) { b.st = 'brake'; b.t = 0; b.al = Math.max(0, b.al - 6); this.emit('freno'); }
      else if (b.t > (b.sig ? 6 : 2.7) * (1 + this.rec * .08) || (b.passed && this.time - b.passed > (b.sig ? 1.4 : .42) * (1 + this.rec * .2)) || (b.t > .5 && b.v < 1)) { b.st = 'recover'; b.t = 0; b.sig = 0; }
    } else if (b.st === 'brake') { tv = 0; acc = 24; turn = I.turn * rad(235) * this.sGiro; if (b.t > .5) { b.st = 'free'; b.t = 0; } }
    else if (b.st === 'recover') { tv = 2; acc = 17; turn = I.turn * rad(110) * this.sGiro; if (b.v < 3.2) { b.st = 'free'; b.t = 0; } }
    else if (b.st === 'stun') { tv = 0; acc = 30; if (b.t > .75) { b.st = 'free'; b.t = 0; } }
    else if (b.st === 'push') { tv = 0; acc = 60; }
    b.h = wrap(b.h - turn * dt); this.steer = I.turn;
    b.v += clamp(tv - b.v, -acc * dt, acc * dt);
    const x0 = b.x, z0 = b.z; b.x += Math.sin(b.h) * b.v * dt; b.z += Math.cos(b.h) * b.v * dt;
    if (b.st === 'free' || b.st === 'scrape' || b.st === 'stun') this.lejos(x0, z0, dt);
    if (b.st === 'free' && Math.abs(b.v) < 4) b.idle += dt; if (b.st === 'charge' || b.st === 'push') b.idle = 0;
    // tablas y burladeros
    const hx = b.x + Math.sin(b.h) * 1.25, hz = b.z + Math.cos(b.h) * 1.25, hr = Math.hypot(hx, hz);
    const bump = (nx, nz, pen) => { const into = -(Math.sin(b.h) * nx + Math.cos(b.h) * nz) * b.v; b.x += nx * pen; b.z += nz * pen; if (into > 6 && b.st !== 'stun') { b.st = 'stun'; b.t = 0; b.v = -1.5; b.fz = Math.max(1, b.fz - 2.5 / this.sFza); this.stats.tablas++; this.emit('tablas', { x: hx, z: hz }); } else if (b.v > 0) b.v *= Math.exp(-5 * dt); };
    if (hr > R - .15) bump(-hx / hr, -hz / hr, hr - (R - .15));
    const br = Math.hypot(b.x, b.z); if (br > R - .75) { b.x *= (R - .75) / br; b.z *= (R - .75) / br; }
    for (const a of BUR) { const x = Math.sin(a) * (R - .75), z = Math.cos(a) * (R - .75), dx = hx - x, dz = hz - z, d = Math.hypot(dx, dz) || 1; if (d < 1.25) bump(dx / d, dz / d, 1.25 - d); }
  }
  // Andando no se llega al hombre: solo embistiendo. Se quita lo que avanza hacia él.
  cuerpos() { const f = this.foe, n = this.ban, L = []; if (!this.kill && ['cite', 'walk', 'settle', 'zafa', 'desplante', 'pass', 'stumble'].includes(f.st)) L.push(f); if (n && ['mano', 'cite', 'run', 'away'].includes(n.st)) L.push(n); return L; }
  lejos(x0, z0, dt) { const b = this.bull, M = 3.3; for (const p of this.cuerpos()) { const hx = b.x + Math.sin(b.h) * 1.25 - p.x, hz = b.z + Math.cos(b.h) * 1.25 - p.z, d = Math.hypot(hx, hz) || 1; if (d >= M) continue; const nx = hx / d, nz = hz / d, mv = (b.x - x0) * nx + (b.z - z0) * nz; if (mv < 0) { b.x -= nx * mv; b.z -= nz * mv; if (b.v > 0) b.v *= Math.exp(-8 * dt); b.cerca = 1; } } }
  hitTest(p) { // ¿lo tienen los pitones?
    const b = this.bull, L = this.local(p); L.act = b.toss > .05 && b.toss < .31; const w = .38 + (L.act && Math.sign(L.lx) === b.tside ? (this.ht ? (this.hb ? .34 : .44) : .46) + (b.gana ? .2 : 0) : 0);
    L.hit = L.lz > .4 && L.lz < (L.act && b.gana ? 2.3 : 2.05) && Math.abs(L.lx) < w && (b.st === 'charge' || b.st === 'brake' || b.st === 'recover') && (b.v > 4 || L.act); return L;
  }
  throwMan(p, L) { const b = this.bull; p.st = 'air'; p.t = 0; p.y = .4; p.vy = (6.4 + b.v * .12) * (b.gana ? 1.18 : 1); const k = b.toss > 0 ? b.tside : Math.sign(L.lx) || 1; p.ax = Math.sin(b.h) * (2 + b.v * .22) - Math.cos(b.h) * k * 1.8; p.az = Math.cos(b.h) * (2 + b.v * .22) + Math.sin(b.h) * k * 1.8; p.spin = 0; p.spinV = 7 + this.rnd() * 4; this.hitStop = .16; }
  airStep(p, dt) { p.vy -= 13 * dt; p.y += p.vy * dt; p.x += p.ax * dt; p.z += p.az * dt; p.spin += p.spinV * dt; const r = Math.hypot(p.x, p.z); if (r > R - .6 && !p.over) { p.x *= (R - .6) / r; p.z *= (R - .6) / r; } if (p.y <= 0 && p.vy < 0) { p.y = 0; p.st = 'down'; p.t = 0; this.emit('suelo', { x: p.x, z: p.z }); } }
  // ---------- torero ----------
  pickGoal(near) {
    const f = this.foe, b = this.bull; let x, z;
    if (this.tercio === 1 && this.pic && this.pic.st === 'stand') { const p = this.pic, r = 7 + this.rnd() * 2, a = p.a + (this.rnd() - .5) * .9; x = p.x - Math.sin(a) * r; z = p.z - Math.cos(a) * r; }
    else { const a = Math.atan2(-b.x, -b.z) + (this.rnd() - .5) * (near ? 1 : 1.6), d = near ? 5 : this.f.dist; x = b.x + Math.sin(a) * d; z = b.z + Math.cos(a) * d; }
    const r = Math.hypot(x, z), m = R - 5.5; if (r > m) { x *= m / r; z *= m / r; } f.goal = { x, z };
  }
  beginPass(ready) {
    const f = this.foe, L = this.local(f), c = f.conf / 100; f.desp = f.st === 'desplante';
    f.st = 'pass'; f.t = 0; f.ready = ready; f.run0 = L.d; f.crossed = false; f.changed = false; f.shoved = false; f.minL = 9;
    f.rE = this.f.react * (.92 + this.rnd() * .16) + (ready ? 0 : .1) + (this.gust ? .12 : 0) + (f.desp ? .3 : 0);
    f.fE = this.f.foot * (1 - .4 * c) * (f.desp ? .45 : 1); f.gE = this.f.gap * (1 - .2 * c);
    f.remate = f.series >= 3 && this.rnd() < .5 || f.series >= 5;
    const q = clamp((6 - L.d) / 4, 0, 1) * (f.desp ? 0 : 1), z = F0(this.f.zafa); f.rE *= 1 - (.35 + .25 * z) * q; f.fE *= 1 + (.7 + .5 * z) * q; f.salta = this.rnd() < .12 + .6 * z && !f.desp; f.hop = 0;
    if (!ready) { const l = L.lx; f.side = l > 0 ? -1 : 1; }
    f.willSwap = ready && this.f.id === 'mudo' || ready && this.rnd() < .12 ? this.rnd() < .5 : false;
  }
  // Con el toro encima no se queda quieto: hacia atrás y hacia el lado, sin darle la espalda.
  ganaTerreno(dt, L, v) {
    const f = this.foe, b = this.bull, ux = (f.x - b.x) / (L.d || 1), uz = (f.z - b.z) / (L.d || 1), rx = -Math.cos(b.h), rz = Math.sin(b.h); if (!f.lado || f.t < .05) f.lado = Math.abs(L.lx) > .25 ? Math.sign(L.lx) : -f.side;
    const la = L.lz > -.5 ? clamp(1.5 - Math.abs(L.lx) / 3, .25, 1.2) : .3; let x = ux * .85 + rx * f.lado * la, z = uz * .85 + rz * f.lado * la; const r = Math.hypot(f.x, f.z) || 1, nx = f.x / r, nz = f.z / r, out = x * nx + z * nz, w = clamp((r - (R - 6)) / 3.5, 0, 1);
    if (out > 0 && w > 0) { x -= nx * out * w * 1.15; z -= nz * out * w * 1.15; const tx = -nz, tz = nx, s = Math.sign(x * tx + z * tz) || 1; x += tx * s * w * .8; z += tz * s * w * .8; } const d = Math.hypot(x, z) || 1; f.x += x / d * v * dt; f.z += z / d * v * dt; f.mv = v;
  }
  foeStep(dt) {
    const f = this.foe, b = this.bull, F = this.f; f.t += dt; f.mv = 0; f.pose = 'stand';
    const L = this.local(f), face = Math.atan2(b.x - f.x, b.z - f.z), charging = b.st === 'charge';
    const turnTo = (a, r = 7) => { f.h += clamp(wrap(a - f.h), -r * dt, r * dt); };
    const go = (x, z, sp) => { const dx = x - f.x, dz = z - f.z, d = Math.hypot(dx, dz); if (d < .12) return true; const s = Math.min(d, sp * dt); f.x += dx / d * s; f.z += dz / d * s; f.mv = sp; return d < .3; };
    const threat = charging && L.lz > .6 && L.lz < 13 && Math.abs(L.lx) < 1.2 + L.lz * .32;
    const z0 = F0(F.zafa), cerca = 3.3 + 1.5 * z0, vz = 3.5 + 1.5 * z0, apura = !charging && b.st !== 'push' && b.st !== 'stun' && L.d < cerca + (b.st === 'scrape' ? .9 : 0) && (L.lz > -.6 || L.d < 2) && (b.st === 'scrape' || b.v > .8 || b.toss > 0 || L.d < 2.7);
    if (apura && (f.st === 'walk' || f.st === 'cite' || (f.st === 'settle' && f.t > .12))) { f.st = 'zafa'; f.t = 0; f.lado = 0; this.emit('zafa'); }
    switch (f.st) {
      case 'zafa': f.pose = 'cite'; turnTo(face, 10); if (threat) { this.beginPass(L.d > 3 + (1 - z0)); break; } this.ganaTerreno(dt, L, vz * (b.toss > 0 && L.d < 2.6 ? 1.35 : 1)); { const H = this.hitTest(f); if (H.hit) { this.gore(H); break; } } if ((L.d > cerca + 1.3 && f.t > .25) || (L.lz < -1.2 && L.d > 2.4) || f.t > 3.2) { f.st = 'cite'; f.t = .8; f.cited = 0; f.side = L.lx > 0 ? -1 : 1; } break;
      case 'hide': f.pose = 'hide'; turnTo(Math.atan2(-f.x, -f.z)); if (!f.out && f.t > 3 && L.d <= 4.5) { this.hideAt((f.bur + 2) % 4); f.t = .5; } if (!f.out && f.t > 2.2 && this.tt > 1.2 && L.d > 4.5) { f.st = 'walk'; f.t = 0; f.y = 0; const a = BUR[f.bur]; f.x = Math.sin(a + .085) * (R - .6); f.z = Math.cos(a + .085) * (R - .6); this.pickGoal(); } break;
      case 'flee': { const a = BUR[f.bur]; f.pose = 'run'; f.h = Math.atan2(Math.sin(a) * R - f.x, Math.cos(a) * R - f.z); if (go(Math.sin(a) * (R + .4), Math.cos(a) * (R + .4), 5.6)) { this.hideAt(f.bur); f.st = 'hide'; f.t = 0; } break; }
      case 'walk': turnTo(L.d < 9 ? face : Math.atan2(f.goal.x - f.x, f.goal.z - f.z)); if (threat) { this.beginPass(false); break; }
        if (f.t > 6) this.pickGoal(); if (go(f.goal.x, f.goal.z, L.d < 4 ? 3.4 : L.d > 11 ? 3.9 : 2.8) || (L.d < F.dist && L.d > 4.5 && f.t > .8 && Math.abs(Math.atan2(L.lx, L.lz)) < .5)) { f.st = 'cite'; f.t = 0; f.cited = 0; f.side = this.rnd() < .5 ? 1 : -1; } break;
      case 'cite': f.pose = 'cite'; turnTo(face); if (threat) { this.beginPass(true); break; }
        if (f.t - f.cited > 2.1) { f.cited = f.t; this.emit('cita', { x: f.x, z: f.z }); }
        if (L.d > F.dist + 2 || f.t > 5) { if (L.d > 4.2) { const k = 1.15 * dt; f.x += Math.sin(face) * k; f.z += Math.cos(face) * k; f.mv = 1.1; } }
        if (L.d < 2.6) { f.x -= Math.sin(face) * 2.2 * dt; f.z -= Math.cos(face) * 2.2 * dt; f.mv = 2; }
        if (L.d < 1.9 && L.lz > 0 && b.toss > 0) { const H = this.hitTest(f); if (H.hit) this.gore(H); }
        if (f.conf > 62 && !this.practice && this.tercio === 3 && f.t > 1.4 && L.d > 4 && this.rnd() < dt * .16 * F.ego) { f.st = 'desplante'; f.t = 0; this.emit('desplante'); }
        break;
      case 'desplante': f.pose = 'desplante'; turnTo(face + PI * .82, 5); if (threat) { this.beginPass(true); break; } if (f.t > 3) { f.st = 'cite'; f.t = 0; f.cited = 0; f.conf = Math.min(100, f.conf + 8); this.faena += 4; this.pub += 4; } break;
      case 'pass': this.passStep(dt, L, turnTo, face); break;
      case 'settle': turnTo(face, 9); if (threat && f.t > .12) { this.beginPass(f.t > .45); break; }
        if (f.t > .7) { if (f.series >= 4 || f.rematado) { f.series = 0; f.rematado = false; f.st = 'walk'; f.t = 0; this.pickGoal(); } else if (L.d > 8.5) { f.st = 'walk'; f.t = 0; this.pickGoal(true); } else { f.st = 'cite'; f.t = .6; f.cited = -1; if (this.rnd() < .35) f.side = -f.side; } } break;
      case 'stumble': f.pose = 'stumble'; if (f.t > .8) { f.st = 'settle'; f.t = .2; } break;
      case 'air': this.airStep(f, dt); f.pose = 'air'; break;
      case 'down': f.pose = 'down'; if (f.valor <= 0) { if (f.t > .9) this.end('enfermeria'); } else if (f.t > 1.5) { f.y = 0; f.spin = 0; this.flee(); } break;
    }
    const r = Math.hypot(f.x, f.z); if (f.st !== 'hide' && f.st !== 'flee' && r > R - 1) { f.x *= (R - 1) / r; f.z *= (R - 1) / r; }
  }
  passStep(dt, L, turnTo, face) {
    const f = this.foe, b = this.bull; f.pose = 'pass';
    const rx = -Math.cos(b.h), rz = Math.sin(b.h), tta = L.lz / Math.max(3, b.v);
    const P = this.past(f.rE), P2 = this.past(f.rE + .07), w = wrap(P.h - P2.h) / .07, lp0 = this.local(f, P).lx, lp1 = lp0 + (this.f.read || 0) * .5 * w * b.v * clamp(tta, 0, .6) * clamp(tta + f.rE, 0, .9), lp = -lp1 * f.side < -lp0 * f.side ? lp1 : lp0; // lo que él cree que vas a hacer
    if (!f.crossed) {
      if (!f.changed && f.ready && tta > .5 && (lp0 * f.side > .35 || (f.willSwap && tta > .8 && tta < 1.05))) { f.side = -f.side; f.changed = true; f.fE *= 1.5; this.emit('cambio'); }
      const clear = -lp * f.side; // separación del cuerpo respecto a tu línea
      if (tta < 1.15 && L.lz > -.3 && clear < f.gE) { const v = clamp((f.gE - clear) / .16, 0, f.fE) * -f.side; f.x += rx * v * dt; f.z += rz * v * dt; f.mv = Math.abs(v) * .6; }
      if (f.salta && !f.hop && b.toss > 0 && L.lz > 1.9 && L.lz < 6.5 && (Math.sign(L.lx) || 1) === b.tside) { f.hop = .24; this.emit('salta'); } if (f.hop > 0) { f.hop = Math.max(-1, f.hop - dt); if (f.hop > 0) { const k = (Math.sign(L.lx) || 1) * 4.6; f.x += rx * k * dt; f.z += rz * k * dt; f.mv = 3; } else f.hop = -1; }
      turnTo(Math.atan2(-Math.sin(b.h) * .55 + rx * f.side, -Math.cos(b.h) * .55 + rz * f.side), 8);
      if (b.st !== 'charge' && L.lz > 1.6) { f.st = 'cite'; f.t = 0; f.cited = 0; return; }
      if (L.lz < 0) { f.crossed = true; f.minL = Math.abs(L.lx); b.passed = b.passed || this.time; }
    } else turnTo(face, 6);
    const H = this.hitTest(f); if (H.hit && (b.st === 'charge' || H.act)) return this.gore(H);
    if (!f.shoved && L.lz > -1.2 && L.lz <= .4 && Math.abs(L.lx) < .46 && b.v > 4) { f.shoved = true; const s = Math.sign(L.lx) || 1; f.x += rx * s * .35; f.z += rz * s * .35; f.conf = Math.max(0, f.conf - 22); this.faena = Math.max(0, this.faena - 4); b.se = Math.min(100, b.se + 4); this.stats.sustos++; this.pub += 2; this.emit('achuchon'); f.st = 'stumble'; f.t = 0; b.passed = b.passed || this.time; this.link = 0; return; }
    if (L.lz < -2.1 || (f.crossed && b.st !== 'charge' && L.d > 1.6) || f.t > 3.5) this.finishPass();
  }
  finishPass() {
    const f = this.foe, b = this.bull; f.st = 'settle'; f.t = 0; if (!f.crossed) return; if (f.minL > 2.5) { this.emit('falso'); return; }
    const near = clamp(1.75 - f.minL, 0, 1.1), run = clamp(f.run0 / 9, .35, 1.15), linked = this.time - this.lastPass < 5.5;
    this.link = linked ? this.link + 1 : 1; this.lastPass = this.time; this.stats.pases++; this.stats.bestLink = Math.max(this.stats.bestLink, this.link); f.series++;
    const q = (.55 + near * .75) * (1 + Math.min(4, this.link - 1) * .13) * (f.ready ? 1 : .6);
    const L0 = SUERTES[f.capote ? 'capote' : 'muleta'], ri = this.rnd(), elige = L => L[Math.min(L.length - 1, ri * L.length | 0)].n, luce = f.ready && !f.remate && !f.changed && !f.desp && this.rnd() < .2 * this.f.arte; // los toreros con más arte varían más
    const tipo = f.desp ? 'Arrucina' : !f.ready ? 'Se lo quita como puede' : f.remate ? elige(L0.filter(x => x.rem)) : f.changed ? (f.capote ? 'Chicuelina' : 'Cambio de mano') : luce ? elige(L0.filter((x, i) => i && !x.rem && !x.rodillas)) : f.capote ? 'Verónica' : f.side * 1 > 0 ? 'Natural' : 'Derechazo';
    if (f.remate) f.rematado = true;
    this.faena += 6.2 * q * this.f.arte * (f.capote ? .5 : 1); f.conf = Math.min(100, f.conf + 6.5 * this.f.ego * (.6 + near * .6));
    b.br = Math.min(100, b.br + 3.7 * run); b.se = Math.min(100, b.se + 2.6 * this.ap); this.pub += 4.5 * q;
    if (this.petition) this.petCh++;
    this.emit('pase', { tipo, q, link: this.link });
  }
  gore(L) {
    const f = this.foe, b = this.bull; this.throwMan(f, L); if (this.tercio === 3 || f.valor > this.maxV() - 1) f.valor--; f.conf = 8; f.series = 0; this.faena = Math.max(0, this.faena - 14); this.link = 0; b.passed = b.passed || this.time;
    b.se = Math.min(100, b.se + (this.ht ? this.hb ? 5 : 4 : 9)); b.br = Math.min(100, b.br + 7); this.pub += 5; this.stats.cogidas++; this.emit('voltereta', { left: f.valor, x: f.x, z: f.z });
  }
  // ---------- picador ----------
  picStep(dt, I) {
    const p = this.pic, b = this.bull; p.t += dt;
    if (p.st === 'wait') { if (this.tt > 20 || this.stats.pases >= 4) { p.st = 'enter'; p.t = 0; this.emit('picador'); } return; }
    if (p.st === 'enter') { const a = Math.atan2(p.x, p.z), na = a + clamp(wrap(p.a - a), -.3 * dt, .3 * dt), k = clamp(1 - Math.abs(wrap(p.a - a)) * 2.5, 0, 1), r = R - 1.9 - 1.8 * k; p.x = Math.sin(na) * r; p.z = Math.cos(na) * r; p.h = na + PI / 2; if (Math.abs(wrap(p.a - na)) < .01) { p.st = 'stand'; p.t = 0; } return; }
    if (p.st === 'leave') { const a = Math.atan2(p.x, p.z); const ex = p.a + 1.5; const na = a + clamp(wrap(ex - a), -.16 * dt, .16 * dt); p.x = Math.sin(na) * (R - 1.9); p.z = Math.cos(na) * (R - 1.9); p.h = na + PI / 2; if (p.t > 9 || Math.abs(wrap(ex - a)) < .05) p.st = 'gone'; return; }
    if (p.st === 'fallen') { p.fall = Math.min(1, p.fall + dt * 2.4); if (p.t > 3) { p.st = 'leave'; p.t = 0; } return; }
    if (p.st !== 'stand') return;
    const L = this.local(p);
    if (b.st !== 'push') { // el caballo enseña siempre el peto
      const a = Math.atan2(b.x - p.x, b.z - p.z) + PI / 2; p.h += clamp(wrap(a - p.h), -.35 * dt, .35 * dt);
      const hx = b.x + Math.sin(b.h) * 1.35, hz = b.z + Math.cos(b.h) * 1.35, dx = hx - p.x, dz = hz - p.z, s = Math.sin(p.h), c = Math.cos(p.h), al = dx * s + dz * c, la = -dx * c + dz * s;
      if (Math.abs(al) < 1.25 && Math.abs(la) < .95) {
        if (b.v > 5 && b.st === 'charge' && p.t > 1) { b.st = 'push'; b.t = 0; p.push = p.push * .45 + .08 + .3 * clamp(b.v / 10.5, 0, 1.1) * (Math.abs(al) > .75 ? 1.35 : 1); p.t = 0; this.emit('peto', { x: hx, z: hz }); }
        else { const k = (Math.sign(la) || 1) * (.95 - Math.abs(la)); b.x += -c * k; b.z += s * k; b.v *= .8; if (b.st === 'charge') b.st = 'recover'; }
      }
    } else {
      const w = I.fwd > 0 || I.hold ? 1 : 0; p.push += (w ? .118 * this.sFza * (.6 + .4 * b.fz / 100) : -.12) * dt; b.fz = Math.max(4, b.fz - 5.4 * this.diff.dmg / this.sFza * dt); b.br = Math.min(100, b.br + (w ? 6.5 : 1) * dt); this.pub += 3 * w * dt;
      if (p.push >= 1) { p.st = 'fallen'; p.t = 0; p.n++; b.st = 'recover'; b.v = -1; this.stats.derribo = 1; b.se = Math.min(100, b.se + 8); b.br = Math.min(100, b.br + 12); this.pub += 14; this.emit('derribo', { x: p.x, z: p.z }); return; }
      if (b.t > 4.6 || ((I.fwd < 0 || I.brake) && b.t > .3)) { b.st = 'free'; b.t = 0; b.v = -2.6; p.n++; p.t = 0; this.puyas++; this.emit('puyazo', { n: p.n, s: b.t }); if (b.idle === 0) b.idle = 0; }
    }
  }
  // ---------- banderilleros ----------
  banStep(dt) {
    const b = this.bull; let n = this.ban;
    if (!n || n.st === 'gone') { if (this.tercio !== 2) { this.ban = null; return; } this.gap -= dt; if (this.gap <= 0 && this.banLeft > 0) { this.banLeft--; const a = b.h + (this.rnd() - .5) * 1.1; let x = b.x + Math.sin(a) * 15, z = b.z + Math.cos(a) * 15; const r = Math.hypot(x, z), m = R - 2.2; if (r > m) { x *= m / r; z *= m / r; } if (Math.hypot(x - b.x, z - b.z) < 10) { const q = Math.hypot(b.x, b.z) || 1; x = -b.x / q * 13; z = -b.z / q * 13; } this.ban = { x, z, h: 0, view: Math.atan2(b.x - x, b.z - z), st: this.ht ? 'mano' : 'cite', t: 0, side: this.rnd() < .5 ? 1 : -1, y: 0, spin: 0, v: 0, mv: 0, has: true, i: 3 - this.banLeft, pose: 'ban' }; this.emit('banCite'); } return; }
    if (n.st === 'mano') return this.hBan(dt, this.J);
    n.t += dt; n.mv = 0; const L = this.hitTest(n), face = Math.atan2(b.x - n.x, b.z - n.z);
    const caught = () => { this.throwMan(n, L); n.has = false; b.se = Math.min(100, b.se + 7); b.br = Math.min(100, b.br + 6); this.pub += 6; this.stats.banCog++; this.emit('banCog', { x: n.x, z: n.z }); };
    if (n.st === 'cite') { n.pose = 'ban'; n.h += clamp(wrap(face - n.h), -5 * dt, 5 * dt); if (n.t > 1.5 || (b.st === 'charge' && L.d < 11)) { n.st = 'run'; n.t = 0; this.emit('banRun', { side: n.side }); } }
    else if (n.st === 'run') {
      n.pose = 'banrun'; n.v = Math.min(6.1, n.v + 9 * dt); const P = this.past(this.f.react * .7), s = Math.sin(P.h), c = Math.cos(P.h), out = .92 + clamp((L.d - 3) * .42, 0, 3.2);
      const tx = P.x + s * .7 - c * n.side * out, tz = P.z + c * .7 + s * n.side * out; n.h += clamp(wrap(Math.atan2(tx - n.x, tz - n.z) - n.h), -5 * dt, 5 * dt); n.x += Math.sin(n.h) * n.v * dt; n.z += Math.cos(n.h) * n.v * dt; n.mv = n.v;
      if (L.hit) return caught();
      if (L.lz > -.1 && L.lz < 1.45 && Math.abs(L.lx) < 1.25) { n.st = 'away'; n.t = 0; n.has = false; b.sticks++; b.fz = Math.max(4, b.fz - 7 * this.diff.dmg / this.sFza); b.br = Math.min(100, b.br + 3); this.pub += 4; this.stats.pares++; this.emit('par', { n: b.sticks }); }
      else if (n.t > 6 || (L.lz < -.3 && L.d < 4)) { n.st = 'away'; n.t = 0; this.stats.quites++; this.pub += 1; b.se = Math.min(100, b.se + 3); this.emit('banFalso'); }
    } else if (n.st === 'away') {
      n.pose = 'run'; const r = Math.hypot(n.x, n.z) || 1, ox = n.x / r, oz = n.z / r, ax = (n.x - b.x) / L.d, az = (n.z - b.z) / L.d, dx = ox * .9 + ax * .7, dz = oz * .9 + az * .7; n.h += clamp(wrap(Math.atan2(dx, dz) - n.h), -6 * dt, 6 * dt); n.x += Math.sin(n.h) * 6.3 * dt; n.z += Math.cos(n.h) * 6.3 * dt; n.mv = 6.3;
      if (L.hit && n.t > .35) return caught();
      if (r > R - .9) { n.st = 'vault'; n.t = 0; this.emit('salto', { x: n.x, z: n.z }); }
    } else if (n.st === 'vault') { n.pose = 'vault'; const r = Math.hypot(n.x, n.z); n.h = Math.atan2(n.x, n.z); n.x += n.x / r * 3.2 * dt; n.z += n.z / r * 3.2 * dt; n.y = Math.sin(clamp(n.t / .75, 0, 1) * PI) * 1.5; if (n.t > .75) { n.st = 'gone'; this.gap = 2.2; } }
    else if (n.st === 'air') { n.pose = 'air'; this.airStep(n, dt); }
    else if (n.st === 'down') { n.pose = 'down'; if (n.t > 1.2) { n.y = 0; n.spin = 0; n.st = 'away'; n.t = 0; } }
  }
  // ---------- la hora de la verdad ----------
  startKill() { const f = this.foe; if (this.kill) return; this.kill = { ph: 'walk', t: 0, n: 0, wait: 0, feints: 0, early: 0, head: .8, hp: this.rnd() * 6, lock: 0 }; f.st = 'kill'; f.y = 0; f.spin = 0; if (Math.hypot(f.x, f.z) > R - 2) { f.x *= .85; f.z *= .85; } this.emit('matar'); }
  killStep(dt, I, J) {
    const k = this.kill, f = this.foe, b = this.bull; k.t += dt; f.t += dt; f.mv = 0; f.pose = 'perfil'; k.lock = Math.max(0, (k.lock || 0) - dt); const press = this.hb && (I.tossL || I.tossR || I.press) && !k.lock; if (this.ht) f.view = wrap(Math.atan2(b.x - f.x, b.z - f.z));
    if (!this.hb) { k.hp += dt * (1.75 + b.se * .012) * (k.ph === 'go' ? .55 : 1); k.head = .5 + .5 * Math.sin(k.hp + Math.sin(k.hp * .43) * 1.3); }
    const a = Math.atan2(f.x - b.x, f.z - b.z), face = a + PI; f.h += clamp(wrap(face - f.h), -5 * dt, 5 * dt); const D = 3.7;
    const at = d => this.atL(0, d);
    if (k.ph === 'walk') { f.pose = 'stand'; const r = Math.hypot(b.x + Math.sin(b.h) * D, b.z + Math.cos(b.h) * D); if (r > R - 1.2) { b.h = wrap(b.h + 1.4 * dt); } const tx = b.x + Math.sin(b.h) * D, tz = b.z + Math.cos(b.h) * D, dx = tx - f.x, dz = tz - f.z, d = Math.hypot(dx, dz); if (d < .25 || k.t > 5) { at(D); k.ph = 'wait'; k.t = 0; k.wait = 1.1 + this.rnd() * 1.5; this.emit('perfila'); } else { const s = Math.min(d, 3.4 * dt); f.x += dx / d * s; f.z += dz / d * s; f.mv = 3; } }
    else if (k.ph === 'wait' && this.ht) { at(D); if (press && k.t > .3) { k.lock = .85; this.emit('pronto'); b.toss = .34; b.tside = 1; } if (J.alt && k.t > .3) { k.ph = 'feint'; k.t = 0; this.emit('amago'); } else if ((J.go && k.t > .45) || k.t > 9) { k.ph = 'go'; k.t = 0; k.dur = this.f.lunge * (this.hb ? .84 : 1) * (.86 + .24 * b.fz / 100); this.emit('entra'); } }
    else if (k.ph === 'feint' && this.ht) { f.pose = 'amago'; at(D - .35 * Math.sin(clamp(k.t / .42, 0, 1) * PI)); if (press) { k.lock = .85; this.emit('pronto'); b.toss = .34; b.tside = 1; } if (k.t > .42) { k.ph = 'wait'; k.t = .3; } }
    else if (k.ph === 'wait') { at(D); if (press && k.t > .35) { k.early++; k.lift = .35; this.emit('pronto'); k.wait = k.t + .42; b.toss = .34; b.tside = 1; } if (k.t > k.wait) { if (!k.early && k.feints < 2 && this.rnd() < this.f.feint) { k.feints++; k.ph = 'feint'; k.t = 0; this.emit('amago'); } else { k.ph = 'go'; k.t = 0; k.dur = this.f.lunge * (.82 + .3 * b.fz / 100) * (k.early ? .78 : 1); this.emit('entra'); } } }
    else if (k.ph === 'feint') { f.pose = 'amago'; at(D - .35 * Math.sin(clamp(k.t / .42, 0, 1) * PI)); if (press) { k.early++; this.emit('pronto'); b.toss = .34; b.tside = 1; k.ph = 'wait'; k.t = 0; k.wait = .4; } else if (k.t > .42) { k.ph = 'wait'; k.t = 0; k.wait = .5 + this.rnd() * 1.3; } }
    else if (k.ph === 'go') { f.pose = 'lunge'; const q = clamp(k.t / k.dur, 0, 1) ** 1.4; this.atL(.42 * q * q, lerp(D, .95, q)); if (press && k.t > .04) { b.toss = .34; b.tside = this.rnd() < .5 ? 1 : -1; k.ph = 'won'; k.t = 0; this.avisos++; this.killN++; f.conf = Math.max(0, f.conf - 40); this.faena = Math.max(0, Math.min(62, this.faena - 34)); b.se = Math.min(100, b.se + 8); this.pub += 6; this.emit('pinchazo', { n: this.avisos, x: f.x, z: f.z }); this.hitStop = .12; } else if (k.t >= k.dur + this.lag) { const lim = .46 + this.up.esp * .035; if (!this.hb) { if (k.head < lim + .12) { k.q = k.head < lim ? 1 - k.head * .6 : .5; k.ph = 'lost'; k.t = 0; this.trofeo = { fa: this.faena, q: k.q }; this.emit('estocada', { q: k.q }); } else { b.toss = .34; b.tside = this.rnd() < .5 ? 1 : -1; k.ph = 'won'; k.t = 0; this.avisos++; this.killN++; this.faena = Math.max(0, this.faena - 12); b.se = Math.min(100, b.se + 5); this.emit('pinchazo', { n: this.avisos, x: f.x, z: f.z, yo: 1 }); this.hitStop = .12; } } else if (b.fz > 42 && !this.hurt) { this.hurt = true; b.fz -= 38; k.ph = 'won'; k.t = 0; this.avisos++; this.faena = Math.min(62, this.faena * .6); this.emit('hondo', { n: this.avisos }); } else { k.ph = 'lost'; k.t = 0; this.trofeo = { fa: this.faena, q: .85 }; this.emit('estocada'); } } }
    else if (k.ph === 'won') { f.pose = 'stumble'; if (k.t < .7) { const rx = -Math.cos(b.h), rz = Math.sin(b.h); f.x += (Math.sin(b.h) * 2.2 + rx * 1.8) * dt; f.z += (Math.cos(b.h) * 2.2 + rz * 1.8) * dt; } if (k.t > 1.5) { this.kill = null; f.st = 'settle'; f.t = 0; f.series = 0; f.inv = 1.2; this.killAt = this.time + (this.ht ? 20 : 15); if (this.practice) return; if (this.avisos >= 3) this.end('corral'); else this.emit('aviso', { n: this.avisos }); } }
    else if (k.ph === 'lost') { const q = clamp(k.t / .85, 0, 1); f.pose = q < 1 ? 'salida' : 'stand'; f.mv = q < 1 ? 3.4 : 0; this.atL(lerp(.42, 1.25, q), lerp(.95, -.9, q * (2 - q))); if (q >= 1) f.h += clamp(wrap(Math.atan2(b.x - f.x, b.z - f.z) - f.h), -4 * dt, 4 * dt); b.down = clamp((k.t - 1.15) / 1.35, 0, 1); b.v = k.t < 1.15 ? .5 : 0; if (k.t < 1.15) { b.x += Math.sin(b.h) * .5 * dt; b.z += Math.cos(b.h) * .5 * dt; } if (k.t > 2.7) this.end('espada'); }
  }
  atL(lx, lz) { const f = this.foe, b = this.bull, s = Math.sin(b.h), c = Math.cos(b.h); f.x = b.x + s * lz - c * lx; f.z = b.z + c * lz + s * lx; }
  // ---------- tela ----------
  // La tela va donde la lleva el jugador, con el límite de lo que alcanza el brazo.
  telaM(dt) {
    const f = this.foe, J = this.J, v = f.view || 0, cap = f.capote, M = cap ? 1.45 : 1.32, m0 = cap ? .5 : .55, s = f.mano || 1; let ox = J.ox == null ? .9 * s : J.ox, oy = J.oy == null ? .35 : J.oy;
    if (!cap && ox * s < -.2) ox = -.2 * s; let r = Math.hypot(ox, oy); if (r > M) { ox *= M / r; oy *= M / r; r = M; } if (r < m0) { if (r < .02) { ox = s * m0; oy = 0; } else { ox *= m0 / r; oy *= m0 / r; } }
    const rx = -Math.cos(v), rz = Math.sin(v), fx = Math.sin(v), fz = Math.cos(v); let tx = f.x + rx * ox + fx * oy, tz = f.z + rz * ox + fz * oy, ty = 0;
    if (f.st === 'pass' && f.rem) ty = clamp((f.t - f.tr) / .3, 0, 1) * .8; if (f.st === 'cite') { const w = Math.max(0, Math.sin((f.t - f.cited) * 9)) * Math.exp(-(f.t - f.cited) * 1.6); ty = w * .12; tx += fx * w * .25; tz += fz * w * .25; }
    if (this.gust) { tx += Math.sin(this.windDir) * this.wind * .7; tz += Math.cos(this.windDir) * this.wind * .7; ty += this.wind * .2; }
    if (Math.hypot(tx - f.cx, tz - f.cz) > 2.6) { f.cx = tx; f.cz = tz; } // tras un salto (entrar al ruedo), la tela va con él
    const px = f.cx, pz = f.cz, q = 1 - Math.exp(-34 * dt); let dx = (tx - f.cx) * q, dz = (tz - f.cz) * q; const d = Math.hypot(dx, dz), mx = (cap ? 9 : 11) * dt; if (d > mx) { dx *= mx / d; dz *= mx / d; }
    f.cx += dx; f.cz += dz; f.cy += (ty - f.cy) * (1 - Math.exp(-14 * dt)); f.vx = (f.cx - px) / (dt || 1); f.vz = (f.cz - pz) / (dt || 1);
  }
  cloth(dt) {
    const f = this.foe, b = this.bull, px = f.cx, pz = f.cz; let tx, tz, ty = 0, k = 12;
    if (this.manual && ['cite', 'pass', 'settle', 'stumble'].includes(f.st)) return this.telaM(dt);
    if (f.st === 'cite' || f.st === 'pass' || f.st === 'zafa') {
      const ux = f.x - b.x, uz = f.z - b.z, d = Math.hypot(ux, uz) || 1; let fx = ux / d, fz = uz / d; if (f.st === 'pass') { fx = Math.sin(b.h); fz = Math.cos(b.h); }
      const rx = -fz, rz = fx, L = this.local(f); let a = this.ht && Math.abs(f.cape) < .35 ? -.75 : -.55, s = this.ht ? f.rch * .95 : 1.02;
      if (f.st === 'pass') { const lz = f.crossed ? -2 : L.lz; a = clamp(2.3 - (f.crossed ? L.lz : lz), -.55, 1.9); if (f.crossed) a = 1.9; s = 1.14; k = 20; if (this.ht) { s = f.rch; k = 26; if (!f.go) a = -.5; }  if (a > .6 && (f.remate || this.ht && this.suerte().alto)) ty = clamp((a - .6) / 1.2, 0, 1) * .9; if (f.crossed && (!this.ht || f.go)) ty = Math.max(ty, .35); }
      else { const w = Math.max(0, Math.sin((f.t - f.cited) * 9)) * Math.exp(-(f.t - f.cited) * 1.6); a -= w * .5; ty = w * .12; }
      tx = f.x + rx * f.side * s + fx * a; tz = f.z + rz * f.side * s + fz * a;
    } else { const s = Math.sin(f.h), c = Math.cos(f.h); let lz = .25, lx = .62; ty = .05; if (f.st === 'kill') { const g = this.kill && (this.kill.ph === 'go' || this.kill.ph === 'won'); lz = g ? .95 : .55; lx = g ? -.85 : -.35; ty = g ? -.5 : -.38; k = 16; if (this.kill && this.kill.ph === 'lost') { lz = .3; lx = -.6; ty = -.2; } } if (f.pose === 'desplante') { lx = .75; lz = -.2; } tx = f.x + s * lz - c * lx; tz = f.z + c * lz + s * lx; }
    if (this.gust) { tx += Math.sin(this.windDir) * this.wind * .8; tz += Math.cos(this.windDir) * this.wind * .8; ty += this.wind * .25; }
    const q = 1 - Math.exp(-k * dt); f.cx += (tx - f.cx) * q; f.cz += (tz - f.cz) * q; f.cy += (ty - f.cy) * q; f.vx = (f.cx - px) / (dt || 1); f.vz = (f.cz - pz) / (dt || 1);
  }
  maxV() { return this.ht && this.hb ? 4 : 3; }
  need() { const i = this.o.n != null ? this.o.n : FOES.indexOf(this.o.foe); return 48 + Math.max(0, i) * 5; }
  meters(dt) {
    const b = this.bull, f = this.foe; const active = f.st === 'cite' || (this.tercio === 1 && this.pic && this.pic.st === 'stand');
    if (b.idle > 5.5 && active && this.hb && !this.kill && !this.practice) { b.br = Math.max(0, b.br - 2.1 * dt); this.pub = Math.max(0, this.pub - 1.6 * dt); if (!this.pitos) { this.pitos = true; this.stats.pitos++; this.emit('pitos'); } } else if (b.idle < 1) this.pitos = false;
    this.pub = clamp(this.pub - .12 * dt, 0, 100); this.faena = clamp(this.faena, 0, 100);
  }
  flow(dt) {
    const b = this.bull, f = this.foe, p = this.pic; const O = this.o; if (O.meta && !this.over && f.st !== 'air' && !(this.ban && this.ban.st === 'air') && (this.mt = (this.mt || 0) + dt) > .25) { this.mt = 0; if (O.meta(this)) return this.end('meta'); } if (O.limite && this.time > O.limite && !this.kill) return this.end('tiempo');
    if (this.practice) { b.fz = Math.max(b.fz, 60); f.valor = this.maxV(); return; }
    if (this.tercio === 1) { if (p && ((p.n >= 2 && p.t > 1.2 && b.st !== 'push') || (p.st === 'fallen' && p.t > 2.4) || p.st === 'leave') || (this.tt > 95 && b.st !== 'push')) this.setTercio(2); }
    else if (this.tercio === 2) { if (this.banLeft <= 0 && (!this.ban || this.ban.st === 'gone')) this.setTercio(3); }
    else if (!this.kill) {
      const ok = f.st === 'zafa' || f.st === 'cite' || f.st === 'settle' || f.st === 'walk' || (this.ht && f.st === 'hide');
      if (!this.petition && b.br >= 99 && this.pub >= (this.ht ? 94 : 70) && this.faena >= (this.ht ? 97 : this.need())) { this.petition = .01; this.petCh = 0; this.emit('peticion'); }
      if (this.petition) { this.petition += dt; if (b.br < 82) { this.petition = 0; this.emit('petFin'); } else if (this.petition > 11 && this.petCh >= 3) this.end('indulto'); }
      else if (this.tt > 210) this.end('corral');
      else if (ok && b.st !== 'charge' && this.time > (this.killAt || 0) && ((this.faena >= 100 && !this.ht) || (b.fz <= 4 && !this.ht) || this.tt > 135)) this.startKill();
    }
  }
  // estado plano para jugar en red
  foto() { const q = {}; for (const k of Object.keys(this)) if (!FUERA.has(k)) q[k] = this[k]; return JSON.parse(JSON.stringify(q, (k, v) => typeof v === 'number' && k !== 'sd' ? Math.round(v * 1e4) / 1e4 : v)); }
  pon(q) { for (const k of Object.keys(this)) if (!FUERA.has(k) && !(k in q)) this[k] = undefined; for (const k in q) { const v = q[k], w = this[k]; if (v && w && typeof v === 'object' && !Array.isArray(v)) { for (const j in w) if (!(j in v)) delete w[j]; Object.assign(w, v); } else this[k] = v; } }
  end(r) { if (this.over) return; this.over = { r, t: 0 }; this.kill = null; this.slow = 1; this.emit('fin', { r }); }
}
Object.assign(Sim.prototype, humano);
