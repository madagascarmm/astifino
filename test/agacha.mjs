// Torear agachado frente a torear de pie, con el mismo bot y los mismos toros.
import { Sim, rng } from '../src/sim.js';
import { Toro, TORERO, LOTE } from '../src/torero.js';
import { barre } from './barrido.mjs';
for (const aga of [false, true]) for (const i of [0, 5]) { const o = {}, C = {}; let p = 0, c = 0, se = 0, fa = 0; const N = 8;
  for (let k = 0; k < N; k++) { const s = new Sim({ bull: LOTE[i], foe: { ...TORERO }, ht: true, hb: false, seed: k * 13 + 4, manual: true }), r = rng(k + 2), M = barre(s, r, .85, 2.6), A = new Toro(s);
    for (let g = 0; g < 60 * 400 && !s.over; g++) { s.ev.length = 0; const J = M(); J.aga = aga && (s.foe.st === 'pass' || s.bull.st === 'charge'); s.step(1 / 60 * s.slow, A.step(1 / 60), J); for (const e of s.ev) if (e.t === 'pase' && / por bajo/.test(e.tipo)) C.bajo = (C.bajo || 0) + 1; }
    const q = s.over ? s.over.r : 'nada'; o[q] = (o[q] || 0) + 1; p += s.stats.pases; c += s.stats.cogidas; se += s.bull.se; fa += s.trofeo ? s.trofeo.fa : s.faena; }
  console.log((aga ? 'agachado' : 'de pie  '), LOTE[i].name.padEnd(11), JSON.stringify(o).padEnd(30), 'pases', (p / N).toFixed(1), 'por bajo', ((C.bajo || 0) / N).toFixed(1), 'cog', (c / N).toFixed(1), 'sentido', (se / N).toFixed(0), 'faena', (fa / N).toFixed(0)); }
