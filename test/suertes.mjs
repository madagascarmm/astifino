// Prueba cada suerte con el bot de barrer la tela: qué nombres salen y si alguna rompe algo.
import { Sim, rng } from '../src/sim.js';
import { Toro, TORERO, LOTE, SUERTES } from '../src/torero.js';
import { barre } from './barrido.mjs';
for (const manual of [true, false]) { const C = {}; let cog = 0, n = 0;
  for (let k = 0; k < 8; k++) { const s = new Sim({ bull: LOTE[0], foe: { ...TORERO }, ht: true, hb: false, seed: k * 7 + 2, manual }), r = rng(k + 5), M = barre(s, r, .9, 2.6), A = new Toro(s); let sue = 0;
    for (let i = 0; i < 60 * 300 && !s.over; i++) { s.ev.length = 0; const J = M(); if (s.foe.st === 'cite' && r() < .01) sue = (sue + 1) % 10; J.sue = sue; if (!manual && s.foe.st === 'pass' && !s.foe.go && s.local(s.foe).lz / Math.max(4, s.bull.v) < .42) J.go = true; s.step(1 / 60 * s.slow, A.step(1 / 60), J); for (const e of s.ev) if (e.t === 'pase') { C[e.tipo] = (C[e.tipo] || 0) + 1; n++; } }
    cog += s.stats.cogidas; }
  console.log(manual ? 'con la tela' : 'con espacio', n, 'pases', 'cogidas', cog, JSON.stringify(Object.entries(C).sort((a, b) => b[1] - a[1]))); }
