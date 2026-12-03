import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rows = [
  { title: 'CLASSICS TO GET STARTED', lines: ['Negroni, Old Fashioned, Dry Martini,', 'Manhattan, Daiquiri, and more favorites.'] },
  { title: 'TIMELESS CLASSICS', lines: ['Sidecar, Aviation, Sazerac,', 'Boulevardier, French 75, and more.'] },
  { title: 'BRAZILIAN COCKTAILS', lines: ['Caipirinha, Caipiroska, batida, Rabo', 'de Galo, and Brazilian favorites.'] },
  { title: 'CARIBBEAN COCKTAILS', lines: ['Mojito, Piña Colada, Mai Tai,', 'Hurricane, rum, and tropical fruit.'] },
  { title: 'TIKI & TROPICAL FAVORITES', lines: ['Zombie, Painkiller, Jungle Bird, and more.', 'Tiki cocktails with spices, fruit, and rum.'] },
  { title: 'TALL & BUBBLY DRINKS', lines: ['Gin and Tonic, Moscow Mule, Dark and', 'Stormy, and Paloma.'] },
  { title: 'SPRITZES & APERITIFS', lines: ['Aperol Spritz, Campari Tonic,', 'Garibaldi, Hugo Spritz, and more aperitifs.'] },
  { title: 'SIGNATURE COCKTAILS', lines: ['Modern combinations featuring', 'creative ingredients, techniques, and', 'presentations to explore.'] },
  { title: 'MODERN CLASSICS', lines: ['Penicillin, Paper Plane, Naked &', 'Famous and many more modern recipes.'] },
  { title: 'CREAMY & COFFEE COCKTAILS', lines: ['Espresso Martini, White Russian,', 'Alexander, creamy favorites, and coffee cocktails.'] },
  { title: 'PARTY SHOTS', lines: ['B-52, Kamikaze, Lemon Drop, and more', 'shots for parties and special occasions.'] },
  { title: 'ZERO-PROOF COCKTAILS', lines: ['Virgin Mojitos, botanical NoGronis,', 'and refreshing alcohol-free favorites.'] },
  { title: 'THE MODERN COLLECTION', lines: ['Contemporary recipes and fresh', 'takes on today’s cocktail menu.'] },
];

const escapeXml = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const firstRowY = 470;
const rowHeight = 335;
const height = firstRowY + rows.length * rowHeight + 25;

