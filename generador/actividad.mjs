// Dibuja la actividad pública de GitHub. Necesita GITHUB_TOKEN; en GitHub lo ejecuta .github/workflows/actividad.yml.
import { USUARIO } from './datos.mjs';
import { TEMAS, caja, guardar, lienzo, txt } from './base.mjs';

const query = `{user(login:"${USUARIO}"){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}repositories(first:100,privacy:PUBLIC,isFork:false,ownerAffiliations:OWNER){totalCount nodes{languages(first:20){edges{size node{name color}}}}}}}`;
const res = await fetch('https://api.github.com/graphql', { method: 'POST', headers: { Authorization: `bearer ${process.env.GITHUB_TOKEN}` }, body: JSON.stringify({ query }) });
const { data, errors } = await res.json();
if (!data?.user) throw new Error(`GitHub no respondió bien (${res.status}): ${JSON.stringify(errors)}`);

const { contributionCalendar: cal } = data.user.contributionsCollection;
const { totalCount: repos, nodes } = data.user.repositories;
const dias = cal.weeks.flatMap((s) => s.contributionDays);
let racha = 0, mejor = 0;
for (const d of dias) mejor = Math.max(mejor, (racha = d.contributionCount ? racha + 1 : 0));
const max = Math.max(1, ...dias.map((d) => d.contributionCount));

const suma = {};
for (const { size, node } of nodes.flatMap((n) => n.languages.edges)) (suma[node.name] ??= { size: 0, color: node.color }).size += size;
const total = Object.values(suma).reduce((a, l) => a + l.size, 0) || 1;
const lenguajes = Object.entries(suma).map(([n, l]) => ({ n, color: l.color ?? '#8E8E93', p: l.size / total })).sort((a, b) => b.p - a.p).slice(0, 5);

function actividad(t, movil) {
  const w = movil ? 400 : 880, semanas = movil ? cal.weeks.slice(-22) : cal.weeks;
  const cifras = [[cal.totalContributions, 'Contribuciones', '#007AFF'], [repos, 'Repos públicos', '#34C759'], [mejor, 'Racha mayor (días)', '#FF9500']];
  const cw = (w - 24) / 3;
  let s = cifras.map(([n, l, c], i) => {
    const x = i * (cw + 12);
    return `<rect x="${x + .5}" y=".5" width="${cw - 1}" height="91" rx="22" fill="${t.tarjeta}" stroke="${t.borde}"/><circle cx="${x + 22}" cy="32" r="5" fill="${c}"/>${txt(x + 35, 42, 28, t.texto, n, 'font-weight="700"')}${txt(x + 17, 72, movil ? 11.5 : 14, t.suave, l, 'font-weight="500"')}`;
  }).join('');
  const paso = (w - 40) / semanas.length, lado = paso - 3, alto = 46 + paso * 7 + 14;
  s += `<g transform="translate(0 104)">${caja(w, alto, 22, t.tarjeta, t.borde)}${txt(20, 30, 14, t.texto, movil ? 'Mis contribuciones · últimos 5 meses' : 'Mis contribuciones · último año', 'font-weight="600"')}`;
  semanas.forEach((sem, i) => sem.contributionDays.forEach((d) => {
    const f = new Date(`${d.date}T00:00Z`).getUTCDay(), n = d.contributionCount;
    s += `<rect x="${(20 + i * paso).toFixed(1)}" y="${(46 + f * paso).toFixed(1)}" width="${lado.toFixed(1)}" height="${lado.toFixed(1)}" rx="3.5" fill="${n ? t.niveles[Math.min(3, Math.ceil((n / max) * 4) - 1)] : t.vacio}"/>`;
  }));
  const y2 = 104 + alto + 12, cols = movil ? 2 : 5, h2 = 66 + Math.ceil(lenguajes.length / cols) * 24;
  const visto = lenguajes.reduce((a, l) => a + l.p, 0);
  let x = 20;
  const barra = lenguajes.map((l) => {
    const a = ((w - 40) * l.p) / visto, r = `<rect x="${x.toFixed(1)}" y="44" width="${a.toFixed(1)}" height="10" fill="${l.color}"/>`;
    x += a;
    return r;
  }).join('');
  const leyenda = lenguajes.map((l, i) => {
    const lx = 20 + (i % cols) * ((w - 40) / cols), ly = 78 + Math.floor(i / cols) * 24;
    return `<circle cx="${lx + 5}" cy="${ly - 4.5}" r="4.5" fill="${l.color}"/>${txt(lx + 16, ly, 13, t.suave, `${l.n} ${(l.p * 100).toFixed(0)} %`, 'font-weight="500"')}`;
  }).join('');
  s += `</g><g transform="translate(0 ${y2})">${caja(w, h2, 22, t.tarjeta, t.borde)}${txt(20, 30, 14, t.texto, 'Lenguajes en mis repos públicos', 'font-weight="600"')}<clipPath id="b"><rect x="20" y="44" width="${w - 40}" height="10" rx="5"/></clipPath><g clip-path="url(#b)">${barra}</g>${leyenda}</g>`;
  return lienzo(w, Math.ceil(y2 + h2), `${cal.totalContributions} contribuciones en el último año, ${repos} repositorios públicos. Lenguajes: ${lenguajes.map((l) => l.n).join(', ')}.`, s);
}

for (const [nombre, t] of Object.entries(TEMAS)) {
  guardar(`actividad-${nombre}`, actividad(t, false));
  guardar(`actividad-movil-${nombre}`, actividad(t, true));
}
console.log(`Actividad: ${cal.totalContributions} contribuciones, ${repos} repos, racha ${mejor}, ${lenguajes.map((l) => l.n)}`);
