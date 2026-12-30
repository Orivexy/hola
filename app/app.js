'use strict';
// Hace de servidor dentro del navegador: contesta a la app y lo guarda todo en este aparato. No envía nada fuera.
const motor = (() => {
class Fallo extends Error { constructor(codigo, m) { super(m); this.codigo = codigo; } }
const llana = t => ' ' + t.toLowerCase().normalize('NFD').replace(/(?<!n)\u0303|[\u0300-\u0302\u0304-\u036f\ufe0f]/g, '').normalize('NFC').replace(/\p{Regional_Indicator}{2}|\p{Extended_Pictographic}/gu, ' $& ').replace(/[^\p{L}\p{N}\p{Extended_Pictographic}\p{Regional_Indicator}]+/gu, ' ').trim().replace(/ +/g, ' ') + ' ';
const VACIAS = new Set('para como este esta esto estos estas pero porque cuando donde desde hasta sobre entre todo toda todos todas algo alguien nada nadie quien aqui alli ahora luego mañana anoche despues antes siempre nunca tambien solo cada otra otro otros otras mucho mucha muchos muchas poco menos bien vale tiene tengo tener hace hacer hecho sido estoy estan estar eres somos seria fuera dentro mismo misma cual cuanto manana ayer aunque mientras vamos quiero puede puedo unos unas nuestro vuestro with that this from have what when where your they there their about would could should just like been were will some more than then them into over after before only very also because which while amb pero quan tots totes aixo aquest aquesta sempre mes tambe perque quando onde muito tudo isso esse essa voce mais ainda dans avec pour mais tout tous cette comme quand etre fait plus moins sans elle nous vous leur aussi nicht aber auch wenn dann eine einen einer noch schon nach oder sind wird haben mein dein sein alle alles mehr sehr hier dass sono della delle degli nella come quando tutto tutti anche perche questo questa molto sempre essere bere baina ere dute dira izan что это как для или когда если только есть было быть меня тебя очень уже где'.split(' '));
const CORTES = new Intl.Segmenter('und', {granularity: 'word'});
function palabrasDe(t) {
  const r = new Map();
  for (const s of CORTES.segment(t.replace(/https?:\/\/\S+|@[\w.]+/g, ' '))) {
    if (!s.isWordLike) continue; const w = llana(s.segment).trim();
    if (w.length >= (/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(w) ? 2 : 4) && !/^\d+$/.test(w) && !VACIAS.has(w) && !r.has(w)) r.set(w, s.segment);
  }
  return r;
}
function trazoValido(t) {
  const mal = () => new Fallo(400, 'Petición no válida.'); if (typeof t !== 'string' || !t || t.length > 9000) throw mal();
  const rayas = t.split('|'); if (rayas.length > 80) throw mal();
  for (const r of rayas) for (const p of r.split(' ')) { const m = /^(\d{1,3}),(\d{1,3})$/.exec(p); if (!m || m[1] > 320 || m[2] > 200) throw mal(); }
  return t;
}
function pagina(v) {
  let t = texto(v, 300); if (!t) return '';
  const mal = () => new Fallo(400, 'Esa página no parece una dirección. Prueba con algo como tupagina.com.'); if (t[0] === '@') throw mal();
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(t)) t = 'https://' + t;
  const u = URL.parse(t);
  if (!u || !['https:', 'http:'].includes(u.protocol) || u.username || u.password || !/\.(xn--[a-z0-9-]+|[a-z]{2,})$/.test(u.hostname)) throw mal();
  if (u.href.length > 300) throw new Fallo(400, 'La dirección de tu página es demasiado larga.');
  return u.href;
}
const NOMBRE = /^[a-z0-9_.]{2,19}[a-z0-9_]$/i;
const curva = (cx, cy, rx, ry, a, b, n = 14) => Array.from({length: n + 1}, (_, i) => { const t = (a + (b - a) * i / n) * Math.PI / 180; return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)]; });
const PALABRA = [[[48, 44], [46, 90], [45, 142]], [[46, 116], ...curva(66, 118, 20, 26, 190, 360), [87, 142]], curva(122, 120, 22, 23, -70, 300, 20), [[165, 46], [163, 100], [167, 142]], [...curva(204, 120, 22, 23, -40, -330, 20), [226, 98], [226, 130], [232, 143]]];
const mano = (rayas, k, gx = 0) => rayas.map((r, i) => r.map(([x, y], j) => [x + gx * (y - 100) / 100 + k * Math.sin(i * 2.3 + j * .9), y + k * Math.cos(i * 1.7 + j)].map((v, m) => Math.round(Math.max(4, Math.min(m ? 196 : 316, v)))).join()).join(' ')).join('|');
const MANO = mano(PALABRA, 2.5, -14);
const revisar = (() => {
const claro = t => new TextDecoder().decode(Uint8Array.from(atob(t), c => c.charCodeAt(0)));
// Lo que no se puede escribir en Hola: palabrotas, insultos, amenazas, odio y venta de drogas o armas.
// Mira palabras enteras en los 14 idiomas, sea cual sea el de la app. Ante la duda deja pasar: para lo demás están los avisos.
const MALAS = claro('CnB1dFthb11zP3xwdXRhZGFzP3xwdXRvbig/OmVzfGFzPyk/fHB1dGVyW29hXXM/fGhpaltvYV1zPyg/OmRlKT9wdXRhcz98aGlqdWVwdXRhcz98am9wdXRhcz98bWllcmRhcz98bWllcmRvc1tvYV1zP3xqb2Rlcnxqb2RldGV8am9kZW9zfGpvZGlkW29hXXM/fGpvZGFzfGpvZGFufGpvZGV8am9kaWVuZG98Y2/DsW9zP3xjYWJyb24oPzplc3xhcz98YXpvcz8pP3xnaWxpcG9sbCg/OmFzP3xlc3xleil8cG9sbGFzP3xwb2xsb258Y29qb24oPzplc3x1ZG9zP3x1ZGEpP3xtYXJpY28oPzpufG5lc3xuYXxuYXN8bmF6b3xuYWRhcz8pfG1hcmljYXM/fGZvbGxhcig/OnRlfG1lfHNlfGxhfGxvKT98Zm9sbGFkW2FvXXI/cz98Zm9sbGFuZG98cGVuZGVqW29hXXM/fGN1bGVyW29hXXM/fGNoaW5nKD86YXxhcnxhZFthb11zP3xhdGV8dWVuKXxtYW1haHVldm9zP3xtYW1hZ3VldltvYV1zP3xtYWxwYXJpZFtvYV1zP3xtYWxwYXJpdHM/fGd1YXJyYXM/fHN1Ym5vcm1hbCg/OmVzKT98bW9uZ29sKD86b3xvc3xpdG9zPyl8bmVncmF0YXM/fHN1ZGFjYXM/fGJvbGxlcmFzP3x0cmF2ZWxvcz98bGFtZWN1bG9zfGNodXBhcG9sbGFzfGNvbWVtaWVyZGFzP3xtYW1vbig/OmVzfGFzP3xhem8pP3x2ZXJnYXM/fGltYmVjaWwoPzplcyk/fHRvbnRvcG9sbGFzfHBlbG90dWRbb2Fdcz98Y29uY2h1ZFtvYV1zPwp8Y29sbG9uc3xjb255fGNhcmFsbG98Y29uYXxrYWJyb2koPzphayk/fHB1dGFrdW1lYT9rPwp8KD86bW90aGVyPyk/ZnVja1thLXpdKnxmY2t8c2hpdCg/OnN8dHl8aGVhZHM/fGhvbGVzPyk/fGJ1bGxzaGl0fGJpdGNoKD86ZXN8eSk/fGN1bnRzP3woPzphc3N8YXJzZSlob2xlcz98d2hvcmVzP3xzbHV0cz98c2x1dHR5fGJhc3RhcmQoPzpzfFtvYWVpXXM/KT98d2Fua2Vycz98dHdhdHM/fGRpY2toZWFkcz98Y29ja3N1Y2tlcnM/fHB1c3MoPzp5fGllcyl8Y3Vtc2hvdHM/fGJsb3dqb2JzP3xmYWdnb3RzP3xuaWdnKD86ZXJ8YSlzP3xyZXRhcmRlZHxqaXp6fHN0ZnV8Z3Rmbwp8bWVyZCg/OmF8YXN8ZXxlc3xpcXVlKXxwdXRhaW5zP3xwdXRlcz98c2Fsb3Blcz98c2FsYXVkcz98Y29ubmFyZCg/OnN8ZXM/KT98Y29ubmFzc2VzP3xlbmN1bFthLXpdK3xiYXRhcmRzP3xjb3VpbGxlcz98bmlxdWVyP3xib3Vnbm91bGVzP3xnb3VpbmVzP3x0YWZpb2xlcz98ZmRwfG50bXxicmFubGV1cnM/fHBvdWZpYXNzZXM/fHBldGFzc2VzPwp8c2NoZWlzc1thLXpdKnxhcnNjaCg/OmxvY2h8bG9jaGVyKT98Zmljayg/OmVufGVyfHR8ZGljaCk/fGdlZmlja3R8dmVyZmlja3RbYS16XSp8Zm90emVuP3xodXJlbj98aHVyZW5zb2huZT98d2ljaHNlcnM/fHdpY2hzZW58c2NobGFtcGVuP3xtaXNzZ2VidXJ0KD86ZW4pP3xzcGFzdGk/cz98c2Nod3VjaHRlbG4/fGthbmFrZW4/fG5lZ2VyfG51dHRlbj98bWlzdHN0dWNrfHZlcnBpc3NbYS16XSoKfGNhenpbb2ldfGNhenphdFthZV18aW5jYXp6YXRbb2FpZV18KD86dmFmKT9mYW5jdWxvfHN0cm9ueltvYWllXXxzdHJvbnphdFthZV18cHV0dGFuW2FlXXxwdXR0YW5hdFthZV18Y29nbGlvbltlaV18bWluY2hpYXxmcm9jaVtvXT98cmljY2hpb25bZWldfGluY3VsYXRbb2FpZV18aW5jdWxhcmV8cm9tcGljb2dsaW9uaXxwb21waW5bb2ldfGltYmVjaWxsW2VpXQp8Y2FyYWxob3M/fGZvZGEoPzpzZXxvfHMpP3xmb2Rlcnxmb2RpZFtvYV1zP3xmb2RlbmRvfGJ1Y2V0YXM/fGN1emFvfHZpYWRvcz98dmFkaWFzP3xwaXJvY2FzP3xwdW5oZXRhcz98cHFwCnwoPzrQv9C+fNC90LB80L580LTQvnzQvdC4fNC30LApP9GF0YNb0LjQtdGP0Y5dW9CwLdGPXSp8W9CwLdGPXSrQv9C40LfQtFvQsC3Rj10qfNC10LEoPzrQsNGC0Yx80LDQvVvQsC3Rj10qfNCw0Ltb0LAt0Y9dKnzRg9GCfNC10YJ80YN80LvQsNC9W9CwLdGPXSp80L3Rg9GCW9CwLdGPXSopfCg/OtC30LB80L3QsHzQstGLfNGDfNC+0YLRinzRgdGKfNC/0L7QtNGKfNC00L7Qu9Cx0L4p0LXQsVvQsC3Rj10qfNCx0LvRj3zQsdC70Y/RgtGMfNCx0LvRj9C0W9CwLdGPXSp80YHRg9C6W9Cw0LhdfNC80YPQtNCwW9C60YddW9CwLdGPXSp80LPQsNC90LTQvtC9W9CwLdGPXSp80L/QuNC0W9C+0LBd0YBb0LAt0Y9dKnzQv9C10LTQuNC60Lg/fNGI0LvRjtGFW9CwLdGPXSp80LPQvtCy0L1b0LAt0Y9dKnzQtNC10YDRjNC8W9CwLdGPXSp80LfQsNC70YPQv1vQsC3Rj10qCnwoPzrZiHzZgSk/KD862KfZhCk/KD862LTYsdmF2YjYt9mHP3zYtNix2KfZhdmK2Ld82YLYrdio2Yd82YLYrdin2Kh82LnYp9mH2LHZh3zZhdi52LHYtXzZhdmG2YrZiNmDfNmF2KrZhtin2YN82YPYs9mF2YN82YPYs9iu2KrZg3zZg9izfNi32YrYsnzYt9mK2LLZinzYstio2Yp82YrZhtmK2YN82KfZhtmK2YMpCnzgpK7gpL7gpKbgpLDgpJrgpYvgpKZ84KSs4KS54KSo4KSa4KWL4KSmfOCkreClh+CkqOCkmuCli+CkpnzgpJrgpYLgpKTgpL/gpK/gpL584KSa4KWC4KSk4KS/4KSv4KWHfOCkmuClgeCkpOCkv+Ckr+CkvnzgpK3gpYvgpLjgpKHgpLzgpYB84KSt4KWL4KS44KSh4KS84KWA4KSV4KWHfOCksOCkguCkoeClgHzgpJfgpL7gpILgpKHgpYJ84KSX4KS+4KSC4KShfOCksuCljOCkoeCkvOCkvnzgpLLgpILgpKF84KS54KSw4KS+4KSu4KWAfOCkueCksOCkvuCkruCknOCkvOCkvuCkpuCkvnzgpLngpLDgpL7gpK7gpJzgpL7gpKbgpL584KSV4KWB4KSk4KS/4KSv4KS+fG1hZGFyY2hvZHxiW2VoXStlP25jaG9kfGNodXRpeVthZV18Ymhvc2Rpa2U/fGdhbmR1Cnxwb3JufHBvcm5vcz98cG9ybmh1Ynx4dmlkZW9zfHhueHh8eGhhbXN0ZXJ8cmVkdHViZXx5b3Vwb3JufG9ubHlmYW5zfGhlbnRhaQ==');
const FRASES = claro('Cig/OmVyZXN8c29pcykgKD86dW4gfHVuYSB8dW5vcyB8dW5hcyApPyg/OmlkaW90YXM/fHJldHJhc2FkW29hXXM/fHpvcnJhcz98cGVycmFzP3xjZXJkW29hXXM/fGJhc3VyYXxlc2NvcmlhfGNhcHVsbFtvYV1zP3xwYXlhc1tvYV1zP3xpbnV0aWwoPzplcyk/fGdlbnR1emF8YXNxdWVyb3Nbb2Fdcz8pfCg/OnBlZGF6b3xjYWNobykgZGUgKD86aWRpb3RhfGJhc3VyYXxlc2NvcmlhKXxtZSBjYWdvIGVuICg/OnR1fHR1c3x2dWVzdHJbb2Fdcz8pfGV0cyAoPzp1biB8dW5hICk/KD86aWRpb3RhfGludXRpbHxwb3JjfHRydWphfGZhc3RpZ29zW29hXT8pCnx5b3UgPyg/OmFyZXxyZSkgKD86YSB8YW4gfHN1Y2ggYSB8c3VjaCBhbiB8c28gKT8oPzppZGlvdHM/fG1vcm9ucz98cmV0YXJkcz98cGlncz98dHJhc2h8Z2FyYmFnZXxsb3NlcnM/fHBhdGhldGljfGRpc2d1c3Rpbmd8c3R1cGlkfHVnbHkpCnwoPzp0IGVzfHR1IGVzfHZvdXMgZXRlcykgKD86dW4gfHVuZSApPyg/OmlkaW90ZT98Y3JldGlufGRlYmlsZXxkZWNoZXR8bW9jaGUpfHRhIGd1ZXVsZXxuaXF1ZSB0YXxkdSBiaXN0ICg/OmVpbiB8ZWluZSB8c28gKT8oPzppZGlvdHxkZXBwfG9wZmVyfGFic2NoYXVtfGhhc3NsaWNofGR1bW0pfGhhbHQgZGllIGZyZXNzZQp8c2VpICg/OnVuIHx1bmEgfHVubyApPyg/OmlkaW90YXxjcmV0aW5bb2FdfHNjZW1bb2FdfHNjaGlmb3Nbb2FdfHRyb2lhfHBvcmNvKXwoPzp2b2NlIGV8dmMgZXx0dSBlcykgKD86dW0gfHVtYSApPyg/OmlkaW90YXxidXJyW29hXXxsaXhvfG5vamVudFtvYV18cmV0YXJkYWRbb2FdKQp8aGVpbCBoaXRsZXJ8c2llZyBoZWlsfHZpdmEgaGl0bGVyfGFycmliYSBoaXRsZXJ8d2hpdGUgcG93ZXJ8Z2FzIHRoZSBqZXdzfG11ZXJ0ZSBhICg/Omxvc3xsYXMpICg/Omp1ZGlbb2Fdc3xtb3Jbb2Fdc3xnYXlzfG5lZ3Jbb2Fdc3xnaXRhbltvYV1zfG11c3VsbWFuKD86ZXN8YXMpfGlubWlncmFudGVzKXwoPzptYWxkaXRvc3xmdWVyYSkgKD86bW9yb3N8bmVncm9zfGdpdGFub3N8anVkaW9zKQp82YrYpyDYp9io2YYg2KfZhNmD2YTYqHzZitinINin2KjZhiDYp9mE2YPZhNin2Kg=');
const AMENAZAS = claro('Cig/OnRlfG9zKSAoPzp2b3l8dmFtb3N8dmFuKSBhICg/Om1hdGFyfHZpb2xhcnxyYWphcnxkZWdvbGxhcnxhcHXDsWFsYXJ8cGFydGlyIGxhIGNhcmF8cGVnYXIgdW4gdGlybyl8KD86dm95fHZhbW9zKSBhICg/Om1hdGFyfHZpb2xhcnxyYWphcnxkZWdvbGxhcnxhcHXDsWFsYXIpKD86dGV8b3MpfG1hdGF0ZXxtYXRhb3N8c3VpY2lkYXRlfGFob3JjYXRlfG11ZXJldGUoPyEgZGUgKD86ZW52aWRpYXxyaXNhfGFtb3IpKXxwZWdhdGUgdW4gdGlyb3xvamFsYSB0ZSAoPzptdWVyYXN8bWF0ZW58dmlvbGVuKQp8KD86ZXR8dXMpICg/Om1hdGFyZXx2aW9sYXJlfHJhamFyZSl8c3VpY2lkYSB0fHZvdXRlIG1hdGFyfG1hdGFyZWl0ZXxoaWxrbyB6YWl0dXR8enVyZSBidXJ1YSBoaWwKfCg/OmkgbGx8aSB3aWxsfGkgbSBnb2luZyB0b3xpbSBnb2luZyB0b3xpIG0gZ29ubmF8aW0gZ29ubmF8d2UgbGx8d2Ugd2lsbCkgKD86a2lsbHxyYXBlfG11cmRlcnxzdGFiKSAoPzp5b3V8dXx5b3VyKXxraWxsICg/OnlvdXJzZWxmfHVyc2VsZil8a3lzfGdvIGhhbmcgeW91cnNlbGZ8KD86aSApP2hvcGUgeW91IGRpZQp8KD86amUgdmFpc3xvbiB2YXxqIHZhaXMpICg/OnRlfHZvdXMpICg/OnR1ZXJ8dmlvbGVyfGVnb3JnZXJ8Y3JldmVyfGJ1dGVyKXxzdWljaWRlIHRvaXx2YSAoPzpjcmV2ZXJ8bW91cmlyKXxwZW5kcyB0b2l8dHVlIHRvaQp8aWNoICg/OmJyaW5nZT98d2VyZGUpIGRpY2ggKD86dW18dW1icmluZ2VufHRvdGVufGFic3RlY2hlbnx2ZXJnZXdhbHRpZ2VuKXxicmluZyBkaWNoIHVtfGVyaGFuZyBkaWNoCnwoPzp0aXx2aSkgKD86YW1tYXp6b3x1Y2NpZG98c3R1cHJvfHNnb3p6byl8YW1tYXp6YXRpfHVjY2lkaXRpfHN1aWNpZGF0aXx2b3UgdGUgKD86bWF0YXJ8ZXN0dXByYXJ8dmlvbGFyfGVzZmFxdWVhcil8dm91ICg/Om1hdGFyfGVzdHVwcmFyKSB2b2NlfHZhaSBzZSBtYXRhcgp8KD860YPQsdGM0Y580LfQsNGA0LXQttGDfNC40LfQvdCw0YHQuNC70YPRjnzQv9GA0LjRgNC10LbRgykgKD860YLQtdCx0Y980LLQsNGBfNGC0Y8pfCg/OtGC0LXQsdGPfNCy0LDRgSkgKD860YPQsdGM0Y580LfQsNGA0LXQttGDfNC40LfQvdCw0YHQuNC70YPRjil80YPQsdC10LjRgdGPfNGD0LHQtdC4INGB0LXQsdGPfNGB0LTQvtGF0L3QuHzRgdC00L7RhdC90LjRgtC1fNC/0L7QstC10YHRjNGB0Y8KfCg/Otiz2Kd82LHYp9itINinfNmHfNioKdmC2KrZhNmDfNiz2KfYutiq2LXYqNmDfNin2YLYqtmEINmG2YHYs9mDfOCkpOClgeCkneClhyDgpK7gpL7gpLAgKD864KSh4KS+4KSy4KWC4KSC4KSX4KS+fOCkpuClguCkguCkl+Ckvil84KSc4KS+4KSoIOCkuOClhyDgpK7gpL7gpLAgKD864KSh4KS+4KSy4KWC4KSC4KSX4KS+fOCkpuClguCkguCkl+Ckvil84KSu4KSwIOCknOCkvg==');
const VENTAS = claro('Cig/OnZlbmRvfHZlbmRlbW9zfHNlIHZlbmRlfGNvbXByb3x2ZW5jfHZlbmRzfHZlcmthdWZlfHNlbGxpbmd8aSBzZWxsfHdlIHNlbGx80L/RgNC+0LTQsNC8fNC60YPQv9C70Y4pICg/OlxTKyApezAsM30/KD86Y29jYWluYXxjb2Nhw69uYXxtYXJpaHVhbmF8bWFyaWp1YW5hfGhhY2hpc3xtZG1hfGV4dGFzaXN8aGVyb2luYXxlcm9pbmF8bWV0YW5mZXRhbWluYXxrZXRhbWluYXxtYWNvbmhhfGFybWFzfGFybWl8Y29jYWluZXxoZXJvaW5lP3xiZXVofGNhbm5hYmlzfGFybWVzfGtva2Fpbnx3YWZmZW58d2VlZHxtZXRofGtldGFtaW5lfGVjc3Rhc3l8Z3Vuc3zQutC+0LrQsNC40L180LPQtdGA0L7QuNC9fNC80LXRhNC10LTRgNC+0L180LPQsNGI0LjRiHzQvNCw0YDQuNGF0YPQsNC90YN80L7RgNGD0LbQuNC1KQ==');
// Chino y japonés no separan las palabras: se busca dentro.
const JUNTAS = claro('5YK76YC8fOWCu+WxhHzmk43kvaAoPzrlpoh85aq9fOWkp+eItyl86I2J5rOl6amsfOiCj3woPzrku5Z85L2gKSg/OuWmiHzlqr0pKD8655qEfOmAvCl85amK5a2QfOi0seS6unzos6Tkurp86bih5be0fOmbnuW3tHzni5flqJjlhbt8546L5YWr6JuLfOa3t+ibi3zjgY/jgZ3ph47pg45844Kv44K96YeO6YOOfOOCr+OCveOBjHzns57ph47pg45844GN44Gh44GM44GEfOOCreODgeOCrOOCpHzjgb7jgpPjgZN844Oe44Oz44KzfCg/PCHjg5Ep44OB44Oz44KzfOODgeODs+ODnXzjgaHjgpPjgb1844OV44Kh44OD44KvKD8h44K5KXzjg6Tjg6rjg57jg7N844KE44KK44G+44KTfOWjsuWls3zmt6vlo7I=');
const JUNTAS_AMENAZA = claro('KD865p2A5LqGfOauuuS6hnzmnYDmrbt85q665q27fOW8hOatu3znoI3mrbt85by65aW4fOW8t+WnpinkvaB8KD88Iei/h3zpgY4p5Y675q27KD865ZCnfOWVinxbIe+8geOAgl18JCl86Ieq5p2A5ZCnfOauuuOBmeOBnnzmrrrjgZfjgabjgoTjgot844G244Gj5q66fOatu+OBrSg/PSR8WyHvvIHjgILjgojjgoTjg7xcc10pfOOBj+OBn+OBsOOCjHzoh6rmrrrjgZfjgo1854qv44GZ44Ge');
// En un nombre las palabras van pegadas: aquí solo las que no aparecen dentro de otras.
const EN_NOMBRES = claro('Z2lsaXBvbGx8aGlqb18/ZGVfP3B1dHxoaWpvcHV0fG1hcmljb258bWllcmRhfGNodXBhcG9sbHxmdWNrfG5pZ2dlcnxmYWdnb3R8cG9ybmh1YnxoaXRsZXJ8Y2Ficm9uKD8hY2hvKQ==');

const una = t => new RegExp('^(?:' + t.replace(/\n/g, '') + ')$', 'u'), suelta = t => new RegExp('(?<= )(?:' + t.replace(/\n/g, '') + ')(?= )', 'u');
const MALA = una(MALAS), FRASE = suelta(FRASES), AMENAZA = suelta(AMENAZAS), VENTA = suelta(VENTAS), JUNTA = new RegExp(JUNTAS, 'u'), JUNTA_AMENAZA = new RegExp(JUNTAS_AMENAZA, 'u'), EN_NOMBRE = new RegExp(EN_NOMBRES, 'u');
const CIFRAS = {0: 'o', 1: 'i', 3: 'e', 4: 'a', 5: 's', 7: 't', '@': 'a', $: 's', '!': 'i'}, GEMELAS = {а: 'a', е: 'e', о: 'o', р: 'p', с: 'c', у: 'y', х: 'x', і: 'i'};
// Sin acentos ni adornos, con las cifras y los signos que se usan para disimular puestos como letras.
function plana(p) {
  p = p.normalize('NFKC').toLowerCase().normalize('NFD').replace(/(?<!n)\u0303|[\u0300-\u0302\u0304-\u036f\u064b-\u0655\u0670\u0640]/g, '').normalize('NFC').replace(/ß/g, 'ss').replace(/ة/g, 'ه').replace(/^[@$!*]+(?=[@!*])|[@!*]+$/g, '');
  if (/\p{L}/u.test(p)) p = p.replace(/[013457@$!]/g, c => CIFRAS[c]);
  return /[a-z]/.test(p) ? p.replace(/[аеорсухі]/g, c => GEMELAS[c]) : p;
}
const TAPA = [...'aeiouyctkhrns'];
function mala(p) {
  if (!p) return false;
  if (p.includes('*')) return p.length > 3 && p.split('*').length < 4 && TAPA.some(l => mala(p.replace('*', l)));
  return MALA.test(p) || (/(.)\1\1/u.test(p) && [1, 2].some(n => MALA.test(p.replace(/(.)\1\1+/gu, (_, c) => c.repeat(n)))));
}
// Devuelve qué falla, o null: {tipo: 'palabra', palabra} | {tipo: 'amenaza'} | {tipo: 'venta'}.
function revisar(texto) {
  const t = texto.replace(/[\u200b-\u200f\u2060\ufeff\u00ad]/g, ''), trozos = t.match(/[\p{L}\p{M}\p{N}@$!*]+/gu) || [], planas = trozos.map(plana), seguido = ' ' + planas.filter(Boolean).join(' ') + ' ';
  if (AMENAZA.test(seguido) || JUNTA_AMENAZA.test(t)) return {tipo: 'amenaza'};
  if (VENTA.test(seguido)) return {tipo: 'venta'};
  const i = planas.findIndex(mala); if (i >= 0) return {tipo: 'palabra', palabra: trozos[i].replace(/^@|[!*]+$/g, '')};
  const m = JUNTA.exec(t) || FRASE.exec(seguido); if (m) return {tipo: 'palabra', palabra: m[0].trim()};
  // Letra a letra: «m i e r d a», «m.i.e.r.d.a».
  for (const [letras] of seguido.matchAll(/(?<= )(?:\p{L} ){4,}/gu)) { const j = letras.replace(/ /g, ''); if (mala(j)) return {tipo: 'palabra', palabra: j}; }
  return null;
}
const nombreMalo = n => { const p = plana(n.replace(/[._]/g, ' ').trim()); return p.split(' ').some(mala) || EN_NOMBRE.test(p.replace(/ /g, '')); };
return revisar;
})();

