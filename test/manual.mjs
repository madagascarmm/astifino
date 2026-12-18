// Toreo moviendo la tela: un bot que lleva la tela delante de los pitones, con más o menos maña.
import { Sim, BULLS, rng, wrap } from '../src/sim.js';
import { Toro, TORERO, LOTE, zeroJ } from '../src/torero.js';
export function lleva(s, r, nivel) {
  let ll = 0, lag = [], duel = 0, side = 1, pl = null;
  return () => { const J = zeroJ(), f = s.foe, b = s.bull; J.cape = side; ll -= 1 / 60;
    if (s.kill) { const k = s.kill; if (k.ph === 'wait') { if (s.hb) { if (!duel) duel = 1 + r() * 3; if (k.t > duel) { J.go = true; duel = 0; } } else if (k.t > .6 && k.head < .25 + (1 - nivel) * .5 * r() && Math.cos(k.hp + Math.sin(k.hp * .43) * 1.3) < 0) J.go = true; } return J; }
    if (s.tercio === 2 && s.ban) { const n = s.ban; if (n.st === 'mano') { const L = s.local(n); if (L.d > 8) J.my = .6; if (L.d < 5) J.mx = L.lx > 0 ? -1 : 1; if (L.lz < 1.9 && L.lz > 0 && Math.abs(L.lx) < 1.4) J.go = r() < .2 + nivel * .3; else if (r() < .02) J.go = true; } return J; }
    if (f.st === 'hide') { if (f.t > 1) J.my = 1; return J; }
    const L = s.local(f), v = f.view, fx = Math.sin(b.h), fz = Math.cos(b.h); let wx, wz;
    if (f.st === 'pass' || (b.st === 'charge' && L.lz > 0 && L.lz < 9)) { if (!pl) pl = { lead: .45 + (r() - .5) * (1.4 - nivel * 1.1), late: (1 - nivel) * r() * .2, off: .75 + r() * .4 }; const tg = .55 + pl.lead + (r() - .5) * (1 - nivel) * .5; wx = b.x + fx * (1.35 + tg); wz = b.z + fz * (1.35 + tg);
      // no dejar que pase por el cuerpo: la tela por fuera, del lado de la mano
      const rx = -Math.cos(b.h), rz = Math.sin(b.h), lat = (wx - f.x) * rx + (wz - f.z) * rz, want = -side * pl.off * (L.lx > 0 ? 1 : 1); const k = (f.x - b.x) * rx + (f.z - b.z) * rz; wx += rx * (k + side * -pl.off - lat) * .0; }
    else { pl = null; wx = f.x + (-Math.cos(v)) * side * .9 + Math.sin(v) * .6; wz = f.z + Math.sin(v) * side * .9 + Math.cos(v) * .6; }
    let ox = (wx - f.x) * -Math.cos(v) + (wz - f.z) * Math.sin(v), oy = (wx - f.x) * Math.sin(v) + (wz - f.z) * Math.cos(v); if (f.st === 'pass' || b.st === 'charge') ox = side * Math.max(.75, Math.abs(ox));
    lag.push([ox, oy]); const q = lag[Math.max(0, lag.length - 1 - Math.round((1 - nivel) * 9))]; J.ox = q[0]; J.oy = q[1]; if (lag.length > 30) lag.shift();
    if (f.st === 'cite') { if (L.d > 8) J.my = 1; else if (L.d < 4) J.my = -1; if (ll <= 0 && L.d < 10) { J.go = true; ll = 1.6 + r(); } if (s.link >= 4) J.sue = 3; else if (f.sue === 3) J.sue = 0; if (s.tercio === 3 && s.faena > 88) J.sword = true; if (r() < .004) side = -side; J.cape = side; }
    if (f.st === 'pass' && s.link >= 3 && L.lz < .8 && r() < .3) J.go = true;
    if (s.hb && b.st === 'charge' && L.lz > 0 && L.lz < 3.6 && Math.abs(L.lx) < .95 && (pl && (pl.ve = pl.ve != null ? pl.ve : r() < .3 + nivel * .65))) { J.mx = L.lx > 0 ? -1 : 1; }
    if (b.mira && b.st === 'charge' && L.lz > 0 && r() < .35 + nivel * .6) { J.mx = L.lx > 0 ? -1 : 1; J.my = -.3; const wob = Math.sin(s.time * 22) * .5; J.oy += wob; J.ox += wob * .4; }
    return J; }; }
if (process.argv[1].endsWith('manual.mjs')) {
  const N = +process.argv[2] || 30, run = (bull, nivel, lab, n, dif) => { const o = {}; let T = 0, p = 0, c = 0, fa = 0, tem = 0, en = 0, tq = 0; for (let i = 0; i < N; i++) { const s = new Sim({ bull, foe: { ...TORERO, wind: .25 }, ht: true, hb: false, seed: i * 13 + 5, n, manual: true }), r = rng(i + 77), M = lleva(s, r, nivel), A = new Toro(s, dif || 'normal'); let pt = 0;
      s.ev = new Proxy([], {}); for (let g = 0; g < 60 * 400 && !s.over; g++) { s.ev.length = 0; const I = A.step(1 / 60); s.step(1 / 60 * s.slow, I, M()); for (const e of s.ev) if (e.t === 'temple' && e.man) { tq += e.q; pt++; } } const k = s.over ? s.over.r : 'nada'; o[k] = (o[k] || 0) + 1; T += s.time; p += s.stats.pases; c += s.stats.cogidas; fa += s.trofeo ? s.trofeo.fa : s.faena; tem += s.stats.templados; en += s.stats.enganchones; }
    console.log(lab.padEnd(24), JSON.stringify(o), 't', (T / N).toFixed(0), 'pases', (p / N).toFixed(1), 'templ', (tem / N).toFixed(1), 'eng', (en / N).toFixed(1), 'cog', (c / N).toFixed(1), 'faena', (fa / N).toFixed(0)); };
  for (const nv of [.3, .65, .95]) for (const i of [0, 2, 5]) run(LOTE[i], nv, `nivel ${nv} ${LOTE[i].name}`, i);
}
