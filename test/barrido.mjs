// Un jugador que torea como en el original: deja la tela delante y la barre hacia atrás a su ritmo cuando llega el toro.
import { Sim, rng, wrap } from '../src/sim.js';
import { Toro, TORERO, LOTE, zeroJ } from '../src/torero.js';
export function barre(s, r, nivel, vel = 2.6) {
  let ll = 0, pl = null, side = 1;
  return () => { const J = zeroJ(), f = s.foe, b = s.bull; J.cape = side; ll -= 1 / 60;
    if (s.kill) { const k = s.kill; if (k.ph === 'wait' && k.t > .6 && (s.hb ? k.t > 2 : k.head < .2 + (1 - nivel) * .4 * r())) J.go = true; return J; }
    if (s.tercio === 2 && s.ban) { const n = s.ban; if (n.st === 'mano') { const L = s.local(n); if (L.d > 8) J.my = .6; if (L.d < 5) J.mx = L.lx > 0 ? -1 : 1; if (L.lz < 1.9 && L.lz > 0 && Math.abs(L.lx) < 1.4) J.go = r() < .2 + nivel * .3; else if (r() < .02) J.go = true; } return J; }
    if (f.st === 'hide') { if (f.t > 1) J.my = 1; return J; }
    const L = s.local(f); if (!pl) pl = { y: 1.1, v: vel * (1 + (r() - .5) * (1 - nivel) * 1.2), go: false, at: 2.4 + (r() - .5) * (1 - nivel) * 2 };
    const c = s.local({ x: f.cx, z: f.cz }), lead = c.lz - 1.35;
    if (b.st === 'charge' && L.lz > -2.5 && (f.st === 'pass' || L.lz < 9)) { if (!pl.go && lead < pl.at) pl.go = true; if (pl.go) pl.y = Math.max(-1.15, pl.y - pl.v / 60); }
    else if (f.st !== 'pass') { pl = null; }
    J.ox = side * (pl ? .95 : .9); J.oy = pl ? pl.y : 1.1;
    if (f.st === 'cite') { if (L.d > 8) J.my = 1; else if (L.d < 4.5) J.my = -1; if (ll <= 0 && L.d < 10) { J.go = true; ll = 1.6 + r(); } if (s.link >= 4) J.sue = 3; else if (f.sue === 3) J.sue = 0; if (s.tercio === 3 && s.faena > 88) J.sword = true; if (r() < .003) side = -side; J.cape = side; }
    if (b.mira && b.st === 'charge' && L.lz > 0 && r() < .3 + nivel * .6) { J.mx = L.lx > 0 ? -1 : 1; J.oy += Math.sin(s.time * 22) * .4; }
    if (f.st === 'pass' && s.link >= 3 && L.lz < .8 && r() < .3) J.go = true;
    return J; }; }
if (process.argv[1].endsWith('barrido.mjs')) {
  const N = +process.argv[2] || 20;
  for (const [nv, vel] of [[.4, 2.6], [.8, 1.6], [.8, 2.6], [.8, 4], [.95, 2.6]]) for (const i of [0, 5]) { const o = {}; let p = 0, c = 0, tem = 0, en = 0, fa = 0, man = 0, np = 0;
    for (let k = 0; k < N; k++) { const s = new Sim({ bull: LOTE[i], foe: { ...TORERO }, ht: true, hb: false, seed: k * 11 + 3, manual: true }), r = rng(k + 9), M = barre(s, r, nv, vel), A = new Toro(s); for (let g = 0; g < 60 * 400 && !s.over; g++) { s.ev.length = 0; s.step(1 / 60 * s.slow, A.step(1 / 60), M()); for (const e of s.ev) if (e.t === 'pase') { man += e.mando || 0; np++; } } const q = s.over ? s.over.r : 'nada'; o[q] = (o[q] || 0) + 1; p += s.stats.pases; c += s.stats.cogidas; tem += s.stats.templados; en += s.stats.enganchones; fa += s.trofeo ? s.trofeo.fa : s.faena; }
    console.log(`nivel ${nv} barre ${vel} m/s ${LOTE[i].name}`.padEnd(34), JSON.stringify(o), 'pases', (p / N).toFixed(1), 'templ', (tem / N).toFixed(1), 'eng', (en / N).toFixed(1), 'cog', (c / N).toFixed(1), 'mando', (man / Math.max(1, np)).toFixed(2), 'faena', (fa / N).toFixed(0)); }
}