const G = {
  vera: ['Jardinera', 'cara-planta.jpg', 3], nico_r: ['Mecánico de bicis', 'cara-zapatos.jpg', 3], abril: ['', 'cara-naranja.jpg', 0], teo: ['', null, 0],
  'marta.g': ['', null, 0], bruno: ['Paseador de perros', 'cara-labrador.jpg', 3], lola_vv: ['', 'cara-jilguero.jpg', 0]
};
// [quién, minutos, texto, archivo, comentarios, lo demás]
const SUBIDO = [
  ['bruno', 2900, 'Los cuatro de los martes. El de la derecha no se fía de ti.', 'perros.jpg', [['abril', 'Yo tampoco me fío de él.']]],
  ['vera', 1500, 'Tres años sin una flor y esta semana le han salido once.', 'cactus.jpg', [['lola_vv', '¿Qué le has hecho?'], ['vera', 'Olvidarme de él.']]],
  ['nico_r', 1300, 'La amarilla es mía. La otra también.', 'bicis.jpg', []],
  ['lola_vv', 720, 'Cuarenta minutos quieta para esto. Lo repetiría mañana.', 'pajaro.jpg', []],
  ['teo', 540, 'He ordenado la mesa para estudiar. Ya no me queda tiempo para estudiar.', 'escritorio.jpg', []],
  ['marta.g', 300, 'Consejo de esta noche: si la peli dura más de dos horas, haz el doble.', 'palomitas.jpg', []],
  ['nico_r', 190, 'Anoche no se oía nada y dio igual.', 'focos.mp4', []],
  ['bruno', 95, 'Se llama Pipa, tiene diez semanas y ese juguete ya no existe.', 'cachorro.jpg', []],
  ['teo', 41, 'Hoy me ha saludado un señor por la calle. Le he dicho hola. No nos conocíamos. Muy bien los dos.', null, []],
  ['teo', 33, 'Me han regalado una bici con los frenos flojos. ¿La arreglo yo?', null, [['nico_r', 'Sí. Gira el tensor de la maneta media vuelta y prueba.'], ['bruno', 'Pásate el martes y lo miramos.']], {duda: 1, grupo: 1}],
  ['nico_r', 26, 'Vuelta en bici hasta el mirador', null, [], {plan: 1}],
  ['abril', 19, '¿Qué hago con el domingo?', null, [], {opciones: ['Sofá', 'Monte', 'Limpiar, qué remedio'], votos: [5, 3, 1], tono: 4}],
  ['bruno', 70, 'Un perro me ha traído un palo más grande que él. Respeto.', null, [], {dia: 4}],
  ['nico_r', 130, 'Si chirría, no está roto. Está pidiendo aceite.', null, [], {dia: 9}],
  ['teo', 200, 'He estudiado con el móvil dentro del horno. Apagado, mamá.', null, [['marta.g', '¿Y ha funcionado?']], {dia: 14}],
  ['marta.g', 260, 'Salgo del turno de noche. Buenos días a quien entra y buenas noches a mí.', null, [], {dia: 7}],
  ['abril', 12, 'Le compré una cama. Prefiere la ventana.', 'gato.jpg', []]
];
const DIA = 864e5, hoy = () => Math.floor(Date.now() / DIA), F = (codigo, m) => { throw Object.assign(Error(m), {codigo}); };
const MAL = 'Petición no válida.', NOESTA = 'Esta publicación ya no está.';
const texto = (v, max, falta) => {
  v = String(v ?? '').replace(/\r\n/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, '').replace(/\n{3,}/g, '\n\n').trim();
  if (falta && !v) F(400, falta); if ([...v].length > max) F(400, `Como máximo ${max} caracteres.`); return v;
};
const limpio = t => { const r = revisar(t); if (!r) return t; F(400, r.tipo === 'amenaza' ? 'Esto parece una amenaza o le desea daño a alguien. En Hola no se puede publicar.' : r.tipo === 'venta' ? 'En Hola no se pueden comprar ni vender drogas o armas.' : `No se puede publicar con «${r.palabra}». Quítalo y vuelve a probar.`); }, dicho = (v, max, falta) => limpio(texto(v, max, falta));
const linea = (v, n) => texto(v, n).replace(/\s+/g, ' ');

/* Lo guardado */
let base = null, st; const urls = new Map(), memoria = new Map();
const abre = () => new Promise(si => { try { const r = indexedDB.open('hola-prueba', 1); r.onupgradeneeded = () => r.result.createObjectStore('todo'); r.onsuccess = () => si(r.result); r.onerror = r.onblocked = () => si(null); } catch { si(null); } });
const hazlo = (modo, f) => new Promise((si, no) => { const t = base.transaction('todo', modo), r = f(t.objectStore('todo')); t.oncomplete = () => si(r?.result); t.onerror = t.onabort = () => no(t.error); });
const lee = k => base ? hazlo('readonly', s => s.get(k)) : Promise.resolve(memoria.get(k));
const pon = (k, v) => base ? hazlo('readwrite', s => s.put(v, k)) : Promise.resolve(void memoria.set(k, v));
const quita = k => { URL.revokeObjectURL(urls.get(k)); urls.delete(k); return base ? hazlo('readwrite', s => s.delete(k)) : Promise.resolve(void memoria.delete(k)); };
const medio = a => urls.get(a) || 'ej/' + a;
async function mete(b) { const k = 'm' + crypto.getRandomValues(new Uint32Array(3)).join(''); try { await pon(k, b); } catch { F(507, 'Ahora mismo no queda sitio para subir archivos.'); } urls.set(k, URL.createObjectURL(b)); return k; }
function nuevo() {
  const t = Date.now(), m = new Date(); m.setDate(m.getDate() + 1); m.setHours(11, 0, 0, 0);
  const s = {nombre: 'invitado', foto: null, frase: '', oficio: '', encontrar: false, busca: 0, enlace: '', calma: 0, n: 100, pubs: [], coms: [], grupos: [{id: 1, de: 'nico_r', ej: 1, nombre: 'Bicis del barrio', texto: 'Arreglar, prestar y salir a rodar sin prisa.', gente: 4}],
    dentro: [1], hola: {}, guardadas: {}, voy: [], vistas: [], menos: [], sigo: ['vera', 'abril', 'nico_r'], avisame: [], silencio: [], bloqueo: [], palabras: [], nov: [{id: 1, tipo: 'sigue', de: 'lola_vv', creada: t - 18e5, vista: 0}]};
  for (const [de, min, x, archivo, coms, mas = {}] of SUBIDO) {
    const id = s.n++, creada = t - min * 6e4, cita = mas.plan ? +m : null;
    s.pubs.push({id, de, ej: 1, tipo: !archivo ? 'texto' : archivo.endsWith('.mp4') ? 'video' : 'foto', texto: x, archivo, otras: [], desc: [''], creada, editada: 0, caduca: cita && cita + DIA / 2, cita, duda: mas.duda || 0, grupo: mas.grupo || null, solo: 0, comentan: 0, tono: archivo ? null : mas.tono ?? 1, pregunta: null, dia: mas.dia ? 1 : null, sube: mas.dia || 0, min, opciones: mas.opciones || null, votos: mas.votos || null});
    coms.forEach(([q, c], i) => s.coms.push({id: s.n++, p: id, de: q, ej: 1, texto: c, creado: creada + (i + 1) * 3e5, para: null, a: null, sirve: 0}));
  }
  return s;
}
const listo = (async () => {
  base = await abre(); if (base) for (const k of await hazlo('readonly', s => s.getAllKeys())) if (k !== 'st') urls.set(k, URL.createObjectURL(await lee(k)));
})().catch(() => { base = null; });

/* Consultas. «de: 0» es quien usa la app. */
const dice = x => x.ej ? _(x.texto) : x.texto;
const gente = n => ({nombre: n, foto: G[n][1], frase: '', oficio: _(G[n][0])});
const quien = de => de ? gente(de) : {nombre: st.nombre, foto: st.foto, frase: st.frase, oficio: st.oficio};
const fuera = de => !!de && st.bloqueo.includes(de);
const yaEs = x => (x.creada ?? x.creado) <= Date.now();
const ve = p => !fuera(p.de) && (p.caduca === null || p.caduca > Date.now());
const comsDe = id => st.coms.filter(c => c.p === id && !fuera(c.de) && yaEs(c));
const grupoDe = id => st.grupos.find(g => g.id === Number(id));
const holasDe = p => (p.holas || []).filter(h => h.t <= Date.now() && !fuera(h.de));
// Los de ejemplo son siempre de hoy; los tuyos, del día en que los escribes.
const diaDe = p => p.dia == null ? null : p.ej ? hoy() : p.dia, miFlecha = p => st.flecha?.[p.id + ':' + diaDe(p)] ?? null;
const flechasDe = p => ({puntos: diaDe(p) === null ? null : Math.max(0, (p.sube || 0) + (miFlecha(p) || 0)), flecha: miFlecha(p)});
const delDia = p => { if (!p.de) F(400, 'Es tuya.'); if (diaDe(p) === null) F(400, MAL); if (diaDe(p) !== hoy()) F(409, 'Ese día ya ha acabado.'); return p; };
function fila(p) {
  const u = quien(p.de), mia = p.de ? 0 : 1, g = p.grupo ? grupoDe(p.grupo) : null, cs = comsDe(p.id);
  const v = st.voto?.[p.id] ?? null, n = p.votos && p.votos.map((x, i) => x + (v === i ? 1 : 0));
  return {dia: diaDe(p), ...flechasDe(p), opciones: p.opciones ? JSON.stringify(p.ej ? p.opciones.map(o => _(o)) : p.opciones) : null, voto: v, votos: p.opciones && (mia || v !== null) ? JSON.stringify({...n}) : null, fijada: st.fijada === p.id ? 1 : 0, id: p.id, duda: p.duda, resuelta: p.duda && cs.some(c => c.sirve) ? 1 : 0, grupo: g?.id ?? null, grupo_nombre: g ? nombreG(g) : null, llevo: g && !g.de ? 1 : 0, tipo: p.tipo, pregunta: p.pregunta, texto: dice(p), archivo: p.archivo, tono: p.tono, otras: JSON.stringify(p.otras), descripciones: JSON.stringify(p.desc),
    creada: p.ej && p.dia ? Date.now() - p.min * 6e4 : p.creada, editada: p.editada, caduca: p.caduca, cita: p.cita, voy: st.voy.includes(p.id) ? 1 : 0, van: mia && p.cita !== null ? 0 : null, solo: p.solo, puedo: 1, comentan: mia ? p.comentan : null, nombre: u.nombre, cara: u.foto, mia, holas: mia ? holasDe(p).length : null, saludada: p.id in st.hola ? 1 : 0, guardada: p.id in st.guardadas ? 1 : 0, comentarios: cs.length};
}
const nombreG = g => g.ej ? _(g.nombre) : g.nombre;
const filaG = g => ({id: g.id, nombre: nombreG(g), texto: dice(g), mio: g.de ? 0 : 1, dentro: st.dentro.includes(g.id) ? 1 : 0, echado: 0, gente: g.gente + (st.dentro.includes(g.id) ? 1 : 0)});
const tapada = t => { const l = llana(t); return st.palabras.some(w => l.includes(llana(w))); };
const todoDe = p => dice(p) + ' ' + (p.opciones || []).map(o => p.ej ? _(o) : o).join(' ');
const meSiguen = () => ['abril', 'lola_vv', 'vera'].filter(n => !fuera(n) && !st.noMeSigue?.includes(n));
const orden = () => [...st.pubs].sort((a, b) => b.id - a.id).filter(ve);
function lista({antes, de = 0, nuevas, persona, pregunta, grupo}) {
  const f = orden().filter(p => (!antes || p.id < antes) && (p.dia == null || persona !== undefined) && (pregunta === undefined || p.pregunta === pregunta) && (grupo === undefined || p.grupo === grupo) && (persona !== undefined ? p.de === persona
    : (grupo !== undefined || p.grupo === null || !p.de || st.dentro.includes(p.grupo)) && !st.silencio.includes(p.de) && !st.menos.includes(p.id) && (!p.de || !tapada(todoDe(p))) && (de === 3 ? !!p.de && st.sigo.includes(p.de) && meSiguen().includes(p.de) : !de || !p.de || st.sigo.includes(p.de) || (de === 2 && p.grupo !== null)) && (!nuevas || !st.vistas.includes(p.id))));
  return {publicaciones: f.slice(0, 10).map(fila), mas: f.length > 10, ...(nuevas && !f.length && {hay: lista({de}).publicaciones.length > 0})};
}
// El mismo orden que en la app: solo cuenta lo que haces tú, y cada publicación dice por qué sale.
function descubrir(quitar = [], cuantas = 10) {
  const hay = orden().filter(p => p.de && p.grupo === null && p.dia == null && !quitar.includes(p.id) && !st.sigo.includes(p.de) && !st.silencio.includes(p.de) && !st.vistas.includes(p.id) && !st.menos.includes(p.id) && !tapada(dice(p)));
  if (!hay.length || !cuantas) return {publicaciones: [], mas: hay.length > 0};
  const autor = new Map(), gusto = new Map(), suma = (m, k, n) => m.set(k, (m.get(k) || 0) + n), aprende = (p, n) => { suma(autor, p.de, n); for (const w of palabrasDe(dice(p)).keys()) suma(gusto, w, n); };
  for (const p of st.pubs) if (p.de) { const n = (p.id in st.hola) + 2 * st.coms.some(c => c.p === p.id && !c.de) + 2 * (p.id in st.guardadas) + 2 * st.voy.includes(p.id) - 3 * st.menos.includes(p.id); if (n) aprende(p, n); }
  const oficio = palabrasDe(st.oficio); for (const w of oficio.keys()) suma(gusto, w, 3);
  const suyas = hay.map(p => palabrasDe(dice(p))), sale = new Map(); for (const m of suyas) for (const w of m.keys()) suma(sale, w, 1);
  const tope = (n, m) => Math.sign(n) * m * (1 - Math.exp(-Math.abs(n) / m));
  const filas = hay.map((p, i) => {
    let tema = 0, mejor = 0, palabra = null; for (const [w, tal] of suyas[i]) { const n = (gusto.get(w) || 0) / (1 + Math.log2(sale.get(w))); tema += n; if (n > mejor) { mejor = n; palabra = [w, tal]; } }
    const a = tope(autor.get(p.de) || 0, 3), b = tope(tema, 4), c = mejor < 1.5 ? 0 : b;
    return {p, puntos: a + b + 3 * Math.exp(-(Date.now() - p.creada) / DIA / 3), porque: Math.max(a, c) < .4 ? {tipo: 'reciente'} : c > a ? {tipo: oficio.has(palabra[0]) ? 'oficio' : 'palabra', dato: palabra[1]} : {tipo: 'autor'}};
  }).sort((x, y) => y.puntos - x.puntos);
  return {publicaciones: filas.slice(0, cuantas).map(x => ({...fila(x.p), porque: x.porque})), mas: filas.length > cuantas};
}
const pub = id => st.pubs.find(p => p.id === Number(id) && ve(p)) || F(404, NOESTA);
const mia = id => { const p = pub(id); return p.de ? F(404, NOESTA) : p; };
const alguien = n => Object.keys(G).find(x => x === String(n).toLowerCase()) || F(404, 'Esa cuenta no existe.');
const novs = () => st.nov.filter(n => yaEs(n) && !fuera(n.de));
const sinVer = () => new Set(novs().filter(n => !n.vista).map(n => n.tipo === 'hola' ? 'h' + n.publicacion : n.id)).size;
const ficha = () => ({nombre: st.nombre, foto: st.foto, frase: st.frase, oficio: st.oficio, encontrar: st.encontrar, busca: st.busca, enlace: st.enlace, admin: false, codigo: true, doble: false, calma: st.calma, urgentes: 0, novedades: sinVer(), ...(!st.presentado && {primera: true})});
const saca = (l, x) => { const i = l.indexOf(x); if (i >= 0) l.splice(i, 1); }, anade = (l, x) => { if (!l.includes(x)) l.push(x); };
const borra = async p => { st.pubs.splice(st.pubs.indexOf(p), 1); st.coms = st.coms.filter(c => c.p !== p.id); st.nov = st.nov.filter(n => n.publicacion !== p.id); delete st.guardadas[p.id]; if (st.fijada === p.id) st.fijada = null; for (const a of [p.archivo, ...p.otras]) if (a && !p.ej) await quita(a); };
const datosG = (d, id) => { const nombre = linea(dicho(d.nombre, 40, 'Ponle un nombre al grupo.'), 40), t = dicho(d.texto, 200, 'Escribe de qué va el grupo.'); if (llana(nombre).trim().length < 3) F(400, 'El nombre necesita al menos 3 letras.'); if (st.grupos.some(g => g.id !== id && llana(nombreG(g)) === llana(nombre))) F(409, 'Ya hay un grupo con ese nombre.'); return {nombre, texto: t}; };
const grupoMio = id => { const g = grupoDe(id) || F(404, 'Ese grupo ya no está.'); return g.de ? F(403, 'Solo puede hacerlo quien lleva el grupo.') : g; };

const R = {
  'GET yo': () => { const f = ficha(); st.presentado = true; return f; },
  'PUT nombre': ({d}) => { const n = String(d.nombre || '').trim(); if (!NOMBRE.test(n)) F(400, 'El nombre lleva de 3 a 20 letras, números, puntos o guiones bajos, y no acaba en punto.'); if (n.toLowerCase() in G) F(409, 'Ese nombre ya está cogido.'); st.nombre = n; return {nombre: n}; },
  'PUT foto': async ({b}) => { const a = await mete(b); if (st.foto) await quita(st.foto); st.foto = a; return {foto: a}; },
  'DELETE foto': async () => { if (st.foto) await quita(st.foto); st.foto = null; },
  'PUT calma': ({d}) => ({calma: st.calma = d.calma ? 1 : 0}),
  'PUT frase': ({d}) => ({frase: st.frase = limpio(linea(d.frase, 100))}),
  'PUT ficha': ({d}) => { const f = {frase: limpio(linea(d.frase, 100)), oficio: limpio(linea(d.oficio, 60)), encontrar: d.encontrar === true, busca: Number(d.busca) || 0, enlace: pagina(d.enlace)}; Object.assign(st, f); return f; },
  'GET sugerencias': () => ({personas: Object.keys(G).filter(n => !fuera(n) && !st.sigo.includes(n) && !st.silencio.includes(n)).map(gente)}),
  'GET palabras': () => ({palabras: [...st.palabras].sort()}),
  'POST palabras': ({d}) => { const p = linea(texto(d.palabra, 40, 'Escribe una palabra.'), 40), l = llana(p); if (!l.trim()) F(400, 'Escribe una palabra.'); if (/^ [a-zñ0-9] $/.test(l)) F(400, 'Una sola letra taparía demasiado. Escribe algo más.'); if (st.palabras.some(x => llana(x) === l)) F(409, 'Ya está en la lista.'); st.palabras.push(p); return {palabra: p}; },
  'DELETE palabras': ({id}) => { st.palabras = st.palabras.filter(x => llana(x) !== llana(id)); },
  'PUT avisame': ({id}) => anade(st.avisame, alguien(id)), 'DELETE avisame': ({id}) => saca(st.avisame, alguien(id)),
  'GET inicio': ({q}) => {
    const antes = Number(q.get('antes')), de = q.get('de'), l = lista({antes, de: de === 'mios' ? 2 : de === 'seguidos' ? 1 : de === 'amigos' ? 3 : 0, nuevas: q.get('ver') === 'nuevas'});
    return {...l, ...(de === 'mios' && !l.mas && {otras: descubrir([], 0).mas, sinGente: !st.sigo.length && !st.dentro.length}), ...(!antes && {hoy: {dia: hoy(), hay: lista({pregunta: hoy()}).publicaciones.length > 0}})};
  },
  'GET descubre': ({q}) => descubrir((q.get('fuera') || '').split(',').map(Number)),
  'PUT menos': ({id}) => { const p = pub(id); if (!p.de) F(400, MAL); anade(st.menos, p.id); }, 'DELETE menos': () => { st.menos = []; },
  'GET dia': ({id, q}) => {
    const dia = id === 'hoy' ? hoy() : Number(id), desde = Number(q.get('desde')) || 0, de = d => orden().filter(p => diaDe(p) === d && !st.silencio.includes(p.de) && (!p.de || !tapada(dice(p)))), l = de(dia), pesa = p => (p.sube || 0) + (miFlecha(p) || 0) + Math.min((p.sube || 0) + (miFlecha(p) === 1), new Set(comsDe(p.id).filter(c => c.de !== p.de).map(c => c.de)).size) / 2; if (!(dia <= hoy())) F(404, 'No existe.');
    if (q.get('orden') === 'nuevos') l.sort((a, b) => (a.ej ? a.min : 0) - (b.ej ? b.min : 0)); else l.sort((a, b) => pesa(b) - pesa(a) || b.id - a.id);
    return {dia, hoy: dia === hoy(), mio: st.pubs.find(p => !p.de && p.dia === dia)?.id ?? null, ayer: de(dia - 1).length > 0, publicaciones: l.slice(desde, desde + 20).map(fila), mas: l.length > desde + 20};
  },
  'POST dia': ({d}) => { const t = dicho(d.texto, 280, 'Escribe algo.'), id = st.n++; if (st.pubs.some(p => !p.de && p.dia === hoy())) F(409, 'Hoy ya has dicho el tuyo. Mañana puedes decir otro.'); st.pubs.push({id, de: 0, tipo: 'texto', texto: t, archivo: null, otras: [], desc: [''], creada: Date.now(), editada: 0, caduca: null, cita: null, duda: 0, grupo: null, solo: 0, comentan: 0, tono: 1, pregunta: null, dia: hoy(), sube: 0, opciones: null, votos: null}); return {id, dia: hoy()}; },
  'PUT flecha': ({id, d}) => { const p = delDia(pub(id)); if (d.v !== 1 && d.v !== -1) F(400, MAL); (st.flecha ||= {})[p.id + ':' + hoy()] = d.v; return flechasDe(p); },
  'DELETE flecha': ({id}) => { const p = delDia(pub(id)); if (st.flecha) delete st.flecha[p.id + ':' + hoy()]; return flechasDe(p); },
  'GET pregunta': ({id, q}) => ({...lista({antes: Number(q.get('antes')), pregunta: Number(id)}), hoy: Number(id) === hoy()}),
  'PUT vistas': ({d}) => { for (const i of d.ids || []) if (st.pubs.some(p => p.id === i)) anade(st.vistas, i); },
  'GET grupos': ({q}) => { const l = llana(q.get('q') || '').trim(); return {grupos: st.grupos.filter(g => !fuera(g.de) && (!l || llana(nombreG(g)).includes(' ' + l))).map(filaG).sort((a, b) => b.dentro - a.dentro || b.gente - a.gente || b.id - a.id)}; },
  'POST grupos': ({d}) => { const g = {id: st.n++, de: 0, gente: 0, ...datosG(d, 0)}; st.grupos.push(g); st.dentro.push(g.id); return {id: g.id}; },
  'GET grupo': ({id, q}) => { const g = grupoDe(id); if (!g || fuera(g.de)) F(404, 'Ese grupo ya no está.'); return {grupo: filaG(g), ...lista({antes: Number(q.get('antes')), grupo: g.id})}; },
  'PUT grupo': ({id, d}) => { const g = grupoMio(id); Object.assign(g, datosG(d, g.id)); },
  'DELETE grupo': ({id}) => { const g = grupoMio(id); saca(st.grupos, g); saca(st.dentro, g.id); for (const p of st.pubs) if (p.grupo === g.id) p.grupo = null; },
  'PUT miembro': ({id}) => anade(st.dentro, (grupoDe(id) || F(404, 'Ese grupo ya no está.')).id),
  'DELETE miembro': ({id}) => { const g = grupoDe(id); if (!g) return; saca(st.dentro, g.id); if (!g.de) { saca(st.grupos, g); for (const p of st.pubs) if (p.grupo === g.id) p.grupo = null; } },
  'GET miembros': ({id}) => { const g = grupoDe(id); if (!g || !st.dentro.includes(g.id)) F(403, 'Entra en el grupo para ver quién está.'); return {personas: [...(g.ej ? ['bruno', 'nico_r', 'teo', 'vera'].filter(n => !fuera(n)).map(n => ({...gente(n), fuera: 0, yo: 0})) : []), {...quien(0), fuera: 0, yo: 1}]}; },
  'DELETE en-grupo': ({id}) => { mia(id).grupo = null; },
  'PUT sirve': ({id}) => { const c = st.coms.find(c => c.id === Number(id)); if (!c || !c.de || !mia(c.p).duda) F(400, MAL); c.sirve = 1; },
  'DELETE sirve': ({id}) => { const c = st.coms.find(c => c.id === Number(id)); if (c) { mia(c.p); c.sirve = 0; } },
  'GET publicacion': ({id}) => fila(pub(id)),
  'PUT publicacion': ({id, d}) => { const p = mia(id), t = dicho(d.texto, p.dia == null ? 500 : 280, p.cita !== null ? 'Escribe qué plan es y dónde.' : p.tipo === 'texto' && 'Escribe algo.'); if (t !== p.texto) { p.texto = t; p.editada = 1; } return {texto: t, editada: p.editada}; },
  'DELETE publicacion': async ({id}) => borra(mia(id)),
  'PUT quien': ({id, d}) => { const p = mia(id); if (d.solo && p.grupo) F(400, 'Está en un grupo: lo ve cualquiera que lo abra.'); p.solo = d.solo ? 1 : 0; p.comentan = Number(d.comentan) || 0; return {solo: p.solo, comentan: p.comentan}; },
  'PUT describir': ({id, d}) => { const p = mia(id); if (!Array.isArray(d.descripciones) || d.descripciones.length !== 1 + p.otras.length) F(400, MAL); p.desc = d.descripciones.map(x => limpio(linea(x, 300))); return {descripciones: JSON.stringify(p.desc)}; },
  'GET persona': ({id, q}) => {
    if (id.toLowerCase() === st.nombre.toLowerCase()) return {...quien(0), busca: st.busca, enlace: st.enlace, ayudado: 0, sigo: false, bloqueada: false, silenciada: false, avisame: false, fijada: orden().filter(p => !p.de && p.id === st.fijada).map(fila)[0] || null, ...lista({antes: Number(q.get('antes')), persona: 0})};
    const n = alguien(id), no = fuera(n), u = gente(n); return {...u, ...(no && {foto: null, oficio: ''}), busca: no ? 0 : G[n][2], enlace: '', ayudado: 0, sigo: st.sigo.includes(n), bloqueada: no, silenciada: st.silencio.includes(n), avisame: st.avisame.includes(n), fijada: null, ...lista({antes: Number(q.get('antes')), persona: n})};
  },
  'GET buscar': ({q}) => { const t = (q.get('q') || '').trim().replace(/^@/, '').toLowerCase(), l = llana(t).trimEnd(); return {personas: t ? Object.keys(G).filter(n => !fuera(n) && (n.startsWith(t) || (l && G[n][0] && llana(_(G[n][0])).includes(l)))).map(gente) : []}; },
  'GET encuentra': ({q}) => { const l = llana((q.get('q') || '').slice(0, 40)).trim(), cjk = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u, antes = Number(q.get('antes')); if (l.length < 2 && !cjk.test(l)) return {publicaciones: [], mas: false};
    const f = orden().filter(p => (!antes || p.id < antes) && (p.grupo === null || !p.de || st.dentro.includes(p.grupo)) && !st.silencio.includes(p.de) && (!p.de || !tapada(todoDe(p))) && l.split(' ').every(w => llana(todoDe(p)).includes(cjk.test(w) ? w : ' ' + w))); return {publicaciones: f.slice(0, 10).map(fila), mas: f.length > 10}; },
  'PUT voto': ({id, d}) => { const p = pub(id); if (!p.de || !p.opciones || !Number.isInteger(d.opcion) || !p.opciones[d.opcion]) F(400, MAL); (st.voto ||= {})[p.id] = d.opcion; return fila(p); }, 'DELETE voto': ({id}) => { if (st.voto) delete st.voto[id]; },
  'PUT fijar': ({id}) => { st.fijada = mia(id).id; }, 'DELETE fijar': ({id}) => { if (st.fijada === Number(id)) st.fijada = null; },
  'GET seguidos': () => ({personas: [...st.sigo].sort().map(gente)}), 'GET seguidores': () => ({personas: meSiguen().map(gente)}),
  'DELETE seguidor': ({id}) => anade(st.noMeSigue ||= [], alguien(id)),
  'PUT seguir': ({id}) => { const n = alguien(id); if (fuera(n)) F(404, 'No puedes seguir a esa cuenta.'); anade(st.sigo, n); }, 'DELETE seguir': ({id}) => saca(st.sigo, alguien(id)),
  'GET novedades': () => {
    const v = novs(), r = v.filter(n => n.tipo !== 'hola').map(n => ({...n, ...quien(n.de)}));
    for (const p of st.pubs) { const h = v.filter(n => n.tipo === 'hola' && n.publicacion === p.id); if (!h.length) continue; const u = h.find(n => n.trazo) || h.at(-1); r.push({...h.at(-1), ...quien(u.de), trazo: u.trazo || null, total: h.length, vista: Math.min(...h.map(n => n.vista))}); }
    v.forEach(n => n.vista = 1); return {novedades: r.sort((a, b) => b.creada - a.creada)};
  },
  'PUT guardar': ({id}) => { st.guardadas[pub(id).id] = Date.now(); }, 'DELETE guardar': ({id}) => { delete st.guardadas[id]; },
  'GET guardadas': () => ({publicaciones: orden().filter(p => p.id in st.guardadas).sort((a, b) => st.guardadas[b.id] - st.guardadas[a.id]).map(fila)}),
  'PUT hola': ({id}) => { const p = pub(id); if (!p.de) F(400, 'Es tuya.'); st.hola[p.id] ??= 1; }, 'DELETE hola': ({id}) => { delete st.hola[id]; },
  'PUT trazo': ({id, d}) => { const p = pub(id); if (!p.de) F(400, 'Es tuya.'); st.hola[p.id] = trazoValido(d.trazo); },
  'GET holas': ({id}) => ({personas: holasDe(mia(id)).map(h => ({...gente(h.de), trazo: h.trazo || null}))}),
  'PUT voy': ({id}) => { const p = pub(id); if (!p.de || p.cita === null) F(400, MAL); if (p.cita < Date.now()) F(409, 'Este plan ya ha empezado.'); anade(st.voy, p.id); }, 'DELETE voy': ({id}) => saca(st.voy, Number(id)),
  'GET van': ({id}) => { mia(id); return {personas: []}; },
  'GET planes': () => ({planes: orden().filter(p => p.cita > Date.now() - 36e5 && (!p.de || st.voy.includes(p.id))).sort((a, b) => a.cita - b.cita).map(fila)}),
  'GET comentarios': ({id}) => { const p = pub(id); return {comentarios: comsDe(p.id).map(c => ({id: c.id, texto: dice(c), creado: c.creado, sirve: c.sirve, nombre: quien(c.de).nombre, foto: quien(c.de).foto, mio: c.de ? 0 : 1, borrable: !c.de || !p.de ? 1 : 0, para: c.para, a: c.a})).sort((a, b) => b.sirve - a.sirve || a.id - b.id)}; },
  'POST comentarios': ({id, d}) => {
    const p = pub(id), t = dicho(d.texto, 300, 'Escribe un comentario.'), o = d.a == null ? null : st.coms.find(c => c.id === Number(d.a)) || F(404, 'Ese comentario ya no está.');
    if (d.privado && !p.de && !o?.de) F(400, MAL); const c = {id: st.n++, p: p.id, de: 0, texto: t, creado: Date.now(), para: d.privado ? p.de || o.de : null, a: o ? quien(o.de).nombre : null, sirve: 0}; st.coms.push(c); return {id: c.id};
  },
  'DELETE comentario': ({id}) => { const c = st.coms.find(c => c.id === Number(id)); if (!c || (c.de && pub(c.p).de)) F(404, 'Ese comentario ya no está.'); saca(st.coms, c); },
  'GET silencios': () => ({personas: st.silencio}), 'PUT silencio': ({id}) => { const n = alguien(id); anade(st.silencio, n); saca(st.avisame, n); }, 'DELETE silencio': ({id}) => saca(st.silencio, alguien(id)),
  'GET bloqueos': () => ({personas: st.bloqueo}), 'PUT bloqueo': ({id}) => { const n = alguien(id); anade(st.bloqueo, n); for (const l of [st.sigo, st.avisame]) saca(l, n); }, 'DELETE bloqueo': ({id}) => saca(st.bloqueo, alguien(id)),
  'POST revisar': ({d}) => { dicho(d.texto, 500); },
  'POST publicar': async ({b, cab}) => {
    const tipo = cab['x-tipo'], t = dicho(decodeURIComponent(cab['x-texto'] || ''), 500, tipo === 'texto' && 'Escribe algo o elige una foto o un vídeo.'), num = k => cab[k] === undefined ? null : Number(cab[k]);
    const cita = num('x-cita'), pregunta = num('x-pregunta'), grupo = num('x-grupo'), duda = num('x-duda') || 0, dura = num('x-dura') || 0;
    if (duda && !t) F(400, 'Escribe qué necesitas.'); if (cita !== null && !t) F(400, 'Escribe qué plan es y dónde.'); if (cita !== null && !Number.isSafeInteger(cita)) F(400, MAL);
    if (cita !== null && cita < Date.now()) F(400, 'Ese momento ya ha pasado. Elige otro.'); if (cita !== null && cita > Date.now() + 366 * DIA) F(400, 'Elige un momento de aquí a un año.');
    if (grupo !== null && !st.dentro.includes(grupo)) F(403, 'Entra en el grupo para publicar en él.');
    const ops = cab['x-opciones'] === undefined ? null : JSON.parse(decodeURIComponent(cab['x-opciones'])).map(o => linea(dicho(o, 40, 'Rellena todas las respuestas o quita la que sobre.'), 40));
    if (ops && (ops.length < 2 || ops.length > 4 || cita !== null || pregunta !== null || duda)) F(400, MAL); if (ops && new Set(ops.map(o => o.toLowerCase())).size < ops.length) F(400, 'Hay dos respuestas iguales.'); if (ops && !t) F(400, 'Escribe qué quieres preguntar.');
    const archivos = []; let desde = 0;
    if (tipo === 'video') archivos.push(await mete(b)); else if (tipo === 'foto') for (const l of cab['x-partes']?.split(',').map(Number) || [b.size]) { archivos.push(await mete(b.slice(desde, desde + l, 'image/jpeg'))); desde += l; }
    const id = st.n++, ahora = Date.now(), p = {id, de: 0, tipo, texto: t, archivo: archivos[0] || null, otras: archivos.slice(1), desc: archivos.length ? archivos.map(() => '') : [''], creada: ahora, editada: 0, caduca: cita !== null ? cita + DIA / 2 : dura ? ahora + dura * DIA : null, cita, duda, grupo, solo: num('x-ven') || 0, comentan: num('x-comentan') || 0, tono: tipo === 'texto' ? num('x-tono') ?? 1 : null, pregunta, opciones: ops, votos: ops && ops.map(() => 0)};
    // Dos personas de ejemplo saludan lo primero que publicas, para que se vea cómo llega un hola.
    if (!p.solo && !st.saludado) { st.saludado = true; p.holas = [{de: 'vera', trazo: MANO, t: ahora + 6e3}, {de: 'lola_vv', t: ahora + 8e3}]; for (const h of p.holas) st.nov.push({id: st.n++, tipo: 'hola', de: h.de, publicacion: id, trazo: h.trazo, creada: h.t, vista: 0}); setTimeout(() => mirarNovedades(), 9e3); }
    st.pubs.push(p); return {id};
  }
};

