// Partidas entre dos navegadores (WebRTC). PeerJS solo hace de portero: presenta a los dos jugadores y el juego va de uno a otro.
import { Peer } from 'peerjs';
const PRE = 'astifino-juego-v2-', ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ';
export const VER = 2, WEB = 'https://madagascarmm.github.io/astifino/';
export const puede = () => typeof RTCPeerConnection !== 'undefined' && !/claude/i.test(location.hostname);
export const limpia = c => String(c || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 5);
const opts = () => Object.assign({ debug: 0 }, globalThis.ASTIFINO_PEER || {});
const ERR = { 'peer-unavailable': 'No hay ninguna sala con ese código. Revisa las letras o pide uno nuevo.', 'browser-incompatible': 'Este navegador no permite partidas en línea.', network: 'No hay conexión con el servicio de salas. Prueba otra vez en un momento.', 'server-error': 'El servicio de salas no responde. Prueba otra vez en un momento.', 'socket-error': 'Se ha cortado la conexión con el servicio de salas.' };
export class Red {
  constructor(on) { this.on = on; this.rtt = .08; this.host = false; this.reset(); }
  reset() { this.q = []; this.ult = null; this.ack = 0; this.seq = 0; this.pend = []; this.snap = null; this.evs = []; this.n = 0; this.acc = 0; this.off = { b: [0, 0, 0], f: [0, 0], n: [0, 0] }; }
  crea(k = 0) { this.host = true; this.code = Array.from({ length: 5 }, () => ABC[Math.random() * ABC.length | 0]).join(''); const p = this.p = new Peer(PRE + this.code, opts()); p.on('open', () => this.on.sala(this.code)); p.on('connection', c => { if (this.c && this.c.open) { c.on('open', () => { c.send(JSON.stringify({ t: 'llena' })); setTimeout(() => c.close(), 400); }); return; } this.une(c); }); p.on('disconnected', () => { if (!this.fin && !p.destroyed && !(this.c && this.c.open)) try { p.reconnect(); } catch (e) { } }); p.on('error', e => { if (e.type === 'unavailable-id' && k < 4) { p.destroy(); this.crea(k + 1); } else this.falla(e); }); }
  entra(code) { this.host = false; this.code = limpia(code); const p = this.p = new Peer(opts()); p.on('open', () => this.une(p.connect(PRE + this.code, { reliable: true, serialization: 'raw' }))); p.on('error', e => this.falla(e)); this.to = setTimeout(() => { if (!this.c || !this.c.open) this.falla({ type: 'lento' }); }, 20000); }
  falla(e) { if (this.fin || (this.c && this.c.open)) return; const m = ERR[e.type] || 'No se ha podido conectar con tu amigo. Puede que una de las dos redes bloquee este tipo de conexión; con los datos del móvil suele funcionar.'; this.cierra(); this.on.error(m); }
  une(c) { this.c = c; c.on('open', () => { clearTimeout(this.to); this.vivo = performance.now(); this.ping = setInterval(() => { this.manda({ t: 'pi', n: performance.now() }); if (performance.now() - this.vivo > 12000) this.perdida(); }, 1000); this.on.abre(); }); c.on('data', d => { let m; try { m = JSON.parse(d); } catch (e) { return; } this.vivo = performance.now(); if (m.t === 'pi') this.manda({ t: 'po', n: m.n }); else if (m.t === 'po') this.rtt = this.rtt * .7 + (performance.now() - m.n) / 1000 * .3; else if (m.t === 'i') { this.q.push(m); if (this.q.length > 120) this.q.splice(0, 60); } else if (m.t === 's') { this.snap = m; this.evs.push(...m.e); } else this.on.msg(m); }); c.on('close', () => this.perdida()); c.on('error', () => this.perdida()); }
  perdida() { if (this.fin) return; this.cierra(); this.on.cae(); }
  despierta() { const p = this.p; if (p && !this.fin && p.disconnected && !p.destroyed && !(this.c && this.c.open)) try { p.reconnect(); } catch (e) { } }
  manda(m) { if (this.c && this.c.open) try { this.c.send(JSON.stringify(m)); } catch (e) { } }
  cierra() { this.fin = true; clearInterval(this.ping); clearTimeout(this.to); const p = this.p; setTimeout(() => { try { p && p.destroy(); } catch (e) { } }, 250); }
}
