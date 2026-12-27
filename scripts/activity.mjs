// The public GitHub calendar exposes each count through a tooltip linked to its day.
// Parse the link, not the order of the cells (the calendar is arranged by weekday).
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const dayMs = 86_400_000;
const names = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const realms = ['Thor','Doctor Doom','Iron Man','Hulk','Loki','Spider-Man'];

function attrs(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, k, v]) => [k, v]));
}

export function calendar(html) {
  const tips = new Map();
  for (const [, tag, value] of html.matchAll(/<tool-tip\b([^>]*)>([^<]+)<\/tool-tip>/g)) {
    const count = value.trim().match(/^(No|[\d,]+) contributions? on /i);
    if (count) tips.set(attrs(tag).for, /^no$/i.test(count[1]) ? 0 : Number(count[1].replaceAll(',', '')));
  }

  const days = new Map();
  for (const [tag] of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
    const { id, 'data-date': date, 'data-level': level } = attrs(tag);
    const count = tips.get(id);
    if (!/^\d{4}-\d\d-\d\d$/.test(date) || days.has(date) ||
        !Number.isSafeInteger(count) || (count === 0) !== (level === '0')) {
      throw new Error('Missing or inconsistent contribution data for ' + date);
    }
    days.set(date, count);
  }
  if (!days.size) throw new Error('GitHub returned no calendar days');
  return days;
}

export function recentMonths(days) {
  const end = new Date([...days.keys()].sort().at(-1));
  const year = end.getUTCFullYear(), month = end.getUTCMonth();
  const months = [];
  for (let i = month - 5; i <= month; i++) {
    const first = new Date(Date.UTC(year, i, 1));
    const next = Date.UTC(year, i + 1, 1);
    let total = 0;
    for (let t = first.getTime(); t < next && t <= end; t += dayMs) {
      const key = new Date(t).toISOString().slice(0, 10);
      if (!days.has(key)) throw new Error('Calendar gap at ' + key);
      total += days.get(key);
    }
    months.push({ name: names[first.getUTCMonth()], year: first.getUTCFullYear(), total });
  }
  return months;
}

export function render(months, art) {
  const max = Math.max(1, ...months.map(m => m.total));
  const sum = months.reduce((n, m) => n + m.total, 0);
  const from = months[0], to = months.at(-1);
  const range = from.name + (from.year === to.year ? '' : ' ' + from.year) + ' – ' + to.name + ' ' + to.year;
  const desc = months.map(m => m.name + ' ' + m.year + ' — ' + m.total).join(', ');
  const panels = months.map(({ total, name }, i) => {
    const x = i * 200 + 100;
    const h = Math.round(114 * total / max);
    const y = 437 - h;
    const bar = h ? `<rect x="-52" y="${y}" width="104" height="${h}" fill="url(#power)"/>
      <rect x="-52" y="${y}" width="104" height="${h}" fill="url(#hatch)"/>
      <path d="M-52 ${y}h104" stroke="#ffe1a7" stroke-width="3"/>` : '';
    return `<g transform="translate(${x} 0)" text-anchor="middle">
      <title>${realms[i]} · ${name} · ${total} contributions</title>
      <text class="hero" y="251">${realms[i].toUpperCase()}</text>${bar ? '\n      ' + bar : ''}
      <text class="number" y="${y - 11}">${total}</text>
      <text class="month" y="477">${name.toUpperCase()}</text>
    </g>`;
  }).join('\n  ');
  return art.replace('{{summary}}', desc).replace('{{range}}', range.toUpperCase())
    .replace('{{total}}', sum + (sum === 1 ? ' CONTRIBUTION' : ' CONTRIBUTIONS'))
    .replace('<!-- bars -->', panels);
}

async function main() {
  const res = await fetch('https://github.com/users/Sohith-Pothula/contributions', {
    headers: { Accept: 'text/html', 'Accept-Language': 'en-US', 'User-Agent': 'Sohith-Profile-Readme' },
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error('GitHub calendar HTTP ' + res.status);
  const months = recentMonths(calendar(await res.text()));
  const art = await readFile(new URL('./panels.svg', import.meta.url), 'utf8');
  const svg = render(months, art);
  await writeFile(new URL('../assets/multiverse.svg', import.meta.url), svg);
  console.log(months);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
