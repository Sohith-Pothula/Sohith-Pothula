// Keep the suspended hand, web and helmet in one coordinate system.
// An empty chart has no animation. A highlight appears only on a real active day.
const f = x => Number(x.toFixed(2));
const range = (len,fn) => Array.from({length:len},(_,i)=>fn(i));
const point = (x,y) => f(x)+' '+f(y);
const cycle = 'repeatCount="indefinite" calcMode="linear"';

function paint(){
  const metal=(id,colors,axis='')=>`<linearGradient id="${id}" ${axis}>${colors.split(' ').map((col,i,c)=>`<stop offset="${f(i/(c.length-1))}" stop-color="#${col}"/>`).join('')}</linearGradient>`;
  return `<defs>
    ${metal('carbon','b8cddd 43515a 192630 0b1016 1a1d20 4a4545 b77647')}
    ${metal('shadow','607180 26313c 0a0e14 17191d 76492c')}
    ${metal('bronze','fff1c2 e49a54 6e3218 311a10 9b481a f09843')}
    ${metal('shell','fff0b5 ff952e 9c320e 441b12 773015 e8873a','x1=".15" x2=".86" y2=".73"')}
    ${metal('glass','41566a 0a121a 101a20 659ca4 f4faff 467e8e 0c1825 000307','x1=".53" x2=".44" y2="1"')}
    <radialGradient id="fiber" cx=".72" cy=".18" r=".84"><stop stop-color="#939b9d"/><stop offset=".18" stop-color="#42505d"/><stop offset=".44" stop-color="#1c252b"/><stop offset=".8" stop-color="#090e12"/><stop offset="1" stop-color="#7d4c2e"/></radialGradient>
    <radialGradient id="sparkLight"><stop stop-color="white"/><stop offset=".22" stop-color="#9cd6f9" stop-opacity=".74"/><stop offset="1" stop-color="#5bbaff" stop-opacity="0"/></radialGradient>
    <radialGradient id="emberLight"><stop stop-color="#ffd289" stop-opacity=".5"/><stop offset="1" stop-color="#ff5100" stop-opacity="0"/></radialGradient>
    <radialGradient id="silhouette"><stop stop-color="#000105" stop-opacity=".88"/><stop offset="1" stop-color="#00020a" stop-opacity="0"/></radialGradient>
  </defs>`;
}
function torso(){
  return `<path fill="url(#carbon)" d="M-5-2Q0-7 6-3Q11-3 11 4Q11 9 8 12L6 20L7 25L5 30L-4 31Q-8 30-8 25L-7 20L-10 9Q-13 4-10 0Z"/>
  <path fill="url(#fiber)" d="M-9 1Q1-6 9 1L7 9Q3 11-2 9L-5 14L-8 11Z" stroke="#121215"/>
  <path fill="url(#shell)" d="M-8-2L-1-4L8-1L10 3L3 1L-3 2L-5 7L-10 7L-10 2Z"/>
  <path d="M-6 2Q-2 2 1 4L1 9Q-4 10-6 7ZM2 4Q6 1 10 2Q11 8 3 9Z" fill="url(#bronze)" stroke="none"/>
  <path d="M-5 12Q-2 10 1 12L0 15Q-4 16-5 12ZM1 12Q5 10 6 11Q7 14 1 15ZM-5 16Q-1 14 0 17V19Q-4 19-5 16ZM1 16Q4 14 5 15L5 17L1 19ZM-4 20L0 20L0 23L-4 22ZM1 20L5 18L5 21L1 23Z" fill="url(#fiber)" stroke-width=".34"/>
  <path d="M-7 11L-4 20L-7 18L-9 9ZM10 6L6 14L6 20L8 13Z" fill="#f87827" stroke="none"/>
  <path d="M-7 22L0 24L7 22L7 25L0 27L-8 25Z" fill="url(#bronze)" stroke="#171415"/>
  <path d="M-8 2L-5-2L0-3M11 4L9 9" stroke="#ffe0ad" fill="none" stroke-width=".84"/>`;
}
function head(){
  return `<path d="M-5 0L-3-9L3-9L5-1L1 2Z" fill="url(#carbon)"/>
    <g transform="translate(1 -10)">
    <path d="M-5 1Q-7-3-4-6Q1-10 5-6Q7-4 6-1L7 1L6 2L5 5L3 6L-1 5L-3 4Z" fill="url(#shell)" stroke="#0a1016"/>
    <path d="M-5-2Q-2-6 1-7L5-6L-1-5L-4-1Z" fill="#ffd09b" stroke="none"/>
    <path d="M-2-3Q1-4 6-3L7 1L5 2L1 2L-2 0Z" fill="url(#glass)" stroke="#0d141d"/>
    <path d="M-1-2L5-2M-4-5Q2-10 5-5" stroke="#fff2dc" fill="none" stroke-width=".75"/>
    <path d="M0 2L3 4L5 3L4 5L3 6L0 4ZM-5 0L-4-2L-2 2L-2 4Z" fill="url(#carbon)"/>
    <path d="M5 2L4 5" stroke="#ffcb76" stroke-width=".85"/>
    <circle cx="-3" r="1.45" fill="#282b2d" stroke="#b69365" stroke-width=".5"/>
    </g>`;
}

