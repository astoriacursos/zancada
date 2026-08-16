/* ============================================================
   ZANCADA · web-laboratorio del curso de rendimiento web
   Node puro, sin dependencias.   node servidor.js

   UNA SOLA WEB. No hay version "optimizada" que ensenar:
   los arreglos se hacen EN CALIENTE durante las clases, y el
   alumno ve moverse el numero despues de cada cambio.

   Las constantes de abajo son los defectos que se apagan desde
   aqui. Los demas se apagan editando index.html y el CSS.
   Consulta ARREGLOS.md: dice exactamente que tocar en cada clase.
   ============================================================ */
const http = require('http');
const fs   = require('fs');
const path = require('path');

const PUERTO = 8080;

/* ---------- INTERRUPTORES DE CLASE ----------------------------
   Empiezan todos en el estado ROTO. Cambia uno, reinicia el
   servidor con Control+C y "node servidor.js", y vuelve a medir. */

/* Leccion 6.2 · el servidor "piensa" antes de responder.
   Representa un WordPress sin cache de pagina.
   Arreglo en clase: bajalo a 80. Eso es poner cache de pagina. */
const RETARDO_HTML = 900;

/* Leccion 6.2 · hosting mediocre sirviendo archivos estaticos.
   Arreglo en clase: bajalo a 15. Eso es un hosting decente o una CDN. */
const RETARDO_ESTATICO = 90;

/* Leccion 6.2 · una redireccion tambien cuesta. No es gratis. */
const RETARDO_REDIRECCION = 300;

/* Leccion 6.2 · false encadena /inicio -> /home -> /index.html (2 saltos).
   Arreglo en clase: ponlo en true. Cada entrada apunta ya al destino final. */
const CADENA_PLANA = false;

/* Leccion 6.2 · false manda Cache-Control: no-store en todo.
   Arreglo en clase: ponlo en true. La segunda visita deja de costar igual. */
const CACHE_LARGA = false;

/* -------------------------------------------------------------- */

const TIPOS = {
  '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8',
  '.js':'application/javascript; charset=utf-8', '.json':'application/json',
  '.jpg':'image/jpeg', '.png':'image/png', '.webp':'image/webp',
  '.ttf':'font/ttf', '.svg':'image/svg+xml', '.ico':'image/x-icon'
};

/* Leccion 2.1 · cada salto repite DNS + TCP + TLS + espera al servidor.
   Leccion 6.2 · las dos llevan al MISMO sitio: una con escala, otra directa. */
const REDIRECCIONES_ENCADENADAS = { '/inicio':'/home',       '/home':'/index.html' };
const REDIRECCIONES_PLANAS      = { '/inicio':'/index.html', '/home':'/index.html' };
const REDIRECCIONES = CADENA_PLANA ? REDIRECCIONES_PLANAS : REDIRECCIONES_ENCADENADAS;

const esperar = ms => new Promise(r => setTimeout(r, ms));

http.createServer(async (req, res) => {
  let url = decodeURIComponent(req.url.split('?')[0]);
  if (url.endsWith('/')) url += 'index.html';

  /* La carpeta de referencia no se sirve: no es parte de la web. */
  if (url.startsWith('/_solucion')) {
    res.writeHead(403, { 'Content-Type':'text/plain; charset=utf-8' });
    return res.end('_solucion/ es material de apoyo, no forma parte del sitio.');
  }

  if (REDIRECCIONES[url]) {
    /* Una redireccion tambien tarda: el servidor la tiene que contestar.
       Por eso una cadena de dos saltos cuesta dos veces esta espera
       ANTES de que empiece siquiera la peticion buena. */
    await esperar(RETARDO_REDIRECCION);
    res.writeHead(301, { Location: REDIRECCIONES[url] });
    console.log(`301  ${url}  ->  ${REDIRECCIONES[url]}   (+${RETARDO_REDIRECCION} ms)`);
    return res.end();
  }

  const archivo = path.join(__dirname, url);
  if (!archivo.startsWith(__dirname) || !fs.existsSync(archivo) || fs.statSync(archivo).isDirectory()) {
    res.writeHead(404, { 'Content-Type':'text/plain; charset=utf-8' });
    return res.end('No encontrado');
  }

  const ext = path.extname(archivo).toLowerCase();
  await esperar(ext === '.html' ? RETARDO_HTML : RETARDO_ESTATICO);

  const cabeceras = { 'Content-Type': TIPOS[ext] || 'application/octet-stream' };
  if (CACHE_LARGA && ext !== '.html') {
    cabeceras['Cache-Control'] = 'public, max-age=31536000, immutable';
  } else {
    cabeceras['Cache-Control'] = 'no-store';
  }

  res.writeHead(200, cabeceras);
  fs.createReadStream(archivo).pipe(res);
  console.log(`200  ${url}`);
}).listen(PUERTO, () => {
  const estado = (roto, txt) => `${roto ? 'ROTO ' : 'BIEN '}  ${txt}`;
  console.log(`
  Zancada · web-laboratorio en marcha
  ------------------------------------------------------
  La web:            http://localhost:${PUERTO}/
  Entrada con salto: http://localhost:${PUERTO}/inicio

  Estado de los interruptores
  ${estado(RETARDO_HTML     > 200, `TTFB del documento    ${RETARDO_HTML} ms`)}
  ${estado(RETARDO_ESTATICO > 30,  `Retardo de estaticos  ${RETARDO_ESTATICO} ms`)}
  ${estado(!CADENA_PLANA,          `Redirecciones         ${CADENA_PLANA
      ? `/inicio -> /index.html            1 salto  (${RETARDO_REDIRECCION} ms)`
      : `/inicio -> /home -> /index.html   2 saltos (${RETARDO_REDIRECCION * 2} ms)`}`)}
  ${estado(!CACHE_LARGA,           `Cache                 ${CACHE_LARGA ? 'un ano, inmutable' : 'no-store'}`)}

  Cambia una constante al principio de este archivo, reinicia
  y vuelve a medir. Los demas arreglos estan en ARREGLOS.md.
`);
});
