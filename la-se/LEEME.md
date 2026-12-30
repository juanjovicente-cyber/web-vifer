# ¡La sé! Adivina la canción
Subir todos los archivos juntos a la raíz de un repositorio y activar GitHub Pages (rama main, carpeta raíz).
No necesita compilar nada. Las canciones están en `canciones.js`. Al cambiar algo, subir el número de `C` en `sw.js`.

Instalar en Android: abrir la dirección en Chrome, menú, «Instalar aplicación».
Instalar en iPhone: abrirla en Safari, Compartir, «Añadir a pantalla de inicio».

Grupos: usan PeerJS (peerjs.min.js, licencia MIT). Hace falta internet para encontrarse; `qrcode.js` (MIT) dibuja el código QR.

YouTube: el modo «Éxitos de YouTube» usa el reproductor oficial incrustado (IFrame API), sin clave. No se debe tapar ni ocultar el vídeo ni añadir `Referrer-Policy: no-referrer`. Las listas están en `LISTS`, en index.html.

Modo anfitrión: el vídeo permanece visible en el dispositivo dedicado; los jugadores solo reciben los pulsadores, las opciones cuando les toca y el resultado. Para una partida sin ninguna pantalla de vídeo, usa archivos de audio propios en «Vuestra música».

Catálogo de 2.000 éxitos: selecciona «2.000 éxitos» o «Tararear» y la época. El catálogo incluye únicamente títulos, artistas y año de listas; no contiene audio, letras ni vídeos. Consulta catalogo-fuentes.md.