function arm(joint,raised){
  // Both upper arms and forearms use 15 unit segments, drawn toward negative Y.
  const prefix=raised?'hold':'reach';
  return `<g>${joint(prefix)}
    <path d="M-4 0C-5-4-3-6-3-9L-2-15L2-15C4-12 4-8 3-6Q6-2 3 1Q0 5-4 0Z" fill="url(#carbon)"/>
    <path d="M-3-3Q0-8 3-5Q6-3 4 0L2 1Q-1 1-3-3Z" fill="url(#shell)"/>
    <path d="M-4-3L-2-9L-1-13M2-14L3-8" stroke="#c8d4d9" fill="none" stroke-width=".65"/>
    <g transform="translate(0 -15)"><g>${joint(prefix+'Elbow')}
      <path d="M-2 1Q-4-3-2-8L-1.65-14H1.65L2-10Q4-4 2 0Q1 3-2 1Z" fill="url(#carbon)"/>
      <path d="M-2-13L2-13L2.7-6L-2.4-3Z" fill="url(#bronze)"/>
      <path d="M-2-4L-1.6-12M-1.6-12L2-12" stroke="#ffd09a" stroke-width=".9" fill="none"/>
      ${raised?`<path d="M-2-13L-3-16L-2-19Q1-20 3-17L2-14L1-12Z" fill="url(#carbon)"/>
      <path d="M-2-18L2-17M-2-16L2-15" stroke="#d88645" stroke-width=".82"/>`:
      `<path fill="url(#carbon)" d="M-2-13L-2-18L-4-22L-3-23L-1-20L0-24L1-24L2-19L4-21L4-19L2-15L2-12Z"/>
      <path d="M-2-16L-2-20M1-20L0-23" stroke="#ffc987" stroke-width=".9"/>`}
    </g></g>
  </g>`;
}
function leg(joint,front){
  const side=front?'lead':'rear';
  return `<g>${joint(side)}
    <path fill="${front?'url(#carbon)':'url(#shadow)'}" d="M-5-2C-8 4-5 9-4 13L-2.6 21Q0 24 3 21C3 12 7 10 5 2Q3-4-5-2Z"/>
    <path d="M-4-1Q3 2 4 6L-4 3Z" fill="url(#bronze)"/>
    <path d="M-4 2L-2 13L-3 17L-6 6Z" fill="url(#shell)"/>
    <path d="M-6 4L-3 17M3 1Q6 6 3 12" stroke="${front?'#ffca83':'#adbcc4'}" stroke-width=".84" fill="none"/>
    <g transform="translate(0 21)"><g>${joint(side+'Knee')}
      <path d="M-3-1Q-6 6-2 13L-2 21L2 21L3 10L3 1Q3-4-3-1Z" fill="${front?'url(#carbon)':'url(#shadow)'}"/>
      <path fill="url(#fiber)" d="M-2-1Q0-3 3-1Q4 3 1 4L-2 3Z"/>
      <path fill="url(#bronze)" d="M-4 7L2 5L2 16L-2 18Z"/>
      <path d="M-3 8L-2 14M2 8L2 16" stroke="#ffe1b7" stroke-width=".72" fill="none"/>
      <g transform="translate(0 20)"><g>${joint(side+'Foot')}
       <path fill="url(#carbon)" d="M-2-3L2-2Q2 0 6 1L10 2Q12 4 9 5L-2 4L-3 2Z"/>
       <path d="M-2 3L2 3L7 4L10 3" stroke="#efad6e" stroke-width="1.22" fill="none"/>
       <path fill="#e56422" d="M0-2L2-1L5 1L1 1Z"/>
      </g></g>
    </g></g>
  </g>`;
}

