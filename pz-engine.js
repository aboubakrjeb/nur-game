/* Nūr puzzle engine (pz-engine.js)
   A Gorogoa-style panel engine. All puzzle content lives in pz-chapters.js as data:
   scenes (what a panel shows and how it behaves) and chapters (levels built from scenes).

   The four moves the engine understands:
   1. Rearrange: drag a panel to another place on the grid (or swap two panels).
   2. Zoom: tap a hotspot to step into a detail; it becomes its own scene (⤺ steps back).
   3. Layers: drag what is inside a frame ("peel") to lift it out as its own panel, or drop it on a panel that accepts it.
   4. Continuity: a scene has "ports" on its edges ({e:'l'|'r'|'t'|'b', at:0..300, k:kind}).
      When two neighbouring panels have ports of the same kind at the same place on the shared edge,
      whatever flows (light, ink, a shadow, a call) continues from one panel into the other.
      A scene can change while something flows into it (power rules), and that new scene can have new ports,
      so a single alignment can set off a chain.

   Scene fields: art (svg string or function(card,ctx)), zoom:[{x,y,r,to}], tap:[{x,y,r,set}], up, peels:[{x,y,w,h,make,keep}],
                 accept:{sceneName:resultScene}, ports:[...], src:[kinds], power:[{k,e?,at?,to}], label
   Level fields: id, grid:[rows,cols], cards:[{id,scene,at}], goal:{powered:[ids],scene:{id:scene},seq:[ids right-to-left]},
                 onSolve:{id:scene}, par, reveal, title, hint, learn
*/
(function(){
'use strict';
const S={},CHS=[],TOL=12,OPP={l:'r',r:'l',t:'b',b:'t'};
const KC={ink:'#120c18',sun:'#ffd98a',far:'#ffd98a',callD:'#7fe0c9',callA:'#7fe0c9',qibla:'#9fd3ff',light:'#fff1c4'};
const $=id=>document.getElementById(id);
const H=()=>window.NUR_PZHOST||{};
const lang=()=>{try{const h=H();return (typeof h.L==='function'?h.L():h.L)||'en'}catch(e){return 'en'}};
const tx=o=>o==null?'':typeof o==='string'?o:(o[lang()]??o.en??'');
const sfx=n=>{try{H().SFX&&H().SFX.play(n)}catch(e){}};
const setg=()=>window.NUR_SETTINGS||{};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let pb=null,G=null,drag=null,busy=false;

function boardEl(){if(pb)return pb;pb=document.createElement('div');pb.id='pboard';pb.hidden=true;pb.setAttribute('role','application');
 const w=$('board')?.parentNode;if(w)w.insertBefore(pb,$('board'));
 const css=document.createElement('style');css.textContent=`
#pboard{position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);display:grid;gap:10px;padding:12px;background:linear-gradient(145deg,#4c2b17,#26140b);border-radius:6px;box-shadow:0 0 0 2px #8a6a2a,0 0 0 8px #1a0f08,0 0 0 10px #8a6a2a,0 30px 60px #0009;touch-action:none;user-select:none;-webkit-user-select:none;direction:ltr}
#pboard .slot{aspect-ratio:1}
#pboard .pt{transition:opacity .3s}
#pboard.nog .glint{display:none}
#pboard.hint .glint{opacity:.95;stroke-width:4;stroke-dasharray:8 6;animation:none}
#pboard .peelr{fill:none;stroke:#fff1c4;stroke-width:2;stroke-dasharray:3 7;opacity:.35}
#pboard.hint .peelr{opacity:.95}
#pboard .seam{position:absolute;z-index:4;pointer-events:none;border-radius:3px;box-shadow:0 0 10px 3px #ffd98a;background:#fff1c4;opacity:.9}
#pboard .slot .art{transition:opacity .25s}
@media(max-width:560px){#pboard{gap:6px;padding:8px}}`;document.head.appendChild(css);return pb}

/* ---------- geometry ---------- */
const rc=p=>[Math.floor(p/G.C),p%G.C];
function nb(p,e){const [r,c]=rc(p),d={l:[0,-1],r:[0,1],t:[-1,0],b:[1,0]}[e],R=r+d[0],C=c+d[1];return R<0||C<0||R>=G.R||C>=G.C?-1:R*G.C+C}
const sc=n=>S[n]||{};
const ports=n=>sc(n).ports||[];

/* ---------- evaluation: continuity flow and power rules, to a fixed point ---------- */
function flow(eff){const pw={},links=[],pos={};G.slots.forEach((id,p)=>{if(id)pos[id]=p});
 const q=[],seen=new Set();
 for(const id in eff)if(pos[id]!=null)for(const k of sc(eff[id]).src||[]){(pw[id]=pw[id]||[]).push({k,e:null});q.push([id,k]);seen.add(id+'|'+k)}
 while(q.length){const [id,k]=q.shift(),p=pos[id];
  for(const a of ports(eff[id])){if(a.k!==k)continue;const np=nb(p,a.e);if(np<0)continue;const n=G.slots[np];if(!n)continue;
   const b=ports(eff[n]).find(b=>b.k===k&&b.e===OPP[a.e]&&Math.abs(b.at-a.at)<=TOL);if(!b)continue;
   (pw[n]=pw[n]||[]).push({k,e:b.e,at:b.at});links.push({p,np,e:a.e,at:a.at,k});
   if(!seen.has(n+'|'+k)){seen.add(n+'|'+k);q.push([n,k])}}}
 return {pw,links}}
function evaluate(){let eff={};for(const id in G.cards)eff[id]=G.cards[id].scene;let r=flow(eff);
 for(let it=0;it<10;it++){const ne={};let ch=false;
  for(const id in G.cards){const base=G.cards[id].scene,got=r.pw[id]||[];
   const rule=(sc(base).power||[]).find(p=>got.some(x=>x.k===p.k&&(!p.e||p.e===x.e)&&(p.at==null||Math.abs(p.at-x.at)<=TOL)));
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
function artOf(id,scene,ctx){const s=sc(scene);let a=typeof s.art==='function'?s.art(G&&G.cards[id]||{},ctx||{}):(s.art||'');return a}
function portMarks(id,scene,p){let o='';const lit=new Set();for(const l of G.links){if(l.p===p)lit.add(l.e+l.at);if(l.np===p)lit.add(OPP[l.e]+l.at)}
 for(const a of ports(scene)){if(a.hide)continue;const on=[...lit].some(v=>v[0]===a.e&&Math.abs(+v.slice(1)-a.at)<=TOL),c=KC[a.k]||'#e2ac46',L=26,T=7;
  const [x,y,w,h]=a.e==='l'?[0,a.at-L/2,T,L]:a.e==='r'?[300-T,a.at-L/2,T,L]:a.e==='t'?[a.at-L/2,0,L,T]:[a.at-L/2,300-T,L,T];
  o+=`<rect class="pt" x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${on?c:'none'}" stroke="${on?'#fff1c4':c}" stroke-width="${on?1.5:2}" opacity="${on?1:.55}"/>`}return o}
function svg(id,scene,p,ghost){const s=sc(scene),c=G.cards[id]||{};
 const gl=ghost?'':[...(s.zoom||[]),...(s.tap||[])].map(h=>`<circle class="glint" cx="${h.x}" cy="${h.y}" r="${h.r*.7}"/>`).join('')+
  (s.peels||[]).filter(r=>r.keep||!(c.peeled||{})[r.make]).map(r=>`<rect class="peelr" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="6"/>`).join('');
 return `<svg class="art" viewBox="0 0 300 300" aria-hidden="true">${artOf(id,scene,{on:!!(G.pw[id]||[]).length,peeled:c.peeled||{}})}${ghost?'':portMarks(id,scene,p)}${gl}</svg>`}
function render(){const b=boardEl();if(!G)return;
 if(b.childElementCount!==G.R*G.C||b.dataset.g!==G.R+'x'+G.C){b.innerHTML='';b.dataset.g=G.R+'x'+G.C;
  for(let i=0;i<G.R*G.C;i++){const d=document.createElement('div');d.className='slot';d.dataset.i=i;b.appendChild(d)}}
 b.style.gridTemplate=`repeat(${G.R},1fr)/repeat(${G.C},1fr)`;b.style.aspectRatio=`${G.C}/${G.R}`;
 const st=setg();b.classList.toggle('nog',st.difficulty==='hard');if(st.difficulty==='easy')b.classList.add('hint');
 [...b.children].forEach((el,i)=>{const id=G.slots[i];el.classList.toggle('empty',!id);el.classList.remove('lifted','over');
  if(!id){el.innerHTML='';el.setAttribute('aria-label',tx({ar:'مكان فارغ',en:'Empty space',nl:'Lege plek'}));return}
  const e=G.eff[id],s=sc(e);el.setAttribute('aria-label',tx(s.label)||id);
  el.innerHTML=svg(id,e,i)+(sc(G.cards[id].scene).up&&e===G.cards[id].scene?`<button class="out" data-i="${i}" aria-label="${tx({ar:'ارجع خطوة',en:'Step back',nl:'Terug'})}">⤺</button>`:'')});
 hud()}
function hud(){const l=$('letters');if(!l||!G)return;const f=G.done;
 l.innerHTML=`<div class="lt ${f?'on':''}"><b style="font-size:${[...(G.lv.reveal||'')].length>2?15:24}px">${f?G.lv.reveal:''}</b></div><div class="mv">${tx({ar:'الحركات',en:'Moves',nl:'Zetten'})}: ${G.moves}</div>`}

/* ---------- actions ---------- */
function after(){evaluate();render();if(!G.done&&solved())win()}
function win(){G.done=true;G.secs=(performance.now()-G.t0)/1000;const par=G.lv.par||8;G.stars=G.moves<=par?3:G.moves<=par*1.6?2:1;
 for(const [id,s] of Object.entries(G.lv.onSolve||{}))if(G.cards[id])G.cards[id].scene=s;evaluate();render();sfx('flow');
 try{H().markDone(G.i,G.secs,G.moves,G.stars)}catch(e){}
 setTimeout(()=>{if(!G||!G.done)return;wonText();sfx('win');$('won').hidden=false;$('next')?.focus()},reduce?300:2200)}
function wonText(){if(!G)return;const lv=G.lv,mm=s=>{s=Math.round(s||0);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
 $('wonL').textContent=lv.reveal||'';$('wonT').textContent=tx(lv.title);
 $('wonP').textContent=`${tx({ar:'الحركات',en:'Moves',nl:'Zetten'})}: ${G.moves} · ${tx({ar:'الوقت',en:'Time',nl:'Tijd'})}: ${mm(G.secs)} · ${'★'.repeat(G.stars)}${'☆'.repeat(3-G.stars)}`;
 const l=lv.learn||{},e=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 $('lesson').innerHTML=`<div class="lh"><span>${e(tx(l.h))}</span></div>${l.ar?`<p class="la" lang="ar" dir="rtl">${e(l.ar)}</p>`:''}<p class="lt2">${e(tx(l.p))}</p>${l.src?`<p class="small">${e(tx(l.src))}</p>`:''}`}
function zoomTo(i,c,to,ox,oy,dir){sfx(dir>0?'zoom':'zoomOut');G.moves++;
 if(reduce){c.scene=to;after();return}busy=true;const a=pb.children[i].querySelector('.art');
 a.style.transformOrigin=`${ox/3}% ${oy/3}%`;a.style.transition='transform .42s ease-in,opacity .42s ease-in';a.style.transform=`scale(${dir>0?3.2:.4})`;a.style.opacity=0;
 setTimeout(()=>{c.scene=to;evaluate();render();const n=pb.children[i].querySelector('.art');n.style.transition='none';n.style.transform=`scale(${dir>0?.45:2.4})`;n.style.opacity=0;n.getBoundingClientRect();
  n.style.transition='transform .45s ease-out,opacity .45s ease-out';n.style.transform='';n.style.opacity='';setTimeout(()=>{busy=false;after()},460)},420)}
function setTo(i,c,to){sfx('reveal');G.moves++;if(reduce){c.scene=to;after();return}busy=true;const a=pb.children[i].querySelector('.art');a.style.opacity=0;
 setTimeout(()=>{c.scene=to;busy=false;after()},240)}

const slotAt=(x,y)=>[...pb.children].findIndex(el=>{const r=el.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom});
function bind(){const b=boardEl();if(b.dataset.bound)return;b.dataset.bound=1;
 b.addEventListener('pointerdown',e=>{if(!G||busy||G.done||e.target.closest('.out'))return;const el=e.target.closest('.slot');if(!el)return;
  const i=+el.dataset.i,id=G.slots[i];if(!id)return;const c=G.cards[id],r=el.getBoundingClientRect(),vx=(e.clientX-r.left)/r.width*300,vy=(e.clientY-r.top)/r.height*300;
  const pe=(sc(c.scene).peels||[]).find(p=>(p.keep||!(c.peeled||{})[p.make])&&vx>p.x&&vx<p.x+p.w&&vy>p.y&&vy<p.y+p.h);
  drag={i,c,r,vx,vy,x0:e.clientX,y0:e.clientY,moving:false,peel:pe||null};e.preventDefault()});
 addEventListener('pointermove',e=>{if(!drag)return;
  if(!drag.moving){if(Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)<8)return;drag.moving=true;sfx(drag.peel?'peel':'pick');
   const g=document.createElement('div');g.className='ghost';const sz=drag.peel?.62:1;g.style.width=drag.r.width*sz+'px';g.style.height=drag.r.height*sz+'px';
   g.innerHTML=drag.peel?svg('_',drag.peel.make,-1,true):svg(drag.c.id,G.eff[drag.c.id],drag.i,true);document.body.appendChild(g);drag.g=g;drag.sz=sz;
   if(drag.peel&&!drag.peel.keep){(drag.c.peeled=drag.c.peeled||{})[drag.peel.make]=1;render()}else if(!drag.peel)pb.children[drag.i].classList.add('lifted')}
  const sz=drag.sz;drag.g.style.left=(e.clientX-drag.r.width*sz*(drag.peel?.5:drag.vx/300))+'px';drag.g.style.top=(e.clientY-drag.r.height*sz*(drag.peel?.5:drag.vy/300))+'px';
  const j=slotAt(e.clientX,e.clientY);[...pb.children].forEach((el,k)=>el.classList.toggle('over',k===j&&k!==drag.i))});
 addEventListener('pointerup',e=>{if(!drag)return;const d=drag;drag=null;if(!G)return;
  if(!d.moving){const s=sc(d.c.scene);
   for(const h of s.zoom||[])if(Math.hypot(d.vx-h.x,d.vy-h.y)<=h.r){zoomTo(d.i,d.c,h.to,h.x,h.y,1);return}
   for(const h of s.tap||[])if(Math.hypot(d.vx-h.x,d.vy-h.y)<=h.r){setTo(d.i,d.c,h.set);return}
   sfx('tap');return}
  sfx('drop');d.g.remove();const j=slotAt(e.clientX,e.clientY);
  if(d.peel){const m=d.peel.make,tid=j>=0?G.slots[j]:null,acc=tid&&sc(G.cards[tid].scene).accept?.[m];
   if(acc){G.cards[tid].scene=acc;G.moves++;sfx('reveal')}
   else if(j>=0&&!tid&&!d.peel.keep){const nid=m+'_'+Object.keys(G.cards).length;G.cards[nid]={id:nid,scene:m};G.slots[j]=nid;G.moves++}
   else if(!d.peel.keep&&d.c.peeled)delete d.c.peeled[m];
   after();return}
  if(j>=0&&j!==d.i){const t=G.slots[j],tc=t&&G.cards[t],acc=tc&&sc(tc.scene).accept?.[d.c.scene];
   if(acc){tc.scene=acc;G.slots[d.i]=null;delete G.cards[d.c.id];sfx('reveal')}else{G.slots[j]=d.c.id;G.slots[d.i]=t}G.moves++}
  after()});
 addEventListener('pointercancel',()=>{if(drag){drag.g?.remove();if(drag.peel&&!drag.peel.keep&&drag.c.peeled)delete drag.c.peeled[drag.peel.make];drag=null;render()}});
 b.addEventListener('click',e=>{const o=e.target.closest('.out');if(!o||busy||!G||G.done)return;const i=+o.dataset.i,c=G.cards[G.slots[i]];zoomTo(i,c,sc(c.scene).up,150,150,-1)});
 b.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.classList.contains('slot')){}});
}

/* ---------- public API ---------- */
function levelOf(subj,i){for(const ch of CHS){if(ch.subject!==subj)continue;const k=i-(ch.start||0);if(k>=0&&k<ch.levels.length)return {ch,lv:ch.levels[k],k}}return null}
const NurPZ={
 scenes(o){Object.assign(S,o)},
 add(ch){CHS.push(ch)},
 list(){return CHS.map(c=>({id:c.id,subject:c.subject,start:c.start||0,title:c.title,levels:c.levels.map(l=>({id:l.id,title:l.title,reveal:l.reveal,learn:l.learn}))}))},
 level(subj,i){return levelOf(subj,i)},
 name(subj,i){const x=levelOf(subj,i);return x?tx(x.lv.title):''},
 get active(){return !!G&&!!pb&&!pb.hidden},
 done(){return !!G&&G.done},
 el(){return boardEl()},
 start(subj,i){const x=levelOf(subj,i);if(!x)return false;bind();const lv=x.lv;
  G={i,lv,ch:x.ch,R:lv.grid[0],C:lv.grid[1],slots:Array(lv.grid[0]*lv.grid[1]).fill(null),cards:{},moves:0,t0:performance.now(),done:false,eff:{},pw:{},links:[]};
  for(const c of lv.cards){G.cards[c.id]={id:c.id,scene:c.scene};G.slots[c.at]=c.id}
  const b=boardEl();b.hidden=false;b.classList.remove('hint');evaluate();render();return true},
 stop(){if(pb)pb.hidden=true;G=null;drag=null;busy=false},
 render(){if(G){evaluate();render()}},
 wonText,
 hint(){if(!G)return '';const s=setg();if(s.hints==='off')return tx({ar:'التلميحات مُعطّلة في هذه اللعبة.',en:'Hints are turned off for this game.',nl:'Hints staan uit voor dit spel.'});
  if(s.hints==='delay'){const left=Math.ceil((+s.hintDelay||60)-(performance.now()-G.t0)/1000);if(left>0)return tx({ar:`يظهر التلميح بعد ${left} ثانية. تأمّل اللوحات أولًا.`,en:`The hint opens in ${left} seconds. Look at the panels first.`,nl:`De hint opent over ${left} seconden. Kijk eerst goed naar de panelen.`})}
  return tx(G.lv.hint)},
 _state(){return G},_scenes:S
};
window.NurPZ=NurPZ;
addEventListener('nur-settings',()=>{if(G)render()});
})();
