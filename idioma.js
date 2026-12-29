'use strict';
// Solo en la portada: abre el idioma del móvil. Quien elige español a mano llega con ?es y se queda.
(() => {
  const hay = document.documentElement.dataset.lenguas.split(' '), suyos = (navigator.languages || []).map(x => x.toLowerCase().split('-')[0]);
  // Si no está el suyo, inglés.
  const l = suyos.find(x => x === 'es' || hay.includes(x)) || (suyos.length ? 'en' : 'es');
  if (l !== 'es' && location.search !== '?es') location.replace(l + '/' + location.hash);
})();
