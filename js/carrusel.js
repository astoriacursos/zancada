/* DEFECTO 7.5 · Slick Carousel: 42 KB de JavaScript mas 6 KB de CSS
   y una dependencia de jQuery de 87 KB, para un carrusel que hoy
   se resuelve con scroll-snap nativo. En la version optimizada
   este archivo no existe.
   DEFECTO 8.1 ademas: Slick reconstruye el DOM al inicializarse,
   asi que el bloque salta de posicion en cuanto arranca. */
$(function(){
  $('.slick-nov').slick({
    slidesToShow: 2, slidesToScroll: 1, arrows: true, dots: true,
    autoplay: true, autoplaySpeed: 4500, infinite: true,
    responsive: [{ breakpoint: 900, settings: { slidesToShow: 1 } }]
  });
  /* AOS: 14 KB para animar cosas al hacer scroll. */
  if (window.AOS) AOS.init({ duration: 600, once: true });
});
