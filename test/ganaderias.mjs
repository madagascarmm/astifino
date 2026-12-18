// Cada ganadería contra el mismo torero (bot que torea moviendo la tela): ¿se nota la sangre?
import { Sim, rng } from '../src/sim.js';
import { Toro, TORERO, LOTE } from '../src/torero.js';
import { GANADERIAS, conGan, destaca } from '../src/ganaderias.js';
import { barre } from './barrido.mjs';
const N = +process.argv[2] || 10;
for (const g of [{ id: '', n: 'La suya' }, ...GANADERIAS]) { const o = {}; let p = 0, c = 0, se = 0, tem = 0, fa = 0, t = 0;
  for (let k = 0; k < N; k++) { const bull = conGan(LOTE[2], g.id), s = new Sim({ bull, foe: { ...TORERO }, ht: true, hb: false, seed: k * 17 + 1, manual: true }), r = rng(k + 3), M = barre(s, r, .8, 2.6), A = new Toro(s);
    for (let i = 0; i < 60 * 400 && !s.over; i++) s.step(1 / 60 * s.slow, A.step(1 / 60), M()); const q = s.over ? s.over.r : 'nada'; o[q] = (o[q] || 0) + 1; p += s.stats.pases; c += s.stats.cogidas; se += s.bull.se; tem += s.stats.templados; fa += s.trofeo ? s.trofeo.fa : s.faena; t += s.time; }
  console.log(g.n.padEnd(26), (g.q ? destaca(g) : '').padEnd(10), JSON.stringify(o).padEnd(34), 'pases', (p / N).toFixed(1), 'templ', (tem / N).toFixed(1), 'cog', (c / N).toFixed(1), 'sentido', (se / N).toFixed(0), 'faena', (fa / N).toFixed(0), 't', (t / N).toFixed(0)); }
