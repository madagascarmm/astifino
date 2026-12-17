# Astifino

## [JUGAR AHORA](https://madagascarmm.github.io/astifino/)

**https://madagascarmm.github.io/astifino/**

Una corrida de toros completa en 3D en la que eliges bando: el toro o el torero. Se juega en el navegador, en el ordenador o en el móvil, solo o con un amigo, sin instalar nada.

## Formas de jugar

- **Temporada:** seis tardes contra seis toreros si eres el toro, o contra seis toros si eres el torero, con mejoras entre tarde y tarde.
- **Una tarde suelta:** eliges rival, plaza, viento y dificultad.
- **Con un amigo:** uno hace de toro y el otro de torero.
  - *Por internet:* uno crea la sala y le manda el enlace (o el código de cinco letras) al otro.
    Si uno se desconecta, puede volver con el mismo enlace y la corrida sigue donde estaba.
  - *En el mismo ordenador:* pantalla partida, con un teclado, con ratón o con mandos.
- **Ensayo:** para aprender cada papel paso a paso.

## Controles del toro

| Acción | Teclado y ratón | Mando |
|---|---|---|
| Andar y girar | W A S D o flechas | Stick izquierdo |
| Fijarte y coger fuerza | Mantener Espacio | Mantener A |
| Embestir | Soltar Espacio | Soltar A |
| Corregir la embestida | A y D | Stick izquierdo |
| Derrotar a izquierda y derecha | Q y E, o clic izquierdo y derecho | LB y RB |
| Frenar en seco y revolverte | Mayús | B |

## Controles del torero

| Acción | Teclado y ratón | Mando |
|---|---|---|
| Andar / correr | W A S D o flechas / Mayús | Stick izquierdo / B |
| Llevar la tela a un lado | Ratón, o Q y E | Stick derecho, o LB y RB |
| Citar y dar el pase, clavar, entrar a matar | Espacio o clic izquierdo | A |
| Elegir suerte | 1, 2, 3 y 4 | Cruceta |
| Adornarte, amagar con la espada | V o clic derecho | X |
| Coger la espada | R | Y |

Para los dos: C cambia de cámara, F pone pantalla completa y Esc para la corrida. En el móvil aparecen los botones en pantalla. Los controles para dos en un teclado salen en el menú «Con un amigo».

## Código

- `index.html`: página y estilos.
- `src/sim.js`: la lógica de la lidia, sin gráficos.
- `src/torero.js`: el torero manejado por una persona y el toro manejado por la máquina.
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
