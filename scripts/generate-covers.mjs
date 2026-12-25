// Generates the on-brand abstract cover art for each project card.
// Pure SVG, no dependencies. Run: node scripts/generate-covers.mjs
import fs from 'node:fs';
import path from 'node:path';

const INK = '#111111';
const ACCENT = '#FF4A1C';
const W = 1600;
const H = 900;

function rng(seedText) {
  let h = 2166136261;
  for (let i = 0; i < seedText.length; i += 1) {
    h ^= seedText.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return function next() {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rules = [400, 800, 1200]
  .map((x) => `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="${INK}" stroke-opacity="0.055" stroke-width="1"/>`)
  .join('');

function frame(label) {
  return `
  <rect width="${W}" height="${H}" fill="#FFFFFF"/>
  ${rules}
  <g font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="17" letter-spacing="3.4" fill="${INK}" fill-opacity="0.42">
    <rect x="120" y="806" width="9" height="9" fill="${ACCENT}"/>
    <text x="146" y="816">${label}</text>
  </g>
  <line x1="120" y1="780" x2="1480" y2="780" stroke="${INK}" stroke-opacity="0.08" stroke-width="1"/>`;
}

function automation(rand) {
  const lanes = [280, 430, 580];
  let out = '';
  lanes.forEach((y, laneIndex) => {
    out += `<line x1="120" y1="${y}" x2="1480" y2="${y}" stroke="${INK}" stroke-opacity="0.12" stroke-width="1"/>`;
    for (let i = 0; i < 6; i += 1) {
      const x = 200 + i * 216;
      const filled = (i + laneIndex) % 3 === 1;
      out += `<circle cx="${x}" cy="${y}" r="9" fill="${filled ? ACCENT : '#FFFFFF'}" stroke="${filled ? ACCENT : INK}" stroke-opacity="${filled ? 1 : 0.28}" stroke-width="1.4"/>`;
      if (i < 5) {
        const nextX = 200 + (i + 1) * 216;
        out += `<path d="M${x} ${y} H${x + 60} Q${x + 74} ${y} ${x + 74} ${y + 14} V${y + 60} Q${x + 74} ${y + 74} ${x + 88} ${y + 74} H${nextX - 26}" fill="none" stroke="${INK}" stroke-opacity="0.16" stroke-width="1"/>`;
      }
    }
  });
  const progress = 520;
  out += `<rect x="120" y="660" width="1360" height="2" fill="${INK}" fill-opacity="0.1"/>`;
  out += `<rect x="120" y="659" width="${progress}" height="4" fill="${ACCENT}"/>`;
  out += `<rect x="120" y="690" width="86" height="6" fill="${INK}" fill-opacity="0.22"/>`;
  out += `<rect x="222" y="690" width="86" height="6" fill="${INK}" fill-opacity="0.14"/>`;
  out += `<rect x="324" y="690" width="86" height="6" fill="${INK}" fill-opacity="0.14"/>`;
  return out;
}

function ioc(rand) {
  let out = '';
  const cols = 13;
  const rows = 6;
  const stepX = 106;
  const stepY = 106;
  const originX = 190;
  const originY = 200;
  const hot = [];
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const x = originX + c * stepX;
      const y = originY + r * stepY;
      const roll = rand();
      let fill = 'none';
      let stroke = INK;
      let opacity = 0.14;
      if (roll > 0.9) {
        fill = ACCENT;
        stroke = ACCENT;
        opacity = 1;
        hot.push([x, y]);
      } else if (roll > 0.72) {
        fill = INK;
        stroke = INK;
        opacity = 0.7;
      }
      out += `<rect x="${x - 15}" y="${y - 15}" width="30" height="30" transform="rotate(45 ${x} ${y})" fill="${fill}" stroke="${stroke}" stroke-opacity="${opacity}" stroke-width="1.3"/>`;
    }
  }
  hot.slice(0, 5).forEach(([x, y], i) => {
    const [nx, ny] = hot[(i + 1) % hot.length] || [x, y];
    out += `<path d="M${x} ${y} L${nx} ${ny}" stroke="${ACCENT}" stroke-opacity="0.5" stroke-width="1" stroke-dasharray="3 5"/>`;
  });
  return out;
}

function attck(rand) {
  let out = '';
  const cols = 12;
  const rows = 5;
  const size = 92;
  const gap = 12;
  const startX = 176;
  const startY = 220;
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const x = startX + c * (size + gap);
      const y = startY + r * (size + gap);
      const roll = rand();
      const filled = roll > 0.78;
      const half = roll > 0.6 && roll <= 0.78;
      out += `<rect x="${x}" y="${y}" width="${size}" height="${size}" fill="${filled ? ACCENT : '#FFFFFF'}" fill-opacity="${filled ? 0.9 : 1}" stroke="${INK}" stroke-opacity="${filled ? 0 : 0.14}" stroke-width="1"/>`;
      if (half) {
        out += `<rect x="${x}" y="${y + size / 2}" width="${size}" height="${size / 2}" fill="${INK}" fill-opacity="0.08"/>`;
      }
      out += `<rect x="${x + 12}" y="${y + size - 22}" width="${22 + Math.floor(roll * 40)}" height="2" fill="${INK}" fill-opacity="${filled ? 0.5 : 0.18}"/>`;
    }
  }
  for (let c = 0; c < cols; c += 1) {
    const x = startX + c * (size + gap);
    out += `<line x1="${x}" y1="196" x2="${x + 40}" y2="196" stroke="${INK}" stroke-opacity="0.2" stroke-width="1"/>`;
  }
  return out;
}

