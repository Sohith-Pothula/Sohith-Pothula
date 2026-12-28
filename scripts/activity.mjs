// The public GitHub calendar exposes each count through a tooltip linked to its day.
// Parse the link, not the order of the cells (the calendar is arranged by weekday).
import { webSwing } from './web-swing.mjs';
import { masthead } from './multiverse.mjs';
import { writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const dayMs = 86_400_000;
const names = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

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
        !(/^[0-4]$/).test(level) || !Number.isSafeInteger(count) || (count === 0) !== (level === '0')) {
      throw new Error('Missing or inconsistent contribution data for ' + date);
    }
    days.set(date, { count, level: Number(level) });
  }
  if (!days.size) throw new Error('GitHub returned no calendar days');
  return days;
}


export function timeline(days) {
  const dates = [...days.keys()].sort();
  if (dates.length < 364 || dates.length > 371) throw Error('Incomplete year of calendar data');
  let streak = 0, longest = 0, active = 0, peak = 0;
  const start = new Date(dates[0]);
  const points = dates.map((date, i) => {
    const d = new Date(date);
    if (!Number.isFinite(+d) || d.toISOString().slice(0,10)!==date ||
        +d !== +start+i*dayMs) throw Error('Calendar gap at '+date);
    const {count,level} = days.get(date);
    if (count>0) active++;
    streak = count ? streak+1 : 0;
    longest = Math.max(longest, streak);
    peak = Math.max(count,peak);
    return { date,count,level,weekday:d.getUTCDay(),month:d.getUTCMonth(),week:Math.floor((i+start.getUTCDay())/7) };
  });
  return { points, active, longest, peak };
}

function label(x,y,value,size,fill='#ffeadc'){
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}">${value}</text>`;
}

export function render(days,headline,mobile=false) {
  const {points,active,longest,peak}=timeline(days);
  const last=points.at(-1);
  const split = Math.floor((last.week+1)/2);
  const step=mobile?611/Math.ceil((last.week+1)/2):1062/(last.week+1), size=+(step-(mobile?4:3.5)).toFixed(2);
  let monthLabels='',lastLabel=-100,shownMonth=-1,grid='';
  const hits=[];
  const palette=['#342a2e','#bc2325','#ef3b21','#ff811e','#ffce5c'];
  for (const p of points) {
    const lower = mobile && p.week>=split;
    const column = lower ? p.week - split : p.week;
    const x=+((mobile?84:96)+step*column).toFixed(2),y=(mobile?(lower?455:232):208)+(mobile?23:20)*p.weekday;
    const at=x+size/2,cy=y+size/2;
    if (mobile && p.week === split && p.weekday===0) lastLabel=-100;
    if ((p.date.endsWith('-01') || (mobile && p.week===split && p.weekday===0 && shownMonth!==p.month && Number(p.date.slice(-2))<12)) && x-lastLabel>56 && x<(mobile?656:1130)) {
      monthLabels+=label(x,mobile?(lower?438:215):192,names[p.month],mobile?22:20,'#e9cfc0');
      lastLabel=x;
      shownMonth=p.month;
    }
    const delay=(p.week*.039+p.weekday*.043).toFixed(3);
    grid+=`<g transform="translate(${x} ${y})"><title>${p.date} · ${p.count}</title><rect class="day" style="animation-delay:${delay}s" width="${size}" height="${size}" rx="3.5" fill="${palette[p.level]}"/>`;
    if(p.count){
      hits.push({x:at,y:cy,lower,count:p.count});
      grid+=`<rect class="power" width="${size}" height="${size}" rx="3.5" style="animation-delay:-${(p.week%7*.72).toFixed(2)}s" stroke="#ffd795" stroke-width="1.5" fill="none"/>`;
    }
    grid+='</g>\n';
  }
  const swing=webSwing(hits,mobile);
  const stats=[[42,active,'active days'],[321,longest,longest===1?'day in a row':'days in a row'],[663,peak,'best day']];
  const title=Number.isInteger(headline)?headline+(headline===1?' contribution':' contributions'):'GitHub activity';
  return frame({mobile,active,longest,peak,title,monthLabels,grid,swing,stats,palette});
}
export function drawCalendar(html,mobile=false) {
  // Keep the yearly total reported by GitHub separate from stats derived from visible cells.
  const heading = html.match(/id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s+contributions?\s+in the last year/i);
  return render(calendar(html),heading ? Number(heading[1].replaceAll(',', '')) : undefined,mobile);
}
async function main(){
  const res=await fetch('https://github.com/users/Sohith-Pothula/contributions',{
    headers:{Accept:'text/html','Accept-Language':'en-US','User-Agent':'Sohith-Profile-Readme'},
    signal:AbortSignal.timeout(20_000),
  });
  if(!res.ok)throw Error('Calendar HTTP '+res.status);
  const html = await res.text();
  const files = [['multiverse', drawCalendar(html)], ['multiverse-small', drawCalendar(html,true)]];
  for(const [name,svg] of files) await writeFile(new URL('../assets/pulse/'+name+'.svg',import.meta.url),svg);
}

function frame({mobile,active,longest,peak,title,monthLabels,grid,swing,stats,palette}){
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${mobile?720:1200}" height="${mobile?799:549}" viewBox="0 0 ${mobile?'720 799':'1200 549'}" role="img" aria-labelledby="title desc">
<title id="title">Multiverse of Contribution · ${title}</title>
<desc id="desc">My GitHub calendar for the past year. ${active} active days. Best streak of ${longest} days. Most contributions in one day, ${peak}.</desc>
<defs>
 <clipPath id="cut"><rect width="${mobile?720:1200}" height="${mobile?799:549}" rx="22"/></clipPath>
</defs>
<style>
 text{font-family:"Segoe UI",Arial,sans-serif;font-weight:550}
 @keyframes tile{0%,100%{opacity:.3;transform:scale(.5)}6%,89%{opacity:1;transform:scale(1)}}
 @keyframes light{0%,100%{opacity:.05}40%{opacity:1}}
 .day{transform-box:fill-box;transform-origin:center;animation:tile 13s ease-in-out infinite}
 .power{animation:light 4s ease-in-out infinite}
 @media(prefers-reduced-motion:reduce){*{animation:none!important}.motion{display:none}}
</style>
<g clip-path="url(#cut)">
 <rect width="${mobile?720:1200}" height="${mobile?799:549}" fill="#110f12"/>
 ${masthead({mobile,title})}
 <g transform="translate(0 ${mobile?44:90})">
 ${monthLabels}
 ${(mobile?[248,471]:[222]).map(y=>[1,3,5].map((d,i)=>label(mobile?19:28,y+(mobile?23:20)*d,['Mon','Wed','Fri'][i],mobile?21:19,'#b8a6a5')).join('')).join('')}
 ${grid}${swing}
 <g transform="${mobile?'translate(4 354) scale(.80 .86)':'translate(0)'}"><path d="M36 375H1164" stroke="#3d2929" stroke-width="2"/>
 ${stats.map(([x,n,name])=>label(x,428,n,38,'#ff8241')+label(x+String(n).length*23+9,425,name,22)).join('')}
 </g>${mobile?label(36,669,'Contribution activity',22,'#debfb0'):''}<g transform="${mobile?'translate(-485 247)':'translate(0)'}"> ${label(891,423,'Less',18,'#c8b3ad')}${palette.map((color,i)=>`<rect x="${944+i*29}" y="406" width="21" height="21" rx="4" fill="${color}"/>`).join('')}${label(1098,423,'More',18,'#c8b3ad')}</g>
</g></g>
</svg>\n`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
