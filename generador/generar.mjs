// Dibuja los gráficos del perfil (SVG): claro, oscuro y celular. Sin dependencias.
import { readFileSync } from 'node:fs';
import { APPS, CODIGO, CODIGO_MOVIL, FILAS, PILDORAS, PORTADA, TECNOLOGIAS, VERSIONES } from './datos.mjs';
import { TEMAS, caja, esc, guardar, lienzo, txt } from './base.mjs';
import { LOGOS_TEC } from './logos.mjs';

const CSS_IPHONE = '.v{animation:v 16s ease-in-out infinite}@keyframes v{0%,10%,96%,100%{transform:none}46%,60%{transform:translateY(var(--y))}}';

/** iPhone de frente (pantalla de 390 × 844). La página de dentro se desplaza sola, como un gif. */
function iphone(id, x, y, w, clave, espera = 0) {
  const { barra } = APPS.find((a) => a.id === id);
  const foto = readFileSync(new URL(`./capturas/${id}.webp`, import.meta.url));
  const i = foto.indexOf('VP8 '); // ancho y alto dentro del archivo WebP
  const largo = (w * (foto.readUInt16LE(i + 16) & 0x3fff)) / (foto.readUInt16LE(i + 14) & 0x3fff);
  const e = w / 390, h = Math.round(844 * e), alto = 47 * e, r = 52 * e, b = 5;
  const caja3 = (m, radio, extra) => `<rect x="${x - m}" y="${y - m}" width="${w + m * 2}" height="${h + m * 2}" rx="${(r + radio).toFixed(1)}" ${extra}/>`;
  const boton = (bx, by, bh) => `<rect x="${bx}" y="${y + by * e}" width="2.5" height="${bh * e}" rx="1.2" fill="#6E6E73"/>`;
  return { h, svg: `<clipPath id="${clave}">${caja3(0, 0, '')}</clipPath>${boton(x - b - 1.8, 150, 32)}${boton(x - b - 1.8, 215, 62)}${boton(x - b - 1.8, 295, 62)}${boton(x + w + b - .7, 235, 100)}${caja3(b, b, 'fill="#0A0A0C" stroke="#8E8E93" stroke-width="1.4"')}<g clip-path="url(#${clave})">${caja3(0, 0, `fill="${barra}"`)}<image class="v" style="--y:${(h - alto - largo).toFixed(1)}px;animation-delay:${espera}s" x="${x}" y="${(y + alto).toFixed(2)}" width="${w}" height="${largo.toFixed(1)}" href="data:image/webp;base64,${foto.toString('base64')}"/><rect x="${x}" y="${y}" width="${w}" height="${(alto + .4).toFixed(2)}" fill="${barra}"/></g><g transform="translate(${x} ${y}) scale(${e.toFixed(4)})"><rect x="133" y="11" width="124" height="35" rx="17.5" fill="#000"/><text x="66" y="35" font-size="17" font-weight="600" text-anchor="middle" fill="#0B0B0D">9:41</text><path d="M300 34v-4M306 34v-7M312 34v-10M318 34v-13" stroke="#0B0B0D" stroke-width="4" stroke-linecap="round"/><rect x="331" y="20" width="28" height="14" rx="4.5" fill="#0B0B0D"/><rect x="126" y="829" width="138" height="5" rx="2.5" fill="#0B0B0D"/></g>` };
}

function portada(movil) {
  const [w, h] = movil ? [400, 230] : [880, 300], c = w / 2, y = movil ? 78 : 118;
  const n = PORTADA.frases.length, dura = n * 3.5, fin = 100 / n;
  const css = `${CSS_IPHONE}.u{animation:u 5s ease-in-out infinite alternate}.u2{animation-delay:-2.5s}@keyframes u{from{transform:translateY(-4px)}to{transform:translateY(4px)}}.f{opacity:0;animation:f ${dura}s infinite}.f0{opacity:1}@keyframes f{0%{opacity:0;transform:translateY(8px)}3%{opacity:1;transform:none}${(fin - 2).toFixed(1)}%{opacity:1;transform:none}${fin}%,100%{opacity:0;transform:translateY(-8px)}}.o{animation:o 9s ease-in-out infinite alternate}.o2{animation-duration:13s;animation-direction:alternate-reverse}@keyframes o{from{transform:translateX(-30px)}to{transform:translateX(30px)}}`;
  const ola = (alto, amp) => `M-40 ${alto}C${w * .2} ${alto - amp} ${w * .32} ${alto + amp} ${w * .55} ${alto}S${w * .9} ${alto - amp} ${w + 40} ${alto}V${h + 10}H-40z`;
  const frases = PORTADA.frases.map((f, i) => txt(c, y + 78, movil ? 15 : 18, '#FFFFFF', f, `class="f f${i}" style="animation-delay:${i * 3.5}s" font-weight="600" text-anchor="middle"`)).join('');
  const cel = movil ? '' : `<g class="u">${iphone(PORTADA.celulares[0], 48, 29, 112, 'a').svg}</g><g class="u u2">${iphone(PORTADA.celulares[1], 720, 29, 112, 'b', -8).svg}</g>`;
  return lienzo(w, h, `${PORTADA.nombre}. ${PORTADA.cargo}. ${PORTADA.frases.join('. ')}.`, `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#0F2027"/><stop offset=".5" stop-color="#17406B"/><stop offset="1" stop-color="#0A66C8"/></linearGradient><clipPath id="t"><rect width="${w}" height="${h}" rx="28"/></clipPath></defs><g clip-path="url(#t)"><rect width="${w}" height="${h}" fill="url(#g)"/><path class="o" d="${ola(h - 48, 34)}" fill="#fff" fill-opacity=".08"/><path class="o o2" d="${ola(h - 28, 26)}" fill="#fff" fill-opacity=".1"/></g>${cel}${txt(c, y, movil ? 42 : 56, '#FFFFFF', PORTADA.nombre, 'font-weight="700" letter-spacing="-1.2" text-anchor="middle"')}${txt(c, y + 36, movil ? 15.5 : 19, '#D6E6F7', PORTADA.cargo, 'text-anchor="middle"')}${frases}`, css);
}

