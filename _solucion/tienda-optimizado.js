/* ARREGLO 7.5 · toda la interactividad de la tienda, sin una sola libreria.
   Sustituye a jQuery + Slick + AOS + moment + lodash (~250 KB) por esto. */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const eur = n => n.toFixed(2).replace('.', ',') + ' €';
const num = s => parseFloat(s.replace('.', '').replace(',', '.'));

const carrito = new Map();

function tostada(msg) {
  const t = $('#tostada');
  t.textContent = msg;
  t.classList.add('on');
  clearTimeout(tostada._t);
  tostada._t = setTimeout(() => t.classList.remove('on'), 2200);
}

function pintarCarrito() {
  const cuerpo = $('#cajon-cuerpo');
  cuerpo.replaceChildren();
  if (!carrito.size) {
    const p = document.createElement('p');
    p.className = 'cajon-vacio';
    p.textContent = 'Todavia no has anadido nada.';
    cuerpo.append(p);
  } else {
    for (const [n, l] of carrito) {
      const d = document.createElement('div');
      d.className = 'linea-carr';
      d.innerHTML = `<img src="img/producto-${l.i}.webp" width="66" height="66" alt="">
        <div class="info"><h4></h4><span class="u">${l.u} × ${l.p} €</span></div>
        <button class="quitar">Quitar</button>`;
      d.querySelector('h4').textContent = n;
      d.querySelector('.quitar').onclick = () => { carrito.delete(n); pintarCarrito(); };
      cuerpo.append(d);
    }
  }
  let total = 0, unidades = 0;
  for (const l of carrito.values()) { total += l.u * num(l.p); unidades += l.u; }
  $('#total').textContent = eur(total);
  const c = $('#cont-carrito');
  c.textContent = unidades;
  c.hidden = unidades === 0;
}

/* ARREGLO 7.1 · el manejador responde de inmediato. Sin trabajo sincrono. */
$('#rejilla').addEventListener('click', e => {
  const b = e.target.closest('.anadir');
  if (b) {
    const n = b.dataset.n;
    const l = carrito.get(n) || { p: b.dataset.p, i: b.dataset.i, u: 0 };
    l.u++;
    carrito.set(n, l);
    pintarCarrito();
    tostada(n + ' anadido al carrito');
    return;
  }
  const f = e.target.closest('.favorito');
  if (f) f.classList.toggle('on');
});

const abrir = v => { $('#cajon').classList.toggle('on', v); $('#velo').classList.toggle('on', v); };
$('#abrir-carrito').onclick = () => abrir(true);
$('#cerrar-carrito').onclick = () => abrir(false);
$('#velo').onclick = () => abrir(false);
addEventListener('keydown', e => { if (e.key === 'Escape') abrir(false); });

$$('.pestana').forEach(p => p.onclick = () => {
  $$('.pestana').forEach(x => x.classList.remove('on'));
  p.classList.add('on');
  const f = p.dataset.filtro;
  $$('.prod').forEach(a => { a.hidden = !(f === 'todo' || a.dataset.fam === f); });
});

/* ARREGLO 8.3 · el aviso ya esta en el HTML con su hueco.
   Solo se muestra; no inyecta nada ni desplaza contenido. */
$('#cookies').addEventListener('click', e => {
  const b = e.target.closest('[data-cookie]');
  if (!b) return;
  $('#cookies').classList.remove('on');
  tostada(b.dataset.cookie === 'todas' ? 'Preferencias guardadas' : 'Solo cookies necesarias');
});
requestAnimationFrame(() => $('#cookies').classList.add('on'));

$('#form-bol').addEventListener('submit', e => {
  e.preventDefault();
  e.target.reset();
  /* Intl nativo en lugar de moment.js */
  const hoy = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long' }).format(new Date());
  tostada('Suscrito el ' + hoy);
});

$('.hamburguesa').onclick = () => $('.nav').classList.toggle('abierto');

pintarCarrito();
