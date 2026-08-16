# Arreglos en caliente

Guion de edición para grabar. **No hay versión optimizada que enseñar**: cada arreglo se aplica en directo sobre la web rota y se vuelve a medir.

El bucle es siempre el mismo, y conviene decirlo en voz alta cada vez:

1. **Mide** y anota el número
2. **Cambia una sola cosa** — una, no cinco
3. **Recarga y vuelve a medir**
4. **Di cuánto ha aportado ese cambio**

Recuerda: CPU limitada a 4× y red a «Fast 4G» antes de empezar. Sin eso la web rota va demasiado bien y no se ve nada.

Los arreglos marcados con ⚙️ se hacen cambiando una constante en `servidor.js` y **requieren reiniciar** el servidor. Los demás son edición de archivo y basta con recargar.

---

## Lección 6.1 — Identificar

No se toca nada. Solo se mide y se anota el punto de partida.

```
LCP de partida: ______ s
Elemento: img.heroe-img  (la corredora)
```

---

## Lección 6.2 — TTFB

### ⚙️ A · Aplanar la cadena de redirecciones

`servidor.js`, línea de `CADENA_PLANA`:

```js
const CADENA_PLANA = false;   →   const CADENA_PLANA = true;
```

**Antes de tocar:** entra por `http://localhost:8080/inicio` con *Preserve log* marcado y cuenta las líneas 301.

| | Saltos | Tiempo hasta el 200 |
|---|---|---|
| Antes | 2 | ______ |
| Después | 1 | ______ |

> Lo que estás enseñando: cada punto de entrada apunta ya al destino final, en vez de encadenar. Es lo mismo que combinar cuatro condiciones de `.htaccess` en una sola regla.

### ⚙️ B · Poner caché de página

```js
const RETARDO_HTML = 900;   →   const RETARDO_HTML = 80;
```

> Los 900 ms son un WordPress arrancando PHP, cargando tema y plugins y haciendo cuarenta consultas. Los 80 son ese mismo WordPress sirviendo el HTML que ya tenía montado.

TTFB: ______ → ______   ·   LCP: ______ → ______

### ⚙️ C · Hosting decente o CDN para los estáticos

```js
const RETARDO_ESTATICO = 90;   →   const RETARDO_ESTATICO = 15;
```

LCP: ______ → ______

### ⚙️ D · Caché del navegador

```js
const CACHE_LARGA = false;   →   const CACHE_LARGA = true;
```

**Cómo se enseña:** carga, recarga, y compara. Sin esto la segunda visita cuesta exactamente lo mismo que la primera. Mira la cabecera `Cache-Control` en la pestaña de red antes y después.

Segunda visita: ______ → ______

---

## Lección 6.3 — Imágenes

### A · Quitar la carga diferida del héroe

`index.html`, línea 72. **Borra el atributo, nada más:**

```html
<img class="heroe-img" src="img/heroe.jpg" width="1600" height="915" alt="Corredora al amanecer" loading="lazy">
```
```html
<img class="heroe-img" src="img/heroe.jpg" width="1600" height="915" alt="Corredora al amanecer">
```

> Este es el momento fuerte del módulo. Un atributo borrado, cero herramientas, y el número se mueve. Mídelo aislado de todo lo demás.

LCP: ______ → ______

### B · El héroe a WebP

```html
src="img/heroe.jpg"   →   src="img/heroe.webp"
```

595 KB → 7 KB. **Di en voz alta que esa reducción no es realista**: las imágenes del laboratorio están generadas con colores planos. En fotos reales espera entre un 60 y un 80 %.

LCP: ______ → ______

### C · El resto de imágenes

Buscar y reemplazar en `index.html`, y se ve muy bien en cámara:

```
.jpg"   →   .webp"        (16 apariciones)
logo.png"   →   logo.webp"
```

El LCP casi no se mueve. **El peso de la página, sí.** Esa es la lección: no todo lo que optimizas afecta al LCP, y aun así merece la pena.

Peso total: ______ → ______

### D · Lo que se queda como está

Las 16 imágenes de debajo del pliegue **conservan** `loading="lazy"`. Enséñalo explícitamente: la regla no es «quitar lazy», es «lazy en todo menos en lo que se ve al abrir».

