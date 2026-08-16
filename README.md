# Zancada — web-laboratorio

Tienda de running completa, montada como se monta de verdad un proyecto que nadie ha revisado: Bootstrap, Font Awesome, jQuery, Slick, AOS, moment y lodash.

**Hay una sola web, y está rota.** No existe una versión «optimizada» que enseñar al lado: los arreglos se aplican **en directo durante las clases**, uno a uno, midiendo antes y después. El alumno ve moverse el número.

Ese es el ejercicio central del curso: la lentitud casi nunca es culpa del diseño. Es culpa de cómo se entrega.

---

## Arrancar

Necesitas Node. No hay dependencias que instalar.

```bash
git checkout repo-init
node servidor.js
```

| Dirección | Qué es |
|---|---|
| `http://localhost:8080/` | La web |
| `http://localhost:8080/inicio` | Punto de entrada con cadena de redirecciones (lecciones 2.1 y 6.2) |

Sin Node también funciona con doble clic en `index.html`, pero pierdes el TTFB simulado, las redirecciones y las cabeceras de caché — que son la mitad del módulo 6.

**Necesita conexión a internet** porque cinco de sus librerías vienen de un CDN. Eso no es un fallo del laboratorio: es exactamente la lección 2.4.

**Para clase, limita la CPU a 4× o 6×** desde las herramientas del navegador. Sin eso, en un portátil moderno la web va demasiado bien y la demostración pierde toda la fuerza.

---

## Los interruptores de `servidor.js`

Cuatro constantes al principio del archivo. Todas empiezan en el estado roto. Cambias una, reinicias, vuelves a medir.

| Constante | Roto | Arreglado | Qué representa |
|---|---|---|---|
| `RETARDO_HTML` | `900` | `80` | WordPress sin caché de página → con caché |
| `RETARDO_ESTATICO` | `90` | `15` | Hosting mediocre → hosting decente o CDN |
| `CADENA_PLANA` | `false` | `true` | `/inicio → /home → /index.html` → un solo salto |
| `CACHE_LARGA` | `false` | `true` | `no-store` → un año, inmutable |

El resto de arreglos son edición de `index.html` y del CSS. **Todos están en `ARREGLOS.md`, con el antes y el después de cada línea.** Ese es el archivo que tienes abierto mientras grabas.

---

## Qué funciona

Compruébalo antes de tocar nada, y otra vez al final. Que todo siga funcionando después de optimizar es la mitad del argumento.

- Carrito lateral con contador, unidades, total y opción de quitar
- Filtros por categoría en la rejilla de producto
- Favoritos con estado
- Carrusel de novedades con flechas y puntos
- Aviso de cookies con dos opciones reales
- Formulario de boletín con confirmación fechada
- Menú móvil
- Avisos flotantes de confirmación

---

## Los 16 defectos, y dónde se explica cada uno

| # | Defecto | Dónde | Se ve en | Se arregla en |
|---|---|---|---|---|
| 1 | TTFB de 900 ms: el servidor «piensa» antes de responder | `servidor.js` | 2.1 | 6.2 |
| 2 | Cadena `/inicio → /home → /index.html`, 300 ms por salto | `servidor.js` | 2.1 | 6.2 |
| 3 | Nueve hojas de estilo bloqueantes, cinco desde CDN externo | `index.html` | 2.2 · 2.4 | 9.2 |
| 4 | Dos conexiones nuevas (DNS + TCP + TLS) solo para maquetar | `index.html` | 2.1 · 2.4 | 6.5 |
| 5 | Cinco scripts sin `defer`, en la cabecera y detrás del CSS | `index.html` | 2.2 · 2.4 | 7.4 |
| 6 | Tres familias de Google Fonts con `display=block`: texto invisible | `css/1-base.css` | 2.4 | 6.5 |
| 7 | Fuentes declaradas con `@import` desde CSS: se descubren tardísimo | `css/1-base.css` | 2.4 | 6.5 |
| 8 | Tarea larga de 620 ms antes de pintar | `js/analitica.js` | 2.3 | 7.2 |
| 9 | Tres «terceros» que bloquean 480 ms más | `js/terceros.js` | 2.3 | 7.7 |
| 10 | Imagen del LCP de 595 KB y además con `loading="lazy"` | `index.html` | 3.2 | **6.3** |
| 11 | Todas las imágenes en JPEG sin optimizar | `img/` | 2.4 | **6.3** |
| 12 | Manejador de «añadir» que bloquea 380 ms: INP malo | `js/tienda.js` | 2.3 | 7.1 |
| 13 | Aviso de cookies inyectado a los 1,8 s sin hueco reservado | `js/terceros.js` | 3.4 | 8.3 |
| 14 | Slick reordena el DOM al inicializarse y desplaza el bloque | `js/carrusel.js` | 3.4 | 7.5 · 8.1 |
| 15 | ~250 KB de librerías para un carrusel, unas animaciones y una fecha | `index.html` | 2.4 | 7.4 · 7.5 |
| 16 | `Cache-Control: no-store`: la segunda visita cuesta igual | `servidor.js` | 2.5 | 6.2 |

