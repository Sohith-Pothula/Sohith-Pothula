// Native SVG artwork for the calendar banner. No remote assets or fonts.
const series = (n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const v='x1="0" y1="0" x2="0" y2="1"';
const diagonal='x1=".17" y1="0" x2=".77" y2=".96"';
const n = x => Math.round(x*10)/10;
function metal(id,cols,axis=''){
  const colors=cols.split(' ');
  return `<linearGradient id="${id}" ${axis}>${colors.map((c,i)=>{
    const [color,at] = c.split(':');
    return `<stop offset="${at??(i/(colors.length-1)).toFixed(3)}" stop-color="#${color}"/>`;
  }).join('')}</linearGradient>`;
}
function glow(id,color,hot){
  return `<radialGradient id="${id}"><stop stop-color="#${hot}"/><stop offset=".15" stop-color="#${color}" stop-opacity=".8"/><stop offset=".4" stop-color="#${color}" stop-opacity=".3"/><stop offset="1" stop-color="#${color}" stop-opacity="0"/></radialGradient>`;
}
function materials(){
  return `<defs>
  ${metal('alloy','202a35 7894ac b0c0c5 354252 0d141d 586779 121c26 fff8e7 4c3934 10151b',diagonal)}
  ${metal('nickel','070a11 556473 1d252f e4f9ff 455669 121a27 384254 7a878c 29323a 080b10')}
  ${metal('face','7397aa 435160 6a6f70 454e54 353e47 222b34 191e27 383a3f 7e6256','x1=".1" y1="0" x2=".98" y2=".76"')}
  ${metal('strike','333e4d 152332 707d89 93a6af 6f808c 293646 111a24',diagonal)}
  ${metal('cap','c7e9ff 7e96aa 657787 c9d7de 84929b 595f65 3d434e b89884',diagonal)}
  ${metal('bright','4a5b70 9cb0ca effaff 8d999e ffffff 707f92 282d32 9d775f')}
  ${metal('bevel','adccdf 516779 2b3543 40444a 221e22 0c1019',v)}
  ${metal('hide','0a0607 42221c 7d4833 493127 251411 150e0f 281513 563421')}
  ${metal('copper','361508 b0480d ffaa53 f9cf96 ee7526 863315 40170c 662b19 f28d42 4b1806')}
  ${metal('coil','311208 fff0be e08134 a44312 dc6720 69331c 290d0a',v)}
  ${metal('type','edf6ff:0 ffffff:.15 ffecda:.42 a59892:.55 d7c4b5:.76 fff2df:.92 9f785b:1',v)}
  ${metal('horizon','081323 100f15 0b0d14 240f0e 0d1019 120e14','x1="0" y1="0" x2="1" y2=".16"')}
  ${metal('haze','ff6817 a82b0c ff6d26 ffb355 ff5718 c83411 9b2014')}
  ${glow('polar','42abff','e6faff')}${glow('hotspot','ff4710','ffa01e')}
  ${glow('arc','4cdfff','ffffff')}${glow('lens','e3fbff','ffffff')}
  <radialGradient id="engine"><stop stop-color="#0b1924"/><stop offset=".51" stop-color="#0d1a21"/>
  <stop offset=".6" stop-color="#819ba7"/><stop offset=".7" stop-color="#070a0e"/>
  <stop offset=".89" stop-color="#273d4c"/><stop offset=".95" stop-color="#0d1419"/><stop offset="1" stop-color="#7997ab"/></radialGradient>
  <pattern id="grain" width="56" height="29" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
  ${series(49,i=>`<path stroke-width=".38" stroke="${i%3?'#030912':'#ebf7fc'}" opacity=".43" d="M${i*17%56} ${i*43%29}h${i*31%27}"/>`)}</pattern>
  <pattern id="braid" width="15" height="21" patternUnits="userSpaceOnUse">
  <path d="M1-5L14 5.5L1 16L14 26.5M14-5L1 5.5L14 16L1 26.5" stroke="#0d131b" stroke-width="3" fill="none"/>
  <path d="M1-5L14 5.5L1 16L14 26.5M14-5L1 5.5L14 16L1 26.5" stroke="#dae4ec" stroke-width=".85" fill="none"/>
  <path d="M7.5 6L10 10.5L7.5 15L5 10.5Z" fill="#889ca7"/></pattern>
  </defs>`;
}

function handle(){
  return `<path d="M-8 143Q-47 170-17 178Q-2 178 8 146" stroke="#24120e" stroke-width="6" fill="none"/>
    <path d="M-8 144Q-47 170-17 178Q-2 178 8 146" stroke="#c38457" stroke-width="1.6" fill="none"/>
    <path d="M-11 1H11L9 143H-9Z" fill="url(#hide)" stroke="#0c0d12" stroke-width="2"/>
    ${series(9,i=>`<g transform="translate(0 ${26+i*12.5})">
      <path d="M-10 2Q0 1 10-3V5Q1 9-10 10Z" fill="#10090b"/>
      <path d="M-10 1Q0 0 10-4V1Q2 4-10 6Z" fill="url(#nickel)" stroke="#151d27" stroke-width=".65"/>
      <path d="M-10 1Q0 0 10-4" stroke="#d2dce1" fill="none" stroke-width="1.2"/>
      <path d="M-8 9L-1 7M3 5L8 3" stroke="#ad6348" stroke-width=".65"/>
    </g>`)}
    <path d="M-15 0H15L12 21H-12ZM-10 134H10L14 141V148H-14V141Z" fill="url(#nickel)" stroke="#162130"/>
    <path d="M-11 136H11M-13 142H13M-14 147H14M-12 20H12" stroke="url(#bright)" stroke-width="1.9"/>
    <path d="M-12 143H11M-12 17H11" stroke="#0a0f18" stroke-width="2"/>
    <rect x="-10" y="8" width="20" height="8" fill="url(#grain)"/>`;
}
function hammer(){
  const face='M-90-71H43L53-64V0L43 10H-90L-97 2V-64Z';
  const head=`<g transform="translate(0 -1)">
    <path d="M-97-64L-58-94H81L94-82V-18L53 5L43 10H-90L-97 2Z" fill="#111b26" stroke="#acc7d5" stroke-width="1.7"/>
    <path d="M-97-64L-58-94H80L46-70Z" fill="url(#cap)"/>
    <path d="M-88-71L-58-94H80L46-70Z" fill="url(#grain)"/>
    <path d="M-90-71L-58-94H80" stroke="#e4f8ff" fill="none" stroke-width="1.8"/>
    <ellipse cx="-4" cy="-82" rx="18" ry="6.4" fill="#161b21" stroke="#d1e7f3" stroke-width="1.2"/>
    <ellipse cx="-4" cy="-84" rx="14.5" ry="4.8" fill="url(#nickel)" stroke="#1c232f" stroke-width="1.3"/>
    <ellipse cx="-4" cy="-85" rx="12" ry="3.5" fill="url(#strike)" stroke="#98b3c6"/>
    <path d="M44-70L80-94L94-82V-18L43 10Z" fill="url(#bevel)"/>
    <path d="M53-61L87-82V-24L53-3Z" fill="url(#strike)" stroke="#8fa7b6" stroke-width="1"/>
    <path d="M53-61L87-82V-24L53-3Z" fill="url(#grain)"/>
    <path d="M56-59L84-77V-26L56-8Z" fill="none" stroke="#19232b"/>
    <path d="M58-57L82-73V-28L58-12Z" fill="none" stroke="#b7c6c9" opacity=".7"/>
    <path d="M52-63L88-85M88-83V-24" stroke="#d5efff" stroke-width="1.35" fill="none"/>
    <path d="M53-3L88-24L94-18L49 7Z" fill="#0a101a"/>
    <path d="${face}" fill="url(#face)" stroke="#151a20" stroke-width="1"/>
    <path d="${face}" fill="url(#grain)"/>
    <path d="M-97-63L-89-71H44L53-64H-97Z" fill="url(#bright)"/>
    <path d="M-97 0H53L43 10H-90Z" fill="url(#bevel)"/>
    <path d="M-97-63L-91-69V6L-97 0Z" fill="url(#nickel)"/>
    <path d="M-95-63H52M-95 .5H52M-89 8H42" stroke="url(#bright)" stroke-width="1.5"/>
    ${[-86,24].map(x=>`<g transform="translate(${x} 0)">
      <rect x="0" y="-63" width="21" height="64" fill="url(#alloy)" stroke="#0d1317" stroke-width="1.6"/>
      <rect x="3" y="-63" width="15" height="63" fill="url(#braid)"/>
      <path d="M1-63V0M20-63V0" stroke="#bfd3dd" stroke-width="1.3"/>
      <path d="M0-71L33-94H54L21-71Z" fill="url(#alloy)" stroke="#213343" stroke-width="1.4"/>
      <path d="M3-71L36-94M19-71L50-94" stroke="#e2eef5" stroke-width="1.4"/>
      </g>`).join('')}
    <path d="M-62-60H21V-3H-62Z" fill="none" stroke="#1b242d" stroke-width="1"/>
    <path d="M-62-3H21V-59M-59-57L-47-59M-60-56L-39-60M-57-40L-24-57M-7-13L15-38M-24-5L-2-23" fill="none" stroke="#b6cad9" stroke-width=".7" opacity=".6"/>
    <path d="M-90-70H43L81-94M-96-63V-4M51-62V-6" fill="none" stroke="#e6f6ff" stroke-width="1.6"/>
    <path d="M-88-70L-70-67M-55-68L-54-62M-26-71L-18-69M2-71L11-70M86-44V-27" stroke="#0d1925" stroke-width="1.5" opacity=".75"/>
    <ellipse cx="-74" cy="-69" rx="55" ry="5" fill="url(#lens)" class="sparkle"/>
    <ellipse cx="47" cy="-65" rx="40" ry="33" fill="url(#polar)" opacity=".46"/>
    </g>`;
  return `<g transform="rotate(35)">${handle()}${head}</g>`;
}

function reactor(){
  const rings=[
    [110,'#0c0c10','url(#nickel)',3],[107,'url(#engine)','url(#bright)',2],
    [101,'#0c1620','url(#alloy)',6],[94,'none','#55616c',1],
    [87,'none','url(#alloy)',6],[82,'none','#83cde6',2],
    [72,'#052132','#3389af',19],[72,'none','#70ebff',15],
    [72,'none','#f0ffff',10],[57,'#08131e','url(#nickel)',3],
    [54,'url(#engine)','url(#bright)',2],
    [48,'none','#8bdae9',1],[44,'none','#082e40',5],[42,'#0d1c26','#abeaff',1.8],
  ].map(([r,fill,stroke,w])=>`<circle r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`).join('');
  const windings=series(10,i=>`<g transform="rotate(${i*36})">
    <path d="M-16-92L-11-53H11L16-92Z" fill="#0a1420" stroke="#101519" stroke-width="2"/>
    <path d="M-12-88L-9-57H9L12-88Z" fill="url(#copper)" stroke="url(#bright)" stroke-width="1"/>
    ${series(8,j=>`<path d="M${-13+j*.56} ${-87+j*3.95}q${13-j*.56} -2 ${26-j*1.12} 0" fill="none" stroke="url(#copper)" stroke-width="3.1"/>`)}
    <path d="M-14-90L-10-54H10L14-90M-13-88L13-88" stroke="url(#bright)" fill="none" stroke-width="2.1"/>
    <path d="M-7-90L-4-55H4L7-90Z" fill="url(#alloy)" stroke="#111b22" stroke-width="1.2"/>
    <path d="M-1-86L-1-59" stroke="#c1d0d6" stroke-width="1.5"/>
    <circle cy="-97" r="4" fill="#050d13" stroke="url(#bright)" stroke-width="1.3"/>
    <path d="M-2-98L2-96" stroke="#9eacad" stroke-width="1.2"/>
    <g transform="rotate(18)">
      <path d="M-8-97H8L12-87H-12Z" fill="url(#alloy)" stroke="#121416"/>
      <path d="M-7-91H7" fill="none" stroke="#65bad4" stroke-width="1.2"/>
      <ellipse cy="-72" rx="27" ry="26" fill="url(#arc)" opacity=".62"/>
      <path d="M-8-72H8" stroke="#ffffff" stroke-width="3"/>
    </g></g>`);
  const core='M-33-22H33L36-17L3 36H-3L-36-17Z';
  return `<circle r="144" fill="url(#polar)" opacity=".26"/>${rings}
   <circle r="104" stroke="#a4b9bd" stroke-dasharray="1 5.5" stroke-width="1.7" fill="none"/>
   <circle r="50" stroke="#8598a2" stroke-dasharray="1 4.2" stroke-width="4" fill="none"/>
   ${windings}
   <g class="drive"><circle r="46" stroke="#53d9ff" fill="none" stroke-width="2" stroke-dasharray="17 26 1 6 3 43.33"/>
   <circle r="92" stroke="#fff6da" fill="none" stroke-width="1.2" stroke-dasharray="3 6 1 11 40 83.5"/></g>
   <circle r="66" fill="url(#arc)" class="reactor"/>
   <path d="${core}" fill="#083345" stroke="#020910" stroke-width="10" stroke-linejoin="round"/>
   <path d="${core}" stroke="url(#bright)" stroke-width="6" stroke-linejoin="round" fill="#219ab9"/>
   <path d="${core}" transform="scale(.88)" stroke="#83e6ff" stroke-width="4.5" stroke-linejoin="round" fill="#f1ffff"/>
   <path d="${core}" transform="scale(.75)" fill="#fff"/>
   <circle r="104" fill="url(#arc)" class="reactor"/>
   <ellipse rx="179" ry="4.5" fill="url(#lens)" opacity=".72"/>
   <ellipse cx="12" cy="-69" rx="118" ry="4" fill="url(#arc)" class="sparkle"/>
   <ellipse cx="-3" cy="-71" rx="95" ry="18" fill="url(#polar)" opacity=".35"/>`;
}

function arcPath(line){
  // Subdivide each segment deterministically so the electricity stays irregular
  // without changing the file between two runs on identical activity.
  let tx,ty;
  const segment=(x,y,a,b,k)=>{
    if(k>3||Math.hypot(x-a,y-b)<7)return `L${a} ${b}`;
    const d=.23*Math.sin(35*x-y+7*a-21*b);
    const u=n((x+a)/2+(b-y)*d),z=n((y+b)/2-(a-x)*d);
    return segment(x,y,u,z,k+1)+segment(u,z,a,b,k+1);
  };
  return line.replace(/([ML])(-?\d+)(?: |(?=-))(-?\d+)/g,(full,op,a,b)=>{
    const result=op==='M'?full:segment(tx,ty,+a,+b,0);
    tx=+a; ty=+b; return result;
  });
}
function field(){
  const bolts=[
    'M-230-101L-147-47L-128-50L-114-35L-104-37L-101-26L-61-11L-75-8L-55 7L-51 20L-27 18L-12 34',
    'M-101-26L-102-12L-92-3L-89 9L-66 28L-73 33L-53 75L-56 87L-34 132M-89 9L-85 23L-93 31L-83 83',
    'M-65-174L-102-80L-75-64L-78-51L-45-35L-48-27L2-10L28 16L39 13L57 37L81 36L89 43L115 38L134 52L148 53L228 116',
    'M103-46L127-61L143-57L151-68L166-56L194-79L207-73L255-101M151-68L159-74L165-97L172-104L167-128',
    'M122 24L168 6L195 10L202 6L206 12L249 5L264-4L311-3M168 6L167-2L176-10L183-22L193-23L206-41',
  ];
  return `<ellipse cx="12" cy="-24" rx="240" ry="170" fill="url(#polar)" opacity=".68"/>
  <ellipse class="sparkle" cx="73" cy="8" rx="220" ry="110" fill="url(#polar)"/>
  ${bolts.map(arcPath).map((d,i)=>`<g fill="none" stroke-linejoin="round" class="thunder" style="animation-delay:-${i*1.77}s">
    <path d="${d}" stroke-width="12" stroke="#187aff" opacity=".11"/><path d="${d}" stroke-width="4" stroke="#6cc4ff" opacity=".55"/>
    <path d="${d}" stroke-width="1.35" stroke="#e2f6ff"/></g>`).join('')}`;
}
function sparks(w,h){
  let seed=902;
  const r=()=>{seed=Math.imul(1664525,seed)+1013904223>>>0;return seed/4294967296};
  return series(3,j=>`<g class="embers" style="animation-delay:-${j*2}s">${series(42,i=>{
    const x=n(r()*w),y=n(r()*h);
    const len=n(.5+Math.pow(r(),5)*12);
    return `<path d="M${x} ${y}l${len} ${n(-.65*len)}" stroke="${i%4?'#ff7122':'#ffe6a3'}" stroke-width="${n(.55+r()*1.6)}" opacity="${n(.3+r()*.65)}"/>`;
  })}</g>`);
}
export function masthead({mobile,title}){
  const w=mobile?720:1200,h=mobile?194:240,c=w/2;
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="hidden">
  ${materials()}
  <style>
  @keyframes drive{to{transform:rotate(360deg)}}
  @keyframes sparks{0%{opacity:.1;transform:translate(-24px,24px)}45%{opacity:1}100%{opacity:.02;transform:translate(46px,-56px)}}
  @keyframes charge{0%,100%{opacity:.22}50%{opacity:.76}}
  @keyframes lightning{0%,11%,28%,80%,100%{opacity:.14}13%,25%{opacity:.98}15%,20%{opacity:.45}63%{opacity:.71}}
  .drive{animation:drive 16s linear infinite}.reactor{animation:charge 4s ease-in-out infinite}
  .thunder{animation:lightning 7s ease-in-out infinite}.sparkle{animation:charge 5s ease-in-out infinite}
  .embers{animation:sparks 6s linear infinite}
  @media(prefers-reduced-motion:reduce){*{animation:none!important}.sparkle,.reactor,.thunder{opacity:.4}}
  </style>
  <rect width="${w}" height="${h}" fill="url(#horizon)"/>
  <ellipse cx="${c}" cy="${h+57}" rx="${c*1.24}" ry="${h*1.27}" fill="url(#hotspot)" opacity=".51"/>
  <ellipse cx="${w-171}" cy="54" rx="335" ry="187" fill="url(#hotspot)" opacity=".42"/>
  <defs>
   <linearGradient id="falloff"><stop offset=".66" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></linearGradient>
   <mask id="flash"><rect width="${mobile?201:349}" height="${h}" fill="url(#falloff)"/></mask>
  </defs>
  <g mask="url(#flash)"><g transform="translate(${mobile?'95 90) scale(.66':'166 114) scale(.865'})">${field()}</g></g>
  <ellipse cx="${w-112}" cy="132" rx="205" ry="148" fill="url(#polar)" opacity=".45"/>
  ${sparks(w,h)}
  <g transform="translate(${mobile?'95 90) scale(.66':'166 114) scale(.865'})">${hammer()}</g>
  <g transform="translate(${mobile?'618 96) scale(.735':'1027 120) scale(.932'})">${reactor()}</g>
  <g transform="translate(${c} ${mobile?61:78})" text-anchor="middle">
  <g style="font-family:'Segoe UI',Arial,sans-serif;font-size:${mobile?47:65}px;letter-spacing:.4px">
  ${[3,0].map(y=>`<text y="${y}" style="font-weight:800" fill="${y?'#682e19':'url(#type)'}" stroke="${y?'none':'#ffeacc'}" stroke-width=".45">Multiverse<tspan x="0" dy="${mobile?41:55}" font-size="${mobile?36:48}" letter-spacing=".3"> of Contribution</tspan></text>`).join('')}
  </g>
  <g transform="translate(0 ${mobile?61:79})">
  <path d="M-${mobile?157:231} 0H${mobile?157:231}" stroke="url(#haze)" stroke-width="1.55"/>
  <ellipse rx="${mobile?202:310}" ry="12" fill="url(#hotspot)" class="sparkle"/>
  <ellipse rx="115" ry="2.3" fill="url(#lens)" opacity=".8"/>
  </g>
  <text y="${mobile?105:125}" font-size="${mobile?29:34}" fill="#fff4de" style="font-weight:640">${title}</text>
  </g>
  <path d="M0 ${h-1}H${w}" stroke="url(#haze)" stroke-width="2"/>
  </svg>`;
}