function colorear(linea, t) {
  return (linea.match(/"[^"]*"|\w+|[^\w"]+/gu) ?? []).map((p) => {
    const c = p.startsWith('"') ? t.cadena : /^(public|class)$/.test(p) ? t.clave : /^(String|LuisGuillen)$/.test(p) ? t.tipo : t.texto;
    return `<tspan fill="${c}">${esc(p)}</tspan>`;
  }).join('');
}

function codigo(t, movil) {
  const lineas = movil ? CODIGO_MOVIL : CODIGO, w = movil ? 400 : 880, tam = movil ? 13 : 14.5, paso = movil ? 23 : 27, h = 62 + lineas.length * paso + 8;
  return lienzo(w, h, lineas.join(' '), `${caja(w, h, 20, t.tarjeta, t.borde)}<path d="M1 42V20.5A19.5 19.5 0 0 1 20.5 1H${w - 20.5}A19.5 19.5 0 0 1 ${w - 1} 20.5V42z" fill="${t.chip}"/><circle cx="24" cy="21.5" r="6" fill="#FF5F57"/><circle cx="44" cy="21.5" r="6" fill="#FEBC2E"/><circle cx="64" cy="21.5" r="6" fill="#28C840"/>${txt(w / 2, 26, 13, t.suave, 'LuisGuillen.java', 'font-weight="600" text-anchor="middle"')}${lineas.map((l, i) => `<g class="l" style="animation-delay:${(i * .1).toFixed(1)}s"><text class="m" x="36" y="${68 + i * paso}" font-size="${tam - 1.5}" text-anchor="end" fill="${t.num}">${i + 1}</text><text class="m" xml:space="preserve" x="52" y="${68 + i * paso}" font-size="${tam}">${colorear(l, t)}</text></g>`).join('')}`, '.l{animation:e .45s ease-out both}@keyframes e{from{opacity:.35;transform:translateX(-6px)}}');
}

function app(p, t) {
  const cel = iphone(p.id, 292, 13, 104, 'f', -4 * APPS.indexOf(p)).svg;
  let cx = 24;
  const chips = p.tec.map((n) => {
    const a = Math.round(n.length * 6.7 + 18), s = `<rect x="${cx}" y="160" width="${a}" height="24" rx="12" fill="${t.chip}"/>${txt(cx + a / 2, 176, 11.5, t.suave, n, 'font-weight="600" text-anchor="middle"')}`;
    cx += a + 6;
    return s;
  }).join('');
  return lienzo(420, 250, `${p.titulo}: ${p.texto.join(' ')}`, `${caja(420, 250, 26, t.tarjeta, t.borde)}<circle cx="29" cy="30" r="4.5" fill="${p.color}"/>${txt(41, 34.5, 12.5, t.suave, p.tipo, 'font-weight="600"')}${txt(24, 66, 21, t.texto, p.titulo, 'font-weight="700" letter-spacing="-.4"')}${p.texto.map((l, i) => txt(24, 92 + i * 21, 14.5, t.suave, l)).join('')}${chips}<rect x="24" y="200" width="92" height="30" rx="15" fill="#0066D6"/>${txt(70, 220, 13.5, '#FFFFFF', 'Abrir', 'font-weight="700" text-anchor="middle"')}${cel}`, CSS_IPHONE);
}

