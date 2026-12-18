// El torero manejado por una persona y el toro manejado por la máquina.
import { R, BUR, PI, clamp, lerp, wrap } from './sim.js';
const { sin, cos, abs, sign, min, max, exp, hypot, atan2 } = Math;
// p: lo que vale. r: hasta dónde llega la tela (menos es más cerca). tira: cuánto engaña. rem: cierra la serie.
export const SUERTES = {
  // cerca: sólo vale pasándotelo muy cerca. espalda: aún más. quieto: sin mover los pies. pasos: andar no resta. adorno: más para el público.
  // domina: le quita sentido al toro. rodillas: de rodillas, sin moverte. rem: remate (con Espacio al pasar el toro, en el toreo con la tela).
  capote: [
    { n: 'Verónica', p: 1, r: 1.18, tira: 1, d: 'La de siempre: a dos manos, cargando la suerte.' },
    { n: 'Chicuelina', p: 1.35, r: .94, tira: .92, giro: 1, d: 'Giras hacia dentro y el capote te envuelve al pasar el toro.' },
    { n: 'Gaonera', p: 1.5, r: .86, tira: .95, cerca: 1, espalda: 1, d: 'El capote por detrás del cuerpo. Muy cerca o no vale.' },
    { n: 'Delantal', p: 1.25, r: 1.02, tira: 1, pasos: 1, d: 'El capote por delante, como un delantal, andando hacia el toro.' },
    { n: 'Navarra', p: 1.4, r: .92, tira: .92, giro: 1, d: 'Giro rápido en sentido contrario al viaje del toro.' },
    { n: 'Larga cambiada', p: 1.6, r: 1.3, tira: 1.05, rodillas: 1, d: 'De rodillas y a una mano, el toro de frente. Sólo si te atreves.' },
    { n: 'Farol', p: 1.3, r: 1, tira: .95, alto: 1, adorno: 1, d: 'Te pasas el capote por encima de la cabeza cuando pasa el toro.' },
    { n: 'Mariposa', p: 1.45, r: .9, tira: .95, cerca: 1, adorno: 1, pasos: 1, d: 'Capote a los hombros y andando hacia atrás, en zigzag.' },
    { n: 'Media verónica', p: 1.05, r: 1.06, tira: 1, rem: 1, d: 'Remate a dos manos: recoges al toro y lo dejas fijado.' },
    { n: 'Revolera', p: 1.15, r: 1, tira: .95, rem: 1, giro: 1, adorno: 1, d: 'Remate en el que el capote vuela alrededor de tu cintura.' },
  ],
  muleta: [
    { n: 'Derechazo', n2: 'Natural', p: 1, r: 1.16, tira: 1, d: 'Con la derecha es derechazo; con la izquierda, natural, el que más vale.' },
    { n: 'Manoletina', p: 1.5, r: .86, tira: .95, cerca: 1, alto: 1, d: 'Muleta por detrás y por alto, el toro rozándote. Muy cerca o no vale.' },
    { n: 'Molinete', p: 1.35, r: .94, tira: .92, giro: 1, d: 'Giras dentro de la muleta mientras pasa el toro.' },
    { n: 'Estatuario', p: 1.45, r: 1, tira: 1, alto: 1, quieto: 1, d: 'Muleta por alto y los pies clavados. Si te mueves, no cuenta.' },
    { n: 'Trincherilla', p: 1.3, r: 1, tira: 1, domina: 1.5, d: 'Por bajo, doblándote. Le baja los humos al toro.' },
    { n: 'Kikirikí', p: 1.15, r: .95, tira: .95, adorno: 1, d: 'Toque corto por arriba, de adorno. Gusta al tendido.' },
    { n: 'Bernadina', p: 1.65, r: .82, tira: .92, cerca: 1, espalda: 1, giro: 1, d: 'Cambias la muleta por la espalda con el toro encima.' },
    { n: 'Doblón', p: 1, r: 1.05, tira: 1.05, domina: 3, d: 'Pase por bajo para poderle. Le quita mucho sentido al toro.' },
    { n: 'Pase de pecho', p: 1.05, r: 1.06, tira: 1, rem: 1, alto: 1, d: 'El remate de la serie: el toro sale por encima de tu hombro.' },
    { n: 'Pase del desdén', p: 1.1, r: 1.04, tira: 1, rem: 1, adorno: 1, d: 'Remate despreciativo, sin mirarle, y te vas andando.' },
  ],
};
export const remDe = L => L.find(x => x.rem); // el remate que toca si no has elegido otro
// si la suerte elegida no se cumple (no estabas cerca, te moviste...) el pase sale como el básico
export const vale = (X, near, steps) => !!X && (!X.cerca || near > .55) && (!X.espalda || near > .62) && (!X.quieto || steps < .2) && (!X.rodillas || steps < .3);
export const TORERO = { id: 'tu', foot: 2.7, gap: 1, arte: 1, dist: 7, ego: 1, feint: 0, lunge: .5, react: .4, read: 0, hair: 0x1a0f0a };
// Los seis toros de la temporada del torero. mal: malicia. lado: el pitón por el que se cuela.
export const LOTE = [
  { id: 'bizcochito', name: 'Bizcochito', coat: 'requeson', kg: 462, pelo: 'Jabonero', vel: .88, giro: .9, fza: .85, sen: 4, mal: .0, lado: 0, pronto: .55, manso: 0, txt: 'Más bueno que el pan. Va detrás de la tela y no pregunta.' },
  { id: 'cohete', name: 'Cohete', coat: 'jaramago', kg: 478, pelo: 'Colorado', vel: 1.08, giro: 1.05, fza: .9, sen: 8, mal: .06, lado: 0, pronto: .2, manso: 0, txt: 'Se arranca en cuanto respiras. No te da tiempo a pensar.' },
  { id: 'bizco', name: 'Zurdito', coat: 'astifino', kg: 521, pelo: 'Negro zaino', vel: 1, giro: 1, fza: 1, sen: 10, mal: .05, lado: 1, pronto: .45, manso: 0, txt: 'Por un pitón es una seda. Por el otro se cuela. Averigua cuál.' },
  { id: 'fugas', name: 'Fugas', coat: 'nubarron', kg: 548, pelo: 'Cárdeno', vel: 1.02, giro: .95, fza: 1.1, sen: 14, mal: .12, lado: 0, pronto: .9, manso: .55, txt: 'Manso. Se va a las tablas y hay que ir a buscarlo. Aquí sopla el viento.' },
  { id: 'abogado', name: 'Abogado', coat: 'astifino', kg: 537, pelo: 'Negro listón', vel: 1.03, giro: 1.08, fza: 1.1, sen: 26, mal: .1, lado: 0, pronto: .5, manso: .1, txt: 'Aprende en cada pase. Faena corta o acabas en la enfermería.' },
  { id: 'catedral', name: 'Catedral', coat: 'nubarron', kg: 623, pelo: 'Cárdeno oscuro', vel: 1.07, giro: 1.02, fza: 1.35, sen: 22, mal: .2, lado: -1, pronto: .35, manso: 0, txt: 'Seiscientos kilos, dos puñales y buena memoria.' },
];
export const SUITS = [['Grana', 0xa3202f], ['Purísima', 0x2f78b8], ['Botella', 0x1f6b4a], ['Nazareno', 0x6d3596], ['Tabaco', 0x8a5a2c], ['Rosa', 0xd9547f], ['Blanco', 0xf0e6d2], ['Catafalco', 0x26222a]];
export const zeroJ = () => ({ mx: 0, my: 0, cape: 1, go: false, alt: false, sue: -1, run: false, sword: false, ox: .9, oy: .35, aga: false });

