/* jQuery para cosas que el navegador hace solo desde hace una decada. */
$(function(){

  /* --- carrito --- */
  var carrito = [];

  function pintarCarrito(){
    /* DEFECTO 7.1 · se reconstruye el cajon entero en cada cambio,
       concatenando HTML con jQuery. Con 3 lineas no se nota;
       el patron es el que mata cuando la lista crece. */
    var $c = $('#cajon-cuerpo').empty();
    if (!carrito.length){
      $c.html('<p class="cajon-vacio">Todavia no has anadido nada.</p>');
    } else {
      _.forEach(carrito, function(l, idx){
        $c.append(
          '<div class="linea-carr">' +
            '<img src="img/producto-' + l.i + '.jpg" alt="">' +
            '<div class="info"><h4>' + l.n + '</h4>' +
            '<span class="u">' + l.u + ' × ' + l.p + ' €</span></div>' +
            '<button class="quitar" data-idx="' + idx + '">Quitar</button>' +
          '</div>');
      });
    }
    var total = _.sumBy(carrito, function(l){
      return l.u * parseFloat(l.p.replace('.','').replace(',','.'));
    });
    $('#total').text(total.toFixed(2).replace('.', ',') + ' €');
    var unidades = _.sumBy(carrito, 'u');
    $('#cont-carrito').text(unidades).prop('hidden', unidades === 0);
  }

  function tostada(msg){
    var $t = $('#tostada').text(msg).addClass('on');
    setTimeout(function(){ $t.removeClass('on'); }, 2200);
  }

  $('#rejilla').on('click', '.anadir', function(){
    /* DEFECTO 7.1 · el manejador hace 380 ms de trabajo sincrono
       ANTES de responder. Esto es INP malo de manual: tocas y dudas. */
    var fin = performance.now() + 700, x = 0;
    while (performance.now() < fin) { x += Math.sqrt(Math.random()); }

    var $b = $(this), n = $b.data('n'), p = String($b.data('p')), i = $b.data('i');
    var linea = _.find(carrito, {n: n});
    if (linea) linea.u++; else carrito.push({n: n, p: p, i: i, u: 1});
    pintarCarrito();
    tostada(n + ' anadido al carrito');
  });

  $('#cajon-cuerpo').on('click', '.quitar', function(){
    carrito.splice($(this).data('idx'), 1);
    pintarCarrito();
  });

  $('#abrir-carrito').on('click', function(){ $('#cajon, #velo').addClass('on'); });
  $('#cerrar-carrito, #velo').on('click', function(){ $('#cajon, #velo').removeClass('on'); });

  /* --- favoritos --- */
  $('#rejilla').on('click', '.favorito', function(){ $(this).toggleClass('on'); });

  /* --- pestanas de filtrado --- */
  $('.pestana').on('click', function(){
    var f = $(this).data('filtro');
    $('.pestana').removeClass('on'); $(this).addClass('on');
    $('.prod').each(function(){
      var ok = f === 'todo' || $(this).data('fam') === f;
      $(this).toggle(ok);
    });
  });

  /* --- cookies --- */
  $('#cookies').on('click', '[data-cookie]', function(){
    $('#cookies').removeClass('on');
    tostada($(this).data('cookie') === 'todas'
      ? 'Preferencias guardadas' : 'Solo cookies necesarias');
  });

  /* --- boletin --- */
  $('#form-bol').on('submit', function(e){
    e.preventDefault();
    this.reset();
    /* moment.js entero (~70 KB) para escribir una fecha. */
    tostada('Suscrito el ' + moment().format('D [de] MMMM'));
  });

  /* --- menu movil --- */
  $('.hamburguesa').on('click', function(){
    $('.nav').toggle().css({position:'absolute', top:'76px', left:0, right:0,
      background:'#fff', flexDirection:'column', padding:'18px 24px',
      borderBottom:'1px solid var(--linea)'});
  });

  pintarCarrito();
});
