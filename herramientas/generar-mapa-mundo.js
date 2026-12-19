/* Genera el resto del mapamundi (todo lo que no está en el mapa de Europa) a partir de Natural Earth 110m.
   Uso: node herramientas/generar-mapa-mundo.js <ne_110m_admin_0_countries.geojson> > mundo.txt
   Imprime una línea de JavaScript con `const GEOW=[...]`, ya proyectada igual que el mapa de Europa:
   [tono, nombre en inglés, trazo]. Pegala en index.html justo después de GEO. Los datos son de dominio público. */
const fs = require('fs');
const f = process.argv[2];
if (!f) { console.error('Falta la ruta del geojson'); process.exit(1); }
const html = fs.readFileSync(require('path').join(__dirname, '..', 'index.html'), 'utf8');
const have = new Set([...html.matchAll(/^\[(\d),"([^"]+)","M/gm)].map(m => m[2]));
/* países del mapa de Europa que quedaron cortados en el borde de su ventana: se repiten completos acá */
const clipped = new Map([...html.matchAll(/^\[(\d),"([^"]+)","(M[^"]+)"/gm)].filter(m => /[ ,M](843\.5|-260\.0|750\.0),|,(843\.5|-260\.0|750\.0)[LZ]/.test(m[3])).map(m => [m[2], +m[1]]));
const K = 20, CS = Math.cos(46 * Math.PI / 180);
const px = (lon, lat) => [(lon + 11) * CS * K, (58.5 - lat) * K];
const g = JSON.parse(fs.readFileSync(f, 'utf8'));
/* Douglas-Peucker */
function dp(p, e) {
  if (p.length < 3) return p;
  const keep = new Uint8Array(p.length); keep[0] = keep[p.length - 1] = 1;
  const st = [[0, p.length - 1]];
  while (st.length) {
    const [a, b] = st.pop(); let m = 0, mi = -1;
    const [x1, y1] = p[a], [x2, y2] = p[b], dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1e-9;
    for (let i = a + 1; i < b; i++) { const d = Math.abs(dy * p[i][0] - dx * p[i][1] + x2 * y1 - y2 * x1) / L; if (d > m) { m = d; mi = i } }
    if (m > e && mi > 0) { keep[mi] = 1; st.push([a, mi], [mi, b]) }
  }
  return p.filter((_, i) => keep[i]);
}
const area = r => { let s = 0; for (let i = 0; i < r.length; i++) { const [x1, y1] = r[i], [x2, y2] = r[(i + 1) % r.length]; s += x1 * y2 - x2 * y1 } return Math.abs(s / 2) };
const out = [], boxes = [], es = {};
for (const ft of g.features) {
  const name = ft.properties.NAME; if ((have.has(name) && !clipped.has(name)) || name === 'Antarctica') continue;
  const polys = ft.geometry.type === 'Polygon' ? [ft.geometry.coordinates] : ft.geometry.coordinates;
  let d = '', x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const poly of polys) {
    const ring = poly[0].map(([lo, la]) => px(lo, la));
    if (area(ring) < 30) continue; /* islas diminutas */
    const r0 = ring.slice(0, -1); let mi = 0, md = 0;
    r0.forEach((p, i) => { const dd = Math.hypot(p[0] - r0[0][0], p[1] - r0[0][1]); if (dd > md) { md = dd; mi = i } });
    const s = dp(r0.slice(0, mi + 1), .7).concat(dp(r0.slice(mi).concat([r0[0]]), .7).slice(1, -1)); if (s.length < 3) continue;
    d += 'M' + s.map(([x, y]) => x.toFixed(0) + ',' + y.toFixed(0)).join('L') + 'Z';
    for (const [x, y] of s) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y) }
  }
  if (d) { out.push([name, d]); boxes.push([x0, y0, x1, y1]); es[name] = ft.properties.NAME_ES || name }
}
/* tono 0-3 por coloreado voraz: países cuyas cajas se tocan no repiten tono */
const tone = [];
out.forEach((_, i) => {
  const used = new Set();
  for (let j = 0; j < i; j++) { const a = boxes[i], b = boxes[j]; if (a[0] < b[2] + 3 && b[0] < a[2] + 3 && a[1] < b[3] + 3 && b[1] < a[3] + 3) used.add(tone[j]) }
  let t = clipped.has(out[i][0]) ? clipped.get(out[i][0]) : 0; if (!clipped.has(out[i][0])) while (used.has(t) && t < 3) t++; tone.push(t);
});
console.log('const GEOW=[' + out.map(([n, d], i) => `[${tone[i]},${JSON.stringify(n)},"${d}"]`).join(',\n') + '];');
console.log('Object.assign(ES,' + JSON.stringify(es) + ');');
