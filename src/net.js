// Partidas entre dos navegadores (WebRTC). PeerJS solo hace de portero: presenta a los dos jugadores y el juego va de uno a otro.
// El portero se puede cortar (pestaña en segundo plano, equipo en reposo): el anfitrión vuelve a apuntar su sala con el mismo código
// y el invitado sigue llamando hasta que la encuentra.
import { Peer } from 'peerjs';
const PRE = 'astifino-juego-v2-', ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ', ahora = () => Date.now();
export const VER = 3, WEB = 'https://astifino-toros.netlify.app/'; // el enlace de invitar va a Netlify, que no lo bloquea nadie
export const puede = () => typeof RTCPeerConnection !== 'undefined' && !/claude/i.test(location.hostname);
export const limpia = c => String(c || '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 5);
const X = () => globalThis.ASTIFINO_PEER || {}, opts = () => Object.assign({ debug: 0 }, X());
const T = () => Object.assign({ busca: 90000, intento: 14000, dormido: 5000 }, globalThis.ASTIFINO_T || {});
const ERR = {
  'peer-unavailable': 'Esa sala no está abierta ahora mismo. Comprueba las letras y pide a tu amigo que tenga la página del juego abierta y a la vista, en «Tu sala».',
  'browser-incompatible': 'Este navegador no permite partidas en línea.',
  portero: 'No se llega al servicio que junta a los jugadores. Puede que tu red lo bloquee: prueba con los datos del móvil.',
  lento: 'He encontrado la sala, pero las dos redes no se dejan conectar entre sí. Suele pasar en redes de centros o empresas. Con los datos del móvil en uno de los dos suele funcionar.',
};
export class Red {
  constructor(on) { this.on = on; this.rtt = .08; this.host = false; this.reset(); }
  reset() { this.q = []; this.ult = null; this.ack = 0; this.seq = 0; this.pend = []; this.snap = null; this.evs = []; this.n = 0; this.acc = 0; this.off = { b: [0, 0, 0], f: [0, 0], n: [0, 0] }; }
  viva() { return !!(this.c && this.c.open); }
  di(e) { if (this.est !== e) { this.est = e; this.on.estado && this.on.estado(e); } }
  // ---------- anfitrión ----------
  crea() { this.host = true; this.int = 0; this.mal = 0; this.nuevo(); this.arma(); this.late(); }
  nuevo() { this.code = Array.from({ length: 5 }, () => ABC[Math.random() * ABC.length | 0]).join(''); }
  arma() {
    const p = this.p = new Peer(PRE + this.code, opts()), mia = () => !this.fin && this.p === p;
    p.on('open', () => { if (!mia()) return; this.int = 0; this.mal = 0; clearTimeout(this.tv); if (!this.lista) { this.lista = true; this.on.sala(this.code); } this.di('ok'); });
    p.on('connection', c => { if (mia()) this.une(c); });
    p.on('error', e => { if (!mia() || this.viva() || e.type === 'peer-unavailable' || e.type === 'webrtc') return; if (e.type === 'browser-incompatible') return this.falla(e.type); if (e.type === 'unavailable-id') { if (!this.lista) { this.nuevo(); return this.vuelve(true, 100); } return this.vuelve(true, 4000); } if (!this.lista && ++this.mal > 4) return this.falla('portero'); this.vuelve(); });
    p.on('disconnected', () => { if (mia() && !this.viva()) this.vuelve(); });
  }
  vuelve(otro, d) { // misma sala, mismo código
    if (this.fin || this.tr || this.viva()) return; if (this.lista) this.di('corte'); this.tr = setTimeout(() => { this.tr = 0; if (this.fin || this.viva()) return; const p = this.p;
      if (!otro && p && !p.destroyed && p.disconnected) { try { p.reconnect(); } catch (e) { otro = true; } } else if (!otro && p && p.open) return this.di('ok'); else otro = true;
      if (otro) { this.p = null; try { p && p.destroy(); } catch (e) { } this.arma(); }
      clearTimeout(this.tv); this.tv = setTimeout(() => { const q = this.p; if (this.fin || this.viva() || !q || q.open) return; const s = q.socket && q.socket._socket; if (s && s.readyState === 1) { this.int = 0; this.di('ok'); } else this.vuelve(true, 200); }, 6000);
    }, d || Math.min(8000, 400 * 2 ** this.int++)); }
  // Un reloj que no se duerme con la pestaña oculta: mantiene apuntada la sala.
  late() { this.lt = ahora(); const tic = () => { if (this.fin) return; const n = ahora(), salto = n - this.lt > T().dormido + 5000; this.lt = n; const s = this.p && this.p.socket && this.p.socket._socket; if (s && s.readyState === 1) try { s.send('{"type":"HEARTBEAT"}'); } catch (e) { } if (salto || (this.lista && !this.tr && (!s || s.readyState > 1))) this.refresca(); }; try { this.w = new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),5000)'], { type: 'text/javascript' }))); this.w.onmessage = tic; this.w.onerror = () => { this.w = null; this.li = setInterval(tic, 5000); }; } catch (e) { this.li = setInterval(tic, 5000); } }
  refresca() { if (!this.host || this.fin || this.viva() || !this.lista || this.tr) return; const p = this.p; if (p && !p.destroyed && !p.disconnected) try { p.disconnect(); } catch (e) { } this.int = 0; this.vuelve(); }
  oculta() { this.to0 = ahora(); } despierta() { if (this.to0 && ahora() - this.to0 > T().dormido) this.refresca(); this.to0 = 0; }
  // ---------- invitado ----------
  entra(code) { this.host = false; this.code = limpia(code); this.t0 = ahora(); this.lentos = this.mal = this.llenas = 0; this.llega(); this.di('busca'); }
  llega() { const p = this.p = new Peer(opts()), mia = () => !this.fin && this.p === p && !this.viva(); p.on('open', () => { if (mia()) { this.portero = true; this.llama(); } }); p.on('error', e => { if (!mia()) return; if (e.type === 'browser-incompatible') return this.falla(e.type); if (e.type === 'peer-unavailable') { this.vista = false; this.di('espera'); return this.otra(2500); } if (!this.portero && ++this.mal > 4) return this.falla('portero'); this.otra(1500, true); }); p.on('disconnected', () => { if (mia()) this.otra(1500, true); }); clearTimeout(this.tp); this.tp = setTimeout(() => { if (mia() && !p.open) { if (!this.portero && ++this.mal > 2) return this.falla('portero'); this.otra(100, true); } }, 10000); }
  llama() { const p = this.p; if (!p || p.destroyed || p.disconnected) return this.otra(200, true); clearTimeout(this.tc); const c = p.connect(PRE + this.code, { reliable: true, serialization: 'raw' }); if (!c) return this.otra(1000, true); this.vista = true; this.une(c); this.tc = setTimeout(() => { if (this.fin || this.viva()) return; const r = c.peerConnection; if (r && r.remoteDescription) { this.lentos++; this.di('lento'); } else this.di('espera'); this.otra(200); }, T().intento); }
  otra(d, portero) { if (this.fin || this.viva() || this.tr) return; clearTimeout(this.tc); if (ahora() - this.t0 > T().busca || this.lentos > 2) return this.falla(this.lentos ? 'lento' : 'peer-unavailable'); this.tr = setTimeout(() => { this.tr = 0; if (this.fin || this.viva()) return; const c = this.c; this.c = null; try { c && c.close(); } catch (e) { } if (portero) { const p = this.p; this.p = null; try { p && p.destroy(); } catch (e) { } this.llega(); } else this.llama(); }, d); }
  // ---------- los dos ----------
  falla(k) { if (this.fin || this.viva()) return; this.cierra(); this.on.error(ERR[k] || ERR['peer-unavailable']); }
  une(c) {
    if (!this.host) this.c = c; const mia = () => !this.fin && this.c === c;
    c.on('open', () => { if (c.llena) return; if (this.fin) return c.close(); if (this.host) { if (this.viva() && this.c !== c && performance.now() - this.vivo < 3500) { c.send('{"t":"llena"}'); setTimeout(() => c.close(), 500); return; } const v = this.c; this.c = c; if (v && v !== c) try { v.close(); } catch (e) { } } else if (this.c !== c) return c.close();
      clearTimeout(this.tc); clearTimeout(this.tr); clearTimeout(this.tp); this.tr = 0; this.vivo = performance.now(); clearInterval(this.ping); this.ping = setInterval(() => { this.manda({ t: 'pi', n: performance.now() }); if (performance.now() - this.vivo > 12000) this.perdida(); }, 1000); this.on.abre(); });
    c.on('data', d => { if (!mia()) return; let m; try { m = JSON.parse(d); } catch (e) { return; } this.vivo = performance.now(); if (m.t === 'pi') this.manda({ t: 'po', n: m.n }); else if (m.t === 'po') this.rtt = this.rtt * .7 + (performance.now() - m.n) / 1000 * .3; else if (m.t === 'i') { this.q.push(m); if (this.q.length > 120) this.q.splice(0, 60); } else if (m.t === 's') { this.snap = m; this.evs.push(...m.e); } else if (m.t === 'llena' && !this.host) { c.llena = true; this.c = null; this.vivo = 0; if (this.llenas++ > 3) { this.c = null; return this.on.msg(m); } clearInterval(this.ping); try { c.close(); } catch (e) { } this.di('busca'); this.otra(2500); } else this.on.msg(m); });
    const fuera = () => { if (!mia()) return; if (this.ping && this.vivo) { if (!this.host || c === this.c) this.perdida(); } else if (!this.host) { const r = c.peerConnection; if (r && r.remoteDescription) this.lentos++; this.otra(800); } }; c.on('close', fuera); c.on('error', fuera);
  }
  perdida() { if (this.fin) return; if (!this.host) { this.cierra(); this.on.cae(); return; } const c = this.c, p = this.p; this.c = null; this.vivo = 0; clearInterval(this.ping); this.ping = 0; try { c && c.close(); } catch (e) { } this.est = ''; this.on.cae(); if (p && p.open) this.di('ok'); else { this.int = 0; this.vuelve(); } }
  manda(m) { if (this.viva()) try { this.c.send(JSON.stringify(m)); } catch (e) { } }
  cierra() { this.fin = true; clearInterval(this.ping); clearInterval(this.li); for (const k of ['tr', 'tv', 'tc', 'tp']) clearTimeout(this[k]); if (this.w) { this.w.terminate(); this.w = null; } const p = this.p; setTimeout(() => { try { p && p.destroy(); } catch (e) { } }, 250); }
}
