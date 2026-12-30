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

// Las pantallas de la app: cambian al tocar su nombre.
if ($('.dentro')) {
  const zona = $('.dentro'), fija = $('.fija'), fotos = $$('.disco img', fija), nombres = $$('.lista button'), hecho = $('#hecho'); let va = 0;
  const pon = n => {
    if (n === va) return; va = n; zona.className = 'dentro t' + nombres[n].dataset.t;
    nombres.forEach((b, i) => b.setAttribute('aria-pressed', i === n));
    fotos.forEach((f, i) => { f.classList.toggle('va', i === n); f.classList.toggle('ido', i < n); f.toggleAttribute('aria-hidden', i !== n); if (i !== n) f.setAttribute('aria-hidden', 'true'); });
    hecho.textContent = nombres[n].dataset.dice; if (!quieto) hecho.animate([{opacity: 0, transform: 'translateY(12px)'}, {opacity: 1, transform: 'none'}], {duration: 260, easing: 'cubic-bezier(.23,1,.32,1)'});
  };
  nombres.forEach((b, i) => b.onclick = () => pon(i));
}

// Al pasar a la página siguiente, su color crece hasta ser la cabecera.
const sig = $('.siguiente');
if (sig) { sig.addEventListener('click', () => { const t = $('.tapa'); if (t) t.style.viewTransitionName = 'none'; sig.style.viewTransitionName = 'tapa'; }); addEventListener('pageshow', () => { sig.style.viewTransitionName = ''; const t = $('.tapa'); if (t) t.style.viewTransitionName = ''; }); }

// El hola a mano se escribe solo al verse; al tocar el papel, empieza el tuyo.
if ($('.papel')) {
  const papel = $('.papel'), s = $('svg', papel), borra = $('[data-b]', papel), otra = $('[data-v]', papel); let mio = false, dedo = null, raya = [], linea = null;
  const trazos = () => $$('path', s), punto = e => { const r = s.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 320, (e.clientY - r.top) / r.height * 160].map(x => +x.toFixed(1)); };
  const forma = r => { let d = 'M' + r[0]; for (let i = 1; i < r.length - 1; i++) d += `Q${r[i]} ${(r[i][0] + r[i + 1][0]) / 2},${(r[i][1] + r[i + 1][1]) / 2}`; const u = r.at(-1); return d + 'L' + (r.length > 1 ? u : [u[0] + .1, u[1]]); };
  const escribe = () => { const ps = trazos(), largos = ps.map(p => p.getTotalLength() + 20), todo = largos.reduce((a, b) => a + b, 0), dura = Math.min(2000, 500 + todo * 1.6); let va = 0;
    ps.forEach((p, i) => { const l = largos[i] / todo * dura, n = largos[i]; p.getAnimations().forEach(a => a.cancel()); p.style.strokeDasharray = n + ' ' + n * 2; p.animate([{strokeDashoffset: n, opacity: 0}, {opacity: 1, offset: .01}, {strokeDashoffset: 0, opacity: 1}], {duration: l, delay: va, fill: 'backwards'}).onfinish = () => p.style.strokeDasharray = ''; va += l; }); };
  const listo = () => { borra.hidden = otra.hidden = !trazos().length; };
  s.onpointerdown = e => { if (dedo !== null || e.button) return; if (!mio) { mio = true; s.replaceChildren(); } dedo = e.pointerId; s.setPointerCapture(dedo); raya = [punto(e)]; linea = document.createElementNS('http://www.w3.org/2000/svg', 'path'); linea.setAttribute('d', forma(raya)); s.append(linea); listo(); };
  s.onpointermove = e => { if (dedo !== e.pointerId) return; const q = punto(e), u = raya.at(-1); if (Math.hypot(q[0] - u[0], q[1] - u[1]) < 2) return; raya.push(q); linea.setAttribute('d', forma(raya)); };
  s.onpointerup = s.onpointercancel = e => { if (dedo === e.pointerId) dedo = null; };
  borra.onclick = () => { mio = true; s.replaceChildren(); listo(); }; otra.onclick = escribe; listo();
  if (!quieto) { const o = new IntersectionObserver(([x]) => { if (x.isIntersecting) { o.disconnect(); if (!mio) escribe(); } }, {threshold: .5}); o.observe(s); }
}

