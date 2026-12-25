# Fondo · Web v4 (home, páginas de viaje y sobre nosotros)

Hecha a partir de Figma, «Landing Dec 26»: «Home · Desktop optimizado», «Costa Brava · Desktop optimizado», «Sobre nosotros v2 · Desktop» (24 nov 2026) y «Formulario» (lista de espera). Contenido a 1344 px como máximo, márgenes de 48 px y la escala tipográfica de esos frames (bloque «v5» al final de `styles.css`). Antes de pasarlo a código se ajustó el Figma a la rejilla de 12 columnas (copia de seguridad en la página «Backup · 23 nov (antes del ajuste)»).
Sirve para probar el responsive, las animaciones y la UX antes de pasarla a producción.

## Cómo abrirla

- Lo mejor es con un servidor local, porque así se comporta igual que en producción:
  `python3 -m http.server 8000` dentro de esta carpeta y entra en http://localhost:8000
- También funciona con doble clic en `index.html`. Pero así el navegador no deja leer las fotos, y la cabecera decide blanco o negro según el color de cada sección, no según la foto.
- Para probarla en el móvil, súbela tal cual a cualquier hosting estático (GitHub Pages, Vercel, Netlify).

## Estructura

```
index.html                    Home
viajes/costa-brava/index.html Campamento Open Water (Costa Brava)
viajes/mar-rojo/index.html    Viaje para buceadores, vida a bordo (Mar Rojo, ago 2027)
sobre-nosotros/index.html     Sobre nosotros
cartas/index.html             Cartas desde el fondo: archivo de la newsletter
cartas/<carta>/index.html     Una página de lectura por carta
404.html                      Página de error: sale en cualquier dirección que no exista
home1/ home2/ home3/          Landing v2: tres experimentos ocultos (sin enlaces y con noindex)
home4/                        La home con el teaser que crece desde la frase y «Dentro y fuera» en crema (oculta)
css/labs.css                  Base común de los tres experimentos
css/styles.css                Estilos de las tres páginas (mobile first; desktop desde 900 px)
js/loader.js                  Loader («fondo» → ánfora → telón), solo en la home
js/main.js                    Interacciones, sin dependencias
assets/img/                   Fotos en WebP
assets/video/                 Vídeo del hero (buzo), en varias versiones
assets/fonts/                 Inter 3.19 y DM Mono (autoalojadas)
```

Todas las páginas comparten cabecera, menú móvil, footer y formulario («Me interesa» / lista de espera). Las dos de viaje usan la misma plantilla.

## Tipografía

Es la **Inter 3.19**, la misma que usa Figma, autoalojada en la carpeta de fuentes. La versión anterior del HTML cargaba la Inter 4 (la de Google Fonts), que tiene la «a», la «g» y las cursivas más redondas y no coincide con el diseño. En `styles.css` no se debe volver a la Inter 4 ni cargarla desde Google Fonts.

## Sistema responsive

- **Tamaños fluidos.** Cada tamaño de letra y cada espacio va del valor de Figma mobile (a 390 px de ancho) al de Figma desktop (a 1440 px), sin saltos entre medias. Así coincide con Figma en los dos anchos de referencia y se adapta a tablets y portátiles pequeños.
- **Por encima de 1440.** Entre 1440 y 1600 de ancho la composición crece en proporción. A partir de 1600 los tamaños se quedan fijos y solo crece el aire. El contenido llega como mucho a 1920 px y los fondos van siempre a sangre.
- **Sin barra de scroll.** La página no muestra la barra de scroll (en Windows salía siempre a la derecha). Se baja igual con rueda, trackpad, teclado o arrastrando en móvil.
- **Mínimos.** Ningún texto baja de 12 px, tampoco en portátiles (entre 900 y 1600 de ancho todo va al 90 % de Figma, así que los tamaños de 12 y 13 llevan un `max(12px, …)`). El texto de lectura va a 18 px en escritorio y a 17 en móvil.
- **Alturas según la pantalla.** Las secciones que deben verse enteras se ajustan al alto visible:
  - Hero: 100 % de la pantalla.
  - Viajes (dos caminos): el módulo mide lo que pide su contenido (diseño a 1400 de ancho, unos 850 px a 1440).
  - Campamento: entre 520 y 852 px, y nunca más que la pantalla.
- **Hero.** Regla fija: el hero de la home ocupa siempre exactamente la pantalla visible (100svh) en cualquier pantalla y navegador. Nunca asoma la sección siguiente ni hay que hacer scroll para verlo entero. El wordmark va de margen a margen y se hunde por abajo siempre un 5 %, como en Figma (nunca más). Como mucho ocupa la mitad del alto: en pantallas bajas y anchas se reduce y se centra en vez de cortarse. El claim va justo encima del wordmark.
- **Viajes: dos caminos (4 dic 2026).** Un solo módulo en la home, partido en dos mitades: «Aprende a bucear» (campamentos Open Water: Costa Brava y Tenerife) y «Sigue explorando» (viajes para buceadores: Mar Rojo y Baja California). La mitad en la que está el ratón se enciende con el mar azul oscuro (`mar-azul.webp`, una sola foto repartida entre las dos mitades) y la otra se queda en mantequilla, apagada. Cada viaje es una postal beige que crece al acercarte y enseña sus datos; el óvalo blanco sigue al cursor dentro de la postal: «Me interesa» lleva a la página del viaje y «Avísame» (viajes sin fecha) abre la lista de espera. En móvil, los dos caminos van uno debajo del otro y las postales se deslizan, todas abiertas.

Rangos probados: 360, 390 y 430 (móvil), 844 × 390 (móvil en horizontal), 768 y 1024 (tablet), 1280 × 720, 1366 × 657, 1440 × 780, 1536 × 864, 1920 × 1080 y 2560 × 1440.

## Interacciones

