// Piezas comunes: colores de iOS en claro y oscuro, tipografía y guardado.
import { writeFileSync } from 'node:fs';

const SANS = "-apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,'Liberation Mono',monospace";

export const TEMAS = {
  claro: { fondo: '#F2F2F7', tarjeta: '#FFFFFF', borde: '#DCDCE2', texto: '#1C1C1E', suave: '#5F5F66', chip: '#F2F2F7', num: '#8E8E93', clave: '#AD3DA4', tipo: '#0B6E8A', cadena: '#C41A16', vacio: '#E5E5EA', niveles: ['#A8D3FF', '#5AAEFF', '#007AFF', '#0050B3'] },
  oscuro: { fondo: '#111113', tarjeta: '#1C1C1E', borde: '#38383A', texto: '#F5F5F7', suave: '#AEAEB2', chip: '#2C2C2E', num: '#8E8E93', clave: '#FF7AB2', tipo: '#6BDFFF', cadena: '#FF8170', vacio: '#2C2C2E', niveles: ['#0A3A6B', '#0A5DB5', '#0A84FF', '#7CC0FF'] },
};

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const guardar = (nombre, svg) => writeFileSync(new URL(`../img/${nombre}.svg`, import.meta.url), svg);
export const caja = (w, h, r, relleno, borde) => `<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="${r}" fill="${relleno}" stroke="${borde}"/>`;
export const txt = (x, y, tam, color, texto, extra = '') => `<text x="${x}" y="${y}" font-size="${tam}" fill="${color}" ${extra}>${esc(texto)}</text>`;
export const lienzo = (w, h, titulo, dentro, css = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(titulo)}"><title>${esc(titulo)}</title><style>text{font-family:${SANS}}.m{font-family:${MONO};white-space:pre}${css}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>${dentro}</svg>\n`;
