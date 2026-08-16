/* DEFECTO 2.3 · TAREA LARGA de 620 ms antes de que se pinte nada.
   Es exactamente el cajero ocupado de la leccion 2.3: el hilo principal
   esta aqui dentro y no puede ni leer HTML ni atender un clic. */
(function(){
  var t0 = performance.now(), fin = t0 + 620, x = 0;
  while (performance.now() < fin) { x += Math.sqrt(Math.random()) * Math.sin(x); }
  window.__medicion = x;
  console.warn('[laboratorio] analitica.js bloqueo el hilo ' + Math.round(performance.now()-t0) + ' ms');
})();