export const humano = {
  yo() { return this.tercio === 2 && this.ban && this.ban.st !== 'gone' ? this.ban : this.foe; },
  suerte() { return SUERTES[this.foe.capote ? 'capote' : 'muleta'][this.foe.sue || 0]; },
  hEnter(x, z) { const f = this.foe; Object.assign(f, { st: 'cite', t: 0, cited: -9, y: 0, spin: 0, out: false, go: false, inv: 1 }); if (x != null) { f.x = x; f.z = z; } else { const a = BUR[f.bur]; f.x = sin(a + .1) * (R - 2.4); f.z = cos(a + .1) * (R - 2.4); } f.view = atan2(this.bull.x - f.x, this.bull.z - f.z); },
  hMove(p, dt, J, v) { const s = sin(p.view), c = cos(p.view); let x = s * J.my - c * J.mx, z = c * J.my + s * J.mx; const d = hypot(x, z); if (d > 1) { x /= d; z /= d; } p.x += x * v * dt; p.z += z * v * dt; const r = hypot(p.x, p.z), m = R - .85; if (r > m) { p.x *= m / r; p.z *= m / r; } p.mv = min(1, d) * v; return atan2(x, z); },
  hLook(p, dt, d) { const to = atan2(this.bull.x - p.x, this.bull.z - p.z); if (!(this.manual && p.st === 'pass')) p.view = wrap(p.view + wrap(to - p.view) * (1 - exp(-dt * (d < 2.6 ? 1.5 : this.manual && p.st === 'settle' ? 3 : 5.5)))); return to; },
  hStep(dt, J) {
    const f = this.foe, b = this.bull, L = this.local(f), S = this.suerte(); f.t += dt; f.mv = 0; f.pose = 'stand'; f.rod = !!(S.rodillas && (f.st === 'cite' || f.st === 'pass' || f.st === 'settle')); if (f.rod) { J.mx = J.my = 0; J.run = false; } /* de rodillas no te mueves */ f.aga = !!(J.aga && !f.rod && (f.st === 'cite' || f.st === 'pass' || f.st === 'settle')); if (f.aga) { J.mx *= .35; J.my *= .35; J.run = false; } /* agachado: toreas por bajo, pero casi no te mueves */ f.inv = max(0, (f.inv || 0) - dt); const to = this.hLook(f, dt, L.d);
    f.cape += clamp(clamp(J.cape, -1, 1) - f.cape, -6.5 * dt, 6.5 * dt); f.side = f.cape > 0 ? -1 : 1; f.rch = abs(f.cape) * S.r; if (this.manual) { if (f.st !== 'pass') f.mano = J.cape >= 0 ? 1 : -1; f.side = -(f.mano || 1); } if (J.sue >= 0 && f.st !== 'pass') f.sue = J.sue;
    const mov = abs(J.mx) + abs(J.my) > .15, turnTo = (a, r = 9) => { f.h += clamp(wrap(a - f.h), -r * dt, r * dt); }, pies = this.f.foot + (this.up.pie || 0) * .13 + (this.hb ? .7 : 0);
    const threat = b.st === 'charge' && L.lz > .6 && (this.manual ? L.lz < 9.5 && abs(L.lx) < 2.6 + L.lz * .3 : L.lz < 13 && abs(L.lx) < 1.3 + L.lz * .3);
    switch (f.st) {
      case 'hide': f.pose = 'hide'; turnTo(atan2(-f.x, -f.z)); if (!f.out && f.t > .5 && (mov || J.go)) this.hEnter(); else if (!f.out && f.t > 3) this.pub = max(0, this.pub - 2.2 * dt); break;
      case 'cite': {
        const run = J.run && mov, a = mov ? this.hMove(f, dt, J, run ? 5 : 2.6) : 0; f.pose = run ? 'run' : 'cite'; turnTo(run ? a : to);
        if (J.go && !threat && f.t - f.cited > .45) { f.cited = f.t; this.llama = this.time; this.emit('cita', { x: f.x, z: f.z, yo: 1 }); }
        if (J.sword && this.tercio === 3 && !this.petition && b.st !== 'charge' && (this.faena >= 45 || this.tt > 60 || this.practice)) { this.startKill(); break; }
        if (J.alt && L.d > 2.2 && b.st !== 'charge') { f.st = 'desplante'; f.t = 0; f.cerca = clamp(1.5 - L.d / 9, .35, 1.2); this.llama = this.time; this.emit('desplante', { yo: 1 }); break; }
        if (run) { const r = hypot(f.x, f.z), an = atan2(f.x, f.z), i = BUR.findIndex(q => abs(wrap(q - an)) < .1); if (r > R - 2 && i >= 0) { this.hideAt(i); f.st = 'hide'; f.t = 0; break; } }
        if (threat && !run) { this.manual ? this.hBeginM(L) : this.hBegin(L); break; } const H = this.hitTest(f); if (H.hit && !f.inv) this.gore(H); break;
      }
      case 'desplante': f.pose = 'desplante'; turnTo(to + PI * .82, 6); if (threat && L.lz / max(4, b.v) < .75 && (mov || J.go || this.manual)) { this.manual ? this.hBeginM(L) : this.hBegin(L); f.desp = true; break; } { const H = this.hitTest(f); if (H.hit && !f.inv) { this.gore(H); break; } } if (f.t > 1.8) { this.faena += 5 * f.cerca; this.pub += 6 * f.cerca; this.stats.adornos++; f.st = 'cite'; f.t = 0; f.cited = -9; this.emit('adorno', { q: f.cerca }); } break;
      case 'pass': this.manual ? this.hPassM(dt, J, L, turnTo, to, pies, mov) : this.hPass(dt, J, L, turnTo, to, pies, mov); break;
      case 'settle': turnTo(to); if (mov) this.hMove(f, dt, J, 2.4); if (this.manual && threat && f.t > .1) { this.hBeginM(L); break; } if (f.t > .22) { f.st = 'cite'; f.t = 0; f.cited = -9; } break;
      case 'stumble': f.pose = 'stumble'; if (f.t > .65) { f.st = 'cite'; f.t = 0; f.cited = -9; f.inv = .4; } break;
      case 'air': this.airStep(f, dt); f.pose = 'air'; break;
      case 'down': f.pose = 'down'; if (f.valor <= 0) { if (f.t > .9) this.end('enfermeria'); } else if (f.t > 1.4) { f.y = 0; f.spin = 0; this.flee(); } break;
      case 'flee': { const a = BUR[f.bur], tx = sin(a) * (R + .4), tz = cos(a) * (R + .4), dx = tx - f.x, dz = tz - f.z, d = hypot(dx, dz), s = min(d, 5.8 * dt); f.pose = 'run'; f.h = atan2(dx, dz); f.x += dx / (d || 1) * s; f.z += dz / (d || 1) * s; f.mv = 5.8; if (d < .3) { this.hideAt(f.bur); f.st = 'hide'; f.t = 0; } break; }
    }
  },
  hBegin(L) { const f = this.foe; Object.assign(f, { st: 'pass', t: 0, ready: true, run0: L.d, crossed: false, changed: false, shoved: false, minL: 9, go: false, tem: 0, steps: 0, desp: false, remate: false }); },
  hPass(dt, J, L, turnTo, to, pies, mov) {
    const f = this.foe, b = this.bull, S = this.suerte(); f.pose = 'pass'; const rx = -cos(b.h), rz = sin(b.h), tta = L.lz / max(3, b.v), run = J.run && mov;
    if (mov) { const x0 = f.x, z0 = f.z; this.hMove(f, dt, run ? J : { mx: J.mx, my: J.my * .4 }, run ? 4.7 : pies); f.steps += hypot(f.x - x0, f.z - z0); if (run) { f.pose = 'run'; f.steps += dt * 2; } else f.mv *= .6; }
    if (!f.crossed) {
      turnTo(atan2(-sin(b.h) * .55 + rx * f.side, -cos(b.h) * .55 + rz * f.side), 8);
      if (J.go && !f.go && L.lz > .2) { const w = .34 + (this.up.tem || 0) * .035, e = tta - .4; f.go = true; f.tem = clamp(1.12 - abs(e) / w, 0, 1); f.tg = 0; this.emit('temple', { q: f.tem, pronto: e > 0 }); }
      if (b.st !== 'charge' && L.lz > 1.4) { f.st = 'cite'; f.t = 0; f.cited = -9; return; } if (L.lz < 0) { f.crossed = true; f.minL = abs(L.lx); b.passed = b.passed || this.time; }
    } else turnTo(to, 6); if (f.go) f.tg = (f.tg || 0) + dt;
    const H = this.hitTest(f); if (H.hit && !f.inv && (b.st === 'charge' || H.act)) return this.gore(H);
    if (!f.shoved && L.lz > -1.2 && L.lz <= .4 && abs(L.lx) < .46 && b.v > 4) { f.shoved = true; const s = sign(L.lx) || 1; f.x += rx * s * .35; f.z += rz * s * .35; this.faena = max(0, this.faena - 3); b.se = min(100, b.se + 3); this.stats.sustos++; this.pub += 2; this.emit('achuchon', { yo: 1 }); f.st = 'stumble'; f.t = 0; b.passed = b.passed || this.time; this.link = 0; return; }
    if (L.lz < -2.1 || (f.crossed && b.st !== 'charge' && L.d > 1.6) || f.t > 3.5) this.hFinish(S);
  },
  // lo que hace cada suerte además de puntuar
  // pase dado agachado: el toro humilla, le pudes y el tendido lo agradece
  bajo(n, q) { const f = this.foe, b = this.bull; if (!(f.ba > .3 || (f.aga && f.st === 'settle'))) return n; this.faena += 1.2 * q; this.pub += 1.5 * q; b.se = max(0, b.se - .9); this.stats.bajos = (this.stats.bajos || 0) + 1; return /^(Verónica|Derechazo|Natural)$/.test(n) ? n + ' por bajo' : n; },
  adorna(S, q) { const b = this.bull; if (S.domina) b.se = max(0, b.se - S.domina); if (S.adorno) { this.stats.adornos++; this.pub += 2.2 * q; } if (S.rodillas) this.pub += 5; },
  hFinish(S) {
    const f = this.foe, b = this.bull; f.st = 'settle'; f.t = 0; if (!f.crossed) return; if (f.minL > 2.4) { this.emit('falso'); return; }
    const near = clamp(1.75 - f.minL, 0, 1.15), linked = this.time - this.lastPass < 7; this.link = linked ? this.link + 1 : 1; this.lastPass = this.time; this.stats.pases++; this.stats.bestLink = max(this.stats.bestLink, this.link);
    b.br = min(100, b.br + (this.hb ? 3.2 : 2.3) * clamp(f.run0 / 9, .35, 1.15)); if (this.petition) this.petCh++;
    if (!f.go) { b.se = min(100, b.se + 3); this.faena += .8; this.link = 0; this.emit('pase', { tipo: 'Ha pasado solo', q: .2, link: 1 }); return; }
    const hi = f.rep || (f.rep = []), same = f.sue ? hi.filter(x => x === f.sue).length : 0; hi.push(f.sue); if (hi.length > 5) hi.shift();
    if (!vale(S, near, f.steps) && !S.rem) S = SUERTES[f.capote ? 'capote' : 'muleta'][0];
    let q = (.5 + near * .72) * (.4 + .68 * f.tem) * S.p * (1 + min(5, this.link - 1) * .11) * (S.pasos ? 1 : 1 - min(.45, f.steps * .5)) * (1 - min(.5, same * .22)) * (S.quieto ? 1.12 : 1); this.adorna(S, q); if (S.rem) { q *= this.link > 2 ? 1.1 + this.link * .13 : .75; this.stats.remates++; } if (f.tem > .78) this.stats.templados++; if (!f.capote && f.side > 0) this.stats.naturales++;
    this.faena += (this.hb ? 5 : 4.5) * q * (1 + (this.up.val || 0) * .06) * (f.capote ? .55 : 1) * (this.hb ? 1.7 : 1); this.pub += 4.2 * q; b.se = min(100, b.se + (this.hb ? 1.2 : 1.1 * this.ap) + (f.tem < .35 ? 2 : 0)); this.stats.best = max(this.stats.best || 0, q);
    const n = this.bajo(f.desp ? 'Arrucina' : S.n2 && f.side > 0 ? S.n2 : S.n, q); this.emit('pase', { tipo: n, q, link: this.link, tem: f.tem, pasos: f.steps }); if (S.rem) this.link = 0;
  },
  // ---------- toreo con la tela en la mano ----------
  hBeginM(L) { const f = this.foe; Object.assign(f, { st: 'pass', t: 0, crossed: false, shoved: false, minL: 9, steps: 0, desp: f.st === 'desplante', h0: this.bull.h, tw: 0, tq: 0, lejos: 0, cerca0: 0, eng: 0, te: -9, rem: false, tr: 0, run0: L.d, go: true, tem: 0, live: 0, sue0: f.sue || 0, ba: 0 }); },
  hPassM(dt, J, L, turnTo, to, pies, mov) {
    const f = this.foe, b = this.bull; f.pose = 'pass'; const rx = -cos(b.h), rz = sin(b.h), run = J.run && mov;
    if (mov) { const x0 = f.x, z0 = f.z; this.hMove(f, dt, run ? J : { mx: J.mx, my: J.my * .4 }, run ? 4.7 : pies); f.steps += hypot(f.x - x0, f.z - z0); if (run) { f.pose = 'run'; f.steps += dt * 2; } else f.mv *= .6; }
    const c = this.local({ x: f.cx, z: f.cz }), lead = c.lz - 1.35;
    const win = L.lz > .55; if (f.aga && b.st === 'charge' && L.lz < 3.5) f.ba = (f.ba || 0) + dt; // hasta que los pitones dejan atrás al torero
    if (b.st === 'charge' && L.lz < 4.4 && win) { let s = lead < -.5 ? 0 : lead < -.2 ? (lead + .5) * 3.3 : lead <= 1.35 ? 1 : max(0, 1 - (lead - 1.35) / 1.35); if (abs(c.lx) > 1.5) s *= .5; f.tw += dt; f.tq += s * dt; if (lead > 1.35) f.lejos += dt; else if (lead < -.2) f.cerca0 += dt; f.live = s; } else f.live *= exp(-6 * dt);
    if (b.st === 'charge' && win && b.v > 3 && c.lz > .3 && abs(c.lx) < .7 && (lead < -.45 || (b.toss > .05 && lead < .25 && (sign(c.lx) || 1) === b.tside)) && f.t - f.te > .7) { f.te = f.t; f.eng++; this.stats.enganchones++; b.se = min(100, b.se + 2.5); this.emit('enganchon'); if (abs(L.lx) < 1.05 && L.lz > 0 && L.lz < 2.6 && this.rnd() < (this.hb ? .4 : .5) && !f.inv) { b.toss = .34; b.tside = sign(L.lx) || 1; const H = this.hitTest(f); return this.gore(H); } }
    if (!f.crossed) { turnTo(atan2(-sin(b.h) * .55 + rx * f.side, -cos(b.h) * .55 + rz * f.side), 7); if (L.lz < 0) { f.crossed = true; f.minL = abs(L.lx); b.passed = b.passed || this.time; } }
    else turnTo(to, 6);
    if (J.go && !f.rem && L.lz < 1.3 && f.t > .15) { f.rem = true; f.tr = f.t; }
    const H = this.hitTest(f); if (H.hit && !f.inv && (b.st === 'charge' || H.act)) return this.gore(H);
    if (!f.shoved && L.lz > -1.2 && L.lz <= .4 && abs(L.lx) < .46 && b.v > 4) { f.shoved = true; const s = sign(L.lx) || 1; f.x += rx * s * .35; f.z += rz * s * .35; this.faena = max(0, this.faena - 3); b.se = min(100, b.se + 3); this.stats.sustos++; this.pub += 2; this.emit('achuchon', { yo: 1 }); f.st = 'stumble'; f.t = 0; b.passed = b.passed || this.time; this.link = 0; return; }
    if (L.lz < -2.1 && !(b.sig && L.d < 3.2) || (f.crossed && b.st !== 'charge' && L.d > 1.6) || f.t > 6 || (b.st !== 'charge' && !f.crossed && L.lz > 1.4)) this.hFinishM();
  },
  hFinishM() {
    const f = this.foe, b = this.bull; f.st = 'settle'; f.t = 0; if (!f.crossed) return; if (f.minL > 2.4) { this.emit('falso'); return; }
    const tem = f.tw > .12 ? clamp(f.tq / f.tw, 0, 1) : .3, mando = clamp(abs(wrap(b.h - f.h0)) / 1.15, 0, 1.25), near = clamp(1.75 - f.minL, 0, 1.15), linked = this.time - this.lastPass < 7;
    this.link = linked ? this.link + 1 : 1; this.lastPass = this.time; this.stats.pases++; this.stats.bestLink = max(this.stats.bestLink, this.link); b.br = min(100, b.br + (this.hb ? 3.2 : 2.3) * clamp(f.run0 / 9, .35, 1.15)); if (this.petition) this.petCh++;
    const L0 = SUERTES[f.capote ? 'capote' : 'muleta']; let S = L0[0], n = f.capote ? 'Verónica' : f.side > 0 ? 'Natural' : 'Derechazo';
    const X = L0[f.sue0 || 0]; if (f.rem) { S = X && X.rem ? X : remDe(L0); n = S.n; } else if (f.sue0 > 0 && !X.rem && vale(X, near, f.steps)) { S = X; n = X.n; } else if (mando > 1.02) n = f.capote ? 'Larga cordobesa' : 'Circular';
    const hi = f.rep || (f.rep = []), same = hi.filter(x => x === n).length; hi.push(n); if (hi.length > 5) hi.shift();
    let q = (.3 + .7 * tem) * (.55 + .5 * mando) * (.5 + .72 * near) * S.p * (1 + min(5, this.link - 1) * .11) * (S.pasos ? 1 : 1 - min(.45, f.steps * .5)) * (1 - min(.4, max(0, same - 1) * .14)) * (f.eng ? .45 : 1) * (S.quieto ? 1.12 : 1); this.adorna(S, q); if (f.rem) { q *= this.link > 2 ? 1.1 + this.link * .13 : .75; this.stats.remates++; }
    this.faena += (this.hb ? 5 : 4.6) * q * (1 + (this.up.val || 0) * .06) * (f.capote ? .55 : 1) * (this.hb ? 1.7 : 1); this.pub += 4.2 * q; b.se = min(100, b.se + (this.hb ? 1.2 : 1.1 * this.ap) + (tem < .35 ? 2 : 0)); this.stats.best = max(this.stats.best || 0, q);
    if (tem > .78 && !f.eng) this.stats.templados++; if (!f.capote && f.side > 0) this.stats.naturales++; f.tem = tem;
    this.emit('temple', { q: f.eng ? .1 : tem, pronto: f.lejos > f.cerca0, man: 1 }); this.emit('pase', { tipo: this.bajo(n, q), q, link: this.link, tem, pasos: f.steps, mando }); if (f.rem) this.link = 0;
  },
  hBan(dt, J) { // banderillas: las pones tú
    const n = this.ban, b = this.bull, L = this.hitTest(n); n.t += dt; n.mv = 0; const to = this.hLook(n, dt, L.d), mov = abs(J.mx) + abs(J.my) > .15; if (mov) this.hMove(n, dt, J, J.run ? 5.9 : 4.3); n.h += clamp(wrap(to - n.h), -9 * dt, 9 * dt); n.pose = n.mv > 1 ? 'banrun' : 'ban';
    if (L.hit && n.t > .3) { this.throwMan(n, L); n.has = false; this.foe.valor = max(this.maxV() - 1, this.foe.valor - 1); b.se = min(100, b.se + 3); this.pub += 4; this.stats.banCog++; this.link = 0; this.emit('banCog', { x: n.x, z: n.z, yo: 1 }); return; }
    if (J.go) { if (L.lz > -.2 && L.lz < 2.15 && abs(L.lx) < 1.45) { const q = clamp(1.35 - abs(L.lx) * .45 - abs(L.lz - 1.1) * .25, .3, 1.1) * (b.v > 5 ? 1 : .7); n.st = 'away'; n.t = 0; n.has = false; b.sticks++; b.fz = max(4, b.fz - 6 / this.sFza); b.br = min(100, b.br + 3); this.pub += 7 * q; this.faena += 5 * q; this.stats.pares++; this.emit('par', { n: b.sticks, q, yo: 1 }); } else { this.llama = this.time; this.emit('cita', { x: n.x, z: n.z, yo: 1 }); } }
    else if (n.t > 17) { n.st = 'away'; n.t = 0; this.emit('banFalso'); }
  },
};

