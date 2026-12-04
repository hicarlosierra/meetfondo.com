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
  - Viajes (catálogo): los dos pasos miden lo mismo, 800 px de Figma y nunca más que la pantalla.
  - Campamento: entre 520 y 852 px, y nunca más que la pantalla.
- **Hero.** Regla fija: el hero de la home ocupa siempre exactamente la pantalla visible (100svh) en cualquier pantalla y navegador. Nunca asoma la sección siguiente ni hay que hacer scroll para verlo entero. El wordmark va de margen a margen y se hunde por abajo siempre un 5 %, como en Figma (nunca más). Como mucho ocupa la mitad del alto: en pantallas bajas y anchas se reduce y se centra en vez de cortarse. El claim va justo encima del wordmark.
- **Viajes (catálogo en dos pasos, 3 dic 2026).** Un solo módulo en la home. Paso 1, el filtro: sobre la foto del mar azul oscuro a sangre (`mar-azul.webp`, a la resolución del original) con un velo oscuro suave, «Hay una experiencia para ti. Elige tu punto de partida.» a la izquierda, «Calendario 2027» abajo a la izquierda y, a la derecha, dos tarjetas en el amarillo de la guía (referencia de Carlos, 3 dic): foto arriba con la etiqueta del viaje encima en blanco («Campamentos Open Water / Mar Mediterráneo», «Viajes para buceadores certificados / Mar Rojo») y, en el dorso, la raya de postal: a la izquierda el titular en tres líneas («**Quiero empezar** a bucear.», «**Quiero seguir** explorando.») con la nota en cursiva al pie, y a la derecha, como la dirección, los destinos de cada tipo arriba, junto a la foto, en caja a la izquierda y al 50 % (Costa Brava / La Herradura; Mar Rojo / Baja California). Encima de la foto solo va el tipo («Campamentos Open Water», «Viajes para buceadores certificados»). El titular no cambia de color al pasar. «Calendario 2027» va a 12 px, peso medio y al 55 %, la etiqueta de menos peso de la pantalla. El sello: con ratón, al pasar por una postal el puntero se convierte en el isotipo a dos tintas (`assets/img/isotipo-sello.svg`, en línea en el HTML); al pulsar, lo marca donde esté (el golpe, medio segundo) y después arranca el barrido. En táctil, el sello cae donde se toca; con teclado, en el lado derecho de la postal, debajo de los destinos. Con «reducir movimiento», directo. Al volver, las postales salen sin marcar. Al pasar por una, la otra se apaga; el fondo se queda quieto. Paso 2: la guía del destino (foto alta; datos y mapa en blanco sobre la foto grande, que se dibuja al entrar; nombre grande y «Descubre todos los detalles»). Se entra con un barrido: la pestaña de la izquierda llega desde la derecha, barre el módulo en 1 s y se queda fija con el tipo de viaje y «Volver» (en móvil la franja sigue de largo y deja la barra de arriba). Las fotos de la guía abren «Me interesa» con el óvalo que sigue al cursor; son planas (no se acercan al pasar). La URL guarda el destino (`#viajes/mar-rojo`); atrás, «Volver» o Escape hacen el barrido al revés. Sin JS, las postales llevan a la página del viaje. Para añadir un destino: una postal `[data-cat-open]` y su guía `[data-cat-guide]` en `index.html`.

Rangos probados: 360, 390 y 430 (móvil), 844 × 390 (móvil en horizontal), 768 y 1024 (tablet), 1280 × 720, 1366 × 657, 1440 × 780, 1536 × 864, 1920 × 1080 y 2560 × 1440.

## Interacciones

**Al cargar, siempre arriba.** Al recargar o al volver a entrar, cada página empieza en el hero, sin animación (la web usa scroll suave y sin esto se veía subir la página). Si la dirección trae un `#…`, se quita. Única excepción: los enlaces de la propia web a una sección de otra página (p. ej. «Viajes» del footer desde Sobre nosotros → `home#viajes`); al recargar ahí, también arriba. Es un script corto al principio del `<head>` de cada página.

