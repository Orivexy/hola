'use strict';
// El español es la base: cada frase es su propia clave y, si falta en un idioma, se queda en español.
const IDIOMAS = {es: 'Español', ca: 'Català', gl: 'Galego', eu: 'Euskara', en: 'English', fr: 'Français', de: 'Deutsch', it: 'Italiano', pt: 'Português', ru: 'Русский', ar: 'العربية', hi: 'हिन्दी', zh: '简体中文', ja: '日本語'};
const IDIOMA = (() => {
  let g; try { g = localStorage.getItem('idioma'); } catch {}
  // La web manda su idioma en ?l=; si ya se eligió uno en la app, vale ese.
  return [g, new URLSearchParams(location.search).get('l'), ...(navigator.languages || [])].map(x => (x || '').toLowerCase().split('-')[0]).find(x => Object.hasOwn(IDIOMAS, x)) || 'es';
})();
const guardarIdioma = k => { try { localStorage.setItem('idioma', k); } catch {} };
let TEXTOS = {}, PATRONES;
const _ = (t, ...v) => (Object.hasOwn(TEXTOS, t) ? TEXTOS[t] : t).replace(/\{(\d)\}/g, (h, i) => v[i] ?? h);
// Igual, pero con elementos en los huecos.
const _n = (t, ...v) => _(t).split(/(\{\d\})/).filter(Boolean).map(x => /^\{\d\}$/.test(x) ? v[x[1]] : x);
// Lo que contesta el servidor llega en español y, a veces, con un dato en medio.
function _s(t) {
  if (typeof t !== 'string' || IDIOMA === 'es') return t;
  if (Object.hasOwn(TEXTOS, t)) return TEXTOS[t];
  PATRONES ||= Object.keys(TEXTOS).filter(k => /\{\d\}/.test(k)).sort((a, b) => b.length - a.length).map(k => [new RegExp('^' + k.split(/\{\d\}/).map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('([^]*?)') + '$'), k]);
  const queja = t.match(/^([^]*) (Si no estás de acuerdo, escribe a [^]*)$/); if (queja) return _s(queja[1]) + ' ' + _s(queja[2]);
  for (const [r, k] of PATRONES) { const m = r.exec(t); if (m && k.replace(/\{\d\}/g, '').trim().length > 14) return _(k, ...m.slice(1).map(_s)); }
  return t;
}
const legal = n => '/' + n + (IDIOMA === 'es' || IDIOMA === 'ca' || IDIOMA === 'gl' || IDIOMA === 'eu' ? '' : '.en');
function traducir(raiz) {
  const w = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT); for (let x; (x = w.nextNode());) { const t = x.data.trim(); if (t && Object.hasOwn(TEXTOS, t)) x.data = TEXTOS[t]; }
  for (const e of raiz.querySelectorAll('[aria-label],[title],[placeholder]')) for (const a of ['aria-label', 'title', 'placeholder']) if (e.hasAttribute(a)) e.setAttribute(a, _(e.getAttribute(a)));
  for (const e of raiz.querySelectorAll('a[href="/normas"],a[href="/privacidad"]')) e.setAttribute('href', legal(e.getAttribute('href').slice(1)));
}
document.documentElement.lang = IDIOMA; document.documentElement.dir = IDIOMA === 'ar' ? 'rtl' : 'ltr';
const cargar = (src, luego, falla = luego) => { const s = document.createElement('script'); s.src = src; s.onload = luego; s.onerror = falla; document.body.append(s); };
const empezar = () => { traducir(document.body); cargar('app.js?v=0ac2a518'); };
if (IDIOMA === 'es') empezar(); else cargar(`idiomas/${IDIOMA}.js?v=5339cc84`, empezar);
