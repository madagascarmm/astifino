# Astifino

## [JUGAR AHORA](https://madagascarmm.github.io/astifino/)

**https://madagascarmm.github.io/astifino/**

Si en tu cole o trabajo tienen GitHub bloqueado: **https://astifino-toros.netlify.app/**

Una corrida de toros completa en 3D en la que eliges bando: el toro o el torero. Se juega en el navegador, en el ordenador o en el móvil, solo o con un amigo, sin instalar nada.

## Formas de jugar

- **Historia:** una para el toro (de la dehesa a la Monumental) y otra para el torero (de maletilla a figura). Cada una tiene 5 capítulos y 30 niveles con tres estrellas que ganar, de día, al atardecer, de noche y con lluvia o viento.
- **Una tarde suelta:** eliges toro, ganadería, rival o plaza, viento y dificultad.
- **Con un amigo:** uno hace de toro y el otro de torero.
  - *Por internet:* uno crea la sala y le manda el enlace (o el código de cinco letras) al otro.
    Si uno se desconecta, puede volver con el mismo enlace y la corrida sigue donde estaba.
  - *En el mismo ordenador:* pantalla partida, con un teclado, con ratón o con mandos.
- **Ensayo:** para aprender cada papel paso a paso.

## Ganaderías

Diez hierros de verdad, cada uno con su encaste. Al elegir uno, el toro coge su pelo, su tamaño y su forma de embestir. Las notas siguen la fama de cada encaste, simplificada para el juego.

| Ganadería | Encaste | Destaca en |
|---|---|---|
| Juan Pedro Domecq | Domecq | Nobleza |
| Garcigrande | Domecq | Fijeza |
| Fuente Ymbro | Domecq (línea Jandilla) | Movilidad |
| Alcurrucén | Núñez | Bravura |
| El Puerto de San Lorenzo | Atanasio Fernández (línea Lisardo) | Recorrido |
| Victorino Martín | Albaserrada | Sentido |
| La Quinta | Santa Coloma (línea Buendía) | Bravura |
| Saltillo | Saltillo | Movilidad |
| Miura | Miura | Sentido |
| Cuadri | Cuadri (encaste propio) | Fuerza |

## Suertes

- **Capote:** verónica, chicuelina, gaonera, delantal, navarra, larga cambiada de rodillas, farol y mariposa; y para rematar, media verónica y revolera.
- **Muleta:** derechazo y natural, manoletina, molinete, estatuario, trincherilla, kikirikí, bernadina y doblón; y para rematar, pase de pecho y pase del desdén.

Cada una pide algo: las de cerca (gaonera, manoletina, bernadina) sólo cuentan si el toro te roza, el estatuario si no mueves los pies, la larga cambiada se da de rodillas, y la trincherilla y el doblón le quitan sentido al toro.

## Controles del toro

| Acción | Teclado y ratón | Mando |
|---|---|---|
| Andar y girar | W A S D o flechas | Stick izquierdo |
| Fijarte y coger fuerza | Mantener Espacio | Mantener A |
| Embestir | Soltar Espacio | Soltar A |
| Corregir la embestida | A y D | Stick izquierdo |
| Derrotar a izquierda y derecha | Q y E, o clic izquierdo y derecho | LB y RB |
| Frenar en seco y revolverte | Mayús | B |
| Humillar: la cara por el suelo | Mantener X | Mantener X |

## Controles del torero

| Acción | Teclado y ratón | Mando |
|---|---|---|
| Andar / correr | W A S D o flechas / Mayús | Stick izquierdo / B |
| Llevar la tela | Ratón: va donde apuntes (en el móvil, arrastra el dedo) | Stick derecho |
| Cambiar de mano | Clic derecho, Q o E | LB y RB |
| Citar, rematar al pasar el toro, clavar, entrar a matar | Espacio o clic izquierdo | A |
| Elegir suerte | Del 1 al 0 | Cruceta |
| Agacharte y torear por bajo | Mantener X | Mantener LT |
| Adornarte, amagar con la espada | V o clic derecho | X |
| Coger la espada | R | Y |

Se torea como en la realidad: pon la tela delante de la cara del toro y llévala hacia atrás por tu lado, sin que la alcance y sin dejarla demasiado lejos. Si prefieres el modo antiguo, en el que basta con pulsar Espacio en el momento justo, cámbialo en Ajustes, en «Forma de torear».

El toro solo llega al cuerpo embistiendo: andando no puede arrimarse.

**Agacharse.** El torero agachado lleva la tela baja: el toro humilla y la sigue mejor, el pase sale «por bajo», vale más y le quita sentido al toro. A cambio, agachado casi no puedes moverte. El toro, si humilla al embestir, sigue mejor la tela y gana bravura, aunque va algo más despacio; y si derrota justo después de humillar, el pitonazo llega más lejos y lanza más alto.

Para los dos: C cambia de cámara, F pone pantalla completa y Esc para la corrida. En el móvil aparecen los botones en pantalla. Los controles para dos en un teclado salen en el menú «Con un amigo».

## Código

- `index.html`: página y estilos.
- `src/sim.js`: la lógica de la lidia, sin gráficos.
- `src/torero.js`: el torero manejado por una persona y el toro manejado por la máquina.
- `src/historia.js`: las dos historias, sus niveles y sus objetivos.
- `src/net.js`: las partidas por internet. Van de navegador a navegador (WebRTC) y [PeerJS](https://peerjs.com) solo presenta a los dos jugadores.
- `src/models.js` y `src/world.js`: toro, toreros, telas y plaza, todo generado por código.
- `src/audio.js`: sonido y música, sintetizados al vuelo.
- `src/ui.js` y `src/main.js`: menús, marcador, cámaras y bucle del juego.
- `juego.js`: todo lo anterior compilado. No se edita a mano.

Para cambiar algo:

```bash
npm install
npm run build   # vuelve a generar juego.js
npm run bots    # partidas automáticas para revisar la dificultad
```

Toros, toreros y plazas son inventados. Usa [three.js](https://threejs.org) y PeerJS (licencia MIT), y las tipografías Bevan y Barlow Condensed (SIL Open Font License).