| Elemento | Con ratón | Táctil |
|---|---|---|
| Cabecera | Fija, sin fondo. Cada elemento se pone blanco o negro según lo que tenga detrás, píxel a píxel cuando pasa por encima del wordmark del hero | Igual |
| Menú móvil (< 900 px) | (no aplica) | Cabecera con logo, próximo viaje e icono de menú. El menú cae como una cortina; se cierra con la X, con Escape o al elegir un enlace, que baja a su sección. Bloquea el scroll de la página, mantiene el foco dentro y tiñe de azul la barra del navegador |
| Óvalo de las fotos del catálogo (home, paso 2) | Óvalo blanco «Me interesa»: entra con el puntero en la foto alta y en la grande y lo sigue, recortado por la foto. Clic: abre el formulario de ese viaje | Fijo como sello en la esquina de la foto |
| Óvalo del hero del viaje | Igual, en todo el hero. Al bajar, «viaja» hasta la esquina inferior derecha y se queda ahí como botón «Lista de espera», siempre visible | Fijo en el hero; al bajar, botón abajo a la derecha |
| Formulario «Me interesa» / «Lista de espera» | Cajón a la derecha (592 px). Se abre desde el óvalo, los botones «Me interesa», el botón de la cabecera o `#lista` en la dirección. Se cierra con la X, Escape o clic fuera. Valida los obligatorios y da las gracias. Costa Brava: beige, con un paso 2 opcional. Mar Rojo: beige, un solo paso. Viajes sin fechas: azul, lista de espera. Los textos de cada viaje están en `WL_TRIPS` (`main.js`); `data-wl-default` en el cajón fija el viaje de la página | Hoja a pantalla completa |
| Óvalo del footer | Aparece al entrar en el footer con «Llegaste al fondo»; encima de un enlace muestra su nombre. Con teclado se ve al enfocar | Fijo como sello arriba a la derecha |
| Manifiesto | Dos frases. La foto va siempre detrás del texto: aparece al entrar, sigue al puntero y cambia con la frase que pisas (de gris a negro) | La frase activa cambia con el scroll; foto fija detrás |
| Viajes (catálogo) | Paso 1: la otra postal se apaga, el título pasa a azul (el fondo no cambia). Clic: la pestaña barre el módulo hacia la izquierda (1 s) y la guía entra con los datos escalonados y el mapa dibujándose | Igual, sin hover; las postales se pasan deslizando y el barrido deja la barra de arriba |
| Cómo viajamos | Acordeón, una fila abierta cada vez; la abierta en celeste y con el título más grande | Igual |
| Dónde pasa (viaje) | Carrusel: se arrastra con el ratón o el trackpad y con las flechas; encaja tarjeta a tarjeta | Tarjeta y media a la vista, con snap |
| Preguntas (viaje) | Acordeón, una abierta cada vez. «Tengo otra pregunta» es un campo: al escribir y pulsar Enter abre WhatsApp con la pregunta (`data-ask` dice de qué viaje) | Igual |
| Plan de inmersiones (Mar Rojo) | Seis columnas, una por día; las nocturnas en bloque azul | Carrusel con snap, columna y media a la vista |
| Sobre nosotros | El contador 01 → 02 → 03 se queda fijo mientras pasan los tres principios | Contador fijo bajo la cabecera |
| Cinta de óvalos | Movimiento continuo; se para al pasar el ratón | Movimiento continuo |

Con «reducir movimiento» activado en el sistema, todo queda estático.

Parámetros fáciles de ajustar:
- Datos y mapas del catálogo: dentro de cada postal (`.pc--pick`) y cada `[data-cat-guide]` en `index.html` (los mapas son SVG de Natural Earth).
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
- #02 «Lo que se oye a veinte metros» (texto de relleno escrito en la misma línea), dic 2026, foto `nadador.webp`.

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