---

## Lección 6.4 — Prioridades

### A · Prioridad alta en el héroe

```html
<img class="heroe-img" src="img/heroe.webp" width="1600" height="915" alt="Corredora al amanecer" fetchpriority="high">
```

### B · Precargar el héroe

En el `<head>` de `index.html`, **arriba del todo**, antes de las hojas de estilo:

```html
<link rel="preload" as="image" href="img/heroe.webp" fetchpriority="high">
```

**Cómo se enseña:** pestaña de red ordenada por *Start time*. Se ve la imagen subir puestos en la cola. Es la demostración que se entiende sin números.

LCP: ______ → ______

### C · Precargar la fuente

```html
<link rel="preload" as="font" type="font/ttf" href="fuentes/inter.ttf" crossorigin>
```

> Esta no hace nada todavía: la fuente aún se pide desde Google con `@import`. Déjalo así y explica que en la próxima clase se conectan las dos piezas. Es un buen gancho de final de clase.

---

## Lección 6.5 — Fuentes

### A · Fuera el `@import`

`css/1-base.css`, línea 7. **Borra la línea entera.**

```css
@import url("https://fonts.googleapis.com/css2?family=Archivo+Black&family=Inter:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@1,600&display=block");
```

Recarga sin sustituir nada todavía. La web se ve con la tipografía del sistema. **Enseña que sigue siendo perfectamente legible**: es el argumento de la slide «no usar ninguna».

### B · Una sola fuente, local y sin bloquear

En su lugar, dos líneas:

```css
@font-face{font-family:"Inter";src:url("../fuentes/inter.ttf") format("truetype");
  font-weight:400 800;font-display:swap}
:root{--f-titulo:"Inter",system-ui,sans-serif;--f-texto:"Inter",system-ui,sans-serif;--f-deco:"Inter",serif}
```

> Está copiada de `_solucion/estilos.css` líneas 7-9, con la ruta ajustada porque aquí el CSS vive en `css/`. Si prefieres no teclearlo en cámara, ténlo en el portapapeles.

De tres familias remotas a una local. De `display=block` a `swap`.

### C · La comprobación que se ve

Antes de arreglar, con la red limitada, graba la tira de fotogramas: **la página maquetada, con sus cajas y sus colores, y sin una sola letra**. Eso es `display=block`.

Texto invisible: ______ ms → 0

---

## Lección 6.6 — Recuento

Nada que editar. Se mide el acumulado y se rellena la tabla del módulo.

| | Partida | Final |
|---|---|---|
| TTFB | ______ | ______ |
| LCP | ______ | ______ |
| Peso de la página | ______ | ______ |
| Conexiones externas | 3 | ______ |

Y la demostración de cierre: recarga, y en cuanto veas el botón pulsa «Añadir al carrito». No pasa nada. **El LCP está bien y la web sigue siendo insufrible.** Eso es el módulo 7.

---

## `_solucion/`

Contiene la web ya terminada, para consultar cuando un arreglo es demasiado largo para teclear en directo. **No la sirve el servidor** —devuelve 403— precisamente para que no se cuele en una grabación.

| Archivo | Qué es |
|---|---|
| `_solucion/index.html` | El HTML final, con todos los arreglos aplicados |
| `_solucion/estilos.css` | El CSS final, una sola hoja |
| `_solucion/tienda-optimizado.js` | El JS final, sin librerías (módulos 7 y 8) |

---

## Cómo se generaron las imágenes WebP

Por si un alumno quiere repetirlo con las suyas. No hace falta ejecutarlo: los `.webp` ya están en `img/`.

```bash
for f in img/*.jpg; do cwebp -q 80 -resize 1600 0 "$f" -o "${f%.jpg}.webp"; done
```

O sin instalar nada, arrastrando los archivos a squoosh.app y eligiendo WebP con calidad 80.

---

## Volver al estado inicial

```bash
git checkout repo-init -- .
```

O, si estás trabajando sin repositorio, deshaz los cambios del editor. Las cuatro constantes de `servidor.js` vuelven a: `900`, `90`, `false`, `false`.
