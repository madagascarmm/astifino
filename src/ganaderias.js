// Ganaderías de verdad, cada una con su encaste. Las notas (1 a 5) siguen la fama de cada encaste,
// simplificada para el juego: en la plaza cada toro es un mundo y cada ganadero selecciona a su manera.
export const CUAL = [
  ['F', 'Fuerza', 'Empuja más al caballo y aguanta más.'],
  ['M', 'Movilidad', 'Corre más y gira en menos terreno.'],
  ['B', 'Bravura', 'Se arranca pronto y de lejos, y no huye a las tablas.'],
  ['N', 'Nobleza', 'Va a la tela y no al hombre; aprende despacio.'],
  ['Fi', 'Fijeza', 'No se despega de la tela, la sigue de verdad.'],
  ['R', 'Recorrido', 'Embiste largo: alarga cada pase.'],
  ['S', 'Sentido', 'Listo: aprende rápido que detrás de la tela hay un hombre.'],
];
// q: notas en el orden de CUAL. coat: pelaje para el modelo. kg: tamaño relativo.
export const GANADERIAS = [
  { id: 'juanpedro', n: 'Juan Pedro Domecq', enc: 'Domecq', pelo: 'Negro', coat: 'astifino', kg: .98, q: [2, 3, 3, 5, 4, 4, 2], txt: 'El encaste que más se lidia. Humilla, repite y va detrás de la tela con calidad; a veces le falta fuerza.' },
  { id: 'garcigrande', n: 'Garcigrande', enc: 'Domecq', pelo: 'Negro', coat: 'astifino', kg: 1, q: [3, 3, 3, 4, 5, 4, 2], txt: 'Toro de figuras. No se despega de la muleta: va, vuelve y vuelve a ir.' },
  { id: 'fuenteymbro', n: 'Fuente Ymbro', enc: 'Domecq (línea Jandilla)', pelo: 'Negro', coat: 'astifino', kg: 1, q: [3, 5, 4, 3, 3, 4, 3], txt: 'Con motor. No para quieto, galopa y te pide la tela antes de que la pongas.' },
  { id: 'alcurrucen', n: 'Alcurrucén', enc: 'Núñez', pelo: 'Colorado', coat: 'jaramago', kg: 1.02, q: [4, 4, 5, 3, 3, 4, 3], txt: 'El gran hierro de Núñez. Encastado y con transmisión: cada pase se vive en el tendido.' },
  { id: 'puerto', n: 'El Puerto de San Lorenzo', enc: 'Atanasio Fernández (línea Lisardo)', pelo: 'Colorado', coat: 'jaramago', kg: 1.06, q: [4, 3, 3, 3, 3, 5, 3], txt: 'Toros grandes y largos, de dehesa salmantina. Cuando van, van hasta el final del viaje.' },
  { id: 'victorino', n: 'Victorino Martín', enc: 'Albaserrada', pelo: 'Cárdeno', coat: 'nubarron', kg: .97, q: [3, 4, 4, 2, 4, 3, 5], txt: 'Cárdenos y listos. Humillan con fiereza, pero en tres pases ya saben dónde estás.' },
  { id: 'laquinta', n: 'La Quinta', enc: 'Santa Coloma (línea Buendía)', pelo: 'Cárdeno', coat: 'nubarron', kg: .93, q: [2, 4, 5, 3, 4, 3, 4], txt: 'Pequeños, cárdenos y encastados. Embisten con codicia y no se rajan.' },
  { id: 'saltillo', n: 'Saltillo', enc: 'Saltillo', pelo: 'Cárdeno', coat: 'nubarron', kg: .92, q: [2, 5, 4, 3, 3, 4, 4], txt: 'Encaste de 1854, finos y ágiles. Se arrancan de largo y se revuelven en un palmo.' },
  { id: 'miura', n: 'Miura', enc: 'Miura', pelo: 'Castaño', coat: 'jaramago', kg: 1.1, q: [4, 3, 3, 1, 2, 3, 5], txt: 'Altos, largos y con mucha leyenda. Te miran, se acuerdan y nunca sabes qué van a hacer.' },
  { id: 'cuadri', n: 'Cuadri', enc: 'Cuadri (encaste propio)', pelo: 'Negro', coat: 'astifino', kg: 1.12, q: [5, 2, 4, 3, 3, 4, 3], txt: 'Negros, enormes y con poder. Empujan al caballo como ninguno.' },
];
export const GAN = Object.fromEntries(GANADERIAS.map(g => [g.id, g]));
export const destaca = g => { const m = Math.max(...g.q); return CUAL[g.q.indexOf(m)][1]; };
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
// Aplica la ganadería a un toro: mismas ganas de pelea, otra sangre.
export function conGan(b, id) {
  const g = GAN[id]; if (!g) return b; const [F, M, B, N, Fi, R, S] = g.q.map(x => x - 3), o = Object.assign({}, b);
  o.fza = b.fza * (1 + F * .07); o.vel = b.vel * (1 + M * .035); o.giro = b.giro * (1 + M * .045);
  o.pronto = cl((b.pronto == null ? .5 : b.pronto) - B * .1, .08, 1); o.manso = cl((b.manso || 0) - B * .12, 0, .8); o.br0 = 28 + B * 4;
  o.mal = cl((b.mal || 0) - N * .03 + S * .015, 0, .35); o.sen = cl((b.sen || 0) + S * 5, 0, 60); o.gAp = cl((1 - N * .12) * (1 + S * .22), .5, 1.8);
  o.fij = Fi; o.rec = R; o.kg = Math.round((b.kg || 520) * g.kg); o.coat = g.coat; o.pelo = g.pelo; o.gan = g.id; o.ganN = g.n;
  return o;
}
