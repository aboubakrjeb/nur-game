/* Nūr puzzle engine (pz-engine.js)
   A Gorogoa-style panel engine. All puzzle content lives in the pz-*.js files as data:
   scenes (what a panel shows and how it behaves) and chapters (levels built from scenes).

   The four moves the engine understands:
   1. Rearrange: drag a panel to another place on the grid (or swap two panels).
   2. Zoom: tap a hotspot to step into a detail; it becomes its own scene (⤺ steps back).
   3. Layers: drag what is inside a frame ("peel") to lift it out as its own panel, or drop it on a panel that accepts it.
   4. Continuity: a scene has "ports" on its edges ({e:'l'|'r'|'t'|'b', at:0..300, k:kind}).
      When two neighbouring panels have ports of the same kind at the same place on the shared edge,
      whatever flows (light, water, a road, a call) continues from one panel into the other.
      A scene can change while something flows into it (power rules), and that new scene can have new ports,
      so a single alignment can set off a chain.

   Scene fields: art (svg string or function(card,ctx)), zoom:[{x,y,r,to}], tap:[{x,y,r,set}], up, peels:[{x,y,w,h,make,keep,left}],
                 accept:{sceneName:resultScene}, ports:[...], src:[kinds], sink (receives a flow but does not pass it on), label,
                 power:[{k,e?,at?,to}] or [{all:[{k,e?,at?},...],to}] (every listed flow must arrive at once)
   Level fields: id, grid:[rows,cols], cards:[{id,scene,at}], goal:{powered:[ids],scene:{id:scene},seq:[ids right-to-left]},
                 onSolve:{id:scene}, keep:[ids that stay in the picture when it resolves], par, reveal, title, hint, learn{h,ar,key,tr,p,src}
                 sol:[steps] (the author's solution, played by the tests; see NurPZ.step)
   When a level is solved, every panel that took no part in the answer leaves the board, the answer glows,
   and the key line of the lesson is written across the board before the result card opens.
*/
(function(){
'use strict';
const S={},CHS=[],TOL=12,OPP={l:'r',r:'l',t:'b',b:'t'};
const KC={ink:'#2a1d14',sun:'#ffd98a',far:'#ffd98a',callD:'#7fe0c9',callA:'#7fe0c9',callF:'#7fe0c9',callM:'#7fe0c9',qibla:'#9fd3ff',light:'#fff1c4',oil:'#e8c25a',
 water:'#7cc8e8',bee:'#f2c14e',road:'#e9c98a',roadD:'#e9c98a',roadR:'#e9c98a',roadA:'#fff1c4',walk:'#e9c98a',lamp:'#ffd98a',anger:'#ff7a5a',calm:'#9fe3c8',hold:'#e2ac46',
 mercy:'#fff1c4',mirage:'#7cc8e8',night:'#8fa6ff',sunset:'#ff9a5a',iftar:'#7fe0c9',shams:'#ffd98a',qamar:'#cfe0ff'};
const $=id=>document.getElementById(id);
const H=()=>window.NUR_PZHOST||{};
const lang=()=>{try{const h=H();return (typeof h.L==='function'?h.L():h.L)||'en'}catch(e){return 'en'}};
const tx=o=>o==null?'':typeof o==='string'?o:(o[lang()]??o.en??'');
const sfx=n=>{try{H().SFX&&H().SFX.play(n)}catch(e){}};
const setg=()=>window.NUR_SETTINGS||{};
/* game difficulty: the player's own choice, else the admin default. easy shows every hotspot and gives more stars; hard hides hotspots and edge marks and holds the hint back */
const diffNow=()=>{const d=window.NUR_DIFF||setg().difficulty;return ['easy','normal','hard'].includes(d)?d:'normal'};
const lvDiff=lv=>lv.diff!=null?lv.diff:(s=>s<8?0:s<9.5?1:2)((lv.par||6)+(lv.cards||[]).length/2);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let pb=null,G=null,drag=null,busy=false,resT=[];

/* shared paint for every panel: vignette, sheen and gradients that scene art can use by id */
function defs(){if($('pzdefs'))return;const d=document.createElementNS('http://www.w3.org/2000/svg','svg');d.id='pzdefs';d.setAttribute('width',0);d.setAttribute('height',0);d.setAttribute('aria-hidden','true');d.style.position='absolute';
 d.innerHTML=`<defs>
 <radialGradient id="pzvig" cx="50%" cy="46%" r="72%"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#140a04" stop-opacity=".42"/></radialGradient>
 <linearGradient id="pzsheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".10"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <radialGradient id="pzglow"><stop offset="0" stop-color="#fff6d8" stop-opacity=".95"/><stop offset=".3" stop-color="#ffd98a" stop-opacity=".55"/><stop offset="1" stop-color="#e2ac46" stop-opacity="0"/></radialGradient>
 <radialGradient id="pzglowS"><stop offset="0" stop-color="#fff6d8" stop-opacity=".8"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient>
 <linearGradient id="pzday" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f7fbf"/><stop offset="1" stop-color="#cfe6f2"/></linearGradient>
 <linearGradient id="pzdusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2a5e"/><stop offset=".6" stop-color="#b8607a"/><stop offset="1" stop-color="#f4a25e"/></linearGradient>
 <linearGradient id="pzdawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1538"/><stop offset=".72" stop-color="#2b3d78"/><stop offset="1" stop-color="#9fb4d8"/></linearGradient>
 <linearGradient id="pznight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050a20"/><stop offset="1" stop-color="#16285e"/></linearGradient>
 <linearGradient id="pzsand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ead7ac"/><stop offset="1" stop-color="#cfae72"/></linearGradient>
 <linearGradient id="pzwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe2c2"/><stop offset="1" stop-color="#dcc79c"/></linearGradient>
 <linearGradient id="pzpaper" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6ecd2"/><stop offset="1" stop-color="#e8d8b2"/></linearGradient>
 <linearGradient id="pzwood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a3420"/><stop offset=".5" stop-color="#6f4228"/><stop offset="1" stop-color="#55301c"/></linearGradient>
 <linearGradient id="pzwater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ec"/><stop offset="1" stop-color="#2f7fa8"/></linearGradient>
 <linearGradient id="pzgreen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cae5a"/><stop offset="1" stop-color="#3f7040"/></linearGradient>
 <linearGradient id="pzhoney" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7d36a"/><stop offset=".5" stop-color="#e09a2a"/><stop offset="1" stop-color="#9a4f16"/></linearGradient>
 <filter id="pzsoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter>
 </defs>`;document.body.appendChild(d)}

function boardEl(){if(pb)return pb;defs();pb=document.createElement('div');pb.id='pboard';pb.hidden=true;pb.setAttribute('role','application');
 const w=$('board')?.parentNode;if(w)w.insertBefore(pb,$('board'));
 const css=document.createElement('style');css.textContent=`
#pboard{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);display:grid;gap:var(--pz-gap,10px);padding:var(--pz-pad,14px);border-radius:var(--r-lg,14px);
 background:radial-gradient(120% 90% at 30% 0%,#5a3620,transparent 60%),linear-gradient(145deg,#4a2a16,#22120a);
 box-shadow:inset 0 0 0 1px #c9973f66,inset 0 0 0 6px #1a0f08,inset 0 0 0 7px #c9973f55,0 30px 60px #000a;touch-action:none;user-select:none;-webkit-user-select:none;direction:ltr}
#pboard .slot{position:relative;aspect-ratio:1;border-radius:6px;overflow:hidden;background:#0a1230;cursor:grab;transition:box-shadow .9s,background .9s}
#pboard .slot::before{content:'';position:absolute;inset:0;z-index:2;pointer-events:none;border-radius:inherit;box-shadow:inset 0 0 0 1px #f1d79a55,inset 0 0 0 3px #1a0f0899,inset 0 2px 10px #0006}
#pboard .slot::after{content:'';position:absolute;inset:0;z-index:1;pointer-events:none;opacity:.22;mix-blend-mode:multiply;
 background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .45 0 0 0 0 .35 0 0 0 0 .22 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E")}
#pboard .slot.empty{cursor:default;background:radial-gradient(circle at 50% 50%,#2a1a10,#160c06)}
#pboard .slot.empty::before{box-shadow:inset 0 0 0 1px #c9973f33,inset 0 4px 18px #000a}
#pboard .slot .rest{position:absolute;inset:0;width:100%;height:100%;opacity:.5}
#pboard .slot.over::before{box-shadow:inset 0 0 0 3px #ffd98a,inset 0 0 30px #e2ac4666}
#pboard .slot.lifted .art{opacity:.2}
#pboard .art{position:absolute;inset:0;width:100%;height:100%;display:block}
#pboard .slot .art{transition:opacity .25s,filter .9s,transform .9s cubic-bezier(.2,.7,.2,1)}
#pboard .pt{transition:opacity .3s}
#pboard .glint{fill:none;stroke:#fff6dc;stroke-width:1.5;opacity:0;animation:pzgl 4s ease-in-out infinite}
@keyframes pzgl{0%,72%,100%{opacity:0}84%{opacity:.75}}
#pboard.nog .glint{display:none}
#pboard.nop .pt{display:none}
#pboard.hint .glint{opacity:.9;stroke-width:3;stroke-dasharray:6 6;animation:none}
#pboard .peelr{fill:none;stroke:#fff6dc;stroke-width:1.5;stroke-dasharray:2 6;opacity:.3}
#pboard.hint .peelr{opacity:.9}
#pboard .seam{position:absolute;z-index:4;pointer-events:none;border-radius:4px;opacity:0;animation:pzseam .6s ease-out forwards}
@keyframes pzseam{to{opacity:1}}
#pboard .out{position:absolute;z-index:5;top:8px;left:8px;width:40px;height:40px;min-height:0;padding:0;border-radius:50%;border:1px solid #f1d79a88;background:#0b1430cc;color:#f1d79a;font-size:22px;line-height:1;cursor:pointer;backdrop-filter:blur(4px)}
/* resolution: the answer stays, everything else leaves */
#pboard.solving .slot.spent .art{opacity:0;transform:scale(.82) translateY(6%);filter:blur(4px) saturate(.2)}
#pboard.solving .slot.spent,#pboard.solving .slot.empty{background:radial-gradient(circle,#24160c,#120a05);cursor:default}
#pboard.solving .slot.spent::before,#pboard.solving .slot.empty::before{box-shadow:inset 0 0 0 1px #c9973f22,inset 0 4px 18px #000c}
#pboard.solving .slot.kept{box-shadow:0 0 0 2px #ffd98a,0 0 34px 6px #ffd98a55;z-index:3}
#pboard.solving .slot.kept .pt,#pboard.solving .glint,#pboard.solving .peelr{opacity:0;display:none}
#pboard .pzres{position:absolute;left:5%;right:5%;bottom:5%;z-index:8;pointer-events:none;text-align:center;padding:18px 16px 16px;border-radius:12px;
 background:linear-gradient(180deg,#0b1430d9,#0b1430f2);box-shadow:0 0 0 1px #e2ac4688,0 20px 50px #000c;opacity:0;transform:translateY(10px);transition:opacity 1.1s ease,transform 1.1s ease}
#pboard .pzres.on{opacity:1;transform:none}
#pboard .pzres .k{font:700 clamp(24px,4.6vw,42px)/1.6 Amiri,serif;color:#ffe3a0;direction:rtl;text-shadow:0 0 24px #e2ac4688}
#pboard .pzres .h{font-size:15px;color:#c9d0ea;margin-top:2px}
@media(max-width:560px){#pboard{--pz-gap:6px;--pz-pad:9px}}
@media(prefers-reduced-motion:reduce){#pboard .slot,#pboard .slot .art,#pboard .pzres{transition:none}#pboard .glint{animation:none}}`;document.head.appendChild(css);return pb}

/* ---------- geometry ---------- */
const rc=p=>[Math.floor(p/G.C),p%G.C];
function nb(p,e){const [r,c]=rc(p),d={l:[0,-1],r:[0,1],t:[-1,0],b:[1,0]}[e],R=r+d[0],C=c+d[1];return R<0||C<0||R>=G.R||C>=G.C?-1:R*G.C+C}
const sc=n=>S[n]||{};
const ports=n=>sc(n).ports||[];
/* an interaction (zoom, tap, peels) comes from what the panel shows now, falling back to its base scene */
const isc=(id,f)=>{const c=G.cards[id];if(!c)return undefined;const e=sc(G.eff[id]);return e[f]!==undefined&&G.eff[id]!==c.scene?e[f]:sc(c.scene)[f]};

/* ---------- evaluation: continuity flow and power rules, to a fixed point ---------- */
function flow(eff){const pw={},links=[],pos={};G.slots.forEach((id,p)=>{if(id)pos[id]=p});
 const q=[],seen=new Set();
 for(const id in eff)if(pos[id]!=null)for(const k of sc(eff[id]).src||[]){(pw[id]=pw[id]||[]).push({k,e:null});q.push([id,k]);seen.add(id+'|'+k)}
 while(q.length){const [id,k]=q.shift(),p=pos[id],me=sc(eff[id]);if(me.sink&&!(me.src||[]).includes(k))continue;
  for(const a of ports(eff[id])){if(a.k!==k)continue;const np=nb(p,a.e);if(np<0)continue;const n=G.slots[np];if(!n)continue;
   const b=ports(eff[n]).find(b=>b.k===k&&b.e===OPP[a.e]&&Math.abs(b.at-a.at)<=TOL);if(!b)continue;
   (pw[n]=pw[n]||[]).push({k,e:b.e,at:b.at});links.push({p,np,e:a.e,at:a.at,k,a:id,b:n});
   if(!seen.has(n+'|'+k)){seen.add(n+'|'+k);q.push([n,k])}}}
 return {pw,links}}
const meets=(c,got)=>got.some(x=>x.k===c.k&&(!c.e||c.e===x.e)&&(c.at==null||Math.abs(c.at-x.at)<=TOL));
function evaluate(){let eff={};for(const id in G.cards)eff[id]=G.cards[id].scene;let r=flow(eff);
 for(let it=0;it<12;it++){const ne={};let ch=false;
  for(const id in G.cards){const base=G.cards[id].scene,got=r.pw[id]||[];
   const rule=(sc(base).power||[]).find(p=>p.all?p.all.every(c=>meets(c,got)):meets(p,got));
   ne[id]=rule?rule.to:base;if(ne[id]!==eff[id])ch=true}
  eff=ne;r=flow(eff);if(!ch)break}
 G.eff=eff;G.pw=r.pw;G.links=r.links}

function solved(){const g=G.lv.goal||{};
 if(g.powered&&!g.powered.every(id=>(G.pw[id]||[]).length))return false;
 if(g.scene&&!Object.entries(g.scene).every(([id,s])=>G.eff[id]===s))return false;
 if(g.seq){const ps=g.seq.map(id=>G.slots.indexOf(id));if(ps.some(p=>p<0))return false;
  for(let j=1;j<ps.length;j++){const [r0,c0]=rc(ps[j-1]),[r1,c1]=rc(ps[j]);if(r0!==r1||c1!==c0-1)return false}}
 return true}

/* ---------- drawing ---------- */
function artOf(id,scene,ctx){const s=sc(scene);return typeof s.art==='function'?s.art(G&&G.cards[id]||{},ctx||{}):(s.art||'')}
function portMarks(id,scene,p){let o='';const lit=new Set();for(const l of G.links){if(l.p===p)lit.add(l.e+l.at);if(l.np===p)lit.add(OPP[l.e]+l.at)}
 for(const a of ports(scene)){if(a.hide)continue;const on=[...lit].some(v=>v[0]===a.e&&Math.abs(+v.slice(1)-a.at)<=TOL);if(on)continue;const c=KC[a.k]||'#e2ac46',L=22;
  const v=a.e==='l'||a.e==='r',x=a.e==='l'?0:a.e==='r'?300:a.at,y=a.e==='t'?0:a.e==='b'?300:a.at,dx=a.e==='l'?6:a.e==='r'?-6:0,dy=a.e==='t'?6:a.e==='b'?-6:0;
  const d=v?`M${x},${y-L/2}V${y+L/2}`:`M${x-L/2},${y}H${x+L/2}`;
  o+=`<g class="pt" opacity=".8"><path d="${d}" stroke="#1a0f08" stroke-width="7" stroke-linecap="round" opacity=".5"/><path d="${d}" stroke="${c}" stroke-width="3" stroke-linecap="round"/><circle cx="${x+dx}" cy="${y+dy}" r="2.4" fill="${c}"/></g>`}return o}
function svg(id,scene,p,ghost){const s=sc(scene),c=G.cards[id]||{};
 const gl=ghost?'':[...(s.zoom||[]),...(s.tap||[])].map(h=>`<circle class="glint" cx="${h.x}" cy="${h.y}" r="${h.r*.7}"/>`).join('')+
  (s.peels||[]).filter(r=>r.keep||!(c.peeled||{})[r.make]).map(r=>`<rect class="peelr" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="8"/>`).join('');
 return `<svg class="art" viewBox="0 0 300 300" aria-hidden="true">${artOf(id,scene,{on:!!(G.pw[id]||[]).length,peeled:c.peeled||{},got:(G.pw[id]||[]).map(x=>x.k)})}<rect width="300" height="300" fill="url(#pzvig)"/><rect width="300" height="300" fill="url(#pzsheen)"/>${ghost?'':portMarks(id,scene,p)}${gl}</svg>`}
const REST=`<svg class="rest" viewBox="0 0 300 300" aria-hidden="true"><g fill="none" stroke="#c9973f" stroke-opacity=".28" stroke-width="1.2"><rect x="105" y="105" width="90" height="90"/><rect x="105" y="105" width="90" height="90" transform="rotate(45 150 150)"/><circle cx="150" cy="150" r="22"/></g></svg>`;
function seams(){if(!pb)return;pb.querySelectorAll('.seam').forEach(n=>n.remove());if(!G)return;const sl=pb.querySelectorAll('.slot'),done=new Set();
 const gap=parseFloat(getComputedStyle(pb).columnGap)||10,T=6;
 for(const l of G.links){const key=Math.min(l.p,l.np)+'-'+Math.max(l.p,l.np)+'|'+l.at+l.k;if(done.has(key))continue;done.add(key);const a=sl[l.p];if(!a)continue;const c=KC[l.k]||'#ffd98a';
  const f=a.offsetWidth/300,g=document.createElement('i');g.className='seam';
  if(l.e==='r'||l.e==='l'){const x=l.e==='r'?a.offsetLeft+a.offsetWidth:a.offsetLeft-gap;Object.assign(g.style,{left:x-3+'px',width:gap+6+'px',top:a.offsetTop+l.at*f-T/2+'px',height:T+'px'})}
  else{const y=l.e==='b'?a.offsetTop+a.offsetHeight:a.offsetTop-gap;Object.assign(g.style,{top:y-3+'px',height:gap+6+'px',left:a.offsetLeft+l.at*f-T/2+'px',width:T+'px'})}
  g.style.background=c;g.style.boxShadow=`0 0 12px 3px ${c}88`;pb.appendChild(g)}}
function render(){const b=boardEl();if(!G)return;
 const n=G.R*G.C;if(b.querySelectorAll('.slot').length!==n||b.dataset.g!==G.R+'x'+G.C){b.innerHTML='';b.dataset.g=G.R+'x'+G.C;
  for(let i=0;i<n;i++){const d=document.createElement('div');d.className='slot';d.dataset.i=i;b.appendChild(d)}}
 b.style.gridTemplate=`repeat(${G.R},1fr)/repeat(${G.C},1fr)`;b.style.aspectRatio=`${G.C}/${G.R}`;
 const dn=diffNow();b.classList.toggle('nog',dn==='hard');b.classList.toggle('nop',dn==='hard');if(dn==='easy')b.classList.add('hint');
 [...b.querySelectorAll('.slot')].forEach((el,i)=>{const id=G.slots[i];el.classList.toggle('empty',!id);el.classList.remove('lifted','over');
  if(!id){el.innerHTML=REST;el.setAttribute('aria-label',tx({ar:'مكان فارغ',en:'Empty space',nl:'Lege plek'}));return}
  const e=G.eff[id],s=sc(e);el.setAttribute('aria-label',tx(s.label)||id);
  el.innerHTML=svg(id,e,i)+(!G.done&&sc(G.cards[id].scene).up&&e===G.cards[id].scene?`<button class="out" data-i="${i}" aria-label="${tx({ar:'ارجع خطوة',en:'Step back',nl:'Terug'})}">⤺</button>`:'')});
 seams();hud()}
function hud(){const l=$('letters');if(!l||!G)return;const f=G.done;
 l.innerHTML=`<div class="lt ${f?'on':''}"><b style="font-size:${[...(G.lv.reveal||'')].length>2?15:24}px">${f?G.lv.reveal:''}</b></div><div class="mv">${tx({ar:'الحركات',en:'Moves',nl:'Zetten'})}: ${G.moves}</div>`}

/* ---------- actions ---------- */
function after(){evaluate();render();if(!G.done&&solved())win()}
function usedIds(){const lv=G.lv,g=lv.goal||{},u=new Set(lv.keep||[]);
 if(!lv.keep){(g.powered||[]).forEach(x=>u.add(x));Object.keys(g.scene||{}).forEach(x=>u.add(x));(g.seq||[]).forEach(x=>u.add(x));Object.keys(lv.onSolve||{}).forEach(x=>u.add(x));
  for(const l of G.links){u.add(l.a);u.add(l.b)}}
 return u}
function win(){G.done=true;G.secs=(performance.now()-G.t0)/1000;const par=(G.lv.par||8)*(diffNow()==='easy'?1.5:1);G.stars=G.moves<=par?3:G.moves<=par*1.6?2:1;
 for(const [id,s] of Object.entries(G.lv.onSolve||{}))if(G.cards[id])G.cards[id].scene=s;evaluate();render();sfx('flow');
 try{H().markDone(G.i,G.secs,G.moves,G.stars)}catch(e){}
 const u=usedIds();
 pb.querySelectorAll('.slot').forEach((el,i)=>{const id=G.slots[i];if(!id)return;el.classList.add(u.has(id)?'kept':'spent')});
 const l=G.lv.learn||{},r=document.createElement('div');r.className='pzres';r.setAttribute('aria-hidden','true');
 r.innerHTML=`<div class="k">${esc(l.key||l.ar||G.lv.reveal||'')}</div><div class="h">${esc(tx(l.h))}</div>`;
 resT.forEach(clearTimeout);resT=[];
 resT.push(setTimeout(()=>{if(G&&G.done)pb.classList.add('solving')},reduce?0:350));
 resT.push(setTimeout(()=>{if(G&&G.done){pb.appendChild(r);r.getBoundingClientRect();r.classList.add('on');sfx('reveal')}},reduce?100:1500));
 resT.push(setTimeout(showWon,reduce?900:4800))}
function showWon(){resT.forEach(clearTimeout);resT=[];if(!G||!G.done||!$('won').hidden)return;pb.classList.add('solving');wonText();sfx('win');$('won').hidden=false;$('next')?.focus()}
function wonText(){if(!G)return;const lv=G.lv,mm=s=>{s=Math.round(s||0);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
 $('wonL').textContent=lv.reveal||'';$('wonT').textContent=tx(lv.title);
 $('wonP').textContent=`${tx({ar:'الحركات',en:'Moves',nl:'Zetten'})}: ${G.moves} · ${tx({ar:'الوقت',en:'Time',nl:'Tijd'})}: ${mm(G.secs)} · ${'★'.repeat(G.stars)}${'☆'.repeat(3-G.stars)}`;
 const l=lv.learn||{};
 $('lesson').innerHTML=`<div class="lh"><span>${esc(tx(l.h))}</span></div>${l.ar?`<p class="la" lang="ar" dir="rtl">${esc(l.ar)}</p>`:''}${l.tr&&lang()!=='ar'?`<p class="ltr">${esc(tx(l.tr))}</p>`:''}<p class="lt2">${esc(tx(l.p))}</p>${l.src?`<p class="small">${esc(tx(l.src))}</p>`:''}`}
function zoomTo(i,c,to,ox,oy,dir){sfx(dir>0?'zoom':'zoomOut');G.moves++;
 if(reduce){c.scene=to;after();return}busy=true;const a=pb.querySelectorAll('.slot')[i].querySelector('.art');
 a.style.transformOrigin=`${ox/3}% ${oy/3}%`;a.style.transition='transform .42s ease-in,opacity .42s ease-in';a.style.transform=`scale(${dir>0?3.2:.4})`;a.style.opacity=0;
 setTimeout(()=>{c.scene=to;evaluate();render();const n=pb.querySelectorAll('.slot')[i].querySelector('.art');n.style.transition='none';n.style.transform=`scale(${dir>0?.45:2.4})`;n.style.opacity=0;n.getBoundingClientRect();
  n.style.transition='transform .45s ease-out,opacity .45s ease-out';n.style.transform='';n.style.opacity='';setTimeout(()=>{busy=false;after()},460)},420)}
function setTo(i,c,to){sfx('reveal');G.moves++;if(reduce){c.scene=to;after();return}busy=true;const a=pb.querySelectorAll('.slot')[i].querySelector('.art');a.style.opacity=0;
 setTimeout(()=>{c.scene=to;busy=false;after()},240)}

/* the rules of each move, shared by pointer input and the tests */
function doPeelDrop(c,peel,j){const m=peel.make,tid=j>=0?G.slots[j]:null,tc=tid&&G.cards[tid];
 const acc=tc&&tc!==c&&((sc(G.eff[tid]).accept||{})[m]||(sc(tc.scene).accept||{})[m]);
 if(acc){tc.scene=acc;G.moves++;sfx('reveal');if(!peel.keep){(c.peeled=c.peeled||{})[m]=1;if(peel.left)c.scene=peel.left}return true}
 if(j>=0&&!tid&&!peel.keep){const nid=m+'_'+Object.keys(G.cards).length;G.cards[nid]={id:nid,scene:m};G.slots[j]=nid;G.moves++;(c.peeled=c.peeled||{})[m]=1;if(peel.left)c.scene=peel.left;return true}
 if(!peel.keep&&c.peeled)delete c.peeled[m];return false}
function doMove(i,j){const id=G.slots[i],c=G.cards[id];if(!c||j<0||j===i)return false;const t=G.slots[j],tc=t&&G.cards[t];
 const A=n=>sc(n).accept||{},acc=tc&&(A(G.eff[t])[G.eff[id]]||A(G.eff[t])[c.scene]||A(tc.scene)[G.eff[id]]||A(tc.scene)[c.scene]);
 if(acc){tc.scene=acc;G.slots[i]=null;delete G.cards[id];sfx('reveal')}else{G.slots[j]=id;G.slots[i]=t}G.moves++;return true}

const slotEls=()=>[...pb.querySelectorAll('.slot')];
const slotAt=(x,y)=>slotEls().findIndex(el=>{const r=el.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom});
function bind(){const b=boardEl();if(b.dataset.bound)return;b.dataset.bound=1;
 b.addEventListener('pointerdown',e=>{if(!G)return;if(G.done){if(resT.length)showWon();return}if(busy||e.target.closest('.out'))return;const el=e.target.closest('.slot');if(!el)return;
  const i=+el.dataset.i,id=G.slots[i];if(!id)return;const c=G.cards[id],r=el.getBoundingClientRect(),vx=(e.clientX-r.left)/r.width*300,vy=(e.clientY-r.top)/r.height*300;
  const pe=(isc(id,'peels')||[]).find(p=>(p.keep||!(c.peeled||{})[p.make])&&vx>p.x&&vx<p.x+p.w&&vy>p.y&&vy<p.y+p.h);
  drag={i,c,id,r,vx,vy,x0:e.clientX,y0:e.clientY,moving:false,peel:pe||null};e.preventDefault()});
 addEventListener('pointermove',e=>{if(!drag)return;
  if(!drag.moving){if(Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)<8)return;drag.moving=true;sfx(drag.peel?'peel':'pick');
   const g=document.createElement('div');g.className='ghost';const sz=drag.peel?.62:1;g.style.width=drag.r.width*sz+'px';g.style.height=drag.r.height*sz+'px';
   g.innerHTML=drag.peel?svg('_',drag.peel.make,-1,true):svg(drag.id,G.eff[drag.id],drag.i,true);document.body.appendChild(g);drag.g=g;drag.sz=sz;
   if(drag.peel&&!drag.peel.keep){(drag.c.peeled=drag.c.peeled||{})[drag.peel.make]=1;render()}else if(!drag.peel)slotEls()[drag.i].classList.add('lifted')}
  const sz=drag.sz;drag.g.style.left=(e.clientX-drag.r.width*sz*(drag.peel?.5:drag.vx/300))+'px';drag.g.style.top=(e.clientY-drag.r.height*sz*(drag.peel?.5:drag.vy/300))+'px';
  const j=slotAt(e.clientX,e.clientY);slotEls().forEach((el,k)=>el.classList.toggle('over',k===j&&k!==drag.i))});
 addEventListener('pointerup',e=>{if(!drag)return;const d=drag;drag=null;if(!G)return;
  if(!d.moving){
   for(const h of isc(d.id,'zoom')||[])if(Math.hypot(d.vx-h.x,d.vy-h.y)<=h.r){zoomTo(d.i,d.c,h.to,h.x,h.y,1);return}
   for(const h of isc(d.id,'tap')||[])if(Math.hypot(d.vx-h.x,d.vy-h.y)<=h.r){setTo(d.i,d.c,h.set);return}
   sfx('tap');return}
  sfx('drop');d.g.remove();const j=slotAt(e.clientX,e.clientY);
  if(d.peel){doPeelDrop(d.c,d.peel,j);after();return}
  doMove(d.i,j);after()});
 addEventListener('pointercancel',()=>{if(drag){drag.g?.remove();if(drag.peel&&!drag.peel.keep&&drag.c.peeled)delete drag.c.peeled[drag.peel.make];drag=null;render()}});
 b.addEventListener('click',e=>{const o=e.target.closest('.out');if(!o||busy||!G||G.done)return;const i=+o.dataset.i,c=G.cards[G.slots[i]];zoomTo(i,c,sc(c.scene).up,150,150,-1)});
 addEventListener('resize',()=>{if(G&&pb&&!pb.hidden)seams()});
}

/* ---------- public API ---------- */
function levelOf(subj,i){for(const ch of CHS){if(ch.subject!==subj)continue;const k=i-(ch.start||0);if(k>=0&&k<ch.levels.length)return {ch,lv:ch.levels[k],k}}return null}
function count(subj){let n=0;for(const ch of CHS)if(ch.subject===subj)n=Math.max(n,(ch.start||0)+ch.levels.length);return n}
const NurPZ={
 scenes(o){Object.assign(S,o)},
 kinds(o){Object.assign(KC,o)},
 add(ch){CHS.push(ch)},
 list(){return CHS.map(c=>({id:c.id,subject:c.subject,start:c.start||0,title:c.title,levels:c.levels.map(l=>({id:l.id,title:l.title,reveal:l.reveal,learn:l.learn}))}))},
 level(subj,i){return levelOf(subj,i)},
 diff(subj,i){const x=levelOf(subj,i);return x?lvDiff(x.lv):0},
 get difficulty(){return diffNow()},
 count,
 chapter(subj,i){const x=levelOf(subj,i);return x?x.ch:null},
 name(subj,i){const x=levelOf(subj,i);return x?tx(x.lv.title):''},
 get active(){return !!G&&!!pb&&!pb.hidden},
 done(){return !!G&&G.done},
 el(){return boardEl()},
 start(subj,i){const x=levelOf(subj,i);if(!x)return false;bind();const lv=x.lv;resT.forEach(clearTimeout);resT=[];
  G={i,lv,ch:x.ch,R:lv.grid[0],C:lv.grid[1],slots:Array(lv.grid[0]*lv.grid[1]).fill(null),cards:{},moves:0,t0:performance.now(),done:false,eff:{},pw:{},links:[]};
  for(const c of lv.cards){G.cards[c.id]={id:c.id,scene:c.scene};G.slots[c.at]=c.id}
  const b=boardEl();b.hidden=false;b.classList.remove('hint','solving');b.querySelector('.pzres')?.remove();evaluate();render();requestAnimationFrame(()=>{if(G)seams()});return true},
 stop(){if(pb){pb.hidden=true;pb.classList.remove('solving');pb.querySelector('.pzres')?.remove()}resT.forEach(clearTimeout);resT=[];G=null;drag=null;busy=false},
 render(){if(G){evaluate();render()}},
 wonText,
 hint(){if(!G)return '';const s=setg();if(s.hints==='off')return tx({ar:'التلميحات مُعطّلة في هذه اللعبة.',en:'Hints are turned off for this game.',nl:'Hints staan uit voor dit spel.'});
  const wait=s.hints==='delay'?(+s.hintDelay||60):diffNow()==='hard'?90:0;if(wait){const left=Math.ceil(wait-(performance.now()-G.t0)/1000);if(left>0)return tx({ar:`يظهر التلميح بعد ${left} ثانية. تأمّل اللوحات أولًا.`,en:`The hint opens in ${left} seconds. Look at the panels first.`,nl:`De hint opent over ${left} seconden. Kijk eerst goed naar de panelen.`})}
  return tx(G.lv.hint)},
 /* tests: play one step of a written solution without pointer input.
    ['move',id,toSlot] ['drop',id,ontoId] ['zoom',id,n] ['tap',id,n] ['up',id] ['peel',id,make,toSlotOrId] */
 step(a){if(!G||G.done)return false;const [t,id]=a,c=G.cards[id];if(!c)throw new Error('no card '+id);const p=G.slots.indexOf(id);
  if(t==='move'){if(!doMove(p,a[2]))throw new Error('move refused')}
  else if(t==='drop'){const j=G.slots.indexOf(a[2]);if(j<0)throw new Error('no target '+a[2]);doMove(p,j)}
  else if(t==='zoom'){const z=(isc(id,'zoom')||[])[a[2]||0];if(!z)throw new Error('no zoom on '+id+' ('+G.eff[id]+')');c.scene=z.to;G.moves++}
  else if(t==='tap'){const z=(isc(id,'tap')||[])[a[2]||0];if(!z)throw new Error('no tap on '+id+' ('+G.eff[id]+')');c.scene=z.set;G.moves++}
  else if(t==='up'){if(!sc(c.scene).up)throw new Error('no up on '+id);c.scene=sc(c.scene).up;G.moves++}
  else if(t==='peel'){const pe=(isc(id,'peels')||[]).find(x=>x.make===a[2]);if(!pe)throw new Error('no peel '+a[2]+' on '+id+' ('+G.eff[id]+')');const j=typeof a[3]==='number'?a[3]:G.slots.indexOf(a[3]);if(!doPeelDrop(c,pe,j))throw new Error('peel refused '+a[2])}
  else throw new Error('bad step '+t);
  after();return true},
 isSolved(){if(!G)return false;evaluate();return solved()},
 _state(){return G},_scenes:S
};
window.NurPZ=NurPZ;
addEventListener('nur-settings',()=>{if(G)render()});
})();
