// Erzeugt daten/WORTSCHATZ.md und daten/FEHLER.md aus index.html.
// Aufruf:  node scripts/generate-md.mjs
import fs from 'node:fs';
const root = new URL('../', import.meta.url);
const html = fs.readFileSync(new URL('index.html', root), 'utf8');

function grab(name) {
  const start = html.indexOf('const ' + name + '=');
  if (start < 0) throw new Error(name + ' nicht gefunden');
  let i = html.indexOf('=', start) + 1;
  const open = html[i];
  const close = open === '[' ? ']' : '}';
  let depth = 0, str = null;
  for (let j = i; j < html.length; j++) {
    const c = html[j];
    if (str) { if (c === '\\') j++; else if (c === str) str = null; continue; }
    if (c === '"' || c === "'") { str = c; continue; }
    if (c === open) depth++;
    if (c === close && --depth === 0) return new Function('return ' + html.slice(i, j + 1))();
  }
  throw new Error('Ende von ' + name + ' nicht gefunden');
}

const BASE = grab('BASE'), EXTRA = grab('EXTRA'), EXTRA2 = grab('EXTRA2'), FEHLER = grab('FEHLER');
const cell = s => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');

let w = '# Wortschatz B2 Beruf\n\n';
w += `Automatisch erzeugt aus \`index.html\` (${BASE.length} Einträge). Nicht von Hand ändern, sondern \`node scripts/generate-md.mjs\` ausführen.\n\n`;
w += '| Wort / Redemittel | Beispielsatz | Im Satz (B2) | Einfach erklärt (B1) | B2-Hinweis | Merkhilfe |\n|---|---|---|---|---|---|\n';
for (const [wort, satz] of BASE) {
  const x = EXTRA[wort] || [];
  w += `| ${cell(wort)} | ${cell(satz)} | ${cell(EXTRA2[wort])} | ${cell(x[0])} | ${cell(x[1])} | ${cell(x[2])} |\n`;
}
fs.writeFileSync(new URL('daten/WORTSCHATZ.md', root), w);

let f = '# Fehler und Korrekturen\n\n';
f += `Automatisch erzeugt aus \`index.html\` (${FEHLER.length} Einträge).\n\n`;
f += '| Mein Satz (falsch) | Richtig | Grund |\n|---|---|---|\n';
for (const [a, b, c] of FEHLER) f += `| ${cell(a)} | ${cell(b)} | ${cell(c)} |\n`;
fs.writeFileSync(new URL('daten/FEHLER.md', root), f);
console.log('Wörter:', BASE.length, 'Fehler:', FEHLER.length);