function advisory(rand) {
  let out = '';
  const sheets = [
    { x: 430, y: 140, rot: -4 },
    { x: 560, y: 165, rot: 0 },
    { x: 690, y: 190, rot: 3 },
  ];
  sheets.forEach((sheet, index) => {
    out += `<g transform="rotate(${sheet.rot} ${sheet.x + 260} ${sheet.y + 200})">`;
    out += `<rect x="${sheet.x}" y="${sheet.y}" width="520" height="420" fill="#FFFFFF" stroke="${INK}" stroke-opacity="${index === 2 ? 0.28 : 0.14}" stroke-width="1.2"/>`;
    out += `<rect x="${sheet.x + 40}" y="${sheet.y + 46}" width="${180 + index * 40}" height="10" fill="${INK}" fill-opacity="${index === 2 ? 0.65 : 0.18}"/>`;
    for (let i = 0; i < 6; i += 1) {
      out += `<rect x="${sheet.x + 40}" y="${sheet.y + 96 + i * 26}" width="${300 + Math.floor(rand() * 140)}" height="5" fill="${INK}" fill-opacity="0.12"/>`;
    }
    if (index === 2) {
      out += `<path d="M${sheet.x + 40} ${sheet.y + 320} l26 26 l52 -60" fill="none" stroke="${ACCENT}" stroke-width="4" stroke-linecap="square"/>`;
      out += `<circle cx="${sheet.x + 400}" cy="${sheet.y + 320}" r="46" fill="none" stroke="${ACCENT}" stroke-opacity="0.6" stroke-width="1.4" stroke-dasharray="5 6"/>`;
    }
    out += `</g>`;
  });
  return out;
}

function playbook(rand) {
  let out = '';
  const days = 7;
  const colWidth = 150;
  const startX = 210;
  const baseY = 620;
  for (let d = 0; d < days; d += 1) {
    const x = startX + d * colWidth;
    const bars = 5;
    for (let b = 0; b < bars; b += 1) {
      const height = 26 + Math.floor(rand() * 54);
      const y = baseY - b * 92 - height;
      const hot = d === 4 && b >= 3;
      out += `<rect x="${x}" y="${y}" width="86" height="${height}" fill="${hot ? ACCENT : INK}" fill-opacity="${hot ? 0.92 : b % 2 === 0 ? 0.18 : 0.09}"/>`;
    }
    out += `<line x1="${x}" y1="${baseY + 16}" x2="${x + 86}" y2="${baseY + 16}" stroke="${INK}" stroke-opacity="${d === 4 ? 0.6 : 0.16}" stroke-width="1"/>`;
  }
  out += `<line x1="180" y1="${baseY}" x2="1460" y2="${baseY}" stroke="${INK}" stroke-opacity="0.22" stroke-width="1"/>`;
  out += `<circle cx="${startX + 4 * colWidth + 43}" cy="196" r="6" fill="${ACCENT}"/>`;
  return out;
}

function exposure(rand) {
  let out = '';
  const cx = 800;
  const cy = 440;
  [110, 180, 250, 320].forEach((r, i) => {
    out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${INK}" stroke-opacity="${0.28 - i * 0.05}" stroke-width="1"/>`;
  });
  for (let a = 0; a < 360; a += 30) {
    const rad = (a * Math.PI) / 180;
    out += `<line x1="${cx + Math.cos(rad) * 110}" y1="${cy + Math.sin(rad) * 110}" x2="${cx + Math.cos(rad) * 320}" y2="${cy + Math.sin(rad) * 320}" stroke="${INK}" stroke-opacity="0.07" stroke-width="1"/>`;
  }
  out += `<path d="M${cx - 320} ${cy} A320 320 0 0 1 ${cx} ${cy - 320}" fill="none" stroke="${ACCENT}" stroke-width="2.6" stroke-opacity="0.9"/>`;
  out += `<path d="M${cx + 60} ${cy + 190} L${cx + 250} ${cy + 250}" stroke="${ACCENT}" stroke-width="1.6"/>`;
  out += `<circle cx="${cx + 250}" cy="${cy + 250}" r="7" fill="${ACCENT}"/>`;
  out += `<circle cx="${cx}" cy="${cy}" r="3" fill="${INK}"/>`;
  out += `<line x1="${cx - 34}" y1="${cy}" x2="${cx + 34}" y2="${cy}" stroke="${INK}" stroke-opacity="0.3" stroke-width="1"/>`;
  out += `<line x1="${cx}" y1="${cy - 34}" x2="${cx}" y2="${cy + 34}" stroke="${INK}" stroke-opacity="0.3" stroke-width="1"/>`;
  return out;
}

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const covers = [
  { slug: 'advisory-automation-pipeline', label: 'AUTOMATION / PIPELINE', motif: automation },
  { slug: 'ioc-enrichment-packaging', label: 'IOC ENRICHMENT', motif: ioc },
  { slug: 'attck-mapping', label: 'MAPPING / ATT&CK', motif: attck },
  { slug: 'client-advisory-validation', label: 'ADVISORY WRITING / VALIDATION', motif: advisory },
  { slug: 'daily-brief-programme', label: 'PLAYBOOKS / DAILY BRIEF', motif: playbook },
  { slug: 'proof-of-exposure-lab', label: 'EXPOSURE VALIDATION', motif: exposure },
];

for (const cover of covers) {
  const rand = rng(cover.slug);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img">
  <title>${esc(cover.label)}</title>
  ${frame(esc(cover.label))}
  ${cover.motif(rand)}
</svg>
`;
  const file = path.join('public', 'covers', `${cover.slug}.svg`);
  fs.writeFileSync(file, svg);
  console.log('wrote', file, svg.length);
}