---

## Punto de partida

Para que puedas comprobar que arrancas donde toca. Con CPU a 4× y red «Fast 4G»:

| | Estado inicial |
|---|---|
| Peso de las imágenes | 5,2 MB |
| Librerías de terceros | 7 |
| Peticiones bloqueantes en la cabecera | 14 |
| Familias tipográficas | 3, remotas, sin `font-display` |
| JavaScript propio | 4 archivos, sin `defer` |
| Bloqueo del hilo al arrancar | ~1.100 ms |
| Conexiones a dominios externos | 3 |
| Caché | `no-store` |

Las versiones WebP de las 17 imágenes **ya están en `img/`**, junto a las JPEG. No se pueden convertir en cámara, así que se intercambian: `src="img/heroe.jpg"` pasa a `src="img/heroe.webp"`. El comando con el que se generaron está en `ARREGLOS.md`.

Lo mismo con la fuente: `fuentes/inter.ttf` está lista para cuando se sustituya el `@import` en la lección 6.5.

---

## Ejercicios del curso que se hacen aquí

**Lección 1.2 — `Control+U`.** El HTML sí trae el catálogo. Lo que cambia es cuánto JavaScript hay que ejecutar para verlo pintado.

**Lección 2.1 — redirecciones.** Entra por `/inicio` con *Preserve log* y cuenta los saltos antes del primer byte útil.

**Lección 2.3 — el hilo principal.** Recarga y toca «Añadir al carrito» inmediatamente. No responde. La consola te dice quién bloquea y cuántos milisegundos.

**Lección 2.6 — la demo del módulo.** Guion completo en `guiones-modulo-2.md`.

**Módulo 6 — LCP.** Todos los arreglos, en orden, en `ARREGLOS.md`.

**Lección 7.5 — CSS en lugar de JavaScript.** Borra `js/carrusel.js` y comprueba qué se rompe. Luego móntalo con `scroll-snap` y los pseudoelementos `::scroll-marker` y `::scroll-button()`. La versión terminada está en `_solucion/index.html` por si quieres compararla al final.

---

## `_solucion/`

La web ya terminada, para consultar cuando un arreglo es demasiado largo para teclear en directo.

**El servidor no la sirve** —devuelve 403— precisamente para que no se cuele en una grabación ni tiente al alumno antes de intentarlo.

| Archivo | Qué es |
|---|---|
| `_solucion/index.html` | El HTML final, con todos los arreglos aplicados |
| `_solucion/estilos.css` | El CSS final, una sola hoja |
| `_solucion/tienda-optimizado.js` | El JS final, sin librerías |

El CSS de la web rota (`css/_diseno-compartido.css`) y el de la solución **son el mismo sistema de diseño**. Ábrelos y compáralos: no hay ni un píxel de diferencia intencionada. Lo único que cambia es cómo se entrega.

---

## Ramas del repositorio

```
repo-init   → la web rota. Es donde empieza el curso.
modulo-06   → LCP corregido
modulo-07   → INP corregido
modulo-08   → CLS corregido
modulo-09   → arquitectura
main        → la web final, con todo aplicado
```

Cada rama es el estado en que queda la web al terminar ese módulo. Sirven para que el alumno se reenganche si se ha perdido, y para que tú vuelvas al punto de partida entre tomas:

```bash
git checkout repo-init -- .
```

`main` es el destino, no el punto de partida. Puedes ver todo el trabajo del curso de una vez con `git diff repo-init main`.

---

## Créditos

Tipografía **DejaVu Sans**, de licencia libre. Imágenes generadas para este curso: no hay material de terceros. Las librerías se cargan desde cdnjs y no se distribuyen aquí. Puedes usar y modificar este laboratorio para tus clases.
