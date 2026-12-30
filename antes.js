// Antes de pintar: con animaciones, salvo que la persona haya pedido menos movimiento.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('mueve');
// Si el navegador se salta el paso de una página a otra, no pasa nada.
for (const n of ['pageswap', 'pagereveal']) addEventListener(n, e => { const v = e.viewTransition; if (v) { v.ready.catch(() => {}); v.finished.catch(() => {}); v.updateCallbackDone?.catch(() => {}); } });