function athlete(samples,duration,scale){
  const joint=name=>`<animateTransform attributeName="transform" type="rotate" dur="${duration}s" values="${samples.map(s=>s[name]).join(';')}" ${cycle}/>`;
  return `<g class="acrobat" stroke="#0a0e12" stroke-linecap="round" stroke-linejoin="round" stroke-width=".62">
    <animateMotion dur="${duration}s" values="${samples.map(p=>point(p.x,p.y)).join(';')}" ${cycle}/>
    <g transform="scale(${scale})"><g>${joint('lean')}
    <ellipse cy="10" rx="35" ry="43" fill="url(#silhouette)" stroke="none"/>
    <g transform="translate(5 0)">${arm(joint,true)}</g>
    <g transform="translate(3 26)">${leg(joint,false)}</g>
    ${torso()}
    <g transform="translate(-2 26)">${leg(joint,true)}</g>
    <g>${joint('neck')}${head()}</g>
    <g transform="translate(-6 1)">${arm(joint,false)}</g>
    </g></g>
  </g>`;
}
function pose(u,x,y,anchor,scale){
  // Interpolate cyclic joint angles in degrees. Limbs are relative to the
  // parent segment, so an extended knee stays attached as the hips rotate.
  function curve(...a){
    const p=u*a.length,i=Math.floor(p),t=p-i;
    const get=j=>a[(j+a.length)%a.length];
    const h=get(i),k=get(i+1),m=(k-get(i-1))*.5,n=(get(i+2)-h)*.5;
    return f(h+t*(m+t*(3*(k-h)-2*m-n+t*(2*(h-k)+m+n))));
  }
  const rad=d=>d*Math.PI/180;
  const sin=d=>Math.sin(rad(d)),cos=d=>Math.cos(rad(d));
  const lean=curve(26,42,34,13,-9,-27,-38,-21);
  const neck=f(curve(4,14,7,0,-6,-12,-5,-2)-lean);
  const lead=curve(-83,-53,-51,-79,-109,-105,-75,-85);
  const shin=curve(35,55,46,39,22,-16,-32,28);
  const rear=curve(49,57,49,27,8,-7,-10,19);
  const calf=curve(140,121,91,74,63,76,100,116);
  const reach=curve(-112,-100,-107,-118,-143,-194,-235,-189);
  const reachElbow=curve(-35,-25,-15,-18,-49,-96,-71,-79);
  // Aim the hand at the stationary web attachment. Let go near the apex
  // and roll the shoulder forward to catch the next strand.
  const shoulderX=x+scale*5*cos(lean), shoulderY=y+scale*5*sin(lean);
  const line=Math.atan2(anchor[0]-shoulderX,shoulderY-anchor[1])*180/Math.PI;
  const bend=f(curve(43,17,13,8,8,14,22,45));
  const blend=Math.min(1,Math.min(u,1-u)/.135);
  const aim=18+(line-18)*blend*blend*(3-2*blend);
  const holdWorld=f(aim+bend*.54);
  const holdElbow=-bend;
  const hx=f(shoulderX+scale*(15*sin(holdWorld)+16*sin(holdWorld+holdElbow)));
  const hy=f(shoulderY-scale*(15*cos(holdWorld)+16*cos(holdWorld+holdElbow)));
  return {x,y,hx,hy,lean,neck,hold:f(holdWorld-lean),holdElbow,
    reach:f(reach-lean),reachElbow,lead:f(lead-lean),leadKnee:f(shin-lead),
    leadFoot:f(curve(42,52,43,27,12,-3,-6,19)-shin),
    rear:f(rear-lean),rearKnee:f(calf-rear),
    rearFoot:f(curve(95,85,60,46,40,44,57,73)-calf)};
}