## Entradilla de la home (4 dic 2026)

«Experiencias de buceo para los que quieren algo más que inmersiones…» a medio camino de la de Random Golf Club: ~25 % más grande (4,75cqi, de 36 a 76 px), 600 de peso con la primera frase en 700 (antes 500/600) y hasta el 94 % del ancho en escritorio.

## Footer (4 dic 2026)

Cuatro columnas: «Cartas desde el fondo» (newsletter), «Explora» (Home, Experiencias, Cómo viajamos, Sobre fondo, Cartas), «Próximos viajes» (Costa Brava y Mar Rojo; en la página de cada viaje, el suyo lleva `aria-current`) y «Conócenos». La Herradura y Baja California aún no van en el footer. En móvil, Explora y Próximos viajes comparten fila.

## Catálogo en móvil (3 dic 2026)

- Paso 1 a pantalla completa (100svh): el titular arriba, con el hueco de la cabecera, y las postales ocupan todo el alto que queda (más largas, con la foto al 50 %).
- Paso 2 como estaba: la guía con su alto natural y lo que no cabe se ve al bajar. Se probó ajustarla al alto de la pantalla (foto estirada, mapa oculto en móviles bajos) y no convenció.
- Mientras se está en el paso 1, la guía escondida no pasa de una pantalla, para que el módulo mida eso y no quede hueco bajo las postales. Al abrir o volver, la página encaja el módulo arriba del todo.
- Barrido: en móvil la guía entra con transform, pegada a la franja amarilla (la misma curva y el mismo recorrido). Antes se descubría con clip-path y en Safari la foto llegaba antes que la franja.

## Newsletter de la home (3 dic 2026)

Primero el campo del email y debajo, alineado a la derecha, el enlace «Leer todas las cartas».

## Home sin «¿Te vienes?» (3 dic 2026)

Quitada la sección «La primera historia de Fondo… ¿te vienes?» con sus cuatro acciones (Cuenta conmigo, Tengo alguna pregunta, Ya tengo el Open Water, Le interesa a un amigo). Después de «Cómo viajamos» va directamente «Cartas desde el fondo».

## Cómo viajamos (3 dic 2026)

- Acordeón de clic: cada fila se abre al pulsarla y cierra la que estuviera abierta. Al bajar, las filas pasan de gris a negro.
- Cabecera: «Cómo viajamos» a la izquierda y la entradilla en cursiva «Lo que encontrarás en todas nuestras experiencias» a la derecha (en móvil, debajo del título).
- Descartado el 3 dic: que las filas se abrieran solas al bajar (tabla fija con la fila abierta en el centro y tramos de scroll). Se probaron tres versiones y ninguna convenció; vuelve al clic.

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
- La Herradura y Baja California: se probaron como segunda postal de cada tipo el 3 dic 2026 y se quitaron el mismo día al volver a la guía de un destino por tipo.
- Mar Rojo (info de Joan, 17 nov 2026): las fotos son provisionales, del Figma («Mundo visual»), no del barco ni de la ruta. Por confirmar con Joan: los nombres de las dos inmersiones del día 6 (en el PDF, «Torfa o Fanosa de Fasma»; en la web va «Dos inmersiones, de camino a puerto»), el precio de las sesiones con Pau (30 € en el cartel, 35 € en la hoja de reserva; en la web va 30 €), el nivel recomendado (la web dice Advanced o experiencia parecida, por el Thistlegorm) y si queremos nombrar a Buceo Travel / Viajes Macuvi en la web. Los datos bancarios no se publican: van en el contrato.
- Revisar contenido: «seis inmersiones» en el texto del Open Water frente a las 4 inmersiones del gráfico y del catálogo; el título de «Dónde pasa» repetía el de «¿Te vienes?» (sección quitada de la home el 3 dic). (El «10 plazas» de la antigua guía de la home ya no está: el catálogo usa las 12 personas de la página del viaje.)
- Versión en inglés.