**Al cargar, siempre arriba.** Al recargar o al volver a entrar, cada página empieza en el hero, sin animación (la web usa scroll suave y sin esto se veía subir la página). Si la dirección trae un `#…`, se quita. Única excepción: los enlaces de la propia web a una sección de otra página (p. ej. «Viajes» del footer desde Sobre nosotros → `home#viajes`); al recargar ahí, también arriba. Es un script corto al principio del `<head>` de cada página.

| Elemento | Con ratón | Táctil |
|---|---|---|
| Cabecera | Fija, sin fondo. Cada elemento se pone blanco o negro según lo que tenga detrás, píxel a píxel cuando pasa por encima del wordmark del hero | Igual |
| Menú móvil (< 900 px) | (no aplica) | Cabecera con logo, próximo viaje e icono de menú. El menú cae como una cortina; se cierra con la X, con Escape o al elegir un enlace, que baja a su sección. Bloquea el scroll de la página, mantiene el foco dentro y tiñe de azul la barra del navegador |
| Óvalo de las postales (home, Viajes) | Óvalo blanco «Me interesa» o «Avísame»: sigue al puntero dentro de la postal abierta, recortado por ella. Clic: la página del viaje o la lista de espera. En táctil, fijo en el centro de la foto. |
| Óvalo del hero del viaje | Igual, en todo el hero. Al bajar, «viaja» hasta la esquina inferior derecha y se queda ahí como botón «Lista de espera», siempre visible | Fijo en el hero; al bajar, botón abajo a la derecha |
| Formulario «Me interesa» / «Lista de espera» | Cajón a la derecha (592 px). Se abre desde el óvalo, los botones «Me interesa», el botón de la cabecera o `#lista` en la dirección. Se cierra con la X, Escape o clic fuera. Valida los obligatorios y da las gracias. Costa Brava: beige, con un paso 2 opcional. Mar Rojo: beige, un solo paso. Viajes sin fechas: azul, lista de espera. Los textos de cada viaje están en `WL_TRIPS` (`main.js`); `data-wl-default` en el cajón fija el viaje de la página | Hoja a pantalla completa |
| Óvalo del footer | Aparece al entrar en el footer con «Llegaste al fondo»; encima de un enlace muestra su nombre. Con teclado se ve al enfocar | Fijo como sello arriba a la derecha |
| Manifiesto | Dos frases. La foto va siempre detrás del texto: aparece al entrar, sigue al puntero y cambia con la frase que pisas (de gris a negro) | La frase activa cambia con el scroll; foto fija detrás |
| Viajes (dos caminos) | La mitad con el ratón se enciende (mar oscuro y texto blanco, 0,6 s); se queda encendida la última. Dentro, la postal que tocas con el ratón crece (0,55 s) y la anterior se encoge; al apagarse una mitad, su postal abierta vuelve a ser la primera. Sin flechas desde el 5 dic: con el teclado, Tab recorre las postales. |
| Cómo viajamos | Acordeón, una fila abierta cada vez; la abierta en celeste y con el título más grande | Igual |
| Dónde pasa (viaje) | Carrusel: se arrastra con el ratón o el trackpad y con las flechas; encaja tarjeta a tarjeta | Tarjeta y media a la vista, con snap |
| Preguntas (viaje) | Acordeón, una abierta cada vez. «Tengo otra pregunta» es un campo: al escribir y pulsar Enter abre WhatsApp con la pregunta (`data-ask` dice de qué viaje) | Igual |
| Plan de inmersiones (Mar Rojo) | Seis columnas, una por día; las nocturnas en bloque azul | Carrusel con snap, columna y media a la vista |
| Sobre nosotros | El contador 01 → 02 → 03 se queda fijo mientras pasan los tres principios | Contador fijo bajo la cabecera |
| Cinta de óvalos | Movimiento continuo; se para al pasar el ratón | Movimiento continuo |

Con «reducir movimiento» activado en el sistema, todo queda estático.

Parámetros fáciles de ajustar:
- Datos de las postales de Viajes: dentro de cada `.exp-card` en `index.html`. Para añadir un viaje, copiar una postal en su camino; si no tiene fecha, con `exp-card--soon`, `data-waitlist="<clave>"` y su texto en `WL_TRIPS` (js/main.js, 11).
- Número de WhatsApp y dirección del formulario: `FONDO` al principio de `main.js`.
- Separación entre la foto del Manifiesto y el puntero: `OFFSET` en `main.js`.
- Velocidad de la cinta: `animation: marquee 45s` en `styles.css`.

## Loader