const rowSvg = rows.map((row, index) => {
  const y = firstRowY + index * rowHeight;
  const imagePath = path.join(root, 'design', 'volumi', `vol-${String(index + 1).padStart(2, '0')}.png`);
  const cover = fs.readFileSync(imagePath).toString('base64');
  const lines = row.lines.map((line, lineIndex) =>
    `<text x="370" y="${y + 183 + lineIndex * 38}">${escapeXml(line)}</text>`
  ).join('\n');
  return `
    <ellipse cx="195" cy="${y + 158}" rx="165" ry="162" fill="#f6d5b9" opacity=".38"/>
    <image x="70" y="${y}" width="250" height="320" preserveAspectRatio="xMidYMid meet" href="data:image/png;base64,${cover}"/>
    <rect x="365" y="${y + 62}" width="43" height="3" fill="#bd6914"/>
    <text x="429" y="${y + 73}" font-family="Impact, Arial Narrow, sans-serif" font-size="28" fill="#985009">VOLUME ${String(index + 1).padStart(2, '0')}</text>
    <text x="370" y="${y + 132}" font-family="Impact, Arial Narrow, sans-serif" font-size="34" fill="#17120f">${escapeXml(row.title)}</text>
    <g font-family="Arial, sans-serif" font-size="31" font-weight="700" fill="#1d1712">${lines}</g>
    <rect x="70" y="${y + 329}" width="918" height="2" fill="#ca8c5e" opacity=".28"/>`;
}).join('\n');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1058" height="${height}" viewBox="0 0 1058 ${height}">
  <defs>
    <linearGradient id="background" x2="0" y2="1">
      <stop stop-color="#fce0c8"/>
      <stop offset=".5" stop-color="#ffead5"/>
      <stop offset="1" stop-color="#fce5d0"/>
    </linearGradient>
    <linearGradient id="previousEdge"><stop stop-color="#fad8b6"/><stop offset=".5" stop-color="#fce7ce"/><stop offset="1" stop-color="#f9d6b2"/></linearGradient>
    <linearGradient id="nextEdge"><stop stop-color="#fdd6b6"/><stop offset=".5" stop-color="#ffe5ce"/><stop offset="1" stop-color="#fbd5b2"/></linearGradient>
    <linearGradient id="topFade" x2="0" y2="1"><stop stop-color="white"/><stop offset="1" stop-color="black"/></linearGradient>
    <linearGradient id="bottomFade" x2="0" y2="1"><stop stop-color="black"/><stop offset="1" stop-color="white"/></linearGradient>
    <mask id="topEdgeMask"><rect width="1058" height="150" fill="url(#topFade)"/></mask>
    <mask id="bottomEdgeMask"><rect y="${height - 150}" width="1058" height="150" fill="url(#bottomFade)"/></mask>
    <radialGradient id="glow"><stop stop-color="#fff5e9" stop-opacity=".65"/><stop offset="1" stop-color="#fff5e9" stop-opacity="0"/></radialGradient>
    <linearGradient id="copper" x2="0" y2="1"><stop stop-color="#df8014"/><stop offset=".55" stop-color="#b25d09"/><stop offset="1" stop-color="#713300"/></linearGradient>
    <linearGradient id="rule"><stop stop-color="#a75008" stop-opacity="0"/><stop offset=".18" stop-color="#a75008"/><stop offset=".5" stop-color="#f5a526"/><stop offset=".82" stop-color="#a75008"/><stop offset="1" stop-color="#a75008" stop-opacity="0"/></linearGradient>
    <filter id="shadow" x="-15%" y="-20%" width="130%" height="150%"><feGaussianBlur in="SourceAlpha" stdDeviation="2.5" result="blur"/><feOffset in="blur" dy="5" result="offset"/><feComponentTransfer in="offset" result="fade"><feFuncA type="linear" slope=".45"/></feComponentTransfer><feMerge><feMergeNode in="fade"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <rect width="1058" height="${height}" fill="url(#background)"/>
  <ellipse cx="529" cy="260" rx="550" ry="500" fill="url(#glow)"/>
  <rect width="1058" height="150" fill="url(#previousEdge)" mask="url(#topEdgeMask)"/>
  <rect y="${height - 150}" width="1058" height="150" fill="url(#nextEdge)" mask="url(#bottomEdgeMask)"/>
  <text x="529" y="82" font-family="Impact, Arial Narrow, sans-serif" font-size="29" text-anchor="middle" fill="#99510d">THE COMPLETE KIT</text>
  <g font-family="Impact, Arial Narrow, sans-serif" font-size="96" text-anchor="middle" fill="url(#copper)" filter="url(#shadow)">
    <text x="529" y="190">What’s inside the</text>
    <text x="529" y="285">Complete Kit?</text>
  </g>
  <rect x="160" y="305" width="738" height="3" fill="url(#rule)"/>
  <text x="529" y="357" font-family="Arial, sans-serif" font-size="34" font-weight="700" text-anchor="middle" fill="#15110e">312 illustrated recipe cards across 13 volumes.</text>
  <g font-family="Arial, sans-serif" font-size="28" text-anchor="middle" fill="#17120f">
    <text x="529" y="395">Cocktails shown are just a few examples.</text>
    <text x="529" y="428">Each volume includes many more recipes.</text>
  </g>
  ${rowSvg}
</svg>`;

const outputPath = path.join(root, 'design', '04-volumi.svg');
fs.writeFileSync(outputPath, svg);
console.log(`Generated ${outputPath} (${1058}x${height})`);