function versiones(t, movil) {
  const w = movil ? 400 : 880, h = movil ? 330 : 176, col = 208, tonos = ['#FF9500', '#34C759', '#5AC8FA', '#FFCC00'];
  const pasos = VERSIONES.map(([a, b], i) => {
    const x = movil ? 24 : 28 + i * col, y = movil ? 78 + i * 60 : 84;
    const linea = i === 3 ? '' : movil ? `<path d="M${x + 18} ${y + 40}v16" stroke="${t.borde}" stroke-width="2"/>` : `<path d="M${x + 46} ${y + 18}h${col - 56}" stroke="${t.borde}" stroke-width="2"/>`;
    const tx = movil ? x + 50 : x, ty = movil ? y + 15 : y + 58;
    return `${linea}<rect x="${x}" y="${y}" width="36" height="36" rx="10" fill="${tonos[i]}"/>${txt(x + 18, y + 24.5, 17, '#1C1C1E', i + 1, 'font-weight="700" text-anchor="middle"')}${txt(tx, ty, 15, t.texto, a, 'font-weight="700"')}${txt(tx, ty + 19, 13, t.suave, b)}`;
  }).join('');
  return lienzo(w, h, `Gestor de Contactos en Java, en 4 versiones: ${VERSIONES.map((v) => v.join(', ')).join('; ')}.`, caja(w, h, 26, t.tarjeta, t.borde) + txt(24, 38, 18, t.texto, 'Gestor de Contactos', 'font-weight="700" letter-spacing="-.3"') + txt(24, 59, 13.5, t.suave, movil ? 'Java · un proyecto, cuatro versiones' : 'Java · un mismo proyecto que mejoré en cuatro versiones') + pasos);
}

function fila(f, t) {
  return lienzo(420, 72, `${f.titulo}: ${f.texto}`, `${caja(420, 72, 20, t.tarjeta, t.borde)}<rect x="16" y="14" width="44" height="44" rx="11" fill="${f.color}"/><path transform="translate(27 25) scale(.917)" fill="#fff" d="${LOGOS_TEC[f.logo][1]}"/>${txt(74, 32, 16, t.texto, f.titulo, 'font-weight="600"')}${txt(74, 52, 13.5, t.suave, f.texto)}<path d="M392 29l7 7-7 7" fill="none" stroke="${t.num}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`);
}

/** Íconos como en la pantalla de inicio del iPhone. */
function tecnologias(t, movil) {
  const w = movil ? 400 : 880, cols = movil ? 4 : 8, m = movil ? 12 : 24, cw = (w - m * 2) / cols;
  let y = 36, s = '';
  for (const g of TECNOLOGIAS) {
    s += txt(movil ? 24 : 45, y, 15, t.suave, g.titulo, 'font-weight="600"');
    y += 16;
    g.lista.forEach((n, i) => {
      const [marca, trazo] = LOGOS_TEC[n], cx = m + (i % cols + .5) * cw, fy = y + Math.floor(i / cols) * 94;
      s += `<rect x="${cx - 29}" y="${fy}" width="58" height="58" rx="14" fill="#FFFFFF" stroke="${t.borde}"/><path transform="translate(${cx - 16} ${fy + 13}) scale(1.333)" fill="${marca}" d="${trazo}"/>${txt(cx, fy + 76, 12.5, t.texto, n === 'Visual Studio Code' ? 'VS Code' : n, 'font-weight="500" text-anchor="middle"')}`;
    });
    y += Math.ceil(g.lista.length / cols) * 94 + 22;
  }
  const h = y - 22;
  return lienzo(w, h, TECNOLOGIAS.map((g) => `${g.titulo}: ${g.lista.join(', ')}.`).join(' '), caja(w, h, 28, t.fondo, t.borde) + s);
}

function pildora(b, t) {
  const w = Math.round(b.texto.length * (b.punto ? 6.9 : 7.2) + (b.punto ? 36 : 26)), x = b.punto ? 26 : w / 2;
  return lienzo(w, 38, b.texto, `${caja(w, 38, 18.5, b.principal ? '#0066D6' : t.tarjeta, b.principal ? '#0066D6' : t.borde)}${b.punto ? `<circle cx="15" cy="19" r="4.5" fill="${b.punto}"/>` : ''}${txt(x, 24, 14, b.principal ? '#FFFFFF' : t.texto, b.texto, `font-weight="600" text-anchor="${b.punto ? 'start' : 'middle'}"`)}`);
}

guardar('portada', portada(false));
guardar('portada-movil', portada(true));
for (const [nombre, t] of Object.entries(TEMAS)) {
  for (const [id, dibujar] of Object.entries({ codigo, versiones, tecnologias })) {
    guardar(`${id}-${nombre}`, dibujar(t, false));
    guardar(`${id}-movil-${nombre}`, dibujar(t, true));
  }
  for (const p of APPS) guardar(`${p.id}-${nombre}`, app(p, t));
  for (const f of FILAS) guardar(`fila-${f.id}-${nombre}`, fila(f, t));
  for (const b of PILDORAS) guardar(`boton-${b.id}-${nombre}`, pildora(b, t));
}
console.log('Listo: gráficos en img/');