// Escribir una publicación. No sale de la página.
if ($('.caja')) {
  const f = $('.caja'), lienzo = $('.lienzo'), campo = $('textarea', f), sale = $('.sale'), publica = $('.boton', f), titulo = $('h3', f); let tono = 1;
  $$('.colores button').forEach(b => b.onclick = () => { tono = b.dataset.t; $('.prueba').className = 'prueba t' + tono; lienzo.className = 'lienzo t' + tono; $$('.colores button').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  const ver = si => { lienzo.hidden = publica.hidden = titulo.hidden = si; sale.hidden = !si; };
  f.onsubmit = e => {
    e.preventDefault(); const t = campo.value.trim(); if (!t) return campo.focus();
    const d = $('.dicho', sale); d.textContent = t; d.className = 'dicho t' + tono; ver(true); d.focus({preventScroll: true});
  };
  $('.otra').onclick = () => { ver(false); campo.focus(); campo.select(); };
}

// Una duda: al marcar la respuesta que ha servido, queda resuelta.
if ($('.duda')) {
  const bs = $$('.duda li button'), e = $('.marca-ayuda'), pide = e.textContent;
  bs.forEach(b => b.onclick = () => { const si = b.getAttribute('aria-pressed') !== 'true'; bs.forEach(x => x.setAttribute('aria-pressed', x === b && si)); e.textContent = si ? e.dataset.dice : pide; });
}

// Lo que te da: apuntarse a un plan y elegir cuánto se queda algo.
$$('.voy').forEach(b => b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'));
$$('.dura').forEach(d => { const bs = $$('button', d), v = $('.resto', d), pon = b => { bs.forEach(x => x.setAttribute('aria-pressed', x === b)); v.className = 'resto n' + b.dataset.n; }; bs.forEach(b => b.onclick = () => pon(b)); });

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
  let en = -1; const marca = () => { let n = -1; partes.forEach((p, i) => { if (p.getBoundingClientRect().top < innerHeight * .4) n = i; }); saltos.forEach((a, i) => i === n ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    // En el móvil la fila no cabe entera: se trae a la vista la pestaña en la que se está.
    if (n !== en) { en = n; const c = saltos[0].parentNode, a = saltos[Math.max(0, n)].getBoundingClientRect(), r = c.getBoundingClientRect(); if (c.scrollWidth > c.clientWidth) c.scrollBy({left: a.left + a.width / 2 - r.left - r.width / 2, behavior: quieto ? 'auto' : 'smooth'}); } };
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
  const grupos = ['.puerta', '.da h2,.escena', '.decides h2:not(.oculto),.banda>p:first-child,.banda button', '.cuenta>*,.cuenta li', '.intro,.grados li', '.orden h2,.orden li,.fin', '.ficha,.redonda', '.dudas h2', '.estado>*', '.siguiente>*', '.prueba .dice>*,.caja', '.mano .dice>*,.papel', '.sabe .dice>*,.duda', 'footer>h2,footer>p,.letras span', '.baraja'];
  const o = new IntersectionObserver(v => v.filter(x => x.isIntersecting).forEach((x, i) => { x.target.style.setProperty('--d', Math.min(i, 6) * .07 + 's'); x.target.classList.add('ya'); o.unobserve(x.target); setTimeout(() => x.target.classList.remove('entra', 'ya'), 1500); }), {rootMargin: '0px'});
  for (const g of grupos) $$(g).forEach(e => { if (e.getBoundingClientRect().top > innerHeight) { e.classList.add('entra'); o.observe(e); } });

  // Cosas que cuentan algo una sola vez, cuando se ven enteras.
  const u = new IntersectionObserver(v => v.filter(x => x.isIntersecting).forEach(x => { u.unobserve(x.target); x.target.classList.add('visto'); if (x.target.matches('.baraja')) ordena(x.target); }), {threshold: .6});
  $$('.tachado,.duerme,.letras span,.baraja,.acaba,.abanico,.halla').forEach(e => u.observe(e));

  // Cuatro publicaciones desordenadas se colocan por hora.
  const caja = $('.baraja'), piezas = caja ? [...caja.children] : [];
  const salto = i => piezas[[2, 0, 3, 1][i]].offsetLeft - piezas[i].offsetLeft;
  piezas.forEach((d, i) => d.style.transform = `translateX(${salto(i)}px)`);
  const ordena = () => piezas.forEach((d, i) => { const de = d.style.transform; d.style.transform = ''; d.animate([{transform: de}, {transform: 'none'}], {duration: 1100, delay: 450 + i * 80, easing: 'cubic-bezier(.77,0,.175,1)', fill: 'backwards'}); });
}
