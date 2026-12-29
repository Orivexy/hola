'use strict';
const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

$$('.hola').forEach(b => b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'));
$$('[role=switch]').forEach(b => b.onclick = () => b.setAttribute('aria-checked', b.getAttribute('aria-checked') !== 'true'));

// Los menús sueltos se cierran al tocar fuera, con Escape o al elegir.
const sueltos = $$('.suelta');
addEventListener('click', e => sueltos.forEach(d => { if (!d.contains(e.target) || e.target.closest('.hoja a')) d.open = false; }));
addEventListener('keydown', e => { if (e.key === 'Escape') sueltos.filter(d => d.open).forEach(d => { d.open = false; $('summary', d).focus(); }); });

// Las direcciones de la web anterior siguen llevando a su sitio.
if ($('.p-inicio')) { const va = {'#decides': 'tu-decides/', '#faltan': 'por-que/#faltan', '#preguntas': 'ayuda/'}[location.hash]; if (va) location.replace(va); }

// Las pantallas de la app
if ($('#pantalla')) {
  const pantalla = $('#pantalla'), disco = $('.disco'), nombres = $$('.lista button'); let turno = 0;
  nombres.forEach(b => b.onclick = async () => {
    const n = ++turno, nueva = new Image(); nombres.forEach(x => x.setAttribute('aria-pressed', x === b));
    $('#hecho').textContent = b.dataset.dice; disco.className = 'disco t' + b.dataset.t;
    nueva.src = pantalla.src.replace(/app-\w+\.webp/, `app-${b.dataset.n}.webp`); pantalla.classList.add('cambia');
    await Promise.all([nueva.decode().catch(() => {}), new Promise(r => setTimeout(r, 150))]);
    if (n !== turno) return; pantalla.src = nueva.src; pantalla.alt = b.dataset.alt; pantalla.classList.remove('cambia');
  });
}

// Escribir una publicación. No sale de la página.
if ($('.caja')) {
  const f = $('.caja'), lienzo = $('.lienzo'), campo = $('textarea', f), sale = $('.sale'), publica = $('.boton', f), titulo = $('h3', f); let tono = 1;
  $$('.colores button').forEach(b => b.onclick = () => { tono = b.dataset.t; lienzo.className = 'lienzo t' + tono; $$('.colores button').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  const ver = si => { lienzo.hidden = publica.hidden = titulo.hidden = si; sale.hidden = !si; };
  f.onsubmit = e => {
    e.preventDefault(); const t = campo.value.trim(); if (!t) return campo.focus();
    const d = $('.dicho', sale); d.textContent = t; d.className = 'dicho t' + tono; ver(true); d.focus({preventScroll: true});
  };
  $('.otra').onclick = () => { ver(false); campo.focus(); campo.select(); };
}

// El vídeo solo se mueve cuando se ve, y se puede parar.
if ($('video')) {
  const video = $('video'), para = $('.para'); let parado = quieto;
  const pinta = () => { para.classList.toggle('quieto', video.paused); para.setAttribute('aria-label', video.paused ? para.dataset.sigue : para.dataset.para); };
  para.hidden = false; video.onplay = video.onpause = pinta; pinta();
  para.onclick = () => { parado = !video.paused; parado ? video.pause() : video.play().catch(() => {}); };
  new IntersectionObserver(([x]) => x.isIntersecting && !parado ? video.play().catch(() => {}) : video.pause(), {threshold: .3}).observe(video);
}

// Marca en qué parte de la página estás.
const saltos = $$('.saltos a');
if (saltos.length) {
  const partes = saltos.map(a => $(a.getAttribute('href')));
  const marca = () => { let n = -1; partes.forEach((p, i) => { if (p.getBoundingClientRect().top < innerHeight * .4) n = i; }); saltos.forEach((a, i) => i === n ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); };
  addEventListener('scroll', marca, {passive: true}); marca();
}

// Ayuda: buscar, y abrir la pregunta a la que lleva un enlace.
const dudas = $$('.dudas details');
if (dudas.length) {
  const llano = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), q = $('.busca input'), nada = $('.nada'), textos = dudas.map(d => llano(d.textContent));
  $('.busca').hidden = false;
  q.oninput = () => {
    const ps = llano(q.value).split(/\s+/).filter(Boolean); let n = 0;
    dudas.forEach((d, i) => { const si = ps.every(p => textos[i].includes(p)); d.hidden = !si; n += si; });
    $$('.dudas section').forEach(s => s.hidden = !$('details:not([hidden])', s)); nada.textContent = n ? '' : nada.dataset.nada;
  };
  const abre = () => { const d = location.hash && document.getElementById(location.hash.slice(1)); if (d && d.matches('details')) { d.open = true; d.scrollIntoView(); } };
  addEventListener('hashchange', abre); abre();
}

if (!quieto && 'IntersectionObserver' in window) {
  const grupos = ['.lista h2,.lista button,.disco,.hecho,.dentro .sigue', '.puerta', '.decides h2:not(.oculto),.banda>p:first-child,.banda button', '.cuenta>*,.cuenta li', '.intro,.grados li', '.orden h2,.orden li,.fin', '.ficha,.redonda', '.dudas h2', '.estado>*', '.siguiente>*', '.prueba .dice>*,.caja', 'footer>h2,footer>p,.letras span'];
  const o = new IntersectionObserver(v => v.filter(x => x.isIntersecting).forEach((x, i) => { x.target.style.setProperty('--d', Math.min(i, 6) * .07 + 's'); x.target.classList.add('ya'); o.unobserve(x.target); setTimeout(() => x.target.classList.remove('entra', 'ya'), 1500); }), {rootMargin: '0px'});
  document.documentElement.classList.add('mueve');
  for (const g of grupos) $$(g).forEach(e => { if (e.getBoundingClientRect().top > innerHeight) { e.classList.add('entra'); o.observe(e); } });
}