function rosette(cx,cy,r){
  // Radial threads and concave cross-strands around a single attachment point.
  const ray=(i,radius)=>{
    const a=i*Math.PI/4+.2;
    return point(cx+Math.cos(a)*radius,cy+Math.sin(a)*radius);
  };
  let d=range(8,i=>`M${point(cx,cy)}L${ray(i,r*(.93+.1*(i%3)))}`).join('');
  for(const k of [.4,.7,1]){
    d+=`M${ray(0,r*k)}`+range(8,i=>`Q${ray(i+.5,r*k*.66)} ${ray(i+1,r*k)}`).join('');
  }
  return d;
}
function animation(name,values,duration,times){
  return `<animate attributeName="${name}" dur="${duration}s" ${cycle} values="${values.join(';')}"${times?` keyTimes="${times.join(';')}"`:''}/>`;
}
function web(anchor,track,from,until,length,duration){
  const [x,y]=anchor;
  const times=track.map((_,i)=>(from+i)/length);
  const strands=track.map(({hx,hy})=>{
    const x1=f((hx+x)/2),y1=f((hy+y)/2);
    return `M${x} ${y}Q${x1-2} ${y1} ${hx} ${hy}M${x-6} ${y+3}Q${x1+4} ${y1} ${hx} ${hy}M${x+8} ${y}L${f(x*.75+hx*.25)} ${f(y*.75+hy*.25)}`;
  });
  const dim=track.map((_,i)=> Math.max(0,Math.min(1,(i-2)/2,(track.length-3-i)/2)));
  if(from){times.unshift(0);strands.unshift(strands[0]);dim.unshift(0)}
  if(until<length){times.push(1);strands.push(strands.at(-1));dim.push(0)}
  return `<g fill="none" stroke="#eefbff" stroke-linecap="round" opacity="0">
    ${animation('opacity',dim,duration,times)}
    <path d="${strands[0]}" stroke-width="1.65">${animation('d',strands,duration,times)}</path>
    <path d="${rosette(x,y,17)}" stroke-width="1.16"/>
    <circle cx="${x}" cy="${y}" r="10" fill="url(#sparkLight)" stroke="none"/></g>`;
}
function flyby(row,mobile,lanes,active){
  // One shared clock drives the arm, web strands and calendar highlights.
  const turns=mobile?3:5, period=2.15, frames=32, count=turns*frames;
  const total=count*lanes.length, duration=period*turns*lanes.length;
  const start=lanes.indexOf(row)*count, top=mobile?(row?455:232):208;
  const scale=mobile?1.17:1.04;
  const x0=mobile?98:102, dx=(mobile?579:1048)/turns;
  const points=[],anchors=[];
  for(let s=0;s<turns;s++){
    const mid=x0+(s+.5)*dx;
    const near=active.filter(p=>Math.abs(p.x-mid)<dx*.13).sort((a,b)=>b.count-a.count);
    const ax=f(near[0]?.x??mid);
    anchors.push([ax,top+1]);
    for(let i=0;i<frames;i++){
      const u=i/frames;
      const ease=u-.18*Math.sin(u*2*Math.PI)/(2*Math.PI);
      const x=f(x0+dx*(s+ease));
      const rise=Math.sin(Math.PI*u)**2;
      const y=f(top+scale*(48+rise*34));
      points.push(pose(u,x,y,anchors[s],scale));
    }
  }
  points.push(pose(0,x0+dx*turns,top+scale*48,anchors.at(-1),scale));
  const all=range(total+1,i=>points[Math.max(0,Math.min(count,i-start))]);
  const light=range(total+1,i=>Math.max(0,Math.min(1,(i-start)/4,(start+count-i)/4)));
  const threads=anchors.map((a,i)=>web(a,points.slice(i*frames,(i+1)*frames+1),
    start+i*frames,start+(i+1)*frames,total,duration)).join('');
  const events=active.map(({x,y})=>{
    const t=points.findIndex(p=>p.x>=x);
    const frame=start+(t<0?count:t);
    const pulse=range(total+1,i=>{
      const diff=i-frame;
      return diff<0?Math.max(0,1+diff/2):Math.max(0,1-diff/9);
    });
    const interesting=pulse.map((v,i)=>(v||pulse[i-1]||pulse[i+1]||!i||i===total)?i:-1).filter(i=>i!==-1);
    return `<g class="caught" transform="translate(${point(x,y)})" opacity="0">
    ${animation('opacity',interesting.map(i=>f(pulse[i])),duration,interesting.map(i=>i/total))}
    <circle r="20" fill="url(#emberLight)"/><path d="${rosette(0,0,14)}" stroke="#ffdfad" stroke-width="1" fill="none"/>
    </g>`;
  }).join('');
  return `<g class="swing" opacity="0">
    ${animation('opacity',light,duration)}
    ${threads}${events}
    ${athlete(all,duration,scale)}
  </g>`;
}
export function webSwing(hits,mobile){
  if(!hits.length)return '';
  const lanes=[false,true].filter(row=>hits.some(h=>h.lower===row));
  return `<g class="motion" aria-hidden="true">${paint()}${lanes.map(row=>
    flyby(row,mobile,lanes,hits.filter(h=>h.lower===row))).join('')}</g>`;
}