// De una en una, y leyendo siempre lo último guardado: así dos pestañas no se pisan.
let cola = listo;
const atiende = (metodo, ruta, b, cab = {}) => cola = cola.catch(() => {}).then(async () => {
  try {
    const [camino, busca = ''] = ruta.split('?'), [que, id = ''] = camino.split('/'), f = R[metodo + ' ' + que]; if (!f) F(404, MAL);
    const guardado = await lee('st'); st = guardado || nuevo(); const antes = JSON.stringify(st);
    // Quien ya la usaba antes de que hubiera hola del día recibe también esos ejemplos.
    if (!st.pubs.some(p => p.ej && p.dia)) { const s = nuevo(); for (const p of s.pubs.filter(p => p.dia)) { const era = p.id; p.id = st.n++; st.pubs.push(p); for (const c of s.coms.filter(c => c.p === era)) st.coms.push({...c, id: st.n++, p: p.id}); } }
    const r = await f({id: decodeURIComponent(id), q: new URLSearchParams(busca), d: typeof b === 'string' ? JSON.parse(b) : {}, b, cab}), j = JSON.stringify(r && typeof r === 'object' && !Array.isArray(r) ? r : {});
    if (!guardado || JSON.stringify(st) !== antes) await pon('st', st); return [200, j];
  } catch (e) { return [e.codigo || 500, JSON.stringify({error: e.codigo ? e.message : undefined})]; }
});
const pide = async (url, {method = 'GET', body} = {}) => { const [status, t] = await atiende(method, url.slice(5), body); return new Response(t, {status, headers: {'Content-Type': 'application/json'}}); };
class Envio {
  upload = {}; cab = {}; status = 0; responseText = '';
  open(m, url) { this.m = m; this.url = url; } setRequestHeader(k, v) { this.cab[k.toLowerCase()] = String(v); }
  async send(b) { [this.status, this.responseText] = await atiende(this.m, this.url.slice(5), b, this.cab); this.onloadend(); }
}
async function datos() { const a = document.createElement('a'), u = URL.createObjectURL(new Blob([JSON.stringify(await lee('st'), null, 2)], {type: 'application/json'})); a.href = u; a.download = 'mis-datos.json'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5e3); }
async function cero() { await cola; if (base) await hazlo('readwrite', s => s.clear()); try { localStorage.removeItem('borrador'); } catch {} location.replace('./'); }
return {pide, Envio, medio, datos, cero};
})();
// Al entrar por primera vez se dice qué es esto, y se elige un nombre.
function presentar() {
  const c = el('input', {maxLength: 20, 'aria-label': _('Nombre'), placeholder: _('Nombre'), autocapitalize: 'none', autocomplete: 'off', spellcheck: false}), err = el('p', {clase: 'error'}); err.setAttribute('role', 'alert');
  abrir(el('div', {clase: 'saluda t0'}, el('img', {src: 'hola.svg', alt: ''})), el('h2', {}, _('Estás probando Hola')), el('p', {clase: 'texto'}, _('La gente y las publicaciones son de ejemplo. Lo que hagas se guarda solo en este navegador y no lo ve nadie más.')), el('form', {clase: 'pide', onsubmit: async e => {
    e.preventDefault(); if (!c.value.trim()) return hoja.close();
    try { yo.nombre = (await api('PUT', 'nombre', {nombre: c.value})).nombre; pintarNovedades(); hoja.close(); } catch (x) { err.textContent = x.message; }
  }}, c, err, el('button', {clase: 'lleno'}, _('Empezar'))));
}
const $ = (s, r = document) => r.querySelector(s);
const inicio = $('#lista'), perfil = $('#perfil'), hoja = $('#hoja');
// Inicio se abre en la pestaña que elegiste la última vez en este aparato.
const pestana = () => { let d; try { d = localStorage.getItem('pestana'); } catch {} return ['todos', 'seguidos', 'amigos'].includes(d) ? d : 'todos'; };
let yo = null, vista = 'inicio', persona = null, elegido = null, tocaNota, de = pestana(), olvidada = false;

function el(etiqueta, props = {}, ...hijos) {
  const e = document.createElement(etiqueta);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'clase') e.className = v; else if (k.startsWith('aria-')) e.setAttribute(k, v); else e[k] = v;
  }
  e.append(...hijos.filter(h => h != null && h !== false));
  return e;
}
const boton = (texto, onclick, clase = '') => el('button', {type: 'button', clase, onclick}, texto);