// Un toro con carácter: decide cuándo se arranca, si sigue la tela o busca el cuerpo.
export class Toro {
  constructor(sim, d = 'normal') { this.s = sim; this.b = sim.o.bull; this.k = { suave: .7, normal: 1.3, dura: 1.7 }[d] || 1; this.wait = 1.2; this.pl = null; this.ob = 'foe'; this.I = { turn: 0, fwd: 0, hold: false, tossL: false, tossR: false, brake: false, press: false }; }
  step(dt) {
    const I = this.I, s = this.s, b = s.bull, B = this.b, f = s.foe, r = Math.random; Object.assign(I, { turn: 0, fwd: 0, hold: false, tossL: false, tossR: false, brake: false, press: false, sigue: false }); if (s.kill || s.over) { this.wait = 1; return I; } this.wait -= dt;
    const ban = s.tercio === 2 && s.ban && (s.ban.st === 'mano' || s.ban.st === 'cite' || s.ban.st === 'run' || s.ban.st === 'away') ? s.ban : null, aqui = f.st !== 'hide' && f.st !== 'flee' && f.st !== 'down' && f.st !== 'air'; let t = ban || (aqui ? f : null); const pic = s.pic && s.pic.st === 'stand' ? s.pic : null; if (pic && (!t || this.ob === 'pic')) t = pic;
    if (b.st === 'push') { I.fwd = b.t < this.emp ? 1 : 0; if (b.t > this.emp + .3) I.brake = true; this.ob = 'foe'; return I; }
    if (b.st === 'charge') { this.dt = dt; this.charge(I, s, b, t, pic); return I; } this.pl = null; b.mira = false;
    if (!t) { if (b.st === 'scrape') I.hold = false; return I; }
    const L = s.local(t), e = atan2(L.lx, L.lz), cita = s.time - (s.llama || -9) < 1.3, cansado = b.al < 34;
    if (b.st === 'free' && this.huye > 0) { this.huye -= dt; const a = atan2(b.x, b.z), q = wrap(a - b.h); I.turn = clamp(-q * 2, -1, 1); I.fwd = hypot(b.x, b.z) > R - 4 ? 0 : 1; if (cita && L.d < 6.5) this.huye = 0; return I; }
    if (b.st === 'scrape') { I.hold = b.pow < this.pw && b.t < 2.2; I.turn = 0; if (!I.hold) this.emp = 2 + r() * 2.4; return I; }
    I.turn = clamp(e * 2.6, -1, 1); if (L.d > 11 && abs(e) < .6) I.fwd = cita || ban ? 1 : .55; if (L.d < 2.4 && t !== pic) { I.fwd = -1; if (abs(L.lx) < .9 && L.lz > 0 && L.lz < 2.1 && r() < dt * 2.2 * this.k) I[L.lx > 0 ? 'tossR' : 'tossL'] = true; }
    if (cansado) { this.wait = max(this.wait, .3); return I; }
    if (cita && this.wait > B.pronto) this.wait = B.pronto * (.5 + r() * .7); if (this.wait <= 0 && abs(e) < .5) { this.wait = (1.3 + r() * 2) / Math.sqrt(this.k) + (B.pronto || 0) * .8; this.ob = pic && r() < .42 ? 'pic' : 'foe'; if (B.manso && r() < B.manso * .5 && !ban) { this.huye = 2.6; return I; } this.pw = .62 + r() * .38; I.hold = true; }
    return I;
  }
  charge(I, s, b, t, pic) {
    if (s.manual && t === s.foe && s.foe.st !== 'kill') return this.sigue(I, s, b, s.foe);
    if (!t || t === pic) { if (t) { const L = s.local(t); I.turn = clamp(atan2(L.lx, L.lz) * 4, -1, 1); } return; } const f = s.foe, B = this.b, r = Math.random, L = s.local(t), tta = L.lz / max(4, b.v);
    if (!this.pl) { const bad = B.lado && t === f && f.side === B.lado ? .42 : 0; const p = clamp((B.mal + .03 + b.se / 100 * .42) * this.k + bad, .02, .78); this.pl = { c: r() < p, t: .2 + (.14 + .05 * this.k) * r() + .02 * this.k, d: .1 + r() * .1, err: r() < .12 }; }
    const p = this.pl; b.mira = t === f && p.c && tta < (this.k > 1.5 ? .95 : 1.1) && L.lz > 0; if (t !== f) { if (L.lz > 0) I.turn = clamp(atan2(L.lx, L.lz) * 3.2, -1, 1) * (tta > .16 ? .85 : .2); if (L.lz > .2 && L.lz < 2.4 && abs(L.lx) < 1.05 && r() < .12 * this.k) I[L.lx > 0 ? 'tossR' : 'tossL'] = true; return; }
    if (L.lz < 0) return; if (p.c && tta < p.t) { const d = (sign(L.lx) || 1) * (p.err ? -1 : 1); I.turn = d; if (tta < p.d && L.lz > .2) I[d > 0 ? 'tossR' : 'tossL'] = true; return; }
    const c = s.local({ x: f.cx, z: f.cz }); if (c.lz > .4) I.turn = clamp(atan2(c.lx, c.lz) * 3.4, -1, 1) * (tta > .2 ? .9 : .5);
  }
  sigue(I, s, b, f) {
    const B = this.b, r = Math.random, dt = this.dt || 1 / 60, L = s.local(f), c = s.local({ x: f.cx, z: f.cz }), lead = c.lz - 1.35, cv = hypot(f.vx, f.vz), ang = atan2(c.lx, c.lz), tta = L.lz / max(4, b.v);
    if (!this.pl) { const bad = B.lado && f.side === B.lado ? .28 : 0; this.pl = { c: r() < clamp(((B.mal || 0) + .02 + b.se / 100 * .36) * this.k * .75 * (1 - (B.fij || 0) * .12) + bad, .02, .7), t: .22 + r() * .16, d: .1 + r() * .1, err: r() < .12, muerta: 0 }; }
    const p = this.pl, eng = c.lz > .4 && abs(ang) < 1.3 && lead < 3.2, cerca = L.lz > 0 && L.lz < 4.5;
    if (cerca && cv < .45) { p.muerta += dt; if (!p.c && p.muerta > .3 && r() < dt * (1.4 + b.se / 50) * this.k) p.c = true; }
    if (p.c && eng && cv > 2.4 && lead > 0 && lead < 1.3 && tta > p.t && r() < dt * 1.6) p.c = false;
    if (p.c && b.sig && lead > -.3 && lead < 1.7 && cv > 1.2 && tta > p.t && r() < dt * (2.6 - (B.mal || 0) * 4) * (1 + (B.fij || 0) * .2) * (f.aga ? 1.7 : 1)) p.c = false; // bien templado, la tela manda
    const cuela = (!eng || lead > 2.9) && L.lz > .3 && L.d < 6.5 && abs(atan2(L.lx, L.lz)) < .95;
    b.mira = (p.c && tta < 1.05 && L.lz > 0) || (cuela && L.lz < 4);
    if ((p.c && tta < p.t && L.lz > 0) || cuela) { const d = (sign(L.lx) || 1) * (p.err ? -1 : 1); I.turn = cuela && tta > .3 ? clamp(atan2(L.lx, L.lz) * 3, -1, 1) : d; if (tta < p.d + (cuela ? .08 : 0) && L.lz > .2) I[d > 0 ? 'tossR' : 'tossL'] = true; return; }
    if (eng) { I.turn = clamp(ang * 3.6, -1, 1); I.sigue = true; if (lead < -.1 && c.lz > .3 && abs(c.lx) < .8 && r() < dt * 3 * this.k) I[c.lx > 0 ? 'tossR' : 'tossL'] = true; }
  }
}
