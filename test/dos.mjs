// Dos jugadores con la tela en la mano: torero-bot que lleva la tela contra toro-bot que busca el cuerpo.
import { Sim, BULLS, rng } from '../src/sim.js';
import { TORERO } from '../src/torero.js';
import { lleva } from './manual.mjs';
const N = 30; for (const [nt, nb] of [[.4, .5], [.7, .5], [.95, .5], [.7, .2], [.7, .85]]) { const o = {}; let p = 0, c = 0, fa = 0;
  for (let i = 0; i < N; i++) { const s = new Sim({ bull: BULLS[i % 4], foe: { ...TORERO, wind: .25 }, ht: true, hb: true, seed: i * 17 + 3, manual: true }), r = rng(i + 50), M = lleva(s, r, nt); let pl = null;
    for (let g = 0; g < 60 * 400 && !s.over; g++) { const b = s.bull, I = { turn: 0, fwd: 0, hold: false }, tg = s.target(); if (s.kill) I.press = s.kill.ph === 'go' && s.kill.t > .26 + r() * .5; else if (b.st === 'push') I.fwd = 1; else if (b.st === 'free' || b.st === 'scrape') I.hold = !!tg && (b.al > 45 || b.st === 'scrape') && (b.st === 'free' || b.pow < Math.min(1, b.al / 55) - .03); else if (b.st === 'charge' && tg && tg !== s.pic) { const L = s.local(tg), t = L.lz / Math.max(4, b.v); if (!pl) pl = { go: r() < nb, t: .22 + r() * .25, d: .06 + r() * .15, e: r() < .2 }; const d = (Math.sign(L.lx) || 1) * (pl.e ? -1 : 1); if (pl.go && t < pl.t && t > 0) { I.turn = d; if (t < pl.d + .08) I[d > 0 ? 'tossR' : 'tossL'] = true; } } if (b.st !== 'charge') pl = null;
      s.step(1 / 60 * s.slow, I, M()); s.ev.length = 0; } const k = s.over ? s.over.r : 'nada'; o[k] = (o[k] || 0) + 1; p += s.stats.pases; c += s.stats.cogidas; fa += s.trofeo ? s.trofeo.fa : s.faena; }
  console.log(`torero ${nt} toro busca ${nb}`.padEnd(26), JSON.stringify(o), 'pases', (p / N).toFixed(1), 'cog', (c / N).toFixed(1), 'faena', (fa / N).toFixed(0)); }
