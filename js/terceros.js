/* DEFECTO 7.6 · tres «terceros» tipicos. Ninguno es imprescindible
   para que la tienda funcione, y los tres se ejecutan antes de pintar. */
(function(){
  function ocupar(ms, nombre){
    var fin = performance.now() + ms, x = 0;
    while (performance.now() < fin) { x += Math.tan(Math.random()); }
    console.warn('[laboratorio] ' + nombre + ' bloqueo ' + ms + ' ms');
  }
  ocupar(190, 'chat de soporte');
  ocupar(160, 'mapa de calor');
  ocupar(130, 'pixel publicitario');

  /* DEFECTO 8.3 · el aviso de cookies se inyecta a los 1,8 s desde JavaScript
     y ademas empuja el contenido: no hay nada reservado para el.
     En la version optimizada esta en el HTML desde el primer byte. */
  setTimeout(function(){
    var c = document.getElementById('cookies');
    if (c) c.classList.add('on');
  }, 1800);
})();
