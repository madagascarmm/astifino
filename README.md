# Astifino

Una corrida de toros completa en 3D en la que tú eres el toro. Se juega en el navegador, sin instalar nada:

**https://madagascarmm.github.io/astifino/**

## Controles

| Acción | Teclado y ratón | Mando |
|---|---|---|
| Andar y girar | W A S D o flechas | Stick izquierdo |
| Fijarte y coger fuerza | Mantener Espacio | Mantener A |
| Embestir | Soltar Espacio | Soltar A |
| Corregir la embestida | A y D | Stick izquierdo |
| Derrotar a izquierda y derecha | Q y E, o clic izquierdo y derecho | LB y RB |
| Frenar en seco y revolverte | Mayús | B |
| Cambiar de cámara | C | Y |
| Pantalla completa | F | |
| Pausa | Esc o P | Start |

En el móvil aparecen los botones en pantalla.

## Cómo salir vivo

- **Puerta grande:** tres volteretas al torero.
- **Indulto:** bravura al máximo y la plaza sacando pañuelos.
- **A los corrales:** tres espadas esquivadas, tres avisos.

## Código

- `index.html`: página, menús y estilos.
- `src/sim.js`: la lógica de la lidia, sin gráficos.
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

Toros, toreros y plazas son inventados. Usa [three.js](https://threejs.org) (licencia MIT) y las tipografías Bevan y Barlow Condensed (SIL Open Font License).