Es el loader que hiciste, integrado sin tocar el motor. Va en `js/loader.js`, con el marcado al principio del `<body>` y los estilos en `styles.css`. Fondo beige y logo azul con los tokens de la web (#FAF3EB y #1E57B1).

- **Secuencia (unos 2 s):** «fondo» en reposo 0,3 s → se transforma en el ánfora en 0,75 s → el ánfora se asienta 0,2 s → el panel sube como un telón en 0,65 s. Mientras sube, la foto del hero se asienta y «fondo» sube desde abajo. (Hasta el 26 nov 2026 eran unos 3,5 s y hasta el 2 dic, unos 2,5 s; se acortó por el feedback de tiempo de carga.)
- **Tiempo real con un mínimo.** No es un tiempo fijo: sale en cuanto el hero se puede ver bien (Inter cargada y póster o primer fotograma del vídeo listos), sin esperar al resto de la página, pero nunca antes de completar el gesto. Si tarda, el logo sigue transformándose y sale siempre desde el ánfora. Como mucho espera 4 s (`MAX_WAIT`).
- **Al entrar y al recargar.** `ONCE` en el `<head>` de `index.html`, en `true`: sale la primera vez que alguien entra en cada pestaña y cada vez que recarga la home (así recargar se ve como una carga completa y no como un salto arriba). Al volver a la home desde otra página de la web, no sale. Ponlo en `false` para verlo siempre.
- **Seguridad.** Con «reducir movimiento» pasa a un fundido simple. Si el JS no llega a cargar, el loader se aparta solo a los 9 s.
- **Ajustes.** Tiempos, efecto líquido y salida, en el bloque 1 de `js/loader.js`.

## Cartas desde el fondo

La newsletter tiene su propia sección, `/cartas/`, que hace de archivo (como un Substack muy sencillo). «Cartas» en la cabecera, el menú móvil y el footer lleva ahí desde todas las páginas, y en la home cada tarjeta del bloque de newsletter abre su carta, más el enlace «Leer todas las cartas».

- **Archivo** (`cartas/index.html`): cabecera con el título y una rejilla de tarjetas, de la más nueva a la más antigua (3 columnas en escritorio, 2 en tablet, 1 en móvil). La primera tarjeta, en azul, es la próxima carta, todavía sin publicar, con el campo de suscripción; en móvil va al final y sin el hueco de la foto.
- **Cada carta** (`cartas/<slug>/index.html`): columna de lectura centrada, foto suelta con radio 10, primer párrafo como entradilla, cita en azul con su autor, despedida y el logo como firma. Debajo, «Compártela con alguien» (comparte la carta con el menú del móvil o copia el enlace) y «Sigue leyendo» con la próxima carta y las anteriores.
- **Imagen para compartir:** `assets/img/og-carta-NN.jpg` (1200×630), una por carta.

Publicadas (fase de pruebas):
- #01 «¿Y si los locos son ellos?» (texto de Pablo, con correcciones de ortografía y puntuación), nov 2026, foto `velero.webp`.
- #02: hueco «La próxima se está escribiendo» (9 dic 2026). La carta de relleno «Lo que se oye a veinte metros» se ha borrado; en la home, su tarjeta lleva el isotipo en un recuadro discontinuo en lugar de la foto, y en el archivo es la tarjeta azul de «Próximamente».

**Publicar una carta nueva:** copia la carpeta de la última, cambia textos, fecha, número, foto y `og:*`; añade su tarjeta al principio de la rejilla del archivo (después de la azul) y en «Sigue leyendo» de las demás; sube el número y la fecha de la tarjeta azul («la próxima se está escribiendo») y el contador «Todas las cartas»; y cambia las dos tarjetas de la home por las dos últimas.

## Página 404

`404.html`, en la raíz. GitHub Pages la sirve sola en cualquier dirección que no exista (con estado 404), así que todas sus rutas van desde la raíz (`/css/…`, `/assets/…`): con rutas relativas fallaría en direcciones como `/viajes/loquesea/`. Es una página aparte: sus estilos y su script van dentro, no carga `main.js` y no toca `styles.css`.

- **Idea.** Una sola pantalla azul, sin cabecera. Es un profundímetro a escala real: arriba del todo, la superficie; a la derecha, las marcas de 40 m («Límite del buceo recreativo»), 100, 200 y 300 m, a su altura real; abajo, a 404 m, el número gigante, que se hunde un 5 % como el wordmark del hero, con «metros» en pequeño y en Bold, a ras del borde de abajo.
- **Texto.** «ERROR» encima; titular «Ups, bajaste **demasiado profundo.**»; debajo, «Parece que la página no funciona o te has quedado sin aire. Vuelve a la superficie y sigue desde ahí.»; y el enlace «Volver al inicio», subrayado y sin flecha.
- **Siempre una pantalla.** Ocupa exactamente el alto visible (100svh) y nunca hace scroll. El número llena el hueco que queda (como mucho, la mitad del alto). En móvil en horizontal, texto a la izquierda y número a la derecha, sin las marcas.
- **Volver al inicio.** Una cortina beige (la superficie) baja desde arriba hasta llenar la pantalla en 1,1 s y luego va a la home, que arranca también en beige con el loader. Sin JS o con «reducir movimiento», enlace normal.
- Lleva `noindex` siempre.

## Escala tipográfica

Nueve roles para toda la web (variables `--t-*` en `styles.css`), en desktop / móvil: Display 72/40, Titular 44/26, Título 32/24, Entradilla 24/20, Cuerpo L 18/17, Cuerpo 16, Pequeño 14, Etiqueta 12 (Semibold, mayúsculas, +6 %) y Mono 12 (DM Mono, solo números y fechas). Solo Inter (Instrument Sans ya no se usa) y tres pesos principales: Light para entradillas, Regular para texto y Medium para títulos, con Semibold/Bold para énfasis. Fuera de escala, a propósito: «Costa Brava» en el hero del viaje, «Queremos salvar el mundo» y «Parar, respirar y disfrutar» en Sobre nosotros, el contador, «Good things take depth.» del footer, el manifiesto y el wordmark.

## Vídeo del hero (home)

Solo el vídeo del buzo. Los otros cinco de las pruebas (cueva, pared, mar, santorini y playa) y su selector se quitaron el 23 nov 2026; siguen en el historial de git.

**Versiones.** Sin audio, en bucle. Cada tamaño existe en dos formatos: HEVC (`-hevc.mp4`) y H.264 (`.mp4`). El script elige antes de cargar nada:

| Versión | Para | HEVC | H.264 |
|---|---|---|---|
| `-1920` | Full HD y portátiles retina | 3,7 MB | 7,8 MB |
| `-1280` | Portátiles pequeños o conexión lenta | 2,1 MB | 3,7 MB |
| `-movil` | Móvil y tablet en vertical (recorte 9:16 a 1080×1920) | 3,5 MB | 8,6 MB |
| `-movil-sd` | Móvil con conexión lenta (720×1280) | 2,0 MB | 3,5 MB |

- **Tamaño:** la más pequeña que cubra la pantalla (ancho real en píxeles, con densidad hasta 2×). Un móvil en horizontal no pasa de 1920.
- **Formato:** HEVC si el navegador dice que lo reproduce seguro (`canPlayType` = «probably»: Safari, iPhone, iPad y Chrome con decodificador HEVC). Si no, H.264. Si el HEVC da error al cargar, cambia solo al H.264.
- Con «reducir movimiento» o ahorro de datos no se descarga ningún vídeo: se queda el póster.

Calidad: sin limpieza de grano. El original del buzo es 1280×720; las versiones 1920 y móvil están reescaladas (es el límite de ese archivo). Hasta el 26 nov 2026 iban a CRF 18-19 (14 MB el de móvil), demasiado para un bucle de 15 s: no se distinguía de la versión actual y tardaba mucho en cargar en 4G. Ahora: HEVC a CRF 24 y H.264 a CRF 23, preset slow (comparadas fotograma a fotograma al 100 %, SSIM ≥ 0,99). `-movil-sd.mp4` (H.264) se dejó como estaba porque ya era más ligero.

**Cabecera sobre el vídeo.** El vídeo lleva en `main.js` (`VIDEO_LUM`) un mapa 24×24 con la luminosidad mediana de todo el bucle, de la versión horizontal y de la de móvil. La cabecera usa ese mapa para ponerse blanca o negra: elige lo que mejor se lee durante la mayor parte del vídeo y no parpadea con cada plano. Si se cambia un vídeo, hay que regenerar su mapa (ffmpeg a 4 fps, celdas de 24×24, mediana en el tiempo, raíz cuadrada en base64).

**Exportar un vídeo nuevo** (ejemplo 1920, hacen falta los dos formatos):
- H.264: `ffmpeg -i original.mp4 -an -c:v libx264 -preset slow -tune film -x264-params aq-mode=3:deblock=-1,-1 -crf 23 -pix_fmt yuv420p -movflags +faststart -vf "scale=1920:1080:flags=lanczos" hero-NOMBRE-1920.mp4`
- HEVC: `ffmpeg -i original.mp4 -an -c:v libx265 -preset slow -crf 24 -tag:v hvc1 -pix_fmt yuv420p -movflags +faststart -vf "scale=1920:1080:flags=lanczos" hero-NOMBRE-1920-hevc.mp4`

`-tag:v hvc1` es obligatorio: sin él Safari no reproduce el HEVC.

## Publicación (GitHub Pages)

- Se publica desde la rama `main`, carpeta raíz. Cada push actualiza la web en uno o dos minutos.
- `.nojekyll` evita que GitHub procese la web con Jekyll: sirve los archivos tal cual.
- Versión en pruebas: lleva `<meta name="robots" content="noindex, nofollow">` para que no salga en Google. Quitarlo al lanzar.
- La imagen para compartir (WhatsApp, LinkedIn, X) es `assets/img/og-fondo.jpg` (y `og-costa-brava.jpg` en la página del viaje), 1200×630. `og:image` y `og:url` llevan la URL completa (https://meetfondo.com/). Si cambia el dominio, hay que cambiarlas también. El archivo `CNAME` es el del dominio propio: no borrarlo.

## Candado provisional (25 dic 2026)

Mientras preparamos el lanzamiento, toda la web (todas las páginas, también /home1 a /home4 y la 404) pide una contraseña para entrar. Es solo para evitar curiosos: no es seguridad de verdad, porque el contenido sigue en el código de cada página y los archivos (fotos, vídeos) se pueden abrir con su dirección.

- **Cómo funciona.** Cada página lleva en el `<head>`, justo después del `viewport`, cuatro líneas que empiezan por «Candado provisional»: comprueban si este navegador ya entró y, si no, ocultan la página (clase `pw-lock` en `<html>`, fondo azul sin parpadeo). `js/candado.js` pinta la pantalla, minimal: fondo azul, el wordmark pequeño (92 px) y un campo fino con la flecha. El texto «Todavía estamos preparando la web. Si tienes la contraseña, adelante.» solo lo leen los lectores de pantalla. Si la contraseña es buena, se recuerda en ese navegador (`localStorage`, clave `fondo-pase`) y no se vuelve a pedir en ninguna página.
- **La contraseña** no está escrita en el código: se compara su huella SHA-256 y no distingue mayúsculas y minúsculas. Para cambiarla, cambiar la huella en `js/candado.js` y en las cuatro líneas de cada página.
- **Probarlo otra vez:** añadir `?cerrar` a cualquier dirección (por ejemplo meetfondo.com/?cerrar) olvida la contraseña en ese navegador.
- **Quitarlo:** borrar las cuatro líneas del `<head>` de cada página y `js/candado.js`.

## /home4: el teaser que crece desde la frase (16 dic 2026)

Prueba oculta, como /home1, /home2 y /home3: solo se llega escribiendo [meetfondo.com/home4](https://meetfondo.com/home4/), con `noindex, nofollow, noarchive, nosnippet`. Es la home tal cual con una sección nueva entre el hero y «Dentro y fuera». La idea viene de vranded.haus.

- **Qué hace.** Una frase grande, «Experiencias de buceo para los que quieren algo más [vídeo] que inmersiones.», con el teaser metido en un hueco entre las palabras, y debajo «Descubre Fondo, en un minuto». La frase va a una distancia fija del hero (el 18 % de la altura de la pantalla, entre 96 y 190 px; 162 px en un portátil) y sube con la página; al llegar al centro de la pantalla se queda quieta mientras el hero termina de irse. El vídeo se reproduce siempre, en bucle y sin sonido. Al bajar, la sección se queda fija una pantalla y solo crece el vídeo: sale del hueco y tapa la frase (que se apaga debajo) hasta ocupar casi toda la pantalla, a unos 33 px de los bordes en un portátil (recortado para llenarla; en horizontal recorta antes por arriba para no comerse los subtítulos). Después la sección sube y entra «Dentro y fuera».
- **Sonido.** El óvalo «Activar sonido / Quitar sonido» (con ratón sigue al cursor; en el móvil es un sello arriba a la derecha) o tocar el vídeo activa y quita el sonido. El vídeo no se para ni vuelve al principio. Si se toca cuando aún es pequeño, la página baja hasta que está grande. Al salir de la sección se pausa y se queda sin sonido.
- **Reiniciar.** La flecha en círculo abajo a la izquierda del vídeo vuelve a empezar el teaser desde el segundo 0, con el sonido como esté. Con ratón, al llegar a unos 34 px del icono el óvalo del sonido deja de seguir al cursor, se pone azul, se encaja en la esquina (más pequeño) y lleva ese mismo icono, del mismo tamaño y en el mismo sitio. No suelta hasta salir del óvalo azul (con 10 px de margen), y un clic en cualquier punto del óvalo azul reinicia. En el móvil solo está el icono.
- **Colores.** Hero con foto, debajo blanco con la frase y el vídeo, y después «Dentro y fuera» como bloque sólido en crema (`--beige`), como el bloque de color que viene después del vídeo en vranded. «Dentro y fuera» pierde su primera frase en negrita, porque ahora la dice el teaser.
- **Vídeos.** El teaser v16 entero (1:05) con su audio: `assets/video/teaser-1280.mp4` (14 MB) y `teaser-1920.mp4` (28 MB) en horizontal, y el corte vertical de Reels `teaser-movil-sd.mp4` (14 MB) y `teaser-movil.mp4` (27 MB) para el móvil en vertical. Se elige según la pantalla (casi siempre el ligero) y se carga al acercarse a la sección. Empieza en el segundo 1, saltándose el negro del principio. Pósters: `teaser-poster.webp` y `teaser-poster-movil.webp` (el ojo abierto, del segundo 3). Para cambiar el vídeo, se cambian esos archivos o los `data-*` del `<video>` de `home4/index.html`.
- **Archivos.** `home4/index.html` es una copia de `index.html` con las rutas corregidas (`../`), generada por script; `home4/teaser.css` y `home4/teaser.js`. No tocan `styles.css` ni `main.js` (usa su óvalo que sigue al ratón).
- **Reducir movimiento.** Nada se fija ni crece y el vídeo no arranca solo: la frase arriba y el vídeo debajo; al tocarlo suena.
- **Para pasarlo a la home:** meter la sección y los dos archivos en la home (rutas sin `../`), el crema de «Dentro y fuera» y quitar su negrita. Para borrarlo: quitar la carpeta `home4` y los `teaser-*` de `assets/video`.

## Landing v2: tres experimentos ocultos (11 dic 2026)

Tres versiones de la home para probar otra forma de contar Fondo, a partir de la reflexión de Owi sobre la landing de Tuyo: primero la historia (qué es, por qué es distinto, por qué es seguro y cómo empezar), solo dos momentos wow, un objeto que nadie más tiene y gestos que explican. Mismo sistema: Inter 3.19, azul y beige, óvalos, enlaces con ↗, fotos sueltas con radio 10, la cabecera, el menú, el footer y el formulario de la web. Figma: «fondo 🤿» › «Landing versión 2».

- **Ocultas.** Solo se llega escribiendo la dirección: [meetfondo.com/home1](https://meetfondo.com/home1/), [/home2](https://meetfondo.com/home2/) y [/home3](https://meetfondo.com/home3/). Ninguna otra página las enlaza y llevan `noindex, nofollow, noarchive, nosnippet`. El repositorio es público, así que los archivos sí se ven en GitHub.
- **/home1 · Postales desde el fondo.** El alma es la postal. Wow 1: la pila del hero se queda fija y la postal de arriba viaja al centro, crece y se da la vuelta; el reverso, escrito a mano, cuenta el Día cero y cae el matasellos. En móvil el reverso se pone en vertical mientras gira. Wow 2: la newsletter es una postal; al enviarla vuela y entra por la ranura del buzón. Las tres postales del catálogo se enderezan con el ratón y se dan la vuelta al tocarlas.
- **/home2 · Tu cuaderno de inmersiones.** El alma es el logbook. Wow 1: la página 001 se escribe sola (al cargar, el número, la fecha y el lugar; el resto con el scroll, con el perfil y la firma dibujados) y al final cae el sello «Día cero». Wow 2: el formulario es la página 001 en blanco y al apuntarte cae el sello «Llegaste al fondo» en su hueco. En calma: sellos de las tres páginas, rotulador amarillo en la columna NOTAS y checks a mano.
- **/home3 · Perfil de inmersión.** La página es una inmersión: 0 m, 6 m, 18 m, parada a 5 m y vuelta a 0 m, con el fondo cada vez más oscuro. Wow 1: la línea de flotación corta el wordmark; al bajar, el agua sube y cubre el hero (debajo, el mismo contenido en blanco y el wordmark refractado). Wow 2: la parada de seguridad, una cuenta atrás de 3:00 a 0:00 con el scroll que va enseñando los puntos de seguridad. Un profundímetro fijo marca los metros y el tiempo bajo el agua (en móvil, abajo a la derecha).
- **Archivos.** `homeN/index.html` sale de la plantilla de Sobre nosotros (cabecera, menú y footer) más el formulario de la home; cada experimento tiene su CSS y su JS en su carpeta (`postales.*`, `cuaderno.*`, `perfil.*`). Lo común (letra a mano, enlaces, papel, sellos, títulos) va en `css/labs.css`. No tocan `styles.css` ni `main.js`.
- **Letra a mano.** Reenie Beanie, autoalojada (`assets/fonts/reenie-beanie-latin-400-normal.woff2`) con el nombre «Fondo Mano». Es una prueba: se puede cambiar por una letra vuestra escaneada sustituyendo ese archivo.
- **Movimiento.** Con «reducir movimiento» nada se fija ni vuela: el reverso de la postal va en su propia sección, la página 001 sale ya escrita y la parada de seguridad se ve entera.
- **Formularios.** «Me interesa» abre el cajón de siempre (`dia-cero`, `baja-california`). El buzón de /home1 y la página 001 de /home2 validan y hacen su animación, pero no envían nada todavía (igual que el resto de la web, ver `FONDO.formEndpoint`).
- **Por validar (texto de ejemplo).** 150 €, 8 personas, «desde la playa», 6 m y 35 min, junio 2027, Baja California en noviembre, los 30 m de Viajes (simbólicos) y las notas a mano.
- **Fotos.** Las de `assets/img`. Las de Figma que no están en el repositorio (buceador con capucha, campamento en la barca) se han sustituido por `dentro-risa`, `respirar` y `costa-brava-hero`.
- **Para borrarlas:** quitar las carpetas `home1`, `home2` y `home3`, `css/labs.css` y la fuente.

## Resumen de los viajes con los pesos de la home y menú sin «MENÚ» (7 dic 2026)

- El texto del resumen (justo después del hero, en Costa Brava y Mar Rojo) lleva los pesos de la entradilla de la home: 600, y 700 en la negrita. En móvil, también su tamaño (`min(9.8vw, 44px)`), interlineado 0,95, tracking −0,05em y medida de 86vw. En escritorio conserva su tamaño, porque va en una columna junto a los datos. «in-house» ya no se parte por el guion (`.nw`).
- Menú móvil: fuera la palabra «MENÚ» de la barra, en todas las páginas.

## Hero de las páginas de viaje a pantalla completa (7 dic 2026)

El hero de Costa Brava y Mar Rojo ocupa siempre el 100 % del alto visible (`100svh`), como el de la home, en escritorio y móvil. Antes era un 92 %, o en escritorio un alto proporcional al ancho (52,78 %), y en portátiles de pantalla ancha (MacBook) se quedaba corto; en móvil, un 86 %.

## Texto grande de las páginas de viaje igual que en la home (7 dic 2026)

El texto grande de «Por qué» (debajo de la foto de las coordenadas, en Costa Brava y Mar Rojo) usa ahora las mismas medidas que la entradilla y el manifiesto de la home: Inter 600, `min(clamp(36px, 4.75cqi, 76·zw), 10svh)`, interlineado 0,98 y tracking −0,045em, a un 88 % de ancho; en móvil, `min(9.8vw, 44px)`, 0,95, −0,05em y 86vw. Los títulos de sección (44 px en 500) ya coincidían con los de la home.

## «¿Te vienes?» en la página de Costa Brava (5 dic 2026)

El módulo que estuvo en la home hasta el 3 dic vuelve, tal cual (mismas medidas y textos), a la página de Costa Brava; desde el 6 dic va entre «Baja hasta dieciocho metros» y la foto de las coordenadas, con el mismo aire arriba y abajo (dos `--sec`, como entre módulos: la foto pierde aquí su margen corto de arriba): «La primera historia de Fondo, para un grupo pequeño que quiera escribirla con nosotros, ¿te vienes?» y cuatro acciones: «Cuenta conmigo» (abre el formulario del viaje), «Ya tengo el Open Water» (lleva a Mar Rojo), «Le interesa a un amigo» (compartir la página) y «Tengo alguna pregunta» (WhatsApp). Desde el 6 dic, con el diseño de filas del Figma «Landing 01»: dos columnas de enlaces en mayúsculas con ↗ al final y una línea gris debajo (una columna en móvil), en vez de óvalos.

## Reunión con Pablo: comentarios de Figma (5 dic 2026)

Del Figma («Landing Dec 26», las tres páginas de abajo: la captura comentada de la home, «Página de Viaje 8/12» y «Sobre nosotros 8/12»).

- **Home, Viajes.** Subtítulos nuevos: «Campamentos para los que quieren empezar.» y «Destinos soñados para buceadores certificados.». La Herradura pasa a ser Tenerife (Islas Canarias). Los viajes sin fecha llevan «Muy pronto» en el sello y, en la postal abierta, «Estamos trabajando en ello, registra tu interés.». La fecha del sello, más grande (sello de 66 y texto de 13,5 en unidades de la postal). Fuera las flechas. La postal de Costa Brava pasa a 10-12 personas, como la página.
- **Home.** Manifiesto sin «van más allá de sumar inmersiones»: «Nuestras experiencias son una forma de bajar el ritmo y mirar el mar de cerca.». Títulos de las cartas en negrita. El bloque de sobre nosotros se titula «**Queremos salvar el mundo.** La prisa y lo superficial lo han secuestrado.».
- **Página del viaje (Costa Brava).** Vuelve la foto de la bahía al hero. Resumen: «Días por confirmar» bajo la duración, «Tiempo en el agua: 5-6 inmersiones, hasta 18 metros» en lugar de «Desde», 10-12 personas, sin «Señal» y sin los botones de debajo (también en Mar Rojo, que comparte plantilla). «Baja hasta dieciocho metros.», «una fuerte cultura del buceo», «Pensión completa con chef.» y sin la sesión de fisio. El óvalo fijo «Me interesa» es más grande y va más a la esquina, como el de Random Golf Club (230 × 90 en escritorio, 184 de ancho en móvil, en una línea).
- **Sobre fondo.** Hero: «La vida se puede vivir de otra forma. **El buceo, también.**» y «la manera en que se hacen las cosas». Debajo, en vez de la foto de la barca, el módulo nuevo `.sorespira`: dos fotos a sangre separadas por una línea blanca (884 + 552 de 1440, 900 de alto), a la izquierda la del barco (`ferry.webp`) con velo oscuro y «PARAR, RESPIRAR, DISFRUTAR.» (Inter 600, mayúsculas) y «Un ciclo simple, pero no sencillo.» (Light Italic); a la derecha, el mar desde arriba. En móvil, una debajo de otra. La franja «Parar, respirar y disfrutar» de después de «Las cosas buenas» desaparece.
- La foto de la derecha del módulo nuevo es provisional (`mr-abu-nuhas.webp`): la del Figma (buceadores y un kayak desde arriba) no se puede descargar desde aquí.

## Entradilla y manifiesto en móvil, proporciones de Random Golf Club (5 dic 2026)

En móvil, los dos textos grandes (la entradilla de la home y el manifiesto) van a 9,8vw (unos 38 px en un iPhone, tope 44), interlineado 0,95, tracking −0,05em y una medida de 86vw, que deja la derecha en bandera con aire, como en randomgolfclub.com. En escritorio no cambian.

## Manifiesto con el peso de la entradilla (4 dic 2026)

«Nuestras experiencias van más allá…» usa el mismo tamaño, peso (600), interlineado y tracking que la parte sin negrita de la entradilla de la home, con un tope de 10svh para pantallas bajas. Todo en negro y sin efecto: ya no se pinta de gris a negro con el scroll (fuera data-fill y su §16 en js/main.js) ni se apaga la frase no activa; la foto sigue cambiando con la frase.

## «Dentro y fuera» más de revista (4 dic 2026)

En escritorio, la columna de la derecha («Good things take depth.», las dos fotos y el texto) empieza a unos tres cuartos de la altura de la foto grande (`margin-top: 37vw`) y baja por debajo de ella, como un bloque bajado a posta; después, más aire antes del catálogo (`padding-bottom` = 2,5 × `--sec`). En móvil no cambia.

## Entradilla de la home (4 dic 2026)

«Experiencias de buceo para los que quieren algo más que inmersiones…» a medio camino de la de Random Golf Club: ~25 % más grande (4,75cqi, de 36 a 76 px), 600 de peso con la primera frase en 700 (antes 500/600) y hasta el 94 % del ancho en escritorio.

## Footer (4 dic 2026)

Cuatro columnas: «Cartas desde el fondo» (newsletter), «Explora» (Home, Experiencias, Cómo viajamos, Sobre fondo, Cartas), «Próximos viajes» (Costa Brava y Mar Rojo; en la página de cada viaje, el suyo lleva `aria-current`) y «Conócenos». Tenerife y Baja California aún no van en el footer. En móvil, Explora y Próximos viajes comparten fila.

## Viajes: dos caminos (4 dic 2026)

Sustituye al catálogo en dos pasos (postales + barrido + guía), que queda en el historial de git.

- Dos mitades, una por camino. Escritorio: la activa lleva el mar oscuro y el texto en blanco; la otra, mantequilla con el título y las postales al 38-50 %. Arriba, «Hay un viaje para ti.» a la izquierda y «Elige tu punto de partida.» a la derecha.
- Postal con la composición de la de Palmira (4 dic) y los textos de siempre: foto arriba; en el dorso, a la izquierda de la raya, el nombre en mayúsculas, los cuatro datos (cifra y etiqueta) y el lugar en negrita al pie; a la derecha, el sello de puntos con la fecha («Pronto» si no tiene) y «Ver el viaje ↗». Los viajes sin fecha solo llevan nombre, lugar y «Avísame». En reposo (224 de 1400) solo foto, nombre, raya, sello vacío y lugar; abierta (320) enseña todo. El texto se mide en unidades de la postal (`--k`), así crece con ella.
- Efecto papel: grano fino y vetas suaves (dos SVG de ruido `feTurbulence` en línea, en `::after`, con multiply) sobre toda la postal, también la foto, y una sombra muy leve hacia los bordes, al 35 % (muy sutil). El color sigue siendo el beige de la web.
- Viajes sin fecha (Tenerife, Baja California): sello «Muy pronto», la nota «Estamos trabajando en ello, registra tu interés.» y «Avísame», con la foto algo desaturada en reposo; abren la lista de espera (cajón azul) con su propio texto.
- Móvil (4 dic, v3): sin óvalo «Me interesa» / «Avísame» en táctil, la postal entera es el botón; el filtro son dos óvalos grandes (64 px) que se reparten el ancho. Antes (v2): un solo bloque sobre el mar. Arriba, «Hay un viaje para ti.» / «Elige tu punto de partida.» en dos líneas y un filtro en óvalos («Aún no buceo» · «Ya buceo», con role tablist) que enseña un camino u otro; las postales del camino, todas abiertas, se deslizan con el dedo y el óvalo va fijo en el centro de la foto. Sin flechas ni calendario.
- La foto de Baja California (`baja-california.webp`) es provisional: es la del tiburón que ya se usó antes.

## Newsletter de la home (3 dic 2026)

Primero el campo del email y debajo, alineado a la derecha, el enlace «Leer todas las cartas».

## Home sin «¿Te vienes?» (3 dic 2026)

Quitada la sección «La primera historia de Fondo… ¿te vienes?» con sus cuatro acciones (Cuenta conmigo, Tengo alguna pregunta, Ya tengo el Open Water, Le interesa a un amigo). Después de «Cómo viajamos» va directamente «Cartas desde el fondo».

## Cómo viajamos en columnas (4 dic 2026)

Del Figma «Cómo viajamos · Columnas verticales · Desktop». Sustituye a la tabla con acordeón (queda en git).

- Foto ancha (1344 × 264, radio 10), cabecera con la entradilla en cursiva a la izquierda y «Cómo viajamos» a la derecha, y cinco columnas con filetes de 0,5 px: número en DM Mono, foto (268 × 300), título (Inter 500, 24/34, siempre con hueco para tres líneas), texto (16/24) y etiquetas en caja al pie (DM Mono 12, mayúsculas).
- Escritorio (≥ 1024): una franja azul claro (#b3d1ec) se desliza (0,55 s) a la columna que tiene el ratón y se queda en la última; esa columna enseña el resto de su texto. Al cargar, la primera.
- Tableta y móvil (v2): carrusel compacto. Cada tarjeta (80 % del ancho, hasta 320 px) cabe entera en una pantalla: foto con alto según la pantalla (30svh, entre 150 y 240 px), título de 21 px, texto completo de 15 px y etiquetas en fila. Asoma la siguiente y la que queda a la izquierda se pinta en azul claro. La foto ancha pasa a 2:1 (antes 5:1, se veía muy fina) y sube hacia el manifiesto (56 px de aire en vez de ~100).
- Fotos: las de siempre, salvo «descansa cerca del mar», que pasa a la bahía con barcas (`bahia.webp`) como en Figma. La de «bucea de forma consciente» en Figma (buceadores a contraluz bajo una barca) no está en `assets/img`: hay que exportarla.
- js/main.js §17; CSS al final de styles.css. Etiquetas, del Figma.

## Botones y enlaces (3 dic 2026)

Auditoría de todos los elementos clicables. Regla de base: los enlaces llevan a otro sitio, los botones hacen algo, y cada bloque tiene como mucho una acción principal.

| Nivel | Clase | Aspecto | Cuándo |
|---|---|---|---|
| Principal | `.btn.btn--primary` | Óvalo azul relleno, texto blanco, 48 px de alto, 16 px semibold. Al pasar, negro | La conversión: «Me interesa», «Quiero reservar mi plaza». Una por bloque |
| Secundario | `.btn.btn--secondary` (+ `.btn--on-dark` sobre azul) | Óvalo con borde de 1,5 px, sin relleno. Al pasar, se rellena | La alternativa a la principal o una acción con peso propio: WhatsApp, compartir |
| Enlace | `.link` + `<span class="u">` | Texto subrayado, 16 px semibold. Al pasar, al 50 % y sin subrayado | Ir a más contenido: «Leer todas las cartas», «Descubre todos los detalles», «Tengo alguna pregunta» (#preguntas) |
| Navegación | cabecera, menú, footer | Sin subrayar; se subraya al pasar | Moverse por la web |
| Controles | `.vbtn`, cerrar, menú, acordeones, enviar | Iconos o filas propias | Siempre con 44 px de zona táctil |

- Forma: el óvalo de la marca (`border-radius: 50%`). Única excepción, el enviar del formulario a todo el ancho, que es una pastilla.
- Iconos: WhatsApp lleva el suyo; compartir, ↗; volver, ←. Nada más.
- Excepción: el botón fijo «Me interesa» de los viajes (`.dock-pill`) conserva su diseño original (blanco con borde azul, en mayúsculas, en dos líneas en móvil, azul al pasar), igual que el óvalo del hero del que «vuela». Se probó en azul y Carlos prefirió el original (4 dic).
- Zona táctil: 48 px los botones y 44 px como mínimo todo lo demás (WCAG 2.2, criterio 2.5.5).
- Las filas con línea (`.rowlink`) y `.acomp__link` desaparecen: ahora son botones o enlaces del sistema.

## Limpieza «unslop» (2 dic 2026)

Checklist de @koppkev aplicado a toda la web (sin modo oscuro). En `styles.css`, el bloque «Limpieza unslop» del final lleva cada cambio numerado para poder deshacerlo por separado:

1. **Enlaces (regla del 3 dic).** En la cabecera, el menú y el footer, sin subrayar y se subrayan al pasar. En el cuerpo, subrayados; al pasar (o al pulsar en táctil) se apagan al 50 % y pierden el subrayado (las filas como «Cuenta conmigo» igual, con su raya). Flechas solo en «← Volver» y la ↗ de compartir, que te saca fuera de la web; WhatsApp lleva su icono. Los enlaces a otras páginas de la web, las postales y las filas van sin flecha.
2. **Sin eyebrows** que repetían el título: home («Calendario 2027», «Lo que encontrarás…», «Sobre nosotros»), viajes («Qué es el Open Water», «La ruta norte», «Dónde pasa», «Una nota de nuestra parte», «Cómo reservar»), Sobre nosotros («Nuestro propósito», «Por qué Fondo», «Cómo entendemos el buceo») y el «Newsletter» del archivo. Los que nombran una sección siguen para lectores de pantalla.
3. **Menos ruido.** Tarjetas del catálogo con una sola línea de datos; sobre la foto del catálogo solo las coordenadas; fuera las etiquetas de «Cómo viajamos», los pies de foto de la ficha y la línea pequeña sobre el mar; en Sobre nosotros solo queda el contador grande (01 / 03).
4. **Tamaños.** Texto de lectura a 18 px en escritorio, suelo de 12 px y un solo tamaño de título de sección.
5. **Tracking** de los nombres gigantes de viaje a −4 % (antes −0,9 %), con `--tw` recalculado.
6. ~~Fotos a sangre~~: probado y descartado; las fotos siguen dentro de márgenes.
7. **Aire.** Las secciones de color usan el mismo aire que las blancas (`--sec`).

## Pendiente

- Sonidos desde el fondo (el vinilo): en pausa desde el 3 dic 2026 mientras se hacen pruebas. Está oculto, no borrado: para recuperarlo, `sonidos: true` en los ajustes del principio de `js/main.js`.

Los enlaces pendientes muestran un aviso «Pendiente» al pulsarlos.

- Conectar el formulario de la lista de espera (`formEndpoint` en `main.js`) y los de newsletter (home, footer y tarjeta azul de las cartas).
- Cartas: fotos provisionales (de la web, no de Pablo); la #02 es texto de relleno y lleva fecha de diciembre.
- Número de WhatsApp (`whatsapp` en `main.js`). Sin número, WhatsApp abre con el texto escrito y deja elegir el contacto.
- Instagram y textos legales.
- Tenerife (sustituye a La Herradura el 5 dic 2026) y Baja California: «Muy pronto» en el módulo de dos caminos. Faltan fotos (Tenerife usa la de las barcas y las rocas; Baja California, la del tiburón) y datos reales, y siguen fuera del footer.
- Mar Rojo (info de Joan, 17 nov 2026): las fotos son provisionales, del Figma («Mundo visual»), no del barco ni de la ruta. Por confirmar con Joan: los nombres de las dos inmersiones del día 6 (en el PDF, «Torfa o Fanosa de Fasma»; en la web va «Dos inmersiones, de camino a puerto»), el precio de las sesiones con Pau (30 € en el cartel, 35 € en la hoja de reserva; en la web va 30 €), el nivel recomendado (la web dice Advanced o experiencia parecida, por el Thistlegorm) y si queremos nombrar a Buceo Travel / Viajes Macuvi en la web. Los datos bancarios no se publican: van en el contrato.
- Revisar contenido: «seis inmersiones» en el texto del Open Water y «5-6 inmersiones» en el resumen (5 dic) frente a las 4 inmersiones del gráfico, de «Dónde pasa», de «Incluye» y de la postal de la home; el título de «Dónde pasa» repetía el de «¿Te vienes?» (sección quitada de la home el 3 dic). (La postal de la home usa las 10-12 personas de la página del viaje.)
- Versión en inglés.