/* Gráficos: el trazo redondo y el punto macizo del logotipo. Cada uno es [trazos, puntos x y radio]. */
const ICONOS = {
  inicio: ['M4 10.8 12 4l8 6.8V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z', [12, 14.6, 2]],
  buscar: ['M17 10.8a6.4 6.4 0 1 1-12.8 0 6.4 6.4 0 0 1 12.8 0M15.4 15.6l4.6 4.6', [10.6, 10.8, 1.6]],
  subir: ['M12 5v14M5 12h14'],
  novedades: ['M6 16V10.6a6 6 0 0 1 12 0V16M4 16h16', [12, 20, 1.9]],
  hola: ['M5 4v16M5 13.6a4.7 4.7 0 0 1 9.4 0V20', [19.6, 18.2, 2.2]],
  comentar: ['M6 4.6h12a2 2 0 0 1 2 2v7.8a2 2 0 0 1-2 2h-6.4L7 20.2v-3.8H6a2 2 0 0 1-2-2V6.6a2 2 0 0 1 2-2z', [12, 10.5, 1.7]],
  guardar: ['M7.5 4h9A1.5 1.5 0 0 1 18 5.5V20l-6-4.4L6 20V5.5A1.5 1.5 0 0 1 7.5 4z', [12, 9.6, 1.7]],
  mas: ['', [5, 12, 1.9], [12, 12, 1.9], [19, 12, 1.9]],
  foto: ['M6 4.5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2zM4.5 17l5-5 4 4 2.3-2.3 3.7 3.7', [15.6, 8.8, 1.6]],
  varias: ['M8.5 4H18a2 2 0 0 1 2 2v9.5M6 8.5h7.5a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7.5a2 2 0 0 1 2-2z'],
  ver: ['M8 5.5v13l10.5-6.5z'],
  sonido: ['M4 9.6v4.8h3.4L12 18.4V5.6L7.4 9.6zM16 8.8a4.6 4.6 0 0 1 0 6.4'],
  mudo: ['M4 9.6v4.8h3.4L12 18.4V5.6L7.4 9.6zM16 9.8l4.4 4.4M20.4 9.8 16 14.2'],
  plan: ['M6.5 5.5h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-10a2 2 0 0 1 2-2zM8.5 3.5v4M15.5 3.5v4', [12, 12.8, 2]],
  enlace: ['M9.6 14.4l4.8-4.8M11.2 7l1.6-1.6a4.1 4.1 0 0 1 5.8 5.8L17 12.8M12.8 17l-1.6 1.6a4.1 4.1 0 0 1-5.8-5.8L7 11.2'],
  gente: ['M3.5 19.5v-1a5.5 5.5 0 0 1 11 0v1M16 13.2a5 5 0 0 1 4.5 5v1.3M15.8 4.8a3.4 3.4 0 0 1 0 6.4', [9, 8, 3]],
  ayuda: ['M8.2 8.8a3.9 3.9 0 1 1 5.8 3.4c-1.3.8-2 1.5-2 2.9', [12, 19.2, 1.8]],
  arriba: ['M12 19.5V6M6.2 11 12 5l5.8 6'], abajo: ['M12 4.5V18M6.2 13 12 19l5.8-6'],
  encuesta: ['M4.5 6.5h15M4.5 12h8M4.5 17.5h12', [18, 12, 1.9]],
  fijar: ['M8.5 4.5h7M10 4.5l-.5 5L6.5 14h11l-3-4.5-.5-5M12 14v6'],
  volver: ['M14.5 5 7.5 12l7 7'],
  seguir: ['M9.5 5l7 7-7 7'],
  cerrar: ['M6.5 6.5l11 11M17.5 6.5l-11 11']
};
// Para las pantallas vacías: [dónde empieza el dibujo, mancha rosa x y radio, trazos, puntos].
const DIBUJOS = {
  aldia: [16, [142, 48, 36], 'M34 62h132a14 14 0 0 1 14 14v24a14 14 0 0 1-14 14H34a14 14 0 0 1-14-14V76a14 14 0 0 1 14-14zM58 84q9 10 18 0M100 84q9 10 18 0', [156, 88, 7]],
  gente: [26, [140, 40, 21], 'M30 116v-9a30 30 0 0 1 60 0v9M110 116v-9a30 30 0 0 1 60 0v9', [60, 40, 21]],
  nada: [34, [100, 65, 30], 'M52 14h96a14 14 0 0 1 14 14v74a14 14 0 0 1-14 14H52a14 14 0 0 1-14-14V28a14 14 0 0 1 14-14zM100 51v28M86 65h28'],
  corte: [6, [100, 65, 30], 'M10 65h42M52 40v50a25 25 0 0 0 25-25 25 25 0 0 0-25-25zM190 65h-42M148 40v50M148 53h-20M148 77h-20']
};
const trazo = (caja, partes) => {
  const nuevo = (n, a) => { const e = document.createElementNS('http://www.w3.org/2000/svg', n); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const s = nuevo('svg', {viewBox: caja, 'aria-hidden': 'true'});
  for (const p of partes) if (p) s.append(typeof p === 'string' ? nuevo('path', {d: p}) : nuevo('circle', {cx: p[0], cy: p[1], r: p[2], class: p[3] || 'punto'})); return s;
};
const icono = n => { const s = trazo('0 0 24 24', ICONOS[n]); s.setAttribute('class', 'icono i-' + n); return s; };
const dibujo = n => { const [x, m, ...r] = DIBUJOS[n], s = trazo(`${x} 0 ${200 - x} 130`, [[...m, 'mancha'], ...r]); s.setAttribute('class', 'ilustra d-' + n); return s; };
const botonIcono = (n, dice, onclick, clase = '') => el('button', {type: 'button', clase, onclick, title: dice, 'aria-label': dice}, icono(n));
for (const [s, n] of [['nav [data-ir=inicio]', 'inicio'], ['#buscar', 'buscar'], ['nav [data-ir=subir]', 'subir'], ['#novedades', 'novedades']]) $(s).prepend(icono(n));

// En un texto se pueden tocar las direcciones y los @nombres. Nada más: no se interpreta como página.
function rico(t) {
  const r = []; let desde = 0;
  for (const m of t.matchAll(/(?:https?:\/\/|www\.)[^\s<>"]+|@[a-z0-9_.]{3,21}(?![\w\p{L}])/giu)) {
    if (m.index && /[\w.@/\p{L}]/u.test(t[m.index - 1])) continue;
    const persona = m[0][0] === '@'; let x = persona ? m[0].replace(/\.+$/, '') : m[0];
    // El signo que cierra la frase no es parte de la dirección; un paréntesis que se abrió en ella, sí.
    while (!persona && /[.,;:!?)\]»”’'…]$/.test(x) && !(x.endsWith(')') && x.split('(').length >= x.split(')').length)) x = x.slice(0, -1);
    // Con letras de otros alfabetos o una clave dentro, lo que se lee puede no ser adonde lleva: no se enlaza.
    if (!persona && /[^\x21-\x7e]|[@\\]/.test(x.replace(/^https?:\/\//i, '').split(/[/?#]/)[0])) continue;
    let href; if (persona) { if (!/^@[a-z0-9_.]{3,20}$/i.test(x)) continue; href = './?u=' + encodeURIComponent(x.slice(1)); }
    else try { const u = new URL(/^www/i.test(x) ? 'https://' + x : x); if (!u.hostname.includes('.')) continue; href = u.href; } catch { continue; }
    r.push(t.slice(desde, m.index), persona ? el('a', {href, onclick: e => { e.stopPropagation(); if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); ir('perfil', x.slice(1)); }}, x) : fueraDe(href, x));
    desde = m.index + x.length;
  }
  return [...r, t.slice(desde)].filter(Boolean);
}
/* Traducir */
// Lo hace el propio navegador, si sabe: el texto no sale de este aparato.
const SABE = 'Translator' in self && 'LanguageDetector' in self, traductores = {}, traducidos = new Map(); let detector;
const tocado = new Promise(r => { for (const x of ['pointerup', 'keyup']) addEventListener(x, r, {once: true, capture: true}); });
async function idiomaDe(t) {
  detector ||= (async () => { const a = await LanguageDetector.availability(); if (a === 'unavailable') throw 0; if (a !== 'available') await tocado; return LanguageDetector.create(); })();
  const [r] = await (await detector).detect(t); return r && r.confidence >= .6 && r.detectedLanguage !== 'und' ? r.detectedLanguage.split('-')[0] : null;
}
async function alMio(t, de) {
  const k = de + t; if (traducidos.has(k)) return traducidos.get(k);
  const crea = traductores[de] ||= Translator.create({sourceLanguage: de, targetLanguage: IDIOMA}); crea.catch(() => delete traductores[de]);
  const x = await crea, r = (await Promise.all(t.split('\n').map(l => l.trim() ? x.translate(l) : l))).join('\n'); traducidos.set(k, r); return r;
}
// Si el idioma ya está en el aparato se traduce solo; si hay que bajarlo, se pide con un toque.
function traducible(nodo, t, mio, botonEn = nodo) {
  const limpia = t.replace(/https?:\S+|www\.\S+|@[\w.]+/g, ' ').trim(); if (!SABE || mio || (limpia.match(/\p{L}/gu) || []).length < 5) return nodo;
  (async () => {
    const de = await idiomaDe(limpia); if (!de || de === IDIOMA) return; nodo.lang = de;
    const hay = await Translator.availability({sourceLanguage: de, targetLanguage: IDIOMA}); if (hay === 'unavailable') return;
    const suyo = [...nodo.childNodes]; let puesta = false;
    const b = boton(_('Traducir'), e => { e.stopPropagation(); if (puesta) quita(); else pon(true); }, 'traducir');
    const quita = () => { puesta = false; nodo.lang = de; nodo.replaceChildren(...suyo); b.textContent = _('Traducir'); };
    const pon = async pedida => {
      if (puesta || b.disabled) return; b.disabled = true; b.textContent = _('Traduciendo…');
      try {
        const r = await alMio(t, de); puesta = true; nodo.lang = IDIOMA; nodo.replaceChildren(...rico(r));
        b.textContent = _('Traducido: {0}. Ver original', PROPIAS ? IDIOMAS[de] || de : new Intl.DisplayNames(IDIOMA, {type: 'language'}).of(de));
        if (pedida) document.querySelectorAll('.traducir').forEach(x => x !== b && x.de === de && x.pon());
      } catch { b.textContent = _('Traducir'); if (pedida) nota(_('No se ha podido traducir. Prueba otra vez.')); } finally { b.disabled = false; }
    };
    b.de = de; b.pon = () => pon(false); botonEn.after(b); if (hay === 'available') pon(false);
  })().catch(() => {});
  return nodo;
}
const fueraDe = (href, ...hijos) => el('a', {href, target: '_blank', rel: 'noopener noreferrer nofollow', onclick: e => e.stopPropagation()}, ...hijos);
// Va en la capa de arriba del todo, para que se lea también con una ventana abierta.
function nota(t) {
  const n = $('#nota'), ver = s => { try { n.hidePopover(); if (s) n.showPopover(); } catch {} };
  // Primero se enseña y luego se escribe: así los lectores de pantalla lo anuncian.
  n.textContent = ''; ver(true); clearTimeout(tocaNota); setTimeout(() => n.textContent = t, 50); tocaNota = setTimeout(() => { ver(false); n.textContent = ''; }, 3000);
}

async function api(metodo, ruta, datos) {
  const quien = yo; let r;
  try { r = await motor.pide('/api/' + ruta, {method: metodo, headers: {'X-App': '1', ...(datos && {'Content-Type': 'application/json'})}, body: datos && JSON.stringify(datos)}); }
  catch { throw Error(_('Sin conexión. Prueba otra vez.')); }
  const j = await r.json().catch(() => ({}));
  if (r.status === 401 && !['entrar', 'recuperar'].includes(ruta)) { if (yo === quien) fuera(); throw Error(_('Vuelve a entrar.')); }
  if (!r.ok) throw Object.assign(Error(_s(j.error) || _('Algo ha fallado. Prueba otra vez.')), {codigo: r.status});
  return j;
}
const subeA = y => scrollTo({top: y, behavior: 'instant'});
const intenta = f => async (...a) => { try { await f(...a); } catch (e) { nota(e.message); } };

// Hay navegadores que no saben escribir las fechas en gallego ni en euskera y las ponen en inglés.
const PROPIAS = Intl.DateTimeFormat.supportedLocalesOf(IDIOMA).length ? null : {
  gl: {dia: ['Hoxe', 'Mañá'], s: 'domingo luns martes mércores xoves venres sábado', m: 'xaneiro febreiro marzo abril maio xuño xullo agosto setembro outubro novembro decembro', pon: (s, d, m, a) => `${s ? s + ', ' : ''}${d} de ${m}${a ? ' de ' + a : ''}`},
  eu: {dia: ['Gaur', 'Bihar'], s: 'igandea astelehena asteartea asteazkena osteguna ostirala larunbata', m: 'urtarrilak otsailak martxoak apirilak maiatzak ekainak uztailak abuztuak irailak urriak azaroak abenduak', pon: (s, d, m, a) => `${a ? a + 'ko ' : ''}${m} ${d}${s ? ', ' + s : ''}`}
}[IDIOMA];
const fecha = (d, o) => {
  if (!PROPIAS) return d.toLocaleDateString(IDIOMA, o); const u = o.timeZone ? 'UTC' : '';
  return PROPIAS.pon(o.weekday && PROPIAS.s.split(' ')[d[`get${u}Day`]()], d[`get${u}Date`](), PROPIAS.m.split(' ')[d[`get${u}Month`]()], o.year && d[`get${u}FullYear`]());
};
function hace(t) {
  const m = Math.floor((Date.now() - t) / 6e4);
  if (m < 1) return _('ahora');
  if (m < 60) return _('{0} min', m);
  if (m < 1440) return _('{0} h', Math.floor(m / 60));
  if (m < 10080) return _('{0} d', Math.floor(m / 1440));
  return fecha(new Date(t), {day: 'numeric', month: 'short', year: new Date(t).getFullYear() === new Date().getFullYear() ? undefined : 'numeric'});
}

// Hoy, mañana o el día, y la hora de quien lo mira.
function cuando(t) {
  const d = new Date(t), dia = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()), n = Math.round((dia(d) - dia(new Date())) / 864e5), hora = d.toLocaleTimeString(PROPIAS ? 'es' : IDIOMA, {hour: 'numeric', minute: '2-digit'});
  const s = n === 0 || n === 1 ? PROPIAS ? PROPIAS.dia[n] : new Intl.RelativeTimeFormat(IDIOMA, {numeric: 'auto'}).format(n, 'day') : fecha(d, {weekday: 'short', day: 'numeric', month: 'short'});
  return s[0].toLocaleUpperCase(IDIOMA) + s.slice(1) + ', ' + hora;
}
const falta = t => { const m = Math.max(1, Math.ceil((t - Date.now()) / 6e4)); return m < 60 ? _('{0} min', m) : m < 2880 ? _('{0} h', Math.round(m / 60)) : _('{0} d', Math.round(m / 1440)); };

/* Acceso */
function fuera() {
  if (yo) { history.replaceState(null, '', './'); vista = 'inicio'; persona = null; de = pestana(); }
  yo = null; vistas.clear(); clearTimeout(tocaVistas); guardado = null; contesto = null; enGrupo = null; ayuda(false); hoy = null; if (hoja.open) hoja.close();
  inicio.replaceChildren(); perfil.replaceChildren(); for (const v of ['v-buscar', 'v-novedades', 'v-ajustes', 'lado']) $('#' + v).replaceChildren(); quitarArchivo(); $('#fsubir').reset(); planear(false); encuestar(false); $('#cerca').hidden = $('#nuevo').hidden = true; $('#cerca').replaceChildren();
  $('#app').hidden = true; $('#acceso').hidden = false; $('#alta').replaceChildren(); pantalla('bienvenida'); document.title = 'Hola';
}
// Una sola pantalla a la vez: bienvenida, alta o entrar.
function pantalla(id) { for (const x of ['bienvenida', 'alta', 'facceso']) $('#' + x).hidden = x !== id; document.body.classList.toggle('rosa', id === 'bienvenida'); subeA(0); }
function pedirDoble(si) { const f = $('#facceso'); $('#ldoble').hidden = !si; f.doble.required = si; f.doble.value = ''; f.nombre.readOnly = f.clave.readOnly = si; if (si) f.doble.focus(); }
function modo(olvido = false) {
  olvidada = olvido; pedirDoble(false);
  const f = $('#facceso'), t = olvido ? _('Cambiar contraseña') : _('Entrar');
  $('#lcodigo').hidden = !olvido; f.codigo.required = olvido; $('#tclave').textContent = olvido ? _('Contraseña nueva') : _('Contraseña'); $('#olvido').hidden = olvido;
  $('h1', f).textContent = $('.lleno', f).textContent = t;
  f.clave.autocomplete = olvido ? 'new-password' : 'current-password';
  $('.error', f).textContent = ''; pantalla('facceso');
}
$('#tengo').onclick = () => { modo(); $('#facceso').nombre.focus(); };
$('#cambio').onclick = () => olvidada || !$('#ldoble').hidden ? modo() : pantalla('bienvenida');
$('#olvido').onclick = () => modo(true);
$('#facceso').onsubmit = async e => {
  e.preventDefault();
  const f = e.target, b = $('.lleno', f), err = $('.error', f);
  err.textContent = ''; b.disabled = true;
  try {
    const nombre = f.nombre.value.trim(), clave = f.clave.value;
    const r = olvidada ? await api('POST', 'recuperar', {nombre, codigo: f.codigo.value, nueva: clave}) : await api('POST', 'entrar', {nombre, clave, ...(!$('#ldoble').hidden && {doble: f.doble.value})});
    if (r.pide) return pedirDoble(true);
    yo = r; f.reset(); pedirDoble(false); dentro(); if (yo.rescate) guardarCodigo(yo.rescate); if (yo.sinDoble) nota(_('La comprobación doble queda quitada. Puedes volver a ponerla en Cuenta'));
  } catch (x) { err.textContent = x.message; } finally { b.disabled = false; }
};

/* Crear cuenta */
function paso(n, titulo, ayuda, campos, accion, hacer, otra) {
  const err = el('p', {clase: 'error'}), b = el('button', {clase: 'lleno'}, accion); err.setAttribute('role', 'alert');
  const h = el('h1', {id: 'titulo', tabIndex: -1}, titulo);
  const f = el('form', {noValidate: true, onsubmit: async e => {
    e.preventDefault(); if (b.disabled) return; err.textContent = ''; b.disabled = true; if (otra) otra.disabled = true;
    try { await hacer(); } catch (x) { err.textContent = x.message; } finally { b.disabled = false; if (otra) otra.disabled = false; }
  }}, el('p', {clase: 'cuenta'}, el('span', {clase: 'oculto'}, _('{0} de {1}', n, 5)), ...Array.from({length: 5}, (_x, i) => el('i', {clase: i < n ? 'ya-esta' : ''}))), h, ayuda && el('p', {id: 'ayuda', clase: 'texto'}, ayuda), ...campos, err, el('div', {clase: 'fin'}, b, otra));
  f.setAttribute('aria-labelledby', 'titulo'); f.setAttribute('aria-describedby', 'ayuda');
  f.oninput = () => err.textContent = '';
  $('#alta').replaceChildren(f); pantalla('alta'); ((n < 3 && $('input', f)) || h).focus();
}
function alta(nombre = '') {
  const campo = el('input', {value: nombre, maxLength: 20, autocomplete: 'username', autocapitalize: 'none', spellcheck: false, 'aria-label': _('Nombre'), 'aria-describedby': 'libre'}), dice = el('p', {id: 'libre', clase: 'texto'});
  campo.setAttribute('autocorrect', 'off'); dice.setAttribute('role', 'status');
  const mira = async () => {
    const t = campo.value.trim(); if (!t) { dice.textContent = ''; return false; }
    if (!/^[a-z0-9_.]{2,19}[a-z0-9_]$/i.test(t)) { dice.textContent = _('De 3 a 20 letras sin acentos, números, puntos o guiones bajos. Sin punto al final.'); return false; }
    const r = await api('GET', 'libre/' + encodeURIComponent(t));
    if (campo.value.trim() === t) dice.textContent = r.libre ? _('Está libre') : _('Ya lo tiene otra persona'); return r.libre;
  };
  let toca; campo.oninput = () => { clearTimeout(toca); toca = setTimeout(() => mira().catch(e => dice.textContent = e.message), 350); };
  paso(1, _('Elige un nombre'), _('Es lo que verá la gente. No hace falta que sea el tuyo.'), [campo, dice], _('Seguir'), async () => {
    clearTimeout(toca); if (!campo.value.trim()) throw Error(_('Escribe un nombre.'));
    if (await mira()) altaClave(campo.value.trim());
  }, boton(_('Volver'), () => pantalla('bienvenida'), 'texto'));
}
function altaClave(nombre) {
  const usuario = el('input', {value: nombre, autocomplete: 'username', clase: 'oculto', tabIndex: -1, readOnly: true, 'aria-hidden': 'true'});
  const clave = el('input', {type: 'password', autocomplete: 'new-password', maxLength: 200, 'aria-label': _('Contraseña')}), edad = el('input', {type: 'checkbox'});
  const ver = boton(_('Ver'), () => { const v = clave.type === 'password'; clave.type = v ? 'text' : 'password'; ver.textContent = v ? _('Ocultar') : _('Ver'); });
  paso(2, _('Pon una contraseña'), _('Al menos 8 caracteres.'), [el('div', {clase: 'conver'}, clave, ver), usuario,
    el('label', {clase: 'marca'}, edad, el('span', {}, ..._n('Tengo 16 años o más y acepto las {0}', el('a', {href: legal('normas'), target: '_blank'}, _('normas')))))], _('Crear cuenta'), async () => {
    if (clave.value.length < 8) throw Error(_('La contraseña necesita al menos 8 caracteres.'));
    if (!edad.checked) throw Error(_('Marca la casilla para seguir.'));
    yo = await api('POST', 'cuenta', {nombre, clave: clave.value, edad: true}); altaCodigo();
  }, boton(_('Volver'), () => alta(nombre), 'texto'));
  clave.focus();
}
function altaCodigo() {
  const c = yo.rescate; delete yo.rescate;
  paso(3, _('Hola, {0}', yo.nombre), _('Guarda este código. Es la única forma de entrar si olvidas la contraseña, y no volveremos a enseñártelo.'), [el('p', {clase: 'codigo'}, c), boton(_('Copiar'), () => copiar(c), 'borde')], _('Ya lo he guardado'), altaPerfil);
}
function altaPerfil() {
  const e = editor();
  paso(4, _('Que se te reconozca'), _('Puedes cambiarlo cuando quieras.'), e.campos, _('Seguir'), async () => { await e.guardar(); await altaSeguir(); }, boton(_('Ahora no'), intenta(altaSeguir), 'texto'));
}
async function altaSeguir() {
  const {personas} = await api('GET', 'sugerencias'); if (!personas.length) return dentro();
  paso(5, _('¿A quién quieres seguir?'), _('Puedes cambiarlo cuando quieras.'), [el('div', {clase: 'gente'}, ...personas.map(p => {
    let sigo = false; const b = boton(_('Seguir'), intenta(async () => { b.disabled = true; try { await api(sigo ? 'DELETE' : 'PUT', 'seguir/' + encodeURIComponent(p.nombre)); sigo = !sigo; b.textContent = sigo ? _('Siguiendo') : _('Seguir'); b.className = sigo ? 'borde' : 'lleno'; b.setAttribute('aria-pressed', sigo); } finally { b.disabled = false; } }), 'lleno');
    b.setAttribute('aria-label', _('Seguir a {0}', p.nombre)); return el('div', {clase: 'alguien'}, ficha(p), b);
  }))], _('Empezar'), async () => dentro());
}
$('#crear').onclick = () => alta();

/* Caras */
// Rosa o negro, y solo si quien publica lo elige. Lo demás, neutro.
const tonoDe = p => p.tono === 0 ? 0 : p.tono === 4 ? 4 : 1;
const cara = (nombre, foto, clase = '') => foto ? el('img', {clase: 'cara ' + clase, src: motor.medio(foto), alt: '', loading: 'lazy'}) : el('span', {clase: `cara t1 ${clase}`, 'aria-hidden': 'true'}, nombre[0].toUpperCase());
const ficha = p => el('span', {clase: 'ficha'}, cara(p.nombre, p.foto), el('span', {}, el('b', {}, p.nombre), (p.oficio || p.frase) && el('small', {}, p.oficio || p.frase)));
const BUSCA = ['', _('Busca trabajo'), _('Busca gente para algo'), _('Acepta encargos')];
// Al crear la cuenta solo se pide lo justo; lo demás está en Editar.
function editor(todo) {
  let nueva, quitarla = false;
  const hueco = el('div', {clase: 'hueco'}), archivo = el('input', {type: 'file', accept: 'image/*', clase: 'oculto', tabIndex: -1, 'aria-label': _('Foto de perfil')});
  const pinta = () => { hueco.replaceChildren(nueva ? el('img', {clase: 'cara grande', src: URL.createObjectURL(nueva), alt: ''}) : cara(yo.nombre, quitarla ? null : yo.foto, 'grande')); borra.hidden = !nueva && (quitarla || !yo.foto); };
  const borra = boton(_('Quitar foto'), () => { nueva = null; quitarla = true; pinta(); }, 'texto');
  archivo.onchange = async () => { const f = archivo.files[0]; archivo.value = ''; if (!f) return; try { nueva = await reducir(f, true); quitarla = false; pinta(); } catch { nota(_('Esa foto no se puede leer. Prueba con JPG o PNG.')); } };
  const frase = el('input', {value: yo.frase || '', maxLength: 100, 'aria-label': _('Una frase sobre ti'), placeholder: _('Una frase sobre ti')});
  const oficio = el('input', {value: yo.oficio || '', maxLength: 60, 'aria-label': _('A qué te dedicas'), placeholder: _('A qué te dedicas')}), enlace = el('input', {value: yo.enlace || '', maxLength: 300, inputMode: 'url', autocapitalize: 'none', autocomplete: 'url', spellcheck: false, 'aria-label': _('Tu página'), placeholder: _('Tu página, si tienes')}), busca = elegir(_('Busco'), yo.busca || 0, [_('Nada'), _('Trabajo'), _('Gente para algo'), _('Encargos')]);
  const casilla = el('input', {type: 'checkbox', checked: !!yo.encontrar}), encontrar = el('label', {clase: 'marca'}, casilla, el('span', {}, _('Que me encuentren por lo que hago'), el('small', {}, _('Saldrás cuando alguien con cuenta busque tu oficio.')))); pinta();
  return {campos: [el('div', {clase: 'fila'}, hueco, el('div', {}, boton(_('Elegir foto'), () => archivo.click(), 'borde'), borra), archivo), ...(todo ? [oficio, encontrar, frase, enlace, busca] : [frase])], guardar: async () => {
    if (todo) Object.assign(yo, await api('PUT', 'ficha', {frase: frase.value, oficio: oficio.value, encontrar: casilla.checked, busca: Number($('select', busca).value), enlace: enlace.value}));
    else if (frase.value.trim() !== (yo.frase || '')) yo.frase = (await api('PUT', 'frase', {frase: frase.value})).frase;
    if (nueva) {
      const r = await motor.pide('/api/foto', {method: 'PUT', headers: {'X-App': '1'}, body: nueva}).catch(() => { throw Error(_('Sin conexión. Prueba otra vez.')); }), j = await r.json().catch(() => ({}));
      if (r.status === 401) { fuera(); throw Error(_('Vuelve a entrar.')); }
      if (!r.ok) throw Error(_s(j.error) || _('No se ha podido subir la foto.')); yo.foto = j.foto; nueva = null;
    } else if (quitarla && yo.foto) { await api('DELETE', 'foto'); yo.foto = null; }
  }};
}
function dentro() {
  $('#acceso').hidden = true; $('#app').hidden = false; $('#alta').replaceChildren(); document.body.classList.remove('rosa'); pintarNovedades(); pintarLado(); mirarPlanes();
  const d = new URLSearchParams(location.search);
  if (/^\d+$/.test(d.get('p') || '')) ir('una', d.get('p'), 'cambia'); else if (d.get('u')) ir('perfil', d.get('u'), 'cambia'); else if (/^\d{1,6}$/.test(d.get('d') || '')) ir('pregunta', d.get('d'), 'cambia'); else if (/^\d{1,6}$/.test(d.get('h') || '')) ir('dia', d.get('h'), 'cambia'); else if (/^\d+$/.test(d.get('g') || '')) ir('grupo', d.get('g'), 'cambia'); else ir('inicio', null, 'cambia');
}
function guardarCodigo(c) {
  delete yo.rescate; yo.codigo = true;
  abrir(el('h2', {}, _('Guarda este código')), el('p', {clase: 'codigo'}, c), el('p', {clase: 'texto'}, _('Es la única forma de entrar si olvidas la contraseña. No volveremos a enseñártelo.')),
    boton(_('Copiar'), () => copiar(c)), boton(_('Ya lo he guardado'), () => hoja.close(), 'lleno'));
}
async function copiar(t) {
  try { await navigator.clipboard.writeText(t); nota(_('Copiado')); }
  catch { const c = el('textarea', {value: t}); hoja.open ? hoja.append(c) : document.body.append(c); c.select(); const bien = document.execCommand('copy'); c.remove(); nota(bien ? _('Copiado') : _('No se ha podido copiar. Cópialo a mano.')); }
}
function compartir(p, letra = 'p') {
  const url = location.origin + `/?${letra}=` + p.id;
  if (navigator.share && matchMedia('(pointer: coarse)').matches) navigator.share({url}).catch(() => {}); else copiar(url);
}
function pintarNovedades() {
  // Con un aviso al día, el número espera a las ocho. Los cambios de planes, no.
  const n = yo.calma && new Date().getHours() < 20 ? yo.urgentes : yo.novedades, b = $('#novedades'); $('.cuantos', b)?.remove(); if (n) b.append(el('span', {clase: 'cuantos', 'aria-hidden': 'true'}, n > 99 ? '99' : n));
  b.setAttribute('aria-label', n ? _('Novedades, {0} sin ver', n) : _('Novedades')); $('#escribe .quien').replaceChildren(cara(yo.nombre, yo.foto)); $('nav [data-ir=perfil]').replaceChildren(cara(yo.nombre, yo.foto), el('span', {}, _('Tú')));
}
async function mirarNovedades() { if (!yo || document.hidden) return; try { const r = await api('GET', 'yo'); if (!r.nombre) return fuera(); if (yo) { yo.novedades = r.novedades; yo.urgentes = r.urgentes; pintarNovedades(); mirarPlanes(); alMinuto(); } await refrescar(); } catch {} }
setInterval(mirarNovedades, 6e4); document.addEventListener('visibilitychange', mirarNovedades);

/* Publicaciones */
// De los vídeos que se ven, se mueve uno: el que se ve más entero y, si empatan, el que ya estaba o el más centrado.
const aLaVista = new Map();
const visor = new IntersectionObserver(v => {
  for (const x of v) if (x.intersectionRatio < .5) { aLaVista.delete(x.target); x.target.pause(); } else aLaVista.set(x.target, x.intersectionRatio > .97 ? 1 : x.intersectionRatio);
  const lejos = x => { const r = x.getBoundingClientRect(); return Math.abs(r.top + r.height / 2 - innerHeight / 2); };
  for (const x of aLaVista.keys()) if (!x.isConnected) aLaVista.delete(x);
  const [mejor] = [...aLaVista.keys()].filter(x => x.solo && !x.parado).sort((a, b) => aLaVista.get(b) - aLaVista.get(a) || a.paused - b.paused || lejos(a) - lejos(b));
  if (mejor?.paused) mejor.solo();
}, {threshold: [.5, .75, .98]});
// Los vídeos empiezan solos y sin sonido, salvo que el móvil pida menos movimiento o menos datos.
const solos = () => !matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData;
let conSonido = null;
document.addEventListener('visibilitychange', () => document.querySelectorAll('.medio video').forEach(v => { if (document.hidden) v.pause(); else { visor.unobserve(v); visor.observe(v); } }));
const final = new IntersectionObserver(v => v.forEach(x => { if (x.isIntersecting) { final.unobserve(x.target); const f = x.target.alLlegar; x.target.alLlegar = null; f?.(); } }), {root: document, rootMargin: '100% 0px'});
// Cuenta como vista cuando ha estado delante un momento, no al pasar de largo.
const vistas = new Set(); let tocaVistas;
// Vale con ver casi media publicación o, si es muy alta, con que llene casi media pantalla.
const mirada = new IntersectionObserver(v => v.forEach(x => {
  const ve = x.intersectionRatio >= .4 || x.intersectionRect.height >= .4 * (x.rootBounds?.height || innerHeight);
  if (!ve) { clearTimeout(x.target.toca); x.target.toca = 0; } else if (!x.target.toca) x.target.toca = setTimeout(() => { mirada.unobserve(x.target); if (!yo || !x.target.isConnected) return; vistas.add(Number(x.target.dataset.id)); clearTimeout(tocaVistas); tocaVistas = setTimeout(enviarVistas, 1500); }, 700);
}), {threshold: Array.from({length: 26}, (_, i) => i / 25)});
async function enviarVistas() {
  const de = yo?.nombre;
  const ids = [...vistas].slice(0, 100); if (!ids.length || !yo) return; ids.forEach(i => vistas.delete(i));
  await motor.pide('/api/vistas', {method: 'PUT', keepalive: true, headers: {'X-App': '1', 'Content-Type': 'application/json'}, body: JSON.stringify({ids})}).then(r => { if (r.status >= 500) throw 0; }).catch(() => { if (yo?.nombre === de) ids.forEach(i => vistas.add(i)); });
}
document.addEventListener('visibilitychange', () => { if (document.hidden) enviarVistas(); });

// Una foto que no llega no se queda esperando para siempre.
document.addEventListener('error', e => e.target.closest?.('.medio')?.classList.add('lista'), true);
// La publicación toma la forma de su foto o su vídeo: ni bandas ni recortes. Si hay varias, manda la primera.
function ajustar(e, w, h) {
  const m = e.closest('.medio'), entre = (a, x, b) => Math.min(b, Math.max(a, x)); if (!m || !w || !h) return;
  const tira = $('.tira', m), una = tira ? $('img', tira) : e;
  if (e === una) for (const x of [m, m.closest('.pub')]) x?.style.setProperty('--r', (tira ? entre(.8, w / h, 1.6) : entre(.5, w / h, 2.4)).toFixed(3));
  const encaja = x => { const a = x.naturalWidth || x.videoWidth, b = x.naturalHeight || x.videoHeight, r = a / b / parseFloat(m.style.getPropertyValue('--r') || 1); if (b) x.classList.toggle('llena', r > .85 && r < 1.18); };
  tira ? tira.querySelectorAll('img').forEach(encaja) : encaja(e); m.classList.add('lista');
}
function video(src, dice, solo = true) {
  const v = el('video', {src: src + '#t=0.1', preload: 'metadata', playsInline: true, loop: true, muted: true});
  v.setAttribute('aria-label', dice || _('Vídeo')); v.onloadedmetadata = () => ajustar(v, v.videoWidth, v.videoHeight);
  const b = el('button', {type: 'button', clase: 'ver', 'aria-label': _('Reproducir')}, el('span', {}, icono('ver')));
  const s = boton('', e => { e.stopPropagation(); conSonido = v.muted; v.muted = !conSonido; }, 'sonido');
  const oye = () => { const t = v.muted ? _('Poner sonido') : _('Quitar sonido'); s.replaceChildren(icono(v.muted ? 'mudo' : 'sonido')); s.title = t; s.setAttribute('aria-label', t); }; v.onvolumechange = oye; oye();
  // Si el navegador no deja empezar con sonido, empieza sin él.
  const toca = async () => { document.querySelectorAll('.medio video').forEach(x => { if (x !== v) x.pause(); }); v.muted = !(conSonido ?? !solos()); try { await v.play(); } catch (e) { if (e.name !== 'NotAllowedError' || v.muted) throw e; v.muted = true; await v.play(); } };
  if (solo) v.solo = () => { if (!v.parado && solos()) toca().catch(() => {}); };
  // Si alguien lo para, se queda parado hasta que lo toque.
  b.onclick = () => (v.parado = !v.paused) ? v.pause() : toca().catch(e => { if (e.name !== 'AbortError') nota(_('Este navegador no puede reproducir el vídeo.')); });
  v.onplay = () => { b.replaceChildren(); b.setAttribute('aria-label', _('Parar')); };
  v.onpause = () => { b.replaceChildren(el('span', {}, icono('ver'))); b.setAttribute('aria-label', _('Reproducir')); };
  visor.observe(v);
  return [v, b, s];
}
const descripcionesDe = p => JSON.parse(p.descripciones || '[]');
const fotosDe = p => [p.archivo, ...JSON.parse(p.otras || '[]')];
function imagenes(p, alt = p.texto || _('Foto de {0}', p.nombre)) {
  const todas = fotosDe(p), n = todas.length, dice = descripcionesDe(p);
  const fotos = todas.map((a, i) => el('img', {src: motor.medio(a), alt: (dice[i] || alt) + (n > 1 ? '. ' + _('Foto {0} de {1}', i + 1, n) : ''), loading: 'lazy', decoding: 'async', onload: e => ajustar(e.target, e.target.naturalWidth, e.target.naturalHeight)}));
  if (n === 1) return fotos;
  // Se pasan de lado con el dedo; el contador también avanza, para quien usa ratón o teclado.
  const tira = el('div', {clase: 'tira'}, ...fotos.map(f => el('div', {}, f))), cual = () => tira.clientWidth ? Math.round(Math.abs(tira.scrollLeft) / tira.clientWidth) : 0;
  const cuenta = boton('', e => { e.stopPropagation(); tira.scrollTo({left: (document.dir === 'rtl' ? -1 : 1) * (cual() + 1) % n * tira.clientWidth, behavior: suave()}); }, 'cuantas');
  const pinta = () => { const t = _('{0} de {1}', cual() + 1, n); if (cuenta.textContent !== t) { cuenta.textContent = t; cuenta.setAttribute('aria-label', _('Foto {0}. Ver la siguiente', t)); } };
  tira.addEventListener('scroll', pinta, {passive: true}); 
  // Flechas para el ratón; con teclado o lector de pantalla se usa el contador.
  const pasa = paso => { const b = el('button', {type: 'button', clase: 'pasa ' + (paso > 0 ? 'sigue' : 'antes'), tabIndex: -1, 'aria-hidden': 'true', onclick: e => { e.stopPropagation(); tira.scrollTo({left: (document.dir === 'rtl' ? -1 : 1) * (cual() + paso) * tira.clientWidth, behavior: suave()}); }}); return b; }, antes = pasa(-1), sigue = pasa(1);
  const bordes = () => { antes.hidden = !cual(); sigue.hidden = cual() === n - 1; }; tira.addEventListener('scroll', bordes, {passive: true}); pinta(); bordes(); return [tira, cuenta, antes, sigue];
}
function publicacion(p) {
  const edit = el('span', {}, p.editada ? _('Editada') : ''), para = el('span', {}), marca = el('p', {clase: 'ayuda', hidden: !p.duda}), leyenda = el('p', {clase: 'leyenda', hidden: !p.texto}, traducible(el('span', {}, ...rico(p.texto)), p.texto, p.mia));
  const n = [...p.texto].length, src = motor.medio(p.archivo);
  const saludo = boton('', null, 'saludo'), com = boton('', () => { const c = a.parentNode?.querySelector(':scope > .conversa'); if (c) { const i = $('form input', c); if (i) i.focus(); else c.scrollIntoView({block: 'nearest', behavior: suave()}); } else comentarios(p, () => { pinta(); igualar(p); }); }, 'comentar');
  const cinta = botonIcono('guardar', _('Guardar'), intenta(async () => { if (guardando) return; guardando = true; const s = p.guardada ? 0 : 1; try { await api(s ? 'PUT' : 'DELETE', 'guardar/' + p.id); p.guardada = s; pinta(); igualar(p); nota(p.guardada ? _('Guardada. Está en Tú, Cuenta') : _('Quitada de guardadas')); } finally { guardando = false; } }), 'cinta'); let guardando = false;
  const pinta = () => {
    saludo.replaceChildren(icono('hola'), p.mia ? p.holas === 1 ? _('1 hola') : _('{0} holas', p.holas) : 'Hola'); if (!p.mia) saludo.setAttribute('aria-label', _('Decir hola'));
    cinta.setAttribute('aria-pressed', !!p.guardada);
    if (p.mia) saludo.hidden = !p.holas; else saludo.setAttribute('aria-pressed', !!p.saludada);
    // Sin permiso para comentar, solo se pueden leer los que haya.
    const dice = p.comentarios === 1 ? _('1 comentario') : _('{0} comentarios', p.comentarios); com.replaceChildren(icono('comentar'), p.comentarios ? String(p.comentarios) : ''); com.title = p.puedo ? _('Comentar') : _('Comentarios'); com.setAttribute('aria-label', !p.puedo ? dice : p.comentarios ? _('Comentar') + ', ' + dice : _('Comentar')); com.hidden = !p.puedo && !p.comentarios;
    marca.replaceChildren(icono('ayuda'), p.resuelta ? _('Resuelta') : _('Pide ayuda')); marca.classList.toggle('hecha', !!p.resuelta); votar?.pinta();
    para.textContent = p.solo ? (p.mia ? _('Para la gente que sigues') : _('Para la gente que sigue')) : ''; pintaPlan();
  };
  const plan = p.cita && el('div', {clase: 'plan'}, icono('plan'), el('b', {}, cuando(p.cita)), el('span', {}));
  const votar = p.opciones && encuesta(p), delDia = p.dia != null;
  let antes = '';
  const pintaPlan = () => {
    if (!plan) return;
    const ahora = [cuando(p.cita), p.van, p.voy, p.cita < Date.now()].join(); if (ahora === antes) return; antes = ahora; $('b', plan).textContent = cuando(p.cita);
    plan.lastChild.replaceChildren(p.mia ? p.van ? boton(p.van === 1 ? _('Va 1') : _('Van {0}', p.van), quienesVan) : '' : p.cita < Date.now() ? _('Ya ha empezado') : el('button', {type: 'button', 'aria-pressed': !!p.voy, onclick: apuntar}, _('Voy')));
  };
  const quienesVan = intenta(async () => { const {personas} = await api('GET', 'van/' + p.id); abrir(el('h2', {}, _('Quién va')), el('p', {clase: 'texto'}, _('Solo lo ves tú.')), el('div', {id: 'hilo'}, ...nombres(personas, _('Todavía nadie.'))), cerrar()); });
  const apuntar = intenta(async () => {
    const s = p.voy ? 0 : 1, b = $('button', plan); b.disabled = true;
    try { await api(s ? 'PUT' : 'DELETE', 'voy/' + p.id); p.voy = s; igualar(p); nota(s ? _('Hecho. Solo lo sabe {0}', p.nombre) : _('Ya no vas')); mirarPlanes(); } finally { b.disabled = false; pinta(); if (a.isConnected) $('.plan button', a)?.focus({preventScroll: true}); }
  });
  let ocupado = false;
  const saludar = async () => {
    if (ocupado) return; ocupado = true;
    const cambia = () => { p.saludada = p.saludada ? 0 : 1; pinta(); };
    cambia(); if (p.saludada) asoma(a);
    try { await api(p.saludada ? 'PUT' : 'DELETE', 'hola/' + p.id); igualar(p); if (p.saludada && p.puedo) pista(); } catch (e) { cambia(); nota(e.message); }
    ocupado = false;
  };
  saludo.onclick = p.mia ? () => saludos(p) : () => { if (largo) largo = false; else saludar(); };
  // Mantener pulsado abre el lienzo. Quien no pueda mantener pulsado lo tiene también en «Más».
  let largo = false, espera;
  if (!p.mia && p.puedo) {
    const suelta = () => clearTimeout(espera);
    saludo.onpointerdown = e => { largo = false; if (e.button) return; clearTimeout(espera); espera = setTimeout(() => { largo = true; document.addEventListener('pointerup', () => setTimeout(() => largo = false, 60), {once: true, capture: true}); navigator.vibrate?.(12); aMano(p, a); }, 450); };
    saludo.onpointerup = saludo.onpointerleave = saludo.onpointercancel = suelta; saludo.oncontextmenu = e => e.preventDefault();
  }
  // Dos toques sobre la foto o el texto también dicen hola. Nunca lo quitan.
  let toque = 0;
  const dos = p.mia || delDia ? null : e => { const t = e.timeStamp; if (t - toque < 320) { toque = 0; if (p.saludada) asoma(a); else saludar(); } else toque = t; };
  pinta();
  // En Inicio los textos de muchas líneas salen recortados; enteros, al abrirlos.
  const larga = p.texto.split('\n').length > (p.tipo === 'texto' ? 12 : 6);
  const a = el('article', {clase: larga ? 'pub recorta' : 'pub'},
    el('div', {clase: 'autor'}, el('button', {type: 'button', onclick: () => ir('perfil', p.nombre)}, cara(p.nombre, p.cara), p.nombre), hace(p.creada), edit, para, botonIcono('mas', _('Más'), () => opciones(p), 'opc')),
    delDia && vista !== 'dia' && boton(_('El hola del día'), () => ir('dia', String(p.dia)), 'pregunta'),
    p.pregunta != null && !(vista === 'pregunta' && persona === String(p.pregunta)) && boton(preguntaDe(p.pregunta), () => ir('pregunta', String(p.pregunta)), 'pregunta'),
    !!p.grupo && !(vista === 'grupo' && persona === String(p.grupo)) && el('button', {type: 'button', clase: 'pregunta en-grupo', onclick: () => ir('grupo', String(p.grupo))}, icono('gente'), p.grupo_nombre), marca, !!p.porque && boton(razon(p), () => porQue(p), 'pregunta porque'),
    p.tipo === 'texto' ? el('div', {clase: `dicho t${tonoDe(p)}` + (n > 280 ? ' largo' : n > 90 ? ' medio-largo' : ''), onclick: dos}, traducible(el('p', {}, ...rico(p.texto)), p.texto, p.mia))
      : el('div', {clase: `medio t${tonoDe(p)}`, onclick: p.tipo === 'foto' ? dos : null}, ...(p.tipo === 'foto' ? imagenes(p) : video(src, descripcionesDe(p)[0]))),
    votar?.caja, plan,
    el('div', {clase: 'pie'},
      el('div', {clase: 'acciones'}, delDia ? flechas(p) : saludo, com, cinta),
      p.tipo !== 'texto' && leyenda, larga && boton(_('Ver entero'), () => ir('una', p.id), 'entero'),
      !!p.caduca && !p.cita && el('p', {clase: 'caduca'}, _('Se borra en {0}', falta(p.caduca)))));
  a.dataset.id = p.id; a.dataset.de = p.nombre; a.datos = p; a.pinta = pinta; a.pintaPlan = pintaPlan; mirada.observe(a);
  return a;
}
// El hola del día se sube o se baja con flechas. Nadie ve qué ha votado cada persona.
const diaDeHoy = () => Math.floor(Date.now() / 864e5); let votando = false;
function flechas(p) {
  const n = el('b', {}), caja = el('div', {clase: 'flechas'}), pasado = p.dia !== diaDeHoy(); caja.setAttribute('role', 'group');
  const da = (v, icono, dice) => { const b = botonIcono(icono, dice, intenta(async () => {
    if (votando) return; votando = true;
    try { const r = p.flecha === v ? await api('DELETE', 'flecha/' + p.id) : await api('PUT', 'flecha/' + p.id, {v}); document.querySelectorAll(`.flechas[data-f="${p.id}"]`).forEach(x => x.pon(r)); } finally { votando = false; }
  })); b.disabled = !!p.mia || pasado; return b; };
  const sube = da(1, 'arriba', _('Que suba')), baja = da(-1, 'abajo', _('Que baje'));
  caja.pon = r => { p.puntos = r.puntos; p.flecha = r.flecha; n.textContent = p.puntos; caja.setAttribute('aria-label', _('Puntos: {0}', p.puntos)); sube.setAttribute('aria-pressed', p.flecha === 1); baja.setAttribute('aria-pressed', p.flecha === -1); };
  caja.dataset.f = p.id; caja.append(sube, n, baja); caja.pon(p); return caja;
}
// Arriba del todo en Inicio, el que va primero.
function tarjetaDia(d) {
  const p = d.publicaciones[0], mio = d.mio == null && (p ? botonIcono('subir', _('Escribir el mío'), escribirDia, 'oscuro') : boton(_('Decir el primero'), escribirDia, 'oscuro'));
  return el('section', {clase: 'deldia t4'}, el('div', {clase: 'fila-dia'}, el('h2', {}, p ? el('button', {type: 'button', title: _('Ver todos'), onclick: () => ir('dia', String(d.dia))}, _('El hola del día'), icono('seguir')) : _('El hola del día')), !!p && mio),
    ...(p ? [el('button', {type: 'button', clase: 'va-primero' + ([...p.texto].length > 90 ? ' largo' : ''), onclick: () => ir('una', p.id)}, p.texto), el('div', {clase: 'quien-va'}, el('button', {type: 'button', onclick: () => ir('perfil', p.nombre)}, cara(p.nombre, p.cara), p.nombre), flechas(p))] : [el('p', {}, _('Hoy todavía no lo ha dicho nadie.'))]),
    !p && mio);
}
let aMedias = '';
function escribirDia() {
  const c = el('textarea', {maxLength: 280, rows: 4, value: aMedias, 'aria-label': _('El hola del día'), placeholder: _('Lo que le dirías hoy a todo el mundo')}), cuenta = el('small', {}), err = el('p', {clase: 'error'}), b = el('button', {clase: 'lleno'}, _('Publicar')); err.setAttribute('role', 'alert');
  const mira = () => { aMedias = c.value; cuenta.textContent = 280 - [...c.value].length; }; c.oninput = mira; mira();
  const f = el('form', {clase: 'escribe-dia', onsubmit: async e => { e.preventDefault(); if (b.disabled) return; const quien = yo.nombre; b.disabled = true; err.textContent = '';
    try { const r = await api('POST', 'dia', {texto: c.value}); if (yo?.nombre !== quien) return; aMedias = ''; inicio.replaceChildren(); ir('dia', String(r.dia)); nota(_('Publicado')); } catch (e) { err.textContent = e.message; b.disabled = false; } }}, c, el('div', {clase: 'fila'}, cuenta, b), err);
  abrir(el('h2', {}, _('El hola del día')), el('p', {clase: 'texto'}, _('Uno por persona. El que más gusta sale el primero, y mañana se empieza de cero.')), f, cerrar()); c.focus();
}
async function cargarDia(dia, orden = 'votados') {
  const n = Number(dia), hoyEs = n === diaDeHoy(), caja = el('div', {clase: 'respuestas lista-dia'}, espera('feed')), sigue = () => vista === 'dia' && persona === dia && caja.isConnected, vistos = new Set(); let van = 0;
  const elige = (o, t) => el('button', {type: 'button', 'aria-pressed': o === orden, onclick: () => { if (o !== orden) cargarDia(dia, o).then(() => $('.orden [aria-pressed=true]', perfil)?.focus({preventScroll: true})); }}, t), arriba = el('div', {clase: 'cab-dia'});
  const cab = el('header', {}, volver ? botonIcono('volver', _('Volver'), () => history.back(), 'atras') : boton(_('Ver todo'), () => ir('inicio')), el('h1', {}, _('El hola del día')));
  perfil.replaceChildren(cab, arriba, caja); $('button', cab).focus({preventScroll: true});
  const pide = async () => {
    const r = await traer(`dia/${n}?orden=${orden}&desde=${van}`); if (!sigue()) return; const lista = r.publicaciones.filter(p => !vistos.has(p.id));
    if (!van) {
      arriba.replaceChildren(el('p', {clase: 'texto'}, hoyEs ? _('Uno por persona. El que más gusta sale el primero, y mañana se empieza de cero.') + ' ' + _('Quedan {0}.', falta((n + 1) * 864e5)) : fecha(new Date(n * 864e5), {weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC'})),
        ...(hoyEs && r.mio == null ? [boton(r.publicaciones.length ? _('Escribir el mío') : _('Decir el primero'), escribirDia, 'lleno')] : []), ...(r.publicaciones.length > 1 ? [el('div', {clase: 'orden'}, elige('votados', _('Los que más gustan')), elige('nuevos', _('Los últimos')))] : []));
      caja.className = 'respuestas lista-dia ' + orden; caja.replaceChildren(...(r.publicaciones.length ? [] : [el('p', {clase: 'texto'}, hoyEs ? _('Hoy todavía no lo ha dicho nadie.') : _('Ese día no escribió nadie.'))]));
    }
    van += r.publicaciones.length; lista.forEach(p => vistos.add(p.id)); caja.append(...lista.map(publicacion));
    if (r.mas) { const b = boton(_('Ver más'), intenta(async () => { b.disabled = true; try { await pide(); b.remove(); } finally { b.disabled = false; } }), 'mas'); caja.append(b); }
    else if (r.ayer) caja.append(boton(_('Ver el día anterior'), () => ir('dia', String(n - 1)), 'mas'));
  };
  try { await pide(); } catch (e) { if (sigue()) caja.replaceChildren(el('p', {clase: 'texto'}, e.message), boton(_('Probar otra vez'), () => cargarDia(dia, orden), 'borde')); }
}
// Lo de gente que no sigues dice siempre por qué está ahí.
// Una encuesta se contesta de un toque. El resultado sale al votar, y nadie ve qué ha votado cada persona.
function encuesta(p) {
  const ops = JSON.parse(p.opciones), pie = el('small', {}), caja = el('div', {clase: 'encuesta'}); let ocupado = false; caja.setAttribute('role', 'group'); caja.setAttribute('aria-label', _('Encuesta'));
  const filas = ops.map((o, i) => { const f = el('button', {type: 'button', onclick: intenta(async () => {
    if (ocupado) return; ocupado = true; const quita = p.voto === i;
    try { const r = quita ? (await api('DELETE', 'voto/' + p.id), {voto: null, votos: null}) : await api('PUT', 'voto/' + p.id, {opcion: i}); p.voto = r.voto; p.votos = r.votos; igualar(p); pinta(); } finally { ocupado = false; }
  })}, el('i'), el('span', {}, o), el('b')); f.disabled = !!p.mia; return f; });
  const pinta = () => {
    const v = p.votos && JSON.parse(p.votos), total = v ? Object.values(v).reduce((a, b) => a + b, 0) : 0, max = v ? Math.max(0, ...Object.values(v)) : 0; caja.classList.toggle('vista', !!v);
    filas.forEach((f, i) => { const n = v?.[i] || 0, c = total ? Math.round(n / total * 100) : 0; f.style.setProperty('--c', c / 100); f.classList.toggle('gana', !!n && n === max); $('b', f).textContent = v ? c + ' %' : ''; if (!p.mia) f.setAttribute('aria-pressed', p.voto === i); });
    pie.textContent = v ? (total === 1 ? _('1 voto') : _('{0} votos', total)) + '. ' + _('Nadie ve qué ha votado cada persona.') : _('Verás el resultado al votar. Nadie ve qué votas.');
  };
  pinta(); caja.append(...filas, pie); return {caja, pinta};
}
const razon = ({nombre, porque: {tipo, dato}}) => tipo === 'autor' ? _('Te interesó algo de {0}', nombre) : tipo === 'grupo' ? _('Estáis en el grupo {0}', dato) : tipo === 'oficio' ? _('Tiene que ver con lo que haces: «{0}»', dato) : tipo === 'palabra' ? _('Te interesó algo con «{0}»', dato) : _('Es de hace poco');
const porQue = p => abrir(el('h2', {}, _('Por qué lo ves')), el('p', {}, razon(p)), el('p', {clase: 'texto'}, _('Lo elegimos con lo que haces tú: a qué dices hola, qué comentas, qué guardas, a qué te dedicas y en qué grupos estás. No cuenta cuántos holas tiene.')),
  boton(_('Menos así'), intenta(async () => { await api('PUT', 'menos/' + p.id); hoja.close(); quitar(`.pub[data-id="${p.id}"]`); nota(_('Hecho. Verás menos así')); })),
  boton(_('Seguir a {0}', p.nombre), intenta(async () => { await api('PUT', 'seguir/' + encodeURIComponent(p.nombre)); hoja.close(); pintarLado(true); nota(_('Ahora sigues a {0}', p.nombre)); })),
  boton(_('Cómo elegimos lo que ves'), comoElegimos), cerrar());
const comoElegimos = () => abrir(el('h2', {}, _('Cómo elegimos lo que ves')), el('p', {clase: 'texto'}, _('Primero sale lo nuevo de la gente que sigues y de tus grupos, por orden de hora. Cuando se acaba, te lo decimos.')),
  el('p', {clase: 'texto'}, _('Después, si quieres, ves a gente que no sigues. Va antes lo que se parece a lo que te ha gustado, a lo que haces y a tus grupos. Si dices «Menos así», sale menos.')),
  el('p', {clase: 'texto'}, _('En «Siguiendo» solo sale la gente que sigues.') + ' ' + _('En «Amigos», solo la gente con la que os seguís los dos.')),
  el('p', {clase: 'texto'}, _('El hola del día va aparte: mandan las flechas y, si están igualados, cuánta gente lo comenta.')),
  boton(_('Olvidar mis «Menos así»'), intenta(async () => { await api('DELETE', 'menos'); hoja.close(); vaciar(); nota(_('Hecho')); })), cerrar());
// La misma publicación puede estar en Inicio y abierta aparte.
// Con la app abierta pasan las horas: fechas al día, y fuera lo que ya se ha borrado.
function alMinuto() {
  for (const a of document.querySelectorAll('.pub')) { const p = a.datos; if (!p?.caduca) continue; if (p.caduca <= Date.now()) { if (!hoja.open) quitar(`.pub[data-id="${p.id}"]`); continue; } a.pintaPlan(); const c = $('.caduca', a); if (c) c.textContent = _('Se borra en {0}', falta(p.caduca)); }
}
// Lo que tienes a menos de un día, a mano encima de Inicio.
async function mirarPlanes() {
  const quien = yo?.nombre, b = $('#cerca'); let r; try { r = await api('GET', 'planes'); } catch { return; } if (!yo || yo.nombre !== quien) return;
  const p = r.planes.find(x => x.cita < Date.now() + 864e5); b.hidden = !p; if (!p) return;
  b.replaceChildren(icono('plan'), el('b', {}, cuando(p.cita)), el('span', {}, p.texto)); b.onclick = () => ir('una', String(p.id));
}
const tusPlanes = intenta(async () => {
  const {planes} = await api('GET', 'planes');
  abrir(el('h2', {}, _('Tus planes')), el('p', {clase: 'texto'}, planes.length ? _('Los que propones y a los que vas.') : _('Cuando propongas un plan o digas «Voy», lo verás aquí.')), el('div', {id: 'hilo'}, ...planes.map(p => el('button', {type: 'button', clase: 'cita', onclick: () => ir('una', String(p.id))}, el('b', {}, cuando(p.cita)), el('span', {}, p.texto)))), cerrar());
});
function igualar(p) { for (const a of document.querySelectorAll(`.pub[data-id="${p.id}"]`)) { Object.assign(a.datos, {saludada: p.saludada, guardada: p.guardada, voy: p.voy, voto: p.voto, votos: p.votos, comentarios: p.comentarios, resuelta: p.resuelta, ...(p.mia && {solo: p.solo, comentan: p.comentan, descripciones: p.descripciones})}); a.pinta(); } }
function asoma(a, t) { $('.asoma', a)?.remove(); const s = t ? el('div', {clase: 'asoma mano'}, dibujado(t)) : el('img', {clase: 'asoma', src: 'hola.svg', alt: ''}); $('.medio,.dicho', a).append(s); setTimeout(() => s.remove(), t ? 2600 : 900); }
const saludos = intenta(async p => {
  const {personas} = await api('GET', 'holas/' + p.id), aMano = personas.filter(x => x.trazo), resto = personas.filter(x => !x.trazo);
  abrir(el('h2', {}, _('Te han dicho hola')), el('p', {clase: 'texto'}, _('Solo lo ves tú.')), el('div', {id: 'hilo'}, !!aMano.length && el('div', {clase: 'aMano'}, ...aMano.map(x => {
    const lamina = el('button', {type: 'button', clase: 'lamina t1'}), pinta = () => lamina.replaceChildren(dibujado(x.trazo)); lamina.onclick = pinta; pinta(); lamina.setAttribute('aria-label', _('Hola de {0}, escrito a mano', x.nombre));
    return el('div', {}, lamina, el('div', {clase: 'fila'}, boton(x.nombre, () => ir('perfil', x.nombre)), botonIcono('mas', _('Más'), () => abrir(
      boton(_('Avisar de un problema'), () => motivos(async t => { await api('POST', 'avisar-trazo/' + p.id, {nombre: x.nombre, trazo: x.trazo, sello: x.sello, motivo: t}); hoja.close(); nota(_('Gracias. Te diremos qué decidimos')); })), boton(_('Bloquear a {0}', x.nombre), () => bloquear(x.nombre)), cerrar()))));
  })), ...(resto.length || !aMano.length ? nombres(resto, _('Todavía nadie.')) : [])), cerrar());
});

/* Hola a mano */
// Un trazo es «x,y x,y|x,y …» en un lienzo de 320 × 200. Se vuelve a escribir solo, en el orden en que se hizo.
function dibujado(t, quieto) {
  const rayas = t.split('|').map(r => r.split(' ').map(p => p.split(',').map(Number)));
  const s = trazo('0 0 320 200', rayas.map(r => { let d = 'M' + r[0]; for (let i = 1; i < r.length - 1; i++) d += `Q${r[i]} ${(r[i][0] + r[i + 1][0]) / 2},${(r[i][1] + r[i + 1][1]) / 2}`; const u = r.at(-1); return d + `L${r.length > 1 ? u : [u[0] + .1, u[1]]}`; }));
  s.setAttribute('class', 'dibujado'); if (quieto) return s;
  const largo = r => 20 + r.reduce((n, p, i) => n + (i ? Math.hypot(p[0] - r[i - 1][0], p[1] - r[i - 1][1]) : 0), 0), todo = rayas.reduce((n, r) => n + largo(r), 0), dura = Math.min(1600, 400 + todo); let va = 0;
  [...s.children].forEach((p, i) => { const l = largo(rayas[i]) / todo * dura; p.setAttribute('pathLength', 1); p.style.animationDuration = l + 'ms'; p.style.animationDelay = va + 'ms'; va += l; });
  s.classList.add('escribe'); return s;
}
function aMano(p, a) {
  const rayas = []; let raya = null, ahora = null;
  const hueco = el('div', {clase: 'lienzo-mano t' + tonoDe(p)}, el('span', {'aria-hidden': 'true'}, _('Escríbelo aquí'))), codigo = () => rayas.map(r => r.map(x => x.join()).join(' ')).join('|');
  hueco.setAttribute('role', 'img'); hueco.setAttribute('aria-label', _('Escríbelo aquí'));
  const listo = () => { enviar.disabled = borra.disabled = !rayas.length; $('span', hueco).hidden = !!rayas.length; };
  const punto = e => { const r = hueco.getBoundingClientRect(), n = (x, m) => Math.max(0, Math.min(m, Math.round(x * m))); return [n((e.clientX - r.left) / r.width, 320), n((e.clientY - r.top) / r.height, 200)]; };
  const pinta = () => { const s = dibujado(codigo().split('|').at(-1), true); ahora ? ahora.replaceWith(s) : hueco.append(s); ahora = s; };
  hueco.onpointerdown = e => { if (raya || e.button || rayas.length >= 80 || codigo().length > 8000) return; hueco.setPointerCapture(e.pointerId); raya = e.pointerId; ahora = null; rayas.push([punto(e)]); pinta(); listo(); };
  hueco.onpointermove = e => {
    if (raya !== e.pointerId) return; const r = rayas.at(-1);
    for (const x of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const q = punto(x), u = r.at(-1); if (Math.hypot(q[0] - u[0], q[1] - u[1]) >= 3) r.push(q); }
    pinta(); if (codigo().length > 8800) raya = null;
  };
  hueco.onpointerup = hueco.onpointercancel = e => { if (raya === e.pointerId) raya = null; };
  const borra = boton(_('Borrar'), () => { rayas.length = 0; raya = null; hueco.querySelectorAll('svg').forEach(s => s.remove()); listo(); }, 'borde');
  const enviar = boton(_('Enviar'), intenta(async () => {
    const t = codigo(); enviar.disabled = true;
    try { await enHoja(() => api('PUT', 'trazo/' + p.id, {trazo: t}), () => { p.saludada = 1; igualar(p); if (a?.isConnected) asoma(a, t); nota(_('Enviado. Solo lo ve {0}', p.nombre)); }); } finally { enviar.disabled = false; }
  }), 'lleno');
  listo(); abrir(el('h2', {}, _('Escribe hola a mano')), el('p', {clase: 'texto'}, _('Solo lo verá {0}.', p.nombre)), hueco, el('div', {clase: 'fila'}, borra, enviar), cerrar());
}
// Una vez, al decir el primer hola, se cuenta que también se puede escribir.
const pista = () => { try { if (localStorage.getItem('pista-mano')) return; localStorage.setItem('pista-mano', 1); } catch { return; } nota(_('Mantén pulsado «Hola» y lo escribes a mano')); };
const vacio = (d, titulo, ...resto) => el('div', {clase: 'vacio'}, dibujo(d), el('h1', {}, titulo), ...resto);
// Mientras carga se ve la forma de lo que viene.
const espera = que => { const s = el('div', {clase: 'espera ' + que}, el('span', {clase: 'oculto'}, _('Cargando')), ...Array.from({length: {feed: 2, perfil: 1, lista: 6}[que]}, () => el('div', {}, el('i'), el('i'), el('i')))); s.setAttribute('role', 'status'); return s; };
let vuelta = 0;
let cargando = false, tope = 0;
// Lo que llega mientras miras no te mueve de sitio: sale un botón, y lo ves cuando quieras.
async function refrescar() {
  if (!yo || cargando || vista !== 'inicio') return; const v = vuelta;
  await enviarVistas(); const r = await traer(`inicio?de=${de === 'todos' && !sinGente ? 'mios' : de}&ver=nuevas`);
  if (v === vuelta && yo && r.publicaciones.some(p => p.id > tope)) $('#nuevo').hidden = false;
}
async function cargarInicio() {
  const v = ++vuelta; cargando = true;
  try { await traerInicio(v); } finally { if (v === vuelta) cargando = false; }
}
async function traerInicio(v) {
  document.querySelectorAll('#arriba [data-de]').forEach(b => b.setAttribute('aria-pressed', b.dataset.de === de));
  if (!inicio.children.length) inicio.append(espera('feed'));
  fase = 'nuevas'; let r, dia = null;
  try {
    await enviarVistas(); [r, dia] = await Promise.all([traer(pagina()), de === 'todos' ? traer('dia/hoy').catch(() => null) : null]);
    // Quien aún no sigue a nadie empieza por la gente que no sigue.
    sinGente = de === 'todos' && !!r.sinGente;
    if (sinGente && !r.publicaciones.length) { fase = 'otras'; r = await traer('descubre'); if (!r.publicaciones.length) { fase = 'antes'; r = await traer('inicio?de=todos'); } }
  }
  catch (e) { if (v === vuelta && yo) inicio.replaceChildren(vacio('corte', _('No se ha podido cargar'), el('p', {}, e.message), boton(_('Probar otra vez'), () => { inicio.replaceChildren(); cargarInicio(); }, 'lleno'))); return; }
  if (v !== vuelta) return;
  inicio.replaceChildren(); $('#nuevo').hidden = true; puestas.clear(); sitio = 0; if (vista === 'inicio') subeA(0);
  if (dia) inicio.append(tarjetaDia(dia));
  if (!r.publicaciones.length && !r.hay && (de !== 'todos' || sinGente)) return inicio.append(de === 'amigos' ? vacio('gente', _('Aquí verás a tus amigos'), el('p', {}, _('Son la gente con la que os seguís los dos.')), boton(_('Buscar personas'), () => ir('buscar'), 'lleno')) : de === 'seguidos' ? vacio('gente', _('Aquí verás a quien sigas'), boton(_('Buscar personas'), () => ir('buscar'), 'lleno')) : vacio('nada', _('Todavía no hay nada'), el('p', {}, _('Sube tú lo primero.')), boton(_('Subir'), () => ir('subir'), 'lleno')));
  if (fase === 'antes') inicio.append(alDia());
  poner(r, v);
}
// Si se silencia o bloquea a alguien mientras llega una página, se pide otra vez: la que venía de camino aún trae lo suyo.
let callados = 0;
async function traer(ruta) { for (;;) { const n = callados, r = await api('GET', ruta); if (r.hoy?.dia) hoy = r.hoy; if (n === callados) return r; } }
const vaciar = () => { pintarLado(true); ++vuelta; inicio.replaceChildren(); if (yo && vista === 'inicio') cargarInicio(); };
// Primero lo nuevo de quien sigues. Después, «Estás al día». Si quieres, gente que no sigues, y al final lo que ya has visto.
let fase = 'nuevas', sinGente = false; const puestas = new Set();
const pagina = antes => fase === 'otras' ? 'descubre?fuera=' + [...puestas].slice(-400) : `inicio?de=${fase === 'nuevas' && de === 'todos' ? 'mios' : de}${fase === 'nuevas' ? '&ver=nuevas' : ''}${antes ? '&antes=' + antes : ''}`;
// La pregunta de hoy sale al final, cuando ya no queda nada que ver.
let hoy = null, contesto = null, enGrupo = null, pideAyuda = false;
const responderA = dia => { contesto = dia; ir('subir'); $('#fsubir textarea').focus(); };
const tarjetaHoy = () => hoy && el('div', {clase: 'hoy t1'}, el('h2', {}, _('La pregunta de hoy')), el('p', {}, preguntaDe(hoy.dia)), el('div', {}, boton(_('Responder'), () => responderA(hoy.dia), 'oscuro'), !!hoy.hay && boton(_('Ver respuestas'), () => ir('pregunta', String(hoy.dia)))));
const alDia = sigue => el('div', {clase: 'aldia'}, el('h1', {}, _('Estás al día')), el('p', {}, de === 'amigos' ? _('Has visto todo lo nuevo de tus amigos.') : de === 'seguidos' || sigue ? _('Has visto todo lo nuevo de quien sigues.') : _('Has visto todo lo nuevo. Puedes dejar el móvil tranquilo.')), sigue && boton(_('Ver gente que no sigues'), e => { const b = e.currentTarget; if (b.disabled) return; b.disabled = true; sigue(b); }, 'lleno otras'), tarjetaHoy());
function poner(r, v) {
  const nuevas = r.publicaciones.filter(p => !puestas.has(p.id)); nuevas.forEach(p => { puestas.add(p.id); tope = Math.max(tope, p.id); });
  const antes = r.mas && r.publicaciones.length ? r.publicaciones.at(-1).id : 0, primera = fase === 'antes' && nuevas.length && !$('.ya.vistas', inicio);
  if (fase === 'otras' && nuevas.length && !$('.ya.otras', inicio)) inicio.append(el('h2', {clase: 'ya otras'}, _('Gente que no sigues')));
  if (primera) inicio.append(el('h2', {clase: 'ya vistas'}, _('Lo que ya has visto')));
  inicio.append(...nuevas.map(publicacion));
  if (!antes && fase === 'antes') return void ($('.ya.vistas', inicio) && inicio.append(el('div', {clase: 'fin'}, el('p', {}, _('No hay más')), boton(_('Volver arriba'), () => scrollTo({top: 0, behavior: suave()}), 'borde'))));
  if (!antes) {
    if (fase === 'nuevas' && sinGente && r.otras) fase = 'otras';
    else if (fase === 'nuevas' && r.otras) {
      // Aquí se acaba. Lo de gente que no sigues solo sale si lo pides.
      fase = 'otras'; const a = alDia(async b => { try { const s = await traer(pagina()); if (v !== vuelta) return; b.remove(); if (!s.publicaciones.length) fase = 'antes'; const cuantas = inicio.children.length; poner(s.publicaciones.length ? s : await traer(pagina()), v); inicio.children[cuantas]?.scrollIntoView({block: 'start', behavior: suave()}); } catch (e) { b.disabled = false; nota(e.message); } });
      return void inicio.append(a);
    } else { if (!$('.aldia', inicio)) inicio.append(alDia()); fase = 'antes'; }
  }
  const cargar = async () => {
    try { const s = await traer(pagina(antes)); if (v === vuelta) poner(s, v); }
    catch (e) { nota(e.message); setTimeout(() => { const x = inicio.lastElementChild; if (v === vuelta && x) { x.alLlegar = cargar; final.observe(x); } }, 4000); }
  };
  // Si toda la página ya estaba puesta, no hay nada nuevo que esperar a que se vea.
  if (antes && !nuevas.length) return cargar();
  const u = inicio.lastElementChild; u.alLlegar = cargar; final.observe(u);
}

/* Grupos */
const personasDe = n => n === 1 ? _('1 persona') : _('{0} personas', n);
const sello = g => el('span', {clase: 'sello t1', 'aria-hidden': 'true'}, [...g.nombre][0].toLocaleUpperCase(IDIOMA));
const filaGrupo = g => el('button', {type: 'button', onclick: () => ir('grupo', String(g.id))}, el('span', {clase: 'ficha'}, sello(g), el('span', {}, el('b', {}, g.nombre), el('small', {}, (g.dentro ? _('Estás dentro') + ' · ' : '') + personasDe(g.gente)))));
function fichaGrupo(g) {
  const n = el('input', {value: g?.nombre || '', maxLength: 40, required: true, autocomplete: 'off'}), t = el('textarea', {value: g?.texto || '', maxLength: 200, rows: 3, required: true, placeholder: _('Para qué es y qué se cuenta dentro')}), err = el('p', {clase: 'error'}), b = el('button', {clase: 'lleno'}, g ? _('Guardar') : _('Crear grupo')); err.setAttribute('role', 'alert');
  abrir(el('h2', {}, g ? _('Editar el grupo') : _('Crear un grupo')), el('form', {clase: 'pide', onsubmit: async e => {
    e.preventDefault(); if (b.disabled) return; b.disabled = true; err.textContent = '';
    try { const r = await api(g ? 'PUT' : 'POST', g ? 'grupo/' + g.id : 'grupos', {nombre: n.value, texto: t.value}); hoja.close(); if (g) { vaciar(); cargarGrupo(String(g.id)); nota(_('Guardado')); } else ir('grupo', String(r.id)); } catch (x) { err.textContent = x.message; } finally { b.disabled = false; }
  }}, el('label', {}, _('Nombre del grupo'), n), el('label', {}, _('De qué va'), t), !g && el('p', {clase: 'texto'}, _('Lo puede ver y entrar cualquiera. Tú decides qué se queda y quién sale.')), err, b), cerrar()); n.focus();
}
const quienHay = intenta(async g => {
  const {personas} = await api('GET', 'miembros/' + g.id);
  abrir(el('h2', {}, _('Quién está')), el('div', {id: 'hilo'}, ...personas.map(p => el('div', {clase: 'alguien'}, el('button', {type: 'button', clase: 'quien', onclick: () => ir('perfil', p.nombre)}, ficha(p)),
    g.mio && !p.yo && boton(p.fuera ? _('Dejar volver') : _('Sacar'), p.fuera ? intenta(async () => { await api('POST', 'echar/' + g.id, {nombre: p.nombre, fuera: false}); nota(_('Hecho')); await quienHay(g); })
      : () => confirmar(_('¿Sacar a {0} del grupo?', p.nombre), _('Sacar'), async () => { await api('POST', 'echar/' + g.id, {nombre: p.nombre, fuera: true}); vaciar(); cargarGrupo(String(g.id)); nota(_('Hecho')); }), 'borde')))), cerrar());
});
async function cargarGrupo(id) {
  const caja = el('div', {clase: 'respuestas'}, espera('feed')), atras = volver ? botonIcono('volver', _('Volver'), () => history.back(), 'atras') : boton(_('Ver todo'), () => ir('inicio')), cab = el('header', {}, atras);
  const sigue = () => vista === 'grupo' && persona === id; perfil.replaceChildren(cab, caja); if (!hoja.open) atras.focus({preventScroll: true});
  const pinta = g => {
    document.title = g.nombre;
    const entra = boton(_('Entrar en el grupo'), intenta(async () => { entra.disabled = true; try { await api('PUT', 'miembro/' + id); vaciar(); if (sigue()) cargarGrupo(id); } finally { entra.disabled = false; } }), 'lleno');
    const salir = () => { const hacer = async () => { await api('DELETE', 'miembro/' + id); vaciar(); if (g.mio) ir('buscar'); else if (sigue()) cargarGrupo(id); nota(_('Has salido del grupo')); }; confirmar(g.mio ? g.gente > 1 ? _('¿Salir? Lo llevará quien más tiempo lleva dentro.') : _('¿Salir? Como no hay nadie más, el grupo se borra.') : _('¿Salir del grupo?'), _('Salir del grupo'), hacer); };
    cab.className = 'tapa t4'; cab.replaceChildren(atras, el('div', {clase: 'quien-es' + (g.nombre.length > 12 ? ' largo' : '')}, sello(g), el('div', {}, el('h1', {}, g.nombre), el('p', {}, personasDe(g.gente)))), traducible(el('p', {}, ...rico(g.texto)), g.texto, g.mio),
      el('div', {clase: 'botones'}, g.dentro ? boton(_('Publicar aquí'), () => { enGrupo = g.id; ir('subir'); $('#fsubir textarea').focus(); }, 'lleno') : g.echado ? el('p', {clase: 'texto'}, _('Quien lleva el grupo no te deja entrar.')) : entra, boton(_('Más'), () => abrir(
        !!g.dentro && boton(_('Quién está'), () => quienHay(g)), !!g.mio && boton(_('Editar el grupo'), () => fichaGrupo(g)), 
        !g.mio && boton(_('Avisar de un problema'), () => motivos(async t => { await api('POST', 'avisar-grupo/' + id, {motivo: t}); hoja.close(); vaciar(); ir('buscar'); nota(_('Gracias. Te diremos qué decidimos')); })),
        !!g.dentro && boton(_('Salir del grupo'), salir), !!g.mio && boton(_('Borrar el grupo'), () => confirmar(_('¿Borrar el grupo? Lo publicado se queda en el perfil de cada persona.'), _('Borrar'), async () => { await api('DELETE', 'grupo/' + id); vaciar(); ir('buscar'); nota(_('Borrado')); }), 'peligro'), cerrar()))));
  };
  const pide = async antes => {
    const r = await traer('grupo/' + id + (antes ? '?antes=' + antes : '')); if (!sigue()) return;
    if (!antes) { pinta(r.grupo); caja.replaceChildren(...(r.publicaciones.length ? [] : [el('p', {clase: 'texto'}, _('Todavía no hay nada'))])); }
    const nuevas = r.publicaciones.map(publicacion); caja.append(...nuevas);
    if (r.mas) { const u = nuevas.at(-1), sigueAbajo = async () => { try { await pide(r.publicaciones.at(-1).id); } catch (e) { nota(e.message); setTimeout(() => { if (u.isConnected) { u.alLlegar = sigueAbajo; final.observe(u); } }, 4000); } }; u.alLlegar = sigueAbajo; final.observe(u); }
  };
  try { await pide(); } catch (e) { if (sigue()) caja.replaceChildren(el('p', {clase: 'texto'}, e.message), boton(_('Probar otra vez'), () => cargarGrupo(id), 'borde')); }
}

/* Perfil */
async function cargarPerfil(nombre) {
  const r = await api('GET', 'persona/' + encodeURIComponent(nombre));
  if (!yo || vista !== 'perfil' || (persona || yo.nombre) !== nombre) return;
  const mio = r.nombre === yo.nombre; if (mio) for (const k of ['foto', 'frase', 'oficio', 'busca', 'enlace']) yo[k] = r[k];
  const seguir = boton('', intenta(async () => {
    seguir.disabled = true;
    try { await api(r.sigo ? 'DELETE' : 'PUT', 'seguir/' + encodeURIComponent(r.nombre)); r.sigo = !r.sigo; pinta(); pintarLado(true); if (de !== 'todos') inicio.replaceChildren(); } finally { seguir.disabled = false; }
  }));
  const pinta = () => { seguir.textContent = r.sigo ? _('Siguiendo') : _('Seguir'); seguir.className = r.sigo ? 'borde' : 'lleno'; seguir.setAttribute('aria-pressed', r.sigo); }; pinta();
  const desbloquear = boton(_('Desbloquear'), intenta(async () => { await api('DELETE', 'bloqueo/' + encodeURIComponent(r.nombre)); vaciar(); await cargarPerfil(nombre); }), 'lleno');
  const web = r.enlace && URL.canParse?.(r.enlace) !== false && new URL(r.enlace);
  const caja = el('div'); perfil.replaceChildren(caja); caja.append(el('header', {clase: 'tapa t0'}, el('div', {clase: 'quien-es' + (r.nombre.length > 9 ? ' largo' : '')}, cara(r.nombre, r.foto, 'grande'), el('div', {}, el('h1', {}, r.nombre), r.oficio && el('p', {}, r.oficio))), r.frase && traducible(el('p', {}, ...rico(r.frase)), r.frase, mio),
    !!r.ayudado && el('p', {clase: 'ayuda hecha'}, icono('ayuda'), r.ayudado === 1 ? _('Ha ayudado a 1 persona') : _('Ha ayudado a {0} personas', r.ayudado)),
    !!(r.busca || web) && el('p', {clase: 'datos'}, !!r.busca && el('span', {}, BUSCA[r.busca]), web && fueraDe(web.href, icono('enlace'), (web.host.replace(/^www\./, '') + web.pathname).replace(/\/$/, ''))),
    el('div', {clase: 'botones'}, ...(mio ? [boton(_('Editar'), editar, 'borde'), boton(_('Cuenta'), () => ir('ajustes'))] : r.bloqueada ? [desbloquear] : [seguir, boton(_('Más'), () => abrir(
      boton(_('Avisar de este perfil'), () => motivos(async t => { await api('POST', 'avisar-persona/' + encodeURIComponent(r.nombre), {motivo: t}); hoja.close(); nota(_('Gracias. Te diremos qué decidimos')); })),
      boton(r.avisame ? _('Dejar de avisarme') : _('Avisarme cuando suba algo'), intenta(async () => {
        const s = r.avisame; await enHoja(() => api(s ? 'DELETE' : 'PUT', 'avisame/' + encodeURIComponent(r.nombre)), () => nota(s ? _('Ya no te avisaremos') : _('Lo verás en Novedades. No se lo decimos'))); r.avisame = !s;
      })),
      boton(r.silenciada ? _('Dejar de silenciar') : _('Silenciar a {0}', r.nombre), intenta(async () => {
        const callada = r.silenciada;
        if (callada) await enHoja(() => api('DELETE', 'silencio/' + encodeURIComponent(r.nombre)), () => { vaciar(); nota(_('Volverás a ver lo que suba')); }); else { await silenciar(r.nombre); r.avisame = false; }
        r.silenciada = !callada;
      })), boton(_('Bloquear a {0}', r.nombre), () => bloquear(r.nombre)), cerrar()))]))));
  if (mio) pintarNovedades();
  const rejilla = el('div', {clase: 'rejilla'}), fija = r.fijada; if (r.publicaciones.length || fija) caja.append(rejilla);
  if (fija) { const f = ficheta(fija); f.classList.add('fija'); f.append(el('strong', {}, icono('fijar'), _('Fijada'))); rejilla.append(f); }
  const mas = s => {
    rejilla.append(...s.publicaciones.filter(p => p.id !== fija?.id).map(ficheta));
    if (!s.mas) return;
    const b = boton(_('Ver más'), intenta(async () => { b.disabled = true; try { const t = await api('GET', `persona/${encodeURIComponent(nombre)}?antes=${s.publicaciones.at(-1).id}`); b.remove(); mas(t); } finally { b.disabled = false; } }), 'mas');
    caja.append(b);
  };
  r.publicaciones.length ? mas(r) : !fija && caja.append(el('div', {clase: 'hueca'}, !r.bloqueada && dibujo('nada'), el('p', {clase: 'texto'}, r.bloqueada ? _('Has bloqueado a esta persona.') : mio ? _('Aún no has subido nada.') : _('Aún no ha subido nada.'))));
  subeA(0);
}

function ficheta(p) {
  const src = motor.medio(p.archivo), b = el('button', {type: 'button', clase: p.tipo === 'texto' ? `t${tonoDe(p)}` : '', onclick: () => ir('una', String(p.id))},
    p.tipo === 'texto' ? el('span', {}, p.texto) : p.tipo === 'foto' ? el('img', {src, alt: '', loading: 'lazy', decoding: 'async'}) : el('video', {src: src + '#t=0.1', preload: 'metadata', muted: true, playsInline: true, tabIndex: -1}),
    p.tipo === 'video' ? el('small', {}, icono('ver')) : p.tipo === 'foto' && fotosDe(p).length > 1 && el('small', {}, icono('varias')), !!p.opciones && el('small', {}, icono('encuesta')));
  const dice = descripcionesDe(p)[0];
  b.setAttribute('aria-label', ({texto: '', foto: fotosDe(p).length > 1 ? _('{0} fotos', fotosDe(p).length) + '. ' : _('Foto') + '. ', video: _('Vídeo') + '. '})[p.tipo] + (dice || p.texto || hace(p.creada))); return b;
}

// Para saludarse con quien se tiene delante: su cámara lee el código y abre este perfil.
const enPersona = intenta(async () => {
  if (typeof codigoQR === 'undefined') await new Promise((si, no) => cargar('/qr.js', si, () => no(Error(_('Sin conexión. Prueba otra vez.')))));
  const url = location.origin + './?u=' + encodeURIComponent(yo.nombre), q = codigoQR(url), n = q.length, s = trazo(`-4 -4 ${n + 8} ${n + 8}`, [q.flatMap((f, y) => f.map((b, x) => b ? `M${x} ${y}h1v1h-1z` : '')).join('')]);
  s.removeAttribute('aria-hidden'); s.setAttribute('role', 'img'); s.setAttribute('aria-label', _('Código de tu perfil')); s.setAttribute('class', 'qr');
  const solo = /^(localhost|127\.|\[::1\])/.test(location.hostname);
  abrir(el('h2', {}, _('Salúdate en persona')), el('div', {clase: 'carnet'}, s, el('b', {}, yo.nombre)), el('p', {clase: 'texto'}, solo ? _('Este código solo funciona en este ordenador. Abre Hola en el móvil para enseñarlo.') : _('Quien tenga cuenta y lo enfoque con la cámara del móvil llega a tu perfil.')), !solo && boton(_('Copiar dirección'), () => copiar(url)), cerrar());
});
function editar() {
  const e = editor(true), err = el('p', {clase: 'error'}), b = el('button', {clase: 'lleno'}, _('Guardar')); err.setAttribute('role', 'alert');
  abrir(el('h2', {}, _('Tu perfil')), el('form', {clase: 'pide', onsubmit: async x => {
    x.preventDefault(); b.disabled = true; err.textContent = '';
    try { await e.guardar(); hoja.close(); inicio.replaceChildren(); ir('perfil'); nota(_('Guardado')); } catch (y) { err.textContent = y.message; } finally { b.disabled = false; }
  }}, ...e.campos, err, b), cerrar());
}
async function cargarPregunta(dia) {
  const caja = el('div', {clase: 'respuestas'}, espera('feed')), cab = el('header', {}, volver ? botonIcono('volver', _('Volver'), () => history.back(), 'atras') : boton(_('Ver todo'), () => ir('inicio')), el('h1', {}, preguntaDe(dia)));
  const sigue = () => vista === 'pregunta' && persona === dia; perfil.replaceChildren(cab, caja); $('button', cab).focus({preventScroll: true});
  const pide = async antes => {
    const r = await traer('pregunta/' + dia + (antes ? '?antes=' + antes : '')); if (!sigue()) return;
    if (!antes) caja.replaceChildren(...(r.hoy === true ? [boton(_('Responder'), () => responderA(Number(dia)), 'lleno')] : []));
    if (!antes && !r.publicaciones.length) caja.prepend(el('p', {clase: 'texto'}, _('Todavía no ha contestado nadie.')));
    caja.append(...r.publicaciones.map(publicacion));
    if (r.mas) { const b = boton(_('Ver más'), intenta(async () => { b.disabled = true; try { await pide(r.publicaciones.at(-1).id); b.remove(); } finally { b.disabled = false; } }), 'mas'); caja.append(b); }
  };
  try { await pide(); } catch (e) { if (sigue()) caja.replaceChildren(el('p', {clase: 'texto'}, e.message), boton(_('Probar otra vez'), () => cargarPregunta(dia), 'borde')); }
}
let hablar = false;
async function cargarUna(id) {
  const habla = hablar, zona = el('section', {clase: 'conversa'}); hablar = false;
  let hijo; try { hijo = publicacion(await api('GET', 'publicacion/' + id)); } catch (e) { hijo = el('p', {clase: 'texto'}, e.message); }
  const traer = async () => {
    zona.replaceChildren(el('h2', {}, _('Comentarios')), espera('lista'));
    try { await hilar(hijo.datos, () => igualar(hijo.datos), zona); } catch (e) { zona.replaceChildren(el('h2', {}, _('Comentarios')), el('p', {clase: 'texto'}, e.message), boton(_('Probar otra vez'), traer, 'borde')); }
  };
  if (vista === 'una' && persona === id) perfil.replaceChildren(el('header', {}, volver ? botonIcono('volver', _('Volver'), () => history.back(), 'atras') : boton(_('Ver todo'), () => ir('inicio'))), hijo, ...(hijo.datos ? [zona] : []));
  if (vista === 'una' && persona === id && hijo.datos) traer().then(() => { if (habla && zona.isConnected) zona.scrollIntoView({block: 'nearest', behavior: suave()}); });
  if (vista === 'una' && persona === id && !hoja.open) $('header button', perfil)?.focus({preventScroll: true});
}

/* Hojas */
function abrir(...hijos) { hoja.replaceChildren(...hijos.filter(Boolean)); if (!hoja.open) hoja.showModal(); }
hoja.onclick = e => { if (e.target === hoja) { const r = hoja.getBoundingClientRect(); if (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right) hoja.close(); } };
const cerrar = () => botonIcono('cerrar', _('Cerrar'), () => hoja.close(), 'x');
function confirmar(titulo, accion, hacer) {
  abrir(el('h2', {}, titulo), boton(accion, intenta(async () => { const esta = hoja.firstChild; await hacer(); if (hoja.firstChild === esta) hoja.close(); }), 'peligro solido'), boton(_('Cancelar'), () => hoja.close(), 'texto'));
}
const quitar = sel => {
  pintarLado(true);
  if (vista === 'buscar') buscar(); else $('#v-buscar').replaceChildren();
  guardado = null;
  // Si se va la publicación que carga las siguientes, se encarga la última que quede.
  const fuera = [...document.querySelectorAll(sel)], carga = fuera.find(e => e.alLlegar && e.isConnected && inicio.contains(e));
  fuera.forEach(e => { final.unobserve(e); e.remove(); });
  const u = carga && [...inicio.querySelectorAll('.pub')].at(-1); if (u) { u.alLlegar = carga.alLlegar; final.observe(u); }
  if (!$('.pub', inicio)) cargarInicio().catch(e => nota(e.message)); };
function corregir(p) {
  const c = el('textarea', {value: p.texto, maxLength: 500, rows: 5, 'aria-label': _('Texto')}), err = el('p', {clase: 'error'}), b = el('button', {clase: 'lleno'}, _('Guardar')); err.setAttribute('role', 'alert');
  abrir(el('h2', {}, _('Corregir el texto')), el('form', {clase: 'pide', onsubmit: async e => {
    e.preventDefault(); b.disabled = true; err.textContent = '';
    try {
      Object.assign(p, await api('PUT', 'publicacion/' + p.id, {texto: c.value})); hoja.close(); nota(_('Corregida')); guardado = null;
      let ultima;
      for (const a of document.querySelectorAll(`.pub[data-id="${p.id}"]`)) { const nueva = publicacion(Object.assign(a.datos, {texto: p.texto, editada: p.editada})); if (nueva && a.getClientRects().length) ultima = nueva; nueva.alLlegar = a.alLlegar; if (a.alLlegar) { final.unobserve(a); final.observe(nueva); } a.replaceWith(nueva); }
      $('.opc', ultima)?.focus({preventScroll: true});
    } catch (x) { err.textContent = x.message; } finally { b.disabled = false; }
  }}, c, err, b), cerrar()); c.focus();
}
// Para quien no puede ver la imagen: la lee en voz alta su móvil.
function fotosNuevas(p) { for (const a of document.querySelectorAll(`.pub[data-id="${p.id}"]`)) { const ds = descripcionesDe(p), fs = [...a.querySelectorAll('.medio img:not(.asoma)')]; fs.forEach((f, i) => f.alt = (ds[i] || p.texto || _('Foto de {0}', p.nombre)) + (fs.length > 1 ? '. ' + _('Foto {0} de {1}', i + 1, fs.length) : '')); $('.medio video', a)?.setAttribute('aria-label', ds[0] || _('Vídeo')); } }
function describir(cosas, guardar) {
  const err = el('p', {clase: 'error'}), b = el('button', {clase: 'lleno'}, _('Guardar')); err.setAttribute('role', 'alert');
  const campos = cosas.map((c, i) => { const t = el('textarea', {value: c.texto, maxLength: 300, rows: 2, placeholder: _('Qué se ve')}); t.setAttribute('aria-label', c.video ? _('Qué se ve en el vídeo') : _('Qué se ve en la foto {0}', i + 1)); return t; });
  abrir(el('h2', {}, cosas[0].video ? _('Describir el vídeo') : cosas.length > 1 ? _('Describir las fotos') : _('Describir la foto')), el('p', {clase: 'texto'}, _('Lo oirá quien no pueda verlo. Con una frase basta.')), el('form', {clase: 'pide describe', onsubmit: async e => {
    e.preventDefault(); b.disabled = true; err.textContent = ''; const esta = hoja.firstChild;
    try { await guardar(campos.map(c => c.value)); if (hoja.firstChild === esta) hoja.close(); } catch (x) { err.textContent = x.message; } finally { b.disabled = false; }
  }}, ...cosas.map((c, i) => el('div', {}, c.video ? el('video', {src: c.src + '#t=0.1', preload: 'metadata', muted: true, playsInline: true, tabIndex: -1}) : el('img', {src: c.src, alt: ''}), campos[i])), err, b), cerrar()); campos[0].focus();
}
const elegir = (dice, valor, opciones) => { const s = el('select', {}, ...opciones.map((t, i) => el('option', {value: i}, t))); s.value = valor; return el('label', {clase: 'elige'}, el('span', {}, dice), s); };
const VEN = [_('Todos'), _('La gente que sigo')], COMENTAN = [_('Todos'), _('La gente que sigo'), _('Nadie')];
function quienVe(p) {
  const ven = elegir(_('Lo ven'), p.solo, VEN), com = elegir(_('Comentan'), p.comentan, COMENTAN);
  // Lo de un grupo lo ve quien lo abra.
  ven.hidden = !!p.grupo; abrir(el('h2', {}, _('Quién lo ve y lo comenta')), ven, com, el('p', {clase: 'texto'}, _('Los comentarios que ya hay se quedan. Si lo limitas, no se verán los de quien ya no pueda entrar.')), boton(_('Guardar'), intenta(async () => {
    const d = {solo: Number($('select', ven).value), comentan: Number($('select', com).value)};
    await enHoja(() => api('PUT', 'quien/' + p.id, d), () => { Object.assign(p, d); igualar(p); nota(_('Guardado')); });
  }), 'lleno'), cerrar());
}
function opciones(p) {
  const borrar = () => confirmar(_('¿Borrar esta publicación?'), _('Borrar'), async () => { await api('DELETE', 'publicacion/' + p.id); mirarPlanes(); quitar(`.pub[data-id="${p.id}"]`); nota(_('Borrada')); if (vista === 'una') ir('perfil'); });
  const delGrupo = () => confirmar(_('¿Quitar del grupo? Se queda en el perfil.'), _('Quitar'), async () => { const g = String(p.grupo); await api('DELETE', 'en-grupo/' + p.id); vaciar(); nota(_('Hecho')); if (vista === 'grupo' && persona === g) cargarGrupo(g); else if (vista === 'una') cargarUna(persona); });
  const enlace = false;
  const fijar = intenta(async () => { const s = p.fijada; await enHoja(() => api(s ? 'DELETE' : 'PUT', 'fijar/' + p.id), () => { for (const a of document.querySelectorAll('.pub')) a.datos.fijada = 0; p.fijada = s ? 0 : 1; for (const a of document.querySelectorAll(`.pub[data-id="${p.id}"]`)) a.datos.fijada = p.fijada; nota(s ? _('Ya no está arriba en tu perfil') : _('Es lo primero que se ve en tu perfil')); }); });
  if (p.mia) return abrir(boton(p.fijada ? _('Quitar de arriba en tu perfil') : _('Fijar arriba en tu perfil'), fijar), boton(_('Corregir el texto'), () => corregir(p)), p.tipo !== 'texto' && boton(p.tipo === 'video' ? _('Describir el vídeo') : fotosDe(p).length > 1 ? _('Describir las fotos') : _('Describir la foto'), () => describir(fotosDe(p).map((a, i) => ({src: motor.medio(a), texto: descripcionesDe(p)[i] || '', video: p.tipo === 'video'})), async ds => {
    p.descripciones = (await api('PUT', 'describir/' + p.id, {descripciones: ds})).descripciones; igualar(p); fotosNuevas(p); nota(_('Guardado'));
  })), boton(_('Quién lo ve y lo comenta'), () => quienVe(p)), !!p.grupo && boton(_('Quitar del grupo'), delGrupo), enlace, boton(_('Borrar'), borrar, 'peligro'), cerrar());
  abrir(!!p.puedo && p.dia == null && boton(_('Escribe hola a mano'), () => aMano(p, document.querySelector(`#${PANTALLAS[vista]} .pub[data-id="${p.id}"]`))), enlace, boton(_('Avisar de un problema'), () => {
    motivos(async t => { await api('POST', 'avisar/' + p.id, {motivo: t}); hoja.close(); quitar(`.pub[data-id="${p.id}"]`); if (vista === 'una') ir('inicio'); nota(_('Gracias. Te diremos qué decidimos')); });
  }), !!p.llevo && boton(_('Quitar del grupo'), delGrupo), boton(_('Silenciar a {0}', p.nombre), intenta(() => silenciar(p.nombre))), boton(_('Bloquear a {0}', p.nombre), () => bloquear(p.nombre)), cerrar());
}
function motivos(hacer) {
  return abrir(el('h2', {}, _('Avisar de un problema')), el('p', {clase: 'texto'}, _('En esta prueba el aviso no le llega a nadie.')), cerrar());
  const m = t => boton(_(t), intenta(() => hacer(t)));
  abrir(el('h2', {}, _('¿Qué pasa?')), m('Acoso u odio'), m('Desnudos o sexo'), m('Violencia o peligro'), m('Sale alguien sin permiso'), m('Spam o engaño'), m('Hecho con IA'), boton(_('Otra cosa'), () => {
    const c = el('input', {maxLength: 300, 'aria-label': _('Motivo'), placeholder: _('Cuéntalo')});
    abrir(el('h2', {}, _('¿Qué pasa?')), c, boton(_('Enviar'), intenta(() => hacer(c.value)), 'lleno'), cerrar()); c.focus();
  }), cerrar());
}
const nombres = (lista, si) => lista.length ? lista.map(p => el('button', {type: 'button', onclick: () => ir('perfil', p.nombre)}, ficha(p))) : [el('p', {clase: 'texto'}, si)];
async function buscar() {
  const main = $('#v-buscar'), quien = yo.nombre, c = el('input', {type: 'search', maxLength: 40, 'aria-label': _('Personas, grupos o publicaciones'), placeholder: _('Personas, grupos o publicaciones'), autocapitalize: 'none', autocomplete: 'off', spellcheck: false});
  const gente = el('div', {clase: 'gente-lista', hidden: true}), mira = el('div', {}, espera('lista')); let toca, n = 0; gente.setAttribute('aria-live', 'polite');
  c.oninput = () => { clearTimeout(toca); toca = setTimeout(intenta(async () => {
    const v = ++n, t = c.value.trim(), e = encodeURIComponent(t), [r, gr, pu] = t ? await Promise.all([api('GET', 'buscar?q=' + e), api('GET', 'grupos?q=' + e), api('GET', 'encuentra?q=' + e)]) : []; if (v !== n) return;
    gente.hidden = !t; mira.hidden = !!t; if (!t) return gente.replaceChildren();
    const halla = el('div', {clase: 'rejilla'}), mete = x => { halla.append(...x.publicaciones.map(ficheta)); if (!x.mas) return; const b = boton(_('Ver más'), intenta(async () => { b.disabled = true; try { const y = await api('GET', `encuentra?q=${e}&antes=${x.publicaciones.at(-1).id}`); b.remove(); if (v === n) mete(y); } finally { b.disabled = false; } }), 'mas borde'); gente.append(b); };
    gente.replaceChildren(...(r.personas.length ? [el('h2', {}, _('Personas')), ...nombres(r.personas)] : []), ...(gr.grupos.length ? [el('h2', {}, _('Grupos')), ...gr.grupos.slice(0, 20).map(filaGrupo)] : []), ...(pu.publicaciones.length ? [el('h2', {}, _('Publicaciones')), halla] : []));
    if (pu.publicaciones.length) mete(pu); else if (!gente.children.length) gente.append(el('p', {clase: 'texto'}, _('No hay nada con «{0}».', t)));
  }), 250); };
  main.replaceChildren(el('h1', {}, _('Buscar')), el('label', {clase: 'lupa'}, icono('buscar'), c), gente, mira);
  if (matchMedia('(pointer: fine)').matches) c.focus({preventScroll: true});
  const falla = e => { if (yo?.nombre === quien) mira.replaceChildren(vacio('corte', _('No se ha podido cargar'), el('p', {}, e.message), boton(_('Probar otra vez'), buscar, 'lleno'))); };
  try {
    const [s, r, {grupos}] = await Promise.all([api('GET', 'sugerencias'), traer('inicio?de=todos'), api('GET', 'grupos')]); if (yo?.nombre !== quien) return;
    const rejilla = el('div', {clase: 'rejilla mosaico'}), mas = x => {
      rejilla.append(...x.publicaciones.map(ficheta)); if (!x.mas) return;
      const b = boton(_('Ver más'), intenta(async () => { b.disabled = true; try { const y = await traer('inicio?de=todos&antes=' + x.publicaciones.at(-1).id); b.remove(); mas(y); } finally { b.disabled = false; } }), 'mas borde'); mira.append(b);
    };
    const lista = el('div', {clase: 'gente-lista grupos'}, ...grupos.slice(0, 4).map(filaGrupo)); if (!grupos.length) lista.append(el('p', {clase: 'texto'}, _('Un grupo junta a la gente a la que le interesa lo mismo. Todavía no hay ninguno.')));
    if (grupos.length > 4) { const b = boton(_('Ver todos los grupos'), () => { b.replaceWith(...grupos.slice(4).map(filaGrupo)); lista.children[4].focus(); }, 'entero-g'); lista.append(b); }
    mira.replaceChildren(...(s.personas.length ? [el('h2', {clase: 'oculto'}, _('Han subido algo hace poco')), el('div', {clase: 'caras'}, ...s.personas.map(p => el('button', {type: 'button', onclick: () => ir('perfil', p.nombre)}, cara(p.nombre, p.foto), el('span', {}, p.nombre))))] : []), el('div', {clase: 'cab-grupos'}, el('h2', {}, _('Grupos')), boton(_('Crear un grupo'), () => fichaGrupo())), lista, ...(r.publicaciones.length ? [el('h2', {clase: 'oculto'}, _('Lo último')), rejilla] : [vacio('nada', _('Todavía no hay nada'), boton(_('Subir'), () => ir('subir'), 'lleno'))])); mas(r); rejilla.querySelector('button:has(img,video)')?.classList.add('primera');
  } catch (e) { falla(e); }
}
// En pantallas anchas, al lado del feed.
const ancha = matchMedia('(min-width: 1240px)');
async function pintarLado(otra) {
  const l = $('#lado'), quien = yo?.nombre; if (!quien || !ancha.matches || l.children.length && !otra) return;
  const [{personas}, {grupos}] = await Promise.all([api('GET', 'sugerencias').catch(() => ({personas: []})), api('GET', 'grupos').catch(() => ({grupos: []}))]); if (yo?.nombre !== quien) return;
  const dia = Math.floor(Date.now() / 864e5), mios = grupos.filter(g => g.dentro).slice(0, 3);
  l.replaceChildren(el('div', {clase: 'hoy t0'}, el('h2', {}, _('La pregunta de hoy')), el('p', {}, preguntaDe(dia)), el('div', {}, boton(_('Responder'), () => responderA(dia), 'oscuro'), boton(_('Ver respuestas'), () => ir('pregunta', String(dia))))),
    ...(personas.length ? [el('h2', {}, _('Gente que no sigues')), ...personas.slice(0, 4).map(p => {
      const b = boton(_('Seguir'), intenta(async () => { b.disabled = true; try { const s = b.getAttribute('aria-pressed') === 'true'; await api(s ? 'DELETE' : 'PUT', 'seguir/' + encodeURIComponent(p.nombre)); b.setAttribute('aria-pressed', !s); b.textContent = s ? _('Seguir') : _('Siguiendo'); } finally { b.disabled = false; } }), 'borde');
      b.setAttribute('aria-label', _('Seguir a {0}', p.nombre)); b.setAttribute('aria-pressed', false); return el('div', {clase: 'alguien'}, el('button', {type: 'button', clase: 'quien', onclick: () => ir('perfil', p.nombre)}, ficha(p)), b);
    })] : []), ...(mios.length ? [el('h2', {}, _('Tus grupos')), ...mios.map(filaGrupo)] : []), '');
}
ancha.addEventListener('change', () => pintarLado());

document.querySelectorAll('#arriba [data-de]').forEach(b => b.onclick = () => { de = b.dataset.de; try { localStorage.setItem('pestana', de); } catch {} cargarInicio().catch(e => nota(e.message)); inicio.focus({preventScroll: true}); });
const SIGNOS = {hola: 'hola', comentario: 'comentar', menciona: 'comentar', publica: 'foto', voy: 'plan', cambia: 'plan', cancela: 'plan', sirve: 'ayuda'};
async function novedades() {
  const main = $('#v-novedades'), quien = yo.nombre; main.replaceChildren(el('h1', {}, _('Novedades')), espera('lista'));
  let r; try { r = await api('GET', 'novedades'); } catch (e) { if (yo?.nombre === quien) main.replaceChildren(vacio('corte', _('No se ha podido cargar'), el('p', {}, e.message), boton(_('Probar otra vez'), novedades, 'lleno'))); return; }
  if (yo?.nombre !== quien) return;
  yo.novedades = yo.urgentes = 0; pintarNovedades();
  const filas = r.novedades.map(n => {
    const otros = n.total - 1;
    const frase = n.trazo && !otros ? '{0} te ha escrito hola a mano' : n.tipo === 'sigue' ? '{0} te sigue' : n.tipo === 'publica' ? '{0} ha subido algo' : n.tipo === 'menciona' ? '{0} te ha nombrado' : n.tipo === 'voy' ? '{0} va a tu plan' : n.tipo === 'sirve' ? 'A {0} le ha servido tu respuesta' : n.tipo === 'cambia' ? '{0} ha cambiado un plan al que vas' : n.tipo === 'hola' ? (otros === 1 ? '{0} y otra persona te dicen hola' : otros ? '{0} y {1} más te dicen hola' : '{0} te dice hola')
      : n.privado ? '{0} te ha escrito solo a ti: {1}' : n.respuesta ? '{0} te ha respondido: {1}' : '{0} ha comentado: {1}';
    const que = n.tipo === 'cancela' ? [_('Se ha quitado un plan al que ibas: {0}', cuando(Number(n.texto)))] : n.tipo === 'quitada' ? [_('Tu publicación ya no está en el grupo {0}. Sigue en tu perfil.', n.texto)] : n.tipo === 'fuera' ? [_('Ya no estás en el grupo {0}.', n.texto)] : n.tipo === 'hereda' ? [_('Ahora llevas tú el grupo {0}.', n.texto)] : n.nombre && n.tipo !== 'decision' ? _n(frase, el('b', {}, n.nombre), n.tipo === 'comentario' ? n.texto : otros) : [_s(n.texto)];
    const ver = n.tipo === 'sigue' ? () => ir('perfil', n.nombre) : n.publicacion ? () => { hablar = n.tipo === 'comentario' || n.tipo === 'sirve'; ir('una', String(n.publicacion)); } : null;
    return el(ver ? 'button' : 'div', {clase: 'nov' + (n.vista ? '' : ' sinver'), ...(ver && {type: 'button', onclick: ver})}, el('span', {clase: 'con-signo'}, n.nombre ? cara(n.nombre, n.foto) : cara('hola', null), el('span', {clase: 'signo'}, icono(SIGNOS[n.tipo] || 'gente'))), el('span', {}, ...que), n.trazo && el('span', {clase: 'mini-mano t1'}, dibujado(n.trazo)), el('small', {}, hace(n.creada)));
  }), nuevas = filas.filter((f, i) => !r.novedades[i].vista), antes = filas.filter((f, i) => r.novedades[i].vista);
  main.replaceChildren(el('h1', {}, _('Novedades')), ...(filas.length ? [nuevas.length && el('h2', {}, _('Nuevas')), ...nuevas, nuevas.length && antes.length && el('h2', {}, _('Anteriores')), ...antes].filter(Boolean) : [vacio('gente', _('Nada por ahora'), el('p', {}, _('Aquí verás quién te saluda, te comenta o te sigue.')))]));
}
// Con la red lenta, la respuesta puede llegar con otra hoja abierta o con otra cuenta: entonces no se toca.
async function enHoja(pide, despues) {
  const quien = yo.nombre, esta = hoja.firstChild; await pide();
  if (yo?.nombre !== quien) return;
  if (hoja.open && hoja.firstChild === esta) hoja.close(); despues();
}
const silenciar = nombre => enHoja(() => api('PUT', 'silencio/' + encodeURIComponent(nombre)), () => { callados++; quitar(`#lista .pub[data-de="${CSS.escape(nombre)}"]`); nota(_('No verás en Inicio lo que suba. No se lo decimos')); });
function bloquear(nombre) {
  confirmar(_('¿Bloquear a {0}? No veréis lo que sube el otro.', nombre), _('Bloquear'), async () => {
    const quien = yo.nombre, donde = vista + persona; await api('PUT', 'bloqueo/' + encodeURIComponent(nombre)); if (yo?.nombre !== quien) return;
    callados++; quitar(`.pub[data-de="${CSS.escape(nombre)}"]`); if (vista !== 'inicio' && donde === vista + persona) ir('inicio'); nota(_('Bloqueado'));
  });
}
const hilar = async (p, pinta, zona) => {
  const donde = [vista, persona, yo.nombre].join(), r = await api('GET', 'comentarios/' + p.id);
  if (donde !== [vista, persona, yo?.nombre].join()) return;
  const hilo = el('div', zona ? {clase: 'hilo'} : {id: 'hilo'});
  const vaciar = () => { if (!hilo.children.length) hilo.append(el('p', {clase: 'texto'}, _('Nadie ha comentado.'))); };
  const quita = c => { r.comentarios = r.comentarios.filter(x => x !== c); if (c.sirve) p.resuelta = r.comentarios.some(x => x.sirve) ? 1 : 0; };
  const uno = c => {
    const sirve = !!p.duda && !!p.mia && !c.mio && !c.para && boton('', intenta(async () => { sirve.disabled = true; try { await api(c.sirve ? 'DELETE' : 'PUT', 'sirve/' + c.id); c.sirve = c.sirve ? 0 : 1; p.resuelta = r.comentarios.some(x => x.sirve) ? 1 : 0; pintaSirve(); pinta(); } finally { sirve.disabled = false; } }), 'sirve'), util = el('small', {clase: 'util'}, icono('ayuda'), _('Ha servido'));
    const pintaSirve = () => { util.hidden = !c.sirve || !!sirve; if (sirve) { sirve.textContent = c.sirve ? _('Me ha servido') + ' ✓' : _('Me ha servido'); sirve.setAttribute('aria-pressed', !!c.sirve); } }; pintaSirve();
    const d = el('div', {clase: 'com'}, el('button', {type: 'button', clase: 'quien', onclick: () => ir('perfil', c.nombre)}, cara(c.nombre, c.foto), c.nombre), el('p', {}, traducible(el('span', {}, ...rico(c.texto)), c.texto, c.mio), c.a && !c.para && el('small', {}, _('En respuesta a {0}', c.a)), c.para && el('small', {}, c.para === yo.nombre ? _('Solo para ti') : _('Solo para {0}', c.para)), util),
      sirve, !c.mio && !!p.puedo && boton(_('Responder'), () => {
        // Lo escrito para una sola persona no puede acabar a la vista de todos.
        if (!c.para && campo.value.trim() && (a ? a.para : solo.checked)) return nota(_('Lo que has escrito es privado. Envíalo o bórralo antes.'));
        responder(c); campo.focus();
      }), !!c.borrable && boton(_('Borrar'), intenta(async () => {
      await api('DELETE', 'comentario/' + c.id); d.remove(); p.comentarios--; quita(c); pinta(); vaciar();
    })), !c.mio && boton(_('Avisar'), () => motivos(async t => { await api('POST', 'avisar-comentario/' + c.id, {motivo: t}); hoja.close(); d.remove(); p.comentarios--; quita(c); pinta(); vaciar(); nota(_('Gracias. Te diremos qué decidimos')); })));
    return d;
  };
  let a = null;
  const privada = el('div', {clase: 'marca', hidden: true}), responder = c => { a = c; privada.hidden = !c; if (caja) caja.hidden = !!c; if (c) privada.replaceChildren(el('span', {}, c.para ? _('Solo lo leerá {0}', c.nombre) : _('Respondes a {0}. Lo leen todos', c.nombre)), boton(_('Cancelar'), () => { if (c.para) campo.value = ''; responder(null); })); };
  const campo = el('input', {name: 'texto', maxLength: 300, placeholder: _('Escribe un comentario'), autocomplete: 'off', enterKeyHint: 'send', 'aria-label': _('Comentario')});
  const solo = el('input', {type: 'checkbox'}), caja = p.mia ? null : el('label', {clase: 'marca'}, solo, el('span', {}, _('Que solo lo lea {0}', p.nombre)));
  hilo.append(...r.comentarios.map(uno)); vaciar();
  const f = el('form', zona ? {clase: 'fcom'} : {id: 'fcom', clase: 'fcom'}, campo, el('button', {clase: 'lleno'}, _('Enviar')), caja, privada);
  f.onsubmit = intenta(async e => {
    e.preventDefault(); const t = campo.value.trim(), b = $('button', f); if (!t || b.disabled) return;
    b.disabled = true;
    try {
      const r = a, para = r ? (r.para ? r.nombre : null) : solo.checked ? p.nombre : null, {id} = await api('POST', 'comentarios/' + p.id, {texto: t, privado: !!para, a: r?.id});
      $('.texto', hilo)?.remove(); hilo.append(uno({id, texto: t, nombre: yo.nombre, foto: yo.foto, borrable: true, mio: true, para, a: r?.nombre})); hilo.scrollTop = 1e9;
      if (campo.value.trim() === t) campo.value = ''; if (r && a === r && !r.para) responder(null); p.comentarios++; pinta();
    } finally { b.disabled = false; }
  });
  const partes = [el('h2', {}, _('Comentarios')), hilo, p.puedo ? f : el('p', {clase: 'texto'}, _('Quien lo ha publicado no deja comentar aquí.'))];
  if (zona) return zona.replaceChildren(...partes); abrir(...partes, cerrar());
  hilo.scrollTop = 1e9;
};
const comentarios = intenta(hilar);
const estado = () => [yo?.nombre, yo?.doble, yo?.codigo].join();
function cuenta() {
  const main = $('#v-ajustes'), grupo = (t, ...f) => { const s = el('section', {}, el('h2', {}, t), ...f); s.querySelectorAll(':scope > button:not(.peligro)').forEach(b => b.append(icono('seguir'))); return s; };
  main.dataset.estado = estado();
  main.replaceChildren(el('header', {}, botonIcono('volver', _('Volver'), () => history.back(), 'atras'), el('h1', {}, _('Cuenta'))), grupo(_('Lo tuyo'),
    yo.admin && boton(_('Revisar avisos'), intenta(revisar)),
    boton(_('Tus planes'), tusPlanes),
    boton(_('Guardadas'), intenta(async () => { const {publicaciones} = await api('GET', 'guardadas'); abrir(el('h2', {}, _('Guardadas')), el('p', {clase: 'texto'}, publicaciones.length ? _('Solo las ves tú.') : _('Para guardar algo, toca la cinta que hay debajo de una publicación.')), el('div', {id: 'hilo'}, el('div', {clase: 'rejilla'}, ...publicaciones.map(ficheta))), cerrar()); })),
    boton(_('A quién sigues'), intenta(async () => { const {personas} = await api('GET', 'seguidos'); abrir(el('h2', {}, _('A quién sigues')), el('div', {id: 'hilo'}, ...nombres(personas, _('Aún no sigues a nadie.'))), cerrar()); })),
    boton(_('Quién te sigue'), intenta(async () => {
      const {personas} = await api('GET', 'seguidores'), hilo = el('div', {id: 'hilo'});
      const pinta = () => hilo.replaceChildren(...(personas.length ? personas.map(p => {
        const b = boton(_('Quitar'), intenta(async () => { b.disabled = true; try { await api('DELETE', 'seguidor/' + encodeURIComponent(p.nombre)); } finally { b.disabled = false; } personas.splice(personas.indexOf(p), 1); pinta(); ($('button', hilo) || $('.x', hoja))?.focus(); nota(_('Ya no te sigue. No se lo decimos')); }));
        b.setAttribute('aria-label', _('Quitar a {0}', p.nombre)); return el('div', {clase: 'fila'}, ...nombres([p]), b);
      }) : nombres([], _('Aún no te sigue nadie.'))));
      pinta(); abrir(el('h2', {}, _('Quién te sigue')), el('p', {clase: 'texto'}, _('Solo lo ves tú. Si quitas a alguien, puede volver a seguirte. Para impedirlo, bloquéalo.')), hilo, cerrar());
    })),
    enIphone && boton(_('Poner Hola en la pantalla de inicio'), ponerIcono)), grupo(_('Lo que ves'),
    boton(_('Silenciadas y bloqueadas'), intenta(async () => {
      const [s, q] = await Promise.all([api('GET', 'silencios'), api('GET', 'bloqueos')]);
      const fila = (n, accion, ruta, dice) => { const b = boton(_(accion, n), intenta(async () => { await api('DELETE', ruta + encodeURIComponent(n)); b.remove(); vaciar(); nota(dice); })); return b; };
      const todas = [...s.personas.map(n => fila(n, 'Dejar de silenciar a {0}', 'silencio/', _('Volverás a ver lo que suba'))), ...q.personas.map(n => fila(n, 'Desbloquear a {0}', 'bloqueo/', _('Desbloqueado')))];
      abrir(el('h2', {}, _('Silenciadas y bloqueadas')), el('div', {id: 'hilo'}, ...(todas.length ? todas : [el('p', {clase: 'texto'}, _('No has silenciado ni bloqueado a nadie.'))])), cerrar());
    })),
    boton(_('Palabras que no quieres ver'), intenta(palabras)),
    boton(_('Cómo elegimos lo que ves'), comoElegimos), boton(_('Avisos de tiempo'), ajustarRato),
    boton(_('Cuándo te avisamos'), calma)), grupo(_('Tus datos'),
    boton(_('Descargar mis datos'), () => { motor.datos(); hoja.close(); }),
    boton(`${_('Idioma')}: ${IDIOMAS[IDIOMA]}`, elegirIdioma), boton(_('Volver a la web'), () => location.assign(IDIOMA === 'es' ? '../?es' : `../${IDIOMA}/`)),
    boton(_('Empezar de cero'), () => abrir(el('h2', {}, _('Se borrará lo que has hecho en esta prueba.')), boton(_('Empezar de cero'), motor.cero, 'peligro solido'), boton(_('Cancelar'), () => hoja.close(), 'texto')), 'peligro')),
    el('p', {clase: 'legal'}, _('La gente y las publicaciones son de ejemplo. Lo que hagas se guarda solo en este navegador y no lo ve nadie más.')));
}
/* Avisos de tiempo */
// Cuenta solo mientras se usa de verdad. Todo se queda en este aparato: al servidor no llega nada.
const PASO = 1e4; let ultimaVez = Date.now();
for (const x of ['pointerdown', 'keydown', 'wheel', 'touchmove']) addEventListener(x, () => ultimaVez = Date.now(), {passive: true, capture: true});
const rato = () => { let r; try { r = JSON.parse(localStorage.getItem('rato')); } catch {} r = {cada: 20, hoy: 0, seguido: 0, avisos: 0, ultimo: 0, ...r}; const dia = new Date().toDateString(); return r.dia === dia ? r : {...r, dia, hoy: 0}; };
const ponRato = r => { try { localStorage.setItem('rato', JSON.stringify(r)); } catch {} };
const minutos = ms => Math.floor(ms / 6e4);
function contarRato() {
  const ahora = Date.now(); if (!yo || document.hidden || (ahora - ultimaVez > 12e4 && ![...document.querySelectorAll('video')].some(v => !v.paused))) return;
  const r = rato(), va = Math.max(0, Math.min(PASO, ahora - r.ultimo));
  // Con cinco minutos de descanso se empieza de cero.
  if (ahora - r.ultimo > 3e5) r.seguido = r.avisos = 0;
  r.hoy += va; r.seguido += va; r.ultimo = ahora;
  const n = r.cada ? Math.floor(r.seguido / 6e4 / r.cada) : 0, ocupado = hoja.open || vista === 'subir' || document.activeElement?.matches('input,textarea,select');
  const toca = n > r.avisos && !ocupado; if (toca) r.avisos = n; ponRato(r);
  if (toca) abrir(el('h2', {}, _('Llevas {0} minutos en Hola', minutos(r.seguido))), el('p', {clase: 'texto'}, _('Hoy llevas {0} min. Lo que te falta por ver seguirá aquí.', minutos(r.hoy))), boton(_('Seguir un rato'), () => hoja.close(), 'lleno'), boton(_('Cambiar los avisos'), ajustarRato));
}
setInterval(contarRato, PASO);
function ajustarRato() {
  const r = rato(), elige = (n, t) => el('button', {type: 'button', 'aria-pressed': r.cada === n, onclick: () => { const x = rato(); ponRato({...x, cada: n, avisos: n ? Math.floor(x.seguido / 6e4 / n) : 0}); hoja.close(); nota(_('Guardado')); }}, t);
  abrir(el('h2', {}, _('Avisos de tiempo')), el('p', {clase: 'texto'}, _('Hoy llevas {0} min.', minutos(r.hoy)) + ' ' + _('Te avisamos cuando llevas mucho rato seguido. Con cinco minutos de descanso, la cuenta vuelve a empezar. Se guarda solo en este aparato.')), el('div', {clase: 'opta'}, ...[10, 20, 30, 60].map(n => elige(n, _('Cada {0} minutos', n))), elige(0, _('Sin avisos'))), cerrar());
}
// En el iPhone una web no puede ponerse sola en la pantalla de inicio: solo se puede explicar cómo.
function calma() {
  const elige = (n, t) => el('button', {type: 'button', 'aria-pressed': (yo.calma || 0) === n, onclick: intenta(async () => { yo.calma = (await api('PUT', 'calma', {calma: n})).calma; pintarNovedades(); hoja.close(); nota(_('Guardado')); })}, t);
  abrir(el('h2', {}, _('Cuándo te avisamos')), el('p', {clase: 'texto'}, _('Si eliges una vez al día, el número de Novedades no sale hasta las ocho de la tarde. Lo que cambie en un plan al que vas te lo decimos siempre al momento.')), el('div', {clase: 'opta'}, elige(0, _('Al momento')), elige(1, _('Una vez al día'))), cerrar());
}
const enIphone = (/iPhone|iPad/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)) && !navigator.standalone && !matchMedia('(display-mode: standalone)').matches;
function ponerIcono() {
  const ua = navigator.userAgent, safari = /Version\/\d+.*Safari/.test(ua), nuevo = Number(ua.match(/Version\/(\d+)/)?.[1]) >= 26, ipad = !/iPhone/.test(ua);
  const dibujo = () => el('img', {src: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#0a84ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V3M8 7l4-4 4 4M7 10H5v11h14V10h-2"/></svg>'), alt: _('Compartir'), clase: 'dibujo'});
  if (!safari) return abrir(el('h2', {}, _('Ábrela en Safari')), el('p', {clase: 'texto'}, _('Copia la dirección, pégala en Safari y vuelve a tocar este botón.')), boton(_('Copiar dirección'), () => copiar(location.origin), 'lleno'), cerrar());
  const pasos = [nuevo && !ipad && _n('Toca {0} abajo a la derecha. Si ya ves {1}, sáltate este paso.', el('b', {}, '•••'), dibujo()), _n(ipad ? 'Toca {0} Compartir, arriba a la derecha.' : nuevo ? 'Toca {0} Compartir.' : 'Toca {0} Compartir, abajo en el centro.', dibujo()), _n('Baja, toca {0} y luego {1}. Puede estar en «Ver más».', el('b', {}, _('Añadir a pantalla de inicio')), el('b', {}, _('Añadir')))].filter(Boolean);
  abrir(el('h2', {}, _('Hola en tu pantalla de inicio')), el('ol', {clase: 'pasos'}, ...pasos.map(t => el('li', {}, ...t))), el('p', {clase: 'texto'}, _('El iPhone no deja que lo hagamos por ti. Al abrirla desde el icono, puede que tengas que entrar otra vez.')), cerrar(), !ipad && el('span', {clase: 'aqui' + (nuevo ? ' derecha' : ''), 'aria-hidden': 'true'}, '↓'));
}
// El idioma cambia toda la página: se guarda en este móvil y se vuelve a cargar.
function elegirIdioma() {
  abrir(el('h2', {}, _('Idioma')), el('div', {id: 'hilo', clase: 'idiomas'}, ...Object.entries(IDIOMAS).map(([k, n]) => {
    const b = boton('', () => { guardarIdioma(k); location.reload(); }); b.textContent = n; b.lang = k; if (k === IDIOMA) b.setAttribute('aria-current', 'true'); return b;
  })), cerrar());
}
$('#idioma').textContent = IDIOMAS[IDIOMA]; $('#idioma').setAttribute('aria-label', `${_('Idioma')}: ${IDIOMAS[IDIOMA]}`); $('#idioma').onclick = elegirIdioma;
$('#icono').hidden = !enIphone; $('#icono').onclick = ponerIcono;
async function palabras() {
  const lista = (await api('GET', 'palabras')).palabras, hilo = el('div', {id: 'hilo'});
  const c = el('input', {maxLength: 40, 'aria-label': _('Palabra'), placeholder: _('Palabra o frase'), autocapitalize: 'none', autocomplete: 'off', enterKeyHint: 'done'});
  const pinta = () => hilo.replaceChildren(...lista.map(p => { const b = boton(_('Quitar'), intenta(async () => { await api('DELETE', 'palabras/' + encodeURIComponent(p)); lista.splice(lista.indexOf(p), 1); pinta(); c.focus(); callados++; vaciar(); })); b.setAttribute('aria-label', _('Quitar «{0}»', p)); return el('div', {clase: 'fila'}, el('span', {}, p), b); }));
  pinta();
  abrir(el('h2', {}, _('Palabras que no quieres ver')), el('p', {clase: 'texto'}, _('Lo que las lleve no te sale en Inicio. Solo lo sabes tú.')), el('form', {clase: 'anade', onsubmit: intenta(async e => {
    e.preventDefault(); const b = $('button', e.target); if (b.disabled || !c.value.trim()) return; b.disabled = true;
    try { const {palabra} = await api('POST', 'palabras', {palabra: c.value}); lista.unshift(palabra); c.value = ''; pinta(); callados++; vaciar(); } finally { b.disabled = false; }
  })}, c, el('button', {clase: 'lleno'}, _('Añadir'))), hilo, cerrar()); c.focus();
}
const seis = () => { const c = el('input', {inputMode: 'numeric', autocomplete: 'one-time-code', maxLength: 7, 'aria-label': _('Código de 6 cifras'), placeholder: _('Código de 6 cifras')}); return c; };
function ponerDoble() {
  if (!yo.codigo) return nota(_('Antes crea tu código de recuperación, por si pierdes el móvil.'));
  conClave(_('Comprobación doble al entrar'), _('Seguir'), async clave => {
    const antes = hoja.firstChild, r = await api('POST', 'doble-empezar', {clave}); if (!hoja.open || hoja.firstChild !== antes) return;
    const c = seis(), err = el('p', {clase: 'error'}), b = el('button', {clase: 'lleno'}, _('Activar')); err.setAttribute('role', 'alert');
    abrir(el('h2', {}, _('Añade Hola a tu app de códigos')), el('p', {clase: 'texto'}, _('En el iPhone vale Contraseñas. Si la app no se abre, copia esta clave y pégala en ella.')), el('p', {clase: 'codigo'}, r.clave.replace(/.{4}(?=.)/g, '$& ')),
      el('div', {clase: 'fila'}, el('a', {href: r.enlace, clase: 'borde'}, _('Abrir mi app')), boton(_('Copiar clave'), () => copiar(r.clave))),
      el('form', {clase: 'pide', onsubmit: async e => {
        e.preventDefault(); b.disabled = true; err.textContent = ''; const esta = hoja.firstChild;
        try { await api('POST', 'doble-activar', {doble: c.value}); if (yo) yo.doble = true; if (hoja.firstChild === esta) hoja.close(); nota(_('Activada. Te pediremos el código al entrar')); } catch (x) { err.textContent = x.message; } finally { b.disabled = false; }
      }}, c, err, b), boton(_('Cancelar'), () => hoja.close(), 'texto'));
  }, el('p', {clase: 'texto'}, _('Además de la contraseña, al entrar te pediremos un código de tu móvil. Así, aunque alguien la sepa, no entra.')));
}
function quitarDoble() { const c = seis(); conClave(_('Quitar la comprobación doble'), _('Quitar'), async clave => { await api('POST', 'doble-quitar', {clave, doble: c.value}); if (yo) yo.doble = false; hoja.close(); nota(_('Quitada')); }, c, 'peligro'); }
function conClave(titulo, accion, hacer, extra, clase = 'lleno') {
  const c = el('input', {type: 'password', autocomplete: 'current-password', maxLength: 200, 'aria-label': _('Contraseña actual'), placeholder: _('Tu contraseña')}), err = el('p', {clase: 'error'}), b = el('button', {clase}, accion);
  err.setAttribute('role', 'alert');
  const f = el('form', {clase: 'pide', onsubmit: async e => { e.preventDefault(); err.textContent = ''; b.disabled = true; try { await hacer(c.value); } catch (x) { err.textContent = x.message; } finally { b.disabled = false; } }}, c, extra, err, b);
  abrir(el('h2', {}, titulo), f, boton(_('Cancelar'), () => hoja.close(), 'texto')); c.focus();
}
const decidir = (p, decision, motivo) => api('POST', 'decidir', {cosa: p.cosa, id: p.id, decision, motivo, archivo: p.archivo, texto: p.texto, descripciones: p.descripciones}).catch(async e => { if (e.codigo === 409) await revisar(); throw e; });
function porque(p, decision) {
  const c = el('input', {maxLength: 300, 'aria-label': _('Motivo'), placeholder: _('Motivo'), value: p.motivos.split(', ')[0]});
  abrir(el('h2', {}, decision === 'suspender' ? _('Suspender a {0} y retirar esto', p.nombre) : _('Retirar')), el('p', {clase: 'texto'}, _('La persona recibirá este motivo.')), c,
    boton(decision === 'suspender' ? _('Suspender') : _('Retirar'), intenta(async () => { await decidir(p, decision, c.value); inicio.replaceChildren(); nota(_('Hecho')); await revisar(); }), 'peligro'), boton(_('Volver'), intenta(revisar), 'texto'));
}
async function revisar() {
  const {avisos} = await api('GET', 'avisos'), hilo = el('div', {id: 'hilo'});
  for (const p of avisos) {
    const src = motor.medio(p.archivo), d = el('div', {}, el('p', {}, el('b', {}, p.nombre), `, ${_({comentario: 'comentario', persona: 'perfil', trazo: 'dibujo', grupo: 'grupo'}[p.cosa] || 'publicación')}. ${_('Avisos')}: ${p.total}. ${p.motivos.split(', ').map(m => _(m)).join(', ')}`), el('p', {}, p.texto, !!p.editada && el('small', {clase: 'texto'}, ' ' + _('Editada'))), p.opciones && el('p', {}, el('b', {}, _('Respuestas') + ': '), JSON.parse(p.opciones).join(' / ')), p.antes && el('p', {}, el('b', {}, _('Cuando avisaron decía:') + ' '), p.antes),
      descripcionesDe(p).some(Boolean) && el('p', {}, el('b', {}, _('Descripción:') + ' '), descripcionesDe(p).filter(Boolean).join(' / ')),
      !!p.descripciones_antes?.length && el('p', {}, el('b', {}, _('Cuando avisaron la descripción decía:') + ' '), p.descripciones_antes.join(' / ')),
      p.trazo && el('div', {clase: 'lamina t1'}, dibujado(p.trazo, true)), p.tipo !== 'texto' && el('div', {clase: 'medio'}, ...(p.tipo === 'foto' ? imagenes(p, _('Foto avisada')) : video(src, '', false))),
      el('div', {clase: 'fila'}, boton(_('Dejar'), intenta(async () => { await decidir(p, 'dejar'); d.remove(); })), boton(_('Retirar'), () => porque(p, 'retirar'), 'error'), boton(_('Suspender cuenta'), () => porque(p, 'suspender'), 'error')));
    if (p.tipo !== 'texto') $('.medio', d).style.height = '260px';
    hilo.append(d);
  }
  if (!avisos.length) hilo.append(el('p', {clase: 'texto'}, _('No hay avisos.')));
  abrir(el('h2', {}, _('Avisos')), hilo, cerrar());
}

/* Subir */
// Lo que se deja a medias se queda en este móvil hasta publicarlo o salir de la cuenta.
const borrador = t => { try { t ? localStorage.setItem('borrador', JSON.stringify({de: yo.nombre, t, dia: contesto, grupo: enGrupo, ayuda: pideAyuda, opciones: $('#encuesta').hidden ? null : opcionesPuestas(), dura: $('#fsubir').dura.value, cita: $('#plan').hidden ? '' : $('#fsubir').cita.value, ven: $('#fsubir').ven.value, comentan: $('#fsubir').comentan.value})) : localStorage.removeItem('borrador'); } catch {} };
const pendiente = () => { try { const b = JSON.parse(localStorage.getItem('borrador')); return b?.de === yo.nombre ? b : null; } catch { return null; } };
// También se guarda para quién era: algo pensado para poca gente no puede volver como «Todos».
const DURA = [_('Siempre'), _('Una semana'), _('Un día')], DIAS = [0, 7, 1];
for (const [n, dice, o] of [['ven', _('Lo ven'), VEN], ['comentan', _('Comentan'), COMENTAN], ['dura', _('Se queda'), DURA]]) { const l = elegir(dice, 0, o); $('select', l).name = n; $('select', l).onchange = () => borrador($('#fsubir').texto.value); $('#quien').append(l); }
// Un plan es una publicación con día y hora. De entrada, solo para la gente que sigues.
const local = t => new Date(t - new Date(t).getTimezoneOffset() * 6e4).toISOString().slice(0, 16);
function planear(si, valor) {
  const f = $('#fsubir'); $('#plan').hidden = !si; if (si || contesto != null) ayuda(false); if (si || contesto != null) encuestar(false); extras(); if (!$('#encuesta').hidden) return void (f.cita.value = ''); f.dura.closest('label').hidden = si; f.cita.required = si;
  f.texto.placeholder = si ? _('Qué plan es y dónde') : contesto == null ? preguntaDe(Math.floor(Date.now() / 864e5)) : _('Escribe algo'); if (!si) return void (f.cita.value = '');
  f.cita.min = local(Date.now()); f.cita.max = local(Date.now() + 366 * 864e5); if (valor) f.cita.value = valor; else { const d = new Date(); d.setDate(d.getDate() + 1); d.setHours(18, 0, 0, 0); f.cita.value = local(+d); f.ven.value = 1; }
}
// Plan, ayuda y encuesta: una cosa cada vez.
function extras() { const lleno = contesto != null || !$('#plan').hidden || !$('#encuesta').hidden; for (const x of ['planear', 'ayudar', 'encuestar']) if ($('#' + x)) $('#' + x).hidden = lleno; }
const opcionesPuestas = () => [...document.querySelectorAll('#encuesta input')].map(i => i.value.trim());
function encuestar(si, valores = ['', '']) {
  const c = $('#encuesta'), estaba = !c.hidden; c.hidden = !si; if (si) { ayuda(false); if (!$('#plan').hidden) planear(false); } else if (!estaba) return;
  $('#fsubir').texto.placeholder = si ? _('¿Qué quieres preguntar?') : contesto == null ? preguntaDe(Math.floor(Date.now() / 864e5)) : _('Escribe algo');
  const guarda = () => borrador($('#fsubir').texto.value), pinta = v => {
    const mas = boton(_('Añadir otra'), () => { pinta([...opcionesPuestas(), '']); [...c.querySelectorAll('input')].at(-1).focus(); }, 'borde'); mas.hidden = v.length >= 4;
    c.replaceChildren(el('div', {clase: 'fila'}, el('b', {}, _('Respuestas')), botonIcono('cerrar', _('Quitar la encuesta'), () => { encuestar(false); guarda(); $('#encuestar').focus(); })),
      ...v.map((x, i) => { const n = el('input', {value: x, maxLength: 40, autocomplete: 'off', 'aria-label': _('Respuesta {0}', i + 1), placeholder: _('Respuesta {0}', i + 1), oninput: guarda}); return el('div', {clase: 'fila'}, n, v.length > 2 && botonIcono('cerrar', _('Quitar la respuesta {0}', i + 1), () => { pinta(opcionesPuestas().filter((z, j) => j !== i)); guarda(); })); }), mas);
  }; if (si) pinta(valores); else c.replaceChildren(); extras();
}
// Dónde sale: para todos o en uno de tus grupos.
const donde = elegir(_('Dónde'), 0, []); donde.hidden = true; $('select', donde).name = 'grupo'; $('#quien').prepend(donde);
$('select', donde).onchange = e => { enGrupo = Number(e.target.value) || null; pintarDonde(); borrador($('#fsubir').texto.value); };
const pintarDonde = () => { $('#fsubir').ven.closest('label').hidden = !!enGrupo; };
async function traerGrupos() {
  const quien = yo.nombre; let r; try { r = await api('GET', 'grupos'); } catch { return; } if (yo?.nombre !== quien) return;
  const mios = r.grupos.filter(g => g.dentro); if (!mios.some(g => g.id === enGrupo)) enGrupo = null;
  donde.hidden = !mios.length; $('select', donde).replaceChildren(el('option', {value: 0}, _('Para todos')), ...mios.map(g => el('option', {value: g.id}, g.nombre))); $('select', donde).value = enGrupo || 0; pintarDonde();
}
// Pedir ayuda: quien pregunta marca qué respuesta le ha servido.
function ayuda(si) { pideAyuda = si; const b = $('#ayudar'); if (!b) return; b.setAttribute('aria-pressed', si); $('#fsubir').texto.placeholder = si ? _('¿Qué necesitas?') : contesto == null ? preguntaDe(Math.floor(Date.now() / 864e5)) : _('Escribe algo'); }
$('#quien').append(el('button', {type: 'button', id: 'ayudar', 'aria-pressed': 'false', onclick: () => { ayuda(!pideAyuda); borrador($('#fsubir').texto.value); }}, icono('ayuda'), el('span', {}, el('b', {}, _('Pedir ayuda')), el('small', {}, _('Podrás marcar la respuesta que te sirva')))));
$('#quien').append(el('button', {type: 'button', id: 'encuestar', onclick: () => { encuestar(true); borrador($('#fsubir').texto.value); $('#encuesta input').focus(); }}, icono('encuesta'), _('Hacer una encuesta')), el('button', {type: 'button', id: 'planear', onclick: () => { planear(true); borrador($('#fsubir').texto.value); $('#fsubir').cita.focus(); }}, icono('plan'), _('Proponer un plan')),
  el('div', {id: 'plan', hidden: true}, el('div', {clase: 'elige'}, el('label', {}, el('span', {}, _('Cuándo')), el('input', {type: 'datetime-local', name: 'cita', onchange: () => borrador($('#fsubir').texto.value)})), botonIcono('cerrar', _('Quitar el plan'), () => { planear(false); borrador($('#fsubir').texto.value); $('#planear').focus(); })), el('p', {clase: 'texto'}, _('Queda en un sitio con gente y no escribas tu dirección si lo ven todos. Se borra doce horas después.'))));
$('#fsubir').texto.oninput = e => { borrador(e.target.value); vestir(); };
// Un texto se escribe ya como se va a ver.
let color = 1;
function vestir() {
  const f = $('#fsubir'), n = [...f.texto.value].length; $('.lienzo', f).className = 'lienzo t' + (elegido ? 1 : color); f.className = elegido ? '' : 'pintado' + (n > 280 ? ' largo' : n > 90 ? ' medio-largo' : '');
  $('#colores').hidden = !!elegido; document.querySelectorAll('#colores button').forEach((b, i) => b.setAttribute('aria-pressed', Number(b.dataset.tono) === color));
}
$('#colores').append(...[[1, _('Gris')], [0, _('Rosa')], [4, _('Negro')]].map(([i, t]) => { const b = boton('', () => { color = i; vestir(); }, 't' + i); b.setAttribute('aria-label', t); b.dataset.tono = i; return b; }));
// Una idea distinta cada día, para no empezar con la hoja en blanco.
const IDEAS = [_('¿Qué ves desde donde estás?'), _('Algo que te haya hecho gracia hoy'), _('¿Qué has comido?'), _('Lo más viejo que tienes cerca'), _('Algo que has aprendido esta semana'), _('Un sitio al que volverías'), _('Lo que estás escuchando'), _('Algo que se te da mal'), _('El mejor rato de hoy'), _('Una cosa que has arreglado'), _('¿Con quién te has cruzado hoy?'), _('Algo que casi nadie sabe de tu barrio'), _('Lo que llevas en los bolsillos'), _('Una pregunta que te ronda')], preguntaDe = dia => IDEAS[dia % IDEAS.length];
function pintarPregunta() {
  const c = $('#contesto'); c.hidden = contesto == null; if (contesto == null) return c.replaceChildren();
  const quita = botonIcono('cerrar', _('Quitar la pregunta'), () => { contesto = null; pintarPregunta(); planear(false); borrador($('#fsubir').texto.value); $('#fsubir textarea').focus(); }); c.replaceChildren(el('span', {}, preguntaDe(contesto)), quita);
}
const MAX_FOTOS = 6;
function quitarArchivo() { if (elegido?.url) URL.revokeObjectURL(elegido.url); elegido?.fotos?.forEach(f => URL.revokeObjectURL(f.url)); elegido = null; $('#archivo').value = ''; pintarElegido(); }
function pintarElegido() {
  const e = $('#elegir'), p = $('#previa'), fotos = elegido?.fotos;
  if (!elegido) p.replaceChildren();
  if (fotos) p.replaceChildren(el('div', {clase: 'mini' + (fotos.length === 1 ? ' una' : '')}, ...fotos.map((f, i) => {
    const b = boton(_('Quitar'), () => { URL.revokeObjectURL(f.url); fotos.splice(i, 1); if (fotos.length) pintarElegido(); else quitarArchivo(); (e.disabled || e.hidden ? $('#fsubir').texto : e).focus(); }); b.setAttribute('aria-label', _('Quitar la foto {0}', i + 1));
    return el('div', {}, el('img', {src: f.url, alt: _('Foto {0}', i + 1)}), b);
  })));
  if (elegido) { const n = fotos ? fotos.length : 1, b = boton(!fotos ? _('Describir el vídeo') : n > 1 ? _('Describir las fotos') : _('Describir la foto'), () => {
    const cosas = fotos ? [...fotos] : [elegido]; describir(cosas.map(c => ({src: c.url, texto: c.dice || '', video: !fotos})), async ds => cosas.forEach((c, i) => c.dice = ds[i].trim()));
  }, 'describe-b'); p.append(b); }
  e.replaceChildren(!elegido || fotos ? icono('foto') : '', !elegido ? _('Foto o vídeo') : fotos ? _('Añadir fotos') : _('Quitar')); e.hidden = fotos?.length >= MAX_FOTOS; vestir();
}
$('#elegir').prepend(icono('foto'));
$('#elegir').onclick = () => elegido?.tipo === 'video' ? quitarArchivo() : $('#archivo').click();
async function reducir(f, cuadrada = false) {
  const b = await createImageBitmap(f, {imageOrientation: 'from-image'}), l = Math.min(b.width, b.height), k = cuadrada ? 400 / l : Math.min(1, 1600 / Math.max(b.width, b.height));
  const c = el('canvas', cuadrada ? {width: 400, height: 400} : {width: Math.max(1, Math.round(b.width * k)), height: Math.max(1, Math.round(b.height * k))}), x = c.getContext('2d');
  x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); cuadrada ? x.drawImage(b, (400 - b.width * k) / 2, (400 - b.height * k) / 2, b.width * k, b.height * k) : x.drawImage(b, 0, 0, c.width, c.height); b.close();
  const j = await new Promise(r => c.toBlob(r, 'image/jpeg', .86));
  if (!j) throw 0;
  return j;
}
$('#archivo').onchange = e => { const lista = [...e.target.files]; e.target.value = ''; meter(lista); };
async function meter(lista) {
  const f = lista[0], err = $('#fsubir .error'), quien = yo?.nombre; if (!f || $('#elegir').disabled) return;
  const b = $('#fsubir .lleno'), otro = $('#elegir'); err.textContent = ''; b.disabled = otro.disabled = true;
  try {
    const videos = lista.filter(x => x.type.startsWith('video/')).length;
    if (videos > 1 || (videos && (lista.length > 1 || elegido))) throw _('Elige fotos o un solo vídeo, no las dos cosas.');
    if (videos) {
      if (f.size > 80 * 1048576) throw _('El vídeo es demasiado grande. Máximo 80 MB.');
      quitarArchivo(); const url = URL.createObjectURL(f);
      const v = el('video', {src: url + '#t=0.1', controls: true, playsInline: true, preload: 'metadata'});
      await new Promise((si, no) => { v.onloadedmetadata = () => v.videoWidth ? si() : no(_('Ese vídeo no se puede leer.')); v.onerror = () => no(_('Ese vídeo no se puede leer.')); });
      if (yo?.nombre !== quien) return URL.revokeObjectURL(url);
      elegido = {tipo: 'video', datos: f, url}; pintarElegido(); $('#previa').prepend(v);
    } else {
      const caben = MAX_FOTOS - (elegido?.fotos.length || 0); let malas = 0;
      if (lista.length > caben) err.textContent = _('Caben {0} fotos. Las demás no se han añadido.', MAX_FOTOS);
      for (const x of lista.slice(0, caben)) {
        let j; try { j = await reducir(x); } catch { malas++; continue; }
        if (yo?.nombre !== quien) return;
        elegido ||= {tipo: 'foto', fotos: []}; elegido.fotos.push({datos: j, url: URL.createObjectURL(j)}); pintarElegido();
      }
      if (malas) throw malas === 1 ? _('Una foto no se puede leer. Prueba con JPG o PNG.') : _('{0} fotos no se pueden leer. Prueba con JPG o PNG.', malas);
    }
  } catch (x) { err.textContent = typeof x === 'string' ? x : _('Ese archivo no se puede leer.'); }
  finally { b.disabled = otro.disabled = false; }
}
// En el ordenador, las fotos y los vídeos también se sueltan encima o se pegan.
const traeArchivos = e => yo && !hoja.open && !$('#app').hidden && [...(e.dataTransfer?.types || [])].includes('Files');
addEventListener('dragover', e => { if (![...(e.dataTransfer?.types || [])].includes('Files')) return; e.preventDefault(); if (!traeArchivos(e)) return void (e.dataTransfer.dropEffect = 'none'); document.body.classList.add('suelta'); });
addEventListener('dragleave', e => { if (!e.relatedTarget) document.body.classList.remove('suelta'); });
addEventListener('drop', e => { document.body.classList.remove('suelta'); if (![...(e.dataTransfer?.types || [])].includes('Files')) return; e.preventDefault(); if (!traeArchivos(e)) return; const lista = [...e.dataTransfer.files]; if (vista !== 'subir') ir('subir'); meter(lista); });
$('#fsubir').addEventListener('paste', e => { const lista = [...(e.clipboardData?.files || [])]; if (lista.length) { e.preventDefault(); meter(lista); } });
$('#fsubir').texto.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && !$('#fsubir .lleno').disabled) { e.preventDefault(); $('#fsubir').requestSubmit(); } });
$('#fsubir').onsubmit = async e => {
  e.preventDefault();
  const f = e.target, b = $('.lleno', f), err = $('.error', f), texto = f.texto.value.trim();
  if (!texto && !elegido) return void (err.textContent = _('Escribe algo o elige una foto o un vídeo.'));
  const respuestas = $('#encuesta').hidden ? null : opcionesPuestas();
  if (respuestas && !texto) return void (err.textContent = _('Escribe qué quieres preguntar.')); if (respuestas?.some(r => !r)) return void (err.textContent = _('Rellena todas las respuestas o quita la que sobre.'));
  const quien = yo.nombre, fotos = elegido?.fotos, mini = [...document.querySelectorAll('#previa button, #quien select, #quien input, #quien button, #encuesta input, #encuesta button')], dice = (fotos || (elegido ? [elegido] : [])).map(f => f.dice || '');
  err.textContent = ''; b.disabled = $('#elegir').disabled = true; mini.forEach(m => m.disabled = true); b.textContent = _('Subiendo');
  // El texto se mira antes: así no se sube una foto para nada.
  if (elegido && texto) try { await api('POST', 'revisar', {texto}); } catch (e) { b.disabled = $('#elegir').disabled = false; mini.forEach(m => m.disabled = false); b.textContent = _('Publicar'); if (yo?.nombre === quien) err.textContent = e.message; return; }
  if (yo?.nombre !== quien) return;
  const x = new motor.Envio();
  x.open('POST', '/api/publicar'); x.setRequestHeader('X-App', '1'); x.setRequestHeader('X-Tipo', elegido?.tipo || 'texto'); x.setRequestHeader('X-Texto', encodeURIComponent(texto));
  if (!elegido) x.setRequestHeader('X-Tono', color); if (fotos?.length > 1) x.setRequestHeader('X-Partes', fotos.map(f => f.datos.size).join());
  if (contesto != null) x.setRequestHeader('X-Pregunta', contesto); const era = contesto; x.setRequestHeader('X-Dura', DIAS[f.dura.value]); if (!$('#plan').hidden) x.setRequestHeader('X-Cita', +new Date(f.cita.value)); x.setRequestHeader('X-Ven', enGrupo ? 0 : f.ven.value); if (enGrupo) x.setRequestHeader('X-Grupo', enGrupo); if (pideAyuda) x.setRequestHeader('X-Duda', 1); if (respuestas) x.setRequestHeader('X-Opciones', encodeURIComponent(JSON.stringify(respuestas))); const enEl = enGrupo; x.setRequestHeader('X-Comentan', f.comentan.value);
  x.upload.onprogress = p => { if (p.lengthComputable && p.total > 1048576) b.textContent = Math.round(p.loaded / p.total * 100) + ' %'; };
  x.onloadend = async () => {
    let falta = false;
    if (x.status === 200 && dice.some(Boolean) && yo?.nombre === quien) try { await api('PUT', 'describir/' + JSON.parse(x.responseText).id, {descripciones: dice}); } catch { falta = true; }
    b.disabled = $('#elegir').disabled = false; mini.forEach(m => m.disabled = false); b.textContent = _('Publicar');
    if (yo?.nombre !== quien) return;
    if (x.status === 200) { f.reset(); borrador(''); quitarArchivo(); contesto = null; enGrupo = null; ayuda(false); encuestar(false); planear(false); mirarPlanes(); inicio.replaceChildren(); if (enEl) ir('grupo', String(enEl)); else if (era != null) ir('pregunta', String(era)); else ir('inicio'); return nota(falta ? _('Publicado, pero sin la descripción. Añádela en «Más»') : _('Publicado')); }
    if (x.status === 401) return fuera();
    let m; try { m = JSON.parse(x.responseText).error; } catch {}
    err.textContent = _s(m) || _('No se ha podido subir. Prueba otra vez.');
  };
  x.send(fotos ? new Blob(fotos.map(f => f.datos)) : elegido?.datos || null);
};

/* Navegación */
let guardado = null, volver = false;
hoja.addEventListener('close', () => { if (yo && vista === 'ajustes' && $('#v-ajustes').dataset.estado !== estado()) { const m = $('#v-ajustes'), y = scrollY; cuenta(); subeA(y); $('header button', m).focus({preventScroll: true}); } });
const PANTALLAS = {inicio: 'inicio', buscar: 'v-buscar', subir: 'subir', novedades: 'v-novedades', perfil: 'perfil', una: 'perfil', pregunta: 'perfil', dia: 'perfil', grupo: 'perfil', ajustes: 'v-ajustes'}, altos = {};
function ir(v, nombre = null, historia = 'nueva') {
  if (v === 'perfil' && nombre?.toLowerCase() === yo.nombre.toLowerCase()) nombre = yo.nombre;
  if (hoja.open) hoja.close();
  const repetida = v === 'inicio' && vista === 'inicio' && historia === 'nueva' && !$('#inicio').hidden;
  if (!(v === vista && nombre === persona && historia === 'nueva')) volver = historia === 'vuelta' ? !!history.state?.volver : ['una', 'pregunta', 'dia', 'grupo'].includes(v) && historia === 'nueva';
  const url = v === 'una' ? './?p=' + nombre : v === 'pregunta' ? './?d=' + nombre : v === 'dia' ? './?h=' + nombre : v === 'grupo' ? './?g=' + nombre : v === 'perfil' && nombre && nombre !== yo.nombre ? './?u=' + encodeURIComponent(nombre) : './';
  if (historia === 'cambia') history.replaceState({v, nombre, volver}, '', url); else if (historia === 'nueva' && !(v === vista && nombre === persona)) history.pushState({v, nombre, volver}, '', url);
  // Al abrir algo desde un perfil, un grupo o una pregunta se guarda tal cual, para volver al mismo sitio.
  if (['perfil', 'grupo', 'pregunta', 'dia'].includes(vista) && v === 'una' && historia === 'nueva') guardado = {vista, nombre: persona, cajas: [...perfil.childNodes], foco: document.activeElement, alto: scrollY};
  else if (!(v === guardado?.vista && historia === 'vuelta' && guardado.nombre === nombre)) guardado = null;
  const sale = $('#' + PANTALLAS[vista]); if (!sale.hidden) { altos[vista] = scrollY; if (vista === 'inicio') sitio = scrollY; }
  const deAjustes = vista === 'ajustes'; vista = v; persona = nombre;
  document.querySelectorAll('video').forEach(x => x.pause());
  for (const m of Object.values(PANTALLAS)) $('#' + m).hidden = m !== PANTALLAS[v];
  if (!repetida) subeA(0);
  perfil.classList.toggle('una', ['una', 'pregunta', 'dia', 'grupo'].includes(v));
  const mio = !['una', 'pregunta', 'dia', 'grupo'].includes(v) && (v !== 'perfil' || !nombre || nombre === yo.nombre);
  document.querySelectorAll('nav button').forEach(b => b.dataset.ir === (v === 'ajustes' ? 'perfil' : v) && mio ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  document.title = v === 'perfil' ? nombre || yo.nombre : {subir: _('Subir'), buscar: _('Buscar'), novedades: _('Novedades'), ajustes: _('Cuenta'), una: _('Publicación'), grupo: _('Grupo'), dia: _('El hola del día'), pregunta: v === 'pregunta' && preguntaDe(nombre)}[v] || 'Hola';
  if (v === 'inicio') { if (repetida || !inicio.children.length) cargarInicio().catch(e => nota(e.message)); else { subeA(sitio); refrescar().catch(() => {}); } inicio.focus({preventScroll: true}); }
  if (v === 'subir' && !$('#fsubir').texto.value) { const b = pendiente(), f = $('#fsubir'); if (b) { if (contesto == null && b.dia >= Math.floor(Date.now() / 864e5) - 1) contesto = b.dia; f.texto.value = b.t; f.ven.value = b.ven || 0; f.comentan.value = b.comentan || 0; f.dura.value = b.dura || 0; enGrupo ??= b.grupo || null; ayuda(!!b.ayuda && contesto == null); planear(!!b.cita && contesto == null, b.cita); if (b.opciones?.length > 1 && contesto == null) encuestar(true, b.opciones.slice(0, 4)); } }
  if (v === 'subir') { vestir(); traerGrupos(); }
  if (v === 'buscar') { if (historia === 'vuelta' && $('#v-buscar').children.length) subeA(altos.buscar || 0); else buscar(); }
  if (v === 'novedades') novedades();
  if (v === 'ajustes') { cuenta(); $('#v-ajustes header button').focus({preventScroll: true}); }
  if (v === 'perfil' && deAjustes) $('nav [data-ir=perfil]').focus({preventScroll: true});
  if (v === 'subir') { pintarPregunta(); planear(contesto == null && !$('#plan').hidden, $('#fsubir').cita.value); }
  if (guardado && v === guardado.vista) { perfil.replaceChildren(...guardado.cajas); subeA(guardado.alto); guardado.foco?.focus({preventScroll: true}); guardado = null; pintarNovedades(); }
  else if (v === 'perfil') { perfil.replaceChildren(espera('perfil')); cargarPerfil(nombre || yo.nombre).catch(e => { nota(e.message); perfil.replaceChildren(el('p', {clase: 'texto'}, e.message)); }); }
  if (v === 'una') { perfil.replaceChildren(); cargarUna(nombre); }
  else if (v === 'pregunta') cargarPregunta(nombre);
  else if (v === 'dia') cargarDia(nombre);
  else if (v === 'grupo') cargarGrupo(nombre);
}
addEventListener('popstate', e => { if (yo) ir(e.state?.v || 'inicio', e.state?.nombre ?? null, 'vuelta'); });
let sitio = 0;
// Se mueve la página entera, como en cualquier web. La app recuerda dónde estabas en cada pantalla.
history.scrollRestoration = 'manual';
addEventListener('scroll', () => { if (vista === 'inicio' && inicio.clientHeight) sitio = scrollY; }, {passive: true});
$('#escribe').onclick = () => { ir('subir'); $('#fsubir textarea').focus(); };
$('#nuevo').onclick = () => { cargarInicio().catch(e => nota(e.message)); inicio.focus({preventScroll: true}); };
document.querySelectorAll('nav [data-ir]').forEach(b => b.onclick = () => ir(b.dataset.ir));
const suave = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
// La web enlaza aquí con ?entrar o ?crear.
const quiere = new URLSearchParams(location.search);
api('GET', 'yo').then(r => { if (r.nombre) { yo = r; dentro(); if (r.primera) presentar(); return; } fuera(); if (quiere.has('entrar')) $('#tengo').click(); else if (quiere.has('crear')) alta(); if (quiere.has('entrar') || quiere.has('crear')) history.replaceState(history.state, '', './'); }).catch(e => { fuera(); nota(e.message); });
