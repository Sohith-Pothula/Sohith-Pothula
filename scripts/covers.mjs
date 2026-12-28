// Run with node scripts/covers.mjs. Each output is a standalone animated SVG.
import { writeFileSync } from 'node:fs';

const cards = [
  ['Gen AI Laboratory', 'My generative AI experiments and', 'the apps I build with LangChain.', fabric],
  ['Agentic AI Laboratory', 'LangGraph exercises and projects', 'where I build and test AI agents.', network],
  ['DSA', 'I solve LeetCode problems daily', 'and keep my Python solutions here.', sequence],
  ['Projects', 'My mini projects, larger builds and', 'vibe-coded experiments in one place.', layers],
];

function repeat(n,fn){
  return Array.from({length:n},(_,i)=>fn(i)).join('');
}
function linear(id,colors,axis=''){
  return `<linearGradient id="${id}" ${axis}>${colors.split(' ').map((c,i,a)=>{
    const [col,f]=c.split(':');
    return `<stop offset="${f??n2(i/(a.length-1))}" stop-color="#${col}"/>`;
  }).join('')}</linearGradient>`;
}
function dust(num){
  let seed=789;
  function r(){ seed=Math.imul(1664525,seed)+1013904223>>>0;return seed/4294967296; }
  return `<g fill="#ffab64">${repeat(num,()=>`<circle cx="${n2(r()*600)}" cy="${n2(r()*204)}" r="${n2(.3+r()**4*1.2)}" opacity="${n2(.2+r()*.65)}"/>`)}</g>`;
}
const n2=x=>Number(x.toFixed(2));
const vertical='x2="0" y2="1"';
function card([title,a,b,draw],i){
  const [defs,art]=draw();
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="592" height="362" viewBox="0 0 592 362" role="img" aria-labelledby="title">
<title id="title">${title} — ${a} ${b}</title>
<defs>
<clipPath id="bounds"><rect width="592" height="362" rx="23"/></clipPath>
<radialGradient id="fire"><stop stop-color="#ff8b34"/><stop offset=".22" stop-color="#ff5710" stop-opacity=".72"/><stop offset="1" stop-color="#ff2200" stop-opacity="0"/></radialGradient>
<radialGradient id="space" cy=".68" r=".85"><stop stop-color="#411813"/><stop offset=".68" stop-color="#100f14"/><stop offset="1" stop-color="#080b0e"/></radialGradient>
${linear('rim','351924 8b2e19 ff560d ffe295 ff600f 8d2515 371722')}
${linear('shard','291917 743219 e5713f fff0cc 9a3e1f 4b1d16 210e0b')}
${defs}
</defs>
<style>
:root{--paper:#0a0d12;--line:#2b303a;--text:#f6f7fa;--dim:#b6bfce;--accent:#ff7743}
@media(prefers-color-scheme:light){:root{--paper:#fbfaf9;--line:#d7d5d4;--text:#14151c;--dim:#474f5b;--accent:#bf3b0f}}
text{font-family:"Inter","Segoe UI",Arial,sans-serif;fill:var(--text)}
@keyframes arrow{0%,70%,100%{transform:translate(0)}80%{transform:translate(5px,-5px)}}
@keyframes slide{to{stroke-dashoffset:-1}}
@keyframes ebb{0%,100%{opacity:.36}50%{opacity:1}}
@keyframes drift{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
@keyframes grow{0%,7%,95%,100%{transform:scaleY(var(--ratio))}43%,60%{transform:scaleY(1)}}
@keyframes search{0%,9%{transform:translateX(-180px)}85%,100%{transform:translateX(792px)}}
@keyframes separate{0%,10%,94%,100%{transform:translateY(0)}42%,63%{transform:translateY(var(--dy))}}
.arrow{animation:arrow 5s ${-i*.49}s ease-in-out infinite}
.pulse{animation:ebb 4s ease-in-out infinite}
.scan{animation:search 6s ease-in-out infinite}
.trace{stroke-dasharray:.085 .915;animation:slide 4s linear infinite}
.bands{animation:drift 7s ease-in-out infinite}
.bar{animation:grow 8s ease-in-out infinite}
.layer{animation:separate 6s ease-in-out infinite}
@media(prefers-reduced-motion:reduce){*{animation:none!important}.trace,.scan{display:none}}
</style>
<g clip-path="url(#bounds)">
<rect width="592" height="362" fill="var(--paper)"/>
<svg width="592" height="196" viewBox="0 0 592 196" overflow="hidden">
<rect width="592" height="196" fill="url(#space)"/>
${dust(85)}
${art}
</svg>
<path d="M0 196H592" stroke="var(--line)" stroke-width="2"/>
<text x="30" y="251" font-size="38" font-weight="700" letter-spacing="-1.3">${title}</text>
<g transform="translate(534 227)"><path d="M0 24L24 0M3 0H24V21" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" class="arrow" fill="none"/></g>
<g font-size="25" style="fill:var(--dim)"><text x="31" y="293" style="fill:inherit">${a}</text><text x="31" y="328" style="fill:inherit">${b}</text></g>
</g>
<rect x="1" y="1" width="590" height="360" rx="22" stroke="var(--line)" stroke-width="2" fill="none"/>
</svg>\n`;
  if (/undefined|NaN/.test(svg)) throw Error(title);
  writeFileSync(new URL('../assets/pulse/repo-'+i+'.svg',import.meta.url),svg);
}

function fabric(){
  // Cross sections of a wave of filaments. The bright ridge is offset by depth.
  const defs=linear('braid','811812 ff4412 ffad46 fff1b9 ff7c12 f43512 7e1411 d43915 ff701c ffdba6 ff6819','x1=".06" x2=".95" y1="0" y2=".09"')
    +linear('auburn','681e22 fa4418 ff970e 951f17 d3290a ff8d2b ffd689 ff7411 9f130a');
  function filament(i,k){
    const u=i/60, v=Math.sin(u*3.14159);
    const d=k?
      `M-24 ${n2(186-u*26)}C110 ${n2(121-u*124)} 190 ${n2(232-24*v)} 323 ${n2(114+u*31-v*20)}S497 ${n2(19-u*25+v*112)} 630 ${n2(66+u*87)}`:
      `M-40 ${n2(84+u*120)} C78 ${n2(177-125*u)} ${n2(150+119*u)} ${n2(-112+147*u)} ${n2(232+157*u)} ${n2(86+92*u-18*v)} S536 ${n2(69+155*u)} 652 ${n2(22+88*u)}`;
    const glint = i%9===0?`<path class="trace" pathLength="1" stroke="#fff0c7" stroke-width="1.8" style="animation-delay:-${n2(i*.073)}s" d="${d}"/>`:'';
    return `<path d="${d}" stroke-width="${n2(.75+v*.65)}" opacity="${n2(.47+.52*v)}"/>${glint}`;
  }
  return [defs,`<ellipse cx="255" cy="88" rx="227" ry="95" opacity=".23" fill="url(#fire)"/>
  <g fill="none" stroke="url(#auburn)" opacity=".65">
  <g class="bands" style="animation-delay:-3s">${repeat(31,i=>filament(i*2,1))}</g></g>
  <g class="bands"><g fill="none" stroke="url(#braid)">${repeat(61,i=>filament(i,0))}</g>
  <g fill="url(#fire)" class="pulse"><ellipse cx="200" cy="72" rx="103" ry="26" transform="rotate(-17 200 72)"/><ellipse cx="367" cy="140" rx="95" ry="29" opacity=".5"/></g>
  </g>`];
}

function network(){
  // Bundles of glass fibers route in and out of three different switching points.
  const defs = linear('optics','421916 bb3110 fd6621 fff8cc ff8a1e f43813 a81f10 f7782a ffceb6 973319', 'gradientUnits="userSpaceOnUse" x1="-10" x2="630"')
    +linear('cap','fff0cc f69468 301513 733614 ff9843 9e461e 42190e ffc4a2','x1=".08" x2=".75" y2=".98"')
    +`<radialGradient id="lens" cx=".33" cy=".23"><stop stop-color="#fffddc"/><stop offset=".22" stop-color="#ffcf76"/><stop offset=".68" stop-color="#ff6922"/><stop offset="1" stop-color="#ad2502"/></radialGradient>
    <radialGradient id="dot"><stop stop-color="#fff"/><stop offset=".15" stop-color="#fffaad"/><stop offset=".34" stop-color="#ff751d" stop-opacity=".85"/><stop offset="1" stop-color="#ff2b00" stop-opacity="0"/></radialGradient>`;
  function hub(x,y,s){
    return `<g transform="translate(${x} ${y}) scale(${s})"><circle r="77" fill="url(#fire)" opacity=".67"/>
      <circle r="31" fill="#190b09" stroke="url(#cap)" stroke-width="2.5"/>
      <circle r="26" stroke="#884531" stroke-width="4" stroke-dasharray="1 3" fill="none"/>
      <circle r="22" fill="url(#cap)" stroke="#170708" stroke-width="2"/><circle r="17" fill="#190b04"/>
      <circle r="13" fill="url(#lens)"/><circle r="10" fill="#ffe5ac"/><circle r="6" fill="#fffee2"/>
      <circle r="32" fill="url(#dot)" class="pulse"/>
      <ellipse rx="72" ry="2" fill="url(#dot)" class="pulse"/></g>`;
  }
  function bundle(x,y,a,b,i){
    const u=x+(a-x)*.52;
    const fiber=t=>`M${x} ${n2(y+t*(x<0?3:.23))}C${n2(u+2*t)} ${n2(y+t)} ${n2(u+1.4*t)} ${n2(b+t)} ${a} ${n2(b+t*(a>592?3:.23))}`;
    return `<g fill="none" stroke="url(#optics)"><path d="${fiber(0)}" opacity=".13" stroke-width="11"/>
    ${repeat(13,j=>`<path d="${fiber((j-6)*1.34)}" opacity="${n2(1-Math.abs(j-6)*.105)}" stroke-width="${j===6?2.6:1}"/>`)}
    <path d="${fiber(0)}" stroke="#ffd5a5" stroke-width="1.3"/>
    <path class="trace" pathLength="1" style="animation-delay:-${n2(i*.73)}s;animation-duration:2.9s" stroke-width="3" d="${fiber(0)}" stroke="#ffffd9"/></g>`;
  }
  const arcs=[[-9,16,151,77],[-7,81,151,77],[-9,160,151,77],[-7,219,283,128],[151,77,283,128],[151,77,420,42],[283,128,420,42],[283,128,464,151],[420,42,629,-8],[420,42,629,77],[464,151,629,103],[464,151,629,199]];
  return [defs,`<g transform="rotate(-5 296 98)">
    ${arcs.map((a,i)=>bundle(...a,i)).join('')}
    ${hub(151,77,.67)}${hub(283,128,1.12)}${hub(420,42,.62)}${hub(464,151,.8)}</g>`];
}

function sequence(){
  const defs=linear('side','6b2614 411c12 221619 0a0c0f',vertical)
    +linear('front','dd5429 8e2716 421a13 131014',vertical)
    +linear('ribbon','fff8d0 ff982a ec2409 931708')
    +linear('shadow','0b0d12:0 0e0b10:.48 2e1211:1',vertical);
  const heights=[79,22,54,39,108,71,35,121,59,95,41,81,51,99,33,83,56,119,63,74,109,91,107,131,103,138,133];
  const blocks=heights.map((h,i)=>{
    const sorted=20+4.47*i;
    const x=10+21.3*i;
    return `<g transform="translate(${n2(x)} 168)">
    <g class="bar" style="--ratio:${n2(h/sorted)};animation-delay:-${n2(7.8-i*.072)}s">
      <g transform="translate(0 -${n2(sorted)})">
      <path d="M0 0L13 4V${n2(sorted+4)}L0 ${n2(sorted)}Z" fill="url(#front)"/>
      <path d="M13 4L21 -1V${n2(sorted-1)}L13 ${n2(sorted+4)}Z" fill="url(#side)"/>
      <path d="M0 0L8-5L21-1L13 4Z" fill="url(#ribbon)" stroke="#ffb768" stroke-width=".85"/>
      <path d="M0 0L13 4V${n2(sorted+4)}" fill="none" stroke="#ff9c56" stroke-width=".8"/>
      <path d="M0 0L13 4L21 -1" fill="none" stroke="#ffdf9a" stroke-width="1.4"/>
      <ellipse cx="10" cy="0" rx="27" ry="14" fill="url(#fire)" opacity=".4"/>
      </g>
    </g>
    <path d="M0 4L13 8L21 3V48H0Z" fill="url(#front)" opacity=".33"/></g>`;
  }).join('');
  const graph=`<g fill="none" stroke="#ff8741" stroke-width=".7" opacity=".22">${repeat(7,i=>`<path d="M-8 ${48+i*20}H600" stroke-dasharray="1 7"/>`)}</g>`;
  return [defs,`<rect width="592" height="196" fill="url(#shadow)" opacity=".58"/>${graph}
  <ellipse cx="465" cy="145" rx="212" ry="172" opacity=".19" fill="url(#fire)"/>
  <g transform="translate(0 2) skewY(-1.5)">${blocks}</g>
  <g class="scan"><ellipse cx="0" cy="98" rx="64" ry="156" fill="url(#fire)" opacity=".54"/>
  <path stroke="#ffb269" stroke-width="1.4" d="M0 4V181" opacity=".74"/>
  <ellipse cy="159" rx="63" ry="4" fill="url(#fire)"/></g>`];
}

function layers(){
  const defs=linear('steel','241819 7b361f 3b231e 13151c 171820 3e2926 43180d','x1="0" y1="0" x2=".75" y2=".57"')
    +linear('rimlight','fa752a ffc97d b23a09 290d0a 240a09 693720 ff751b ffb878')
    +linear('chassis','131b26 292832 5c3b34 9d5d39 150f12 36231f 141019 050608 843515')
    +linear('silica','191717 361a13 ff4e1c 761304 ffa423 210b0d ffe4af')
    +linear('pane','140e15 383238 191316 1c1921 0d0d10 281916','x1=".2" y1=".9" x2=".68" y2=".26"');
  const wires=repeat(10,i=>{
    const offset=i*11;
    const d=`M${145+offset} ${184-i*5}l-139 -58h-148`;
    return `<path stroke-width="1.4" stroke="url(#rimlight)" opacity=".5" d="${d}"/>
    <path class="trace" stroke="#ffa23f" style="animation-delay:-${i*.43}s" d="${d}" pathLength="1"/>
    <circle cx="${6+offset}" cy="${126-i*5}" r="2.6" fill="#ffc178"/>`;
  });
  const plate='M-161-4L-6-60Q0-62 6-60L161-4Q170 0 161 4L6 60Q0 62-6 60L-161 4Q-170 0-161-4Z';
  function board(i){
    const traces=repeat(20,j=>`M${-140+j*7} ${14+j*2.5}l-6 3.2`);
    return `<g transform="translate(296 ${116-24*i}) scale(1 .79)"><g class="layer" style="--dy:${7-i*7}px">
    <path d="M-165 -1V9L0 72L165 9V-1Z" fill="url(#chassis)" stroke="url(#shard)" stroke-width="1"/>
    <path d="${plate}" transform="translate(0 7)" stroke="url(#rimlight)" fill="none" stroke-width="2"/>
    <path d="${plate}" fill="${i===1?'url(#silica)':'url(#steel)'}" stroke="url(#rimlight)" stroke-width="1.5"/>
    <path d="${plate}" transform="scale(.92 .9)" fill="${i===1?'#ff600f':'url(#pane)'}" stroke="url(#shard)" stroke-width="1"/>
    ${i===2?`<path d="${plate}" transform="scale(.78 .73)" fill="none" stroke="url(#chassis)" stroke-width="3"/>
    <path d="${plate}" transform="scale(.69 .63)" fill="none" stroke="url(#shard)" stroke-width="1.4"/>
    <g transform="matrix(1 -.37 1 .37 0 -21)" stroke="#ff9a54" stroke-width="1.9" fill="none">
    ${repeat(8,j=>`<path d="M${-80-j*4} ${j*7-14}H${-54-j*2}V${28+j*2}H${-36-j*2}" opacity="${n2(1-.1*j)}"/>`)}</g>
    <g transform="translate(0 -1) skewX(-13) scale(1.18 .79)" stroke="#ffce8b" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="M-17-12L-32 0L-17 12M17-12L32 0L17 12M4-17L-4 17"/></g>
    <ellipse cy="-2" rx="73" ry="22" fill="url(#fire)" opacity=".19"/>`:'<ellipse rx="152" ry="62" fill="url(#fire)" class="pulse"/>'}
    <path d="${traces}" stroke="#ffb766" stroke-width="2.1"/>
    <path d="${traces}" transform="scale(-1 1)" stroke="#ee722a" stroke-width="2.1"/>
    <path fill="none" stroke="#ffeaba" class="trace" pathLength="1" style="animation-delay:-${i*.71}s" stroke-width="2" d="${plate}"/>
    </g></g>`;
  }
  return [defs,`<ellipse cx="296" cy="152" rx="246" ry="137" opacity=".54" fill="url(#fire)"/>
  <g fill="none">${wires}<g transform="translate(592 0) scale(-1 1)">${wires}</g></g>
  ${board(0)}${board(1)}${board(2)}`];
}

cards.forEach(card);
