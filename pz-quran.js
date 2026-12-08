/* Nūr puzzle content: Quran (pz-quran.js)
   Five levels. In each one the player does what the verse describes, so the verse at the end
   names what they have just done. Verse texts follow the Uthmani text on quran.com; the
   explanations name their tafsir source. Uses NurPZ.kit from pz-chapters.js. */
(function(){
'use strict';
if(!window.NurPZ||!NurPZ.kit)return;
const {G,TE,TL,INK,star8,arch,T3,AR}=NurPZ.kit;
const S={};
const f1=n=>n.toFixed(1);
const stars=(n,h=200,seed=1)=>{let o='';for(let i=0;i<n;i++){const x=(i*137.5*seed+31)%300,y=(i*71.3+17)%h;o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${(i%3)*.45+.5}" fill="#f6e7b8" opacity="${(.25+(i%5)*.13).toFixed(2)}"/>`}return o};
const hills=(c1,c2)=>`<path d="M0,236C50,214 110,222 160,230C210,238 260,220 300,226V300H0Z" fill="${c1}"/><path d="M0,262C80,250 200,270 300,256V300H0Z" fill="${c2}"/>`;
const label=(w,y=272)=>`<rect x="70" y="${y-30}" width="160" height="42" rx="21" fill="#0b1430b8"/>`+AR(150,y,26,w,'#ffe3a0','text-anchor="middle"');

/* =====================================================================
   1 · Light upon light (24:35)
   ===================================================================== */
const sunSky=(east)=>{const x=east?52:248,to=east?300:0;return `<rect width="300" height="300" fill="${east?'url(#pzdawn)':'url(#pzdusk)'}"/>${east?`<rect width="300" height="300" fill="#f0a060" opacity=".18"/>`:''}
 <path d="M${x},176L${to},140L${to},160Z" fill="#fff1c4" opacity=".28"/><line x1="${x}" y1="176" x2="${to}" y2="150" stroke="#fff6d0" stroke-width="2.5" opacity=".75"/>
 <circle cx="${x}" cy="176" r="64" fill="url(#pzglow)"/><circle cx="${x}" cy="176" r="24" fill="#ffe08a" stroke="#fff6d0" stroke-width="3"/>
 ${hills(east?'#5a6a8a':'#6a4a5a',east?'#3a4a6a':'#4a3040')}${AR(150,50,28,east?'الشَّرْق':'الغَرْب',east?'#e6ecff':'#fff1c4','text-anchor="middle"')}`};
S.q_sunE={label:T3('شمس الصباح تطلع من الشرق','The morning sun rising in the east','De ochtendzon komt op in het oosten'),art:sunSky(1),src:['sun'],ports:[{e:'r',at:150,k:'sun'}]};
S.q_sunW={label:T3('شمس المساء تغرب في الغرب','The evening sun setting in the west','De avondzon gaat onder in het westen'),art:sunSky(0),src:['sun'],ports:[{e:'l',at:150,k:'sun'}]};
function oliveArt(l,r){const full=l&&r;let lv='';for(let i=0;i<46;i++){const a=i*2.4,rr=30+(i*17)%52,x=150+Math.cos(a)*rr*1.15,y=118+Math.sin(a)*rr*.72,side=x<150?l:r;
  lv+=`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="11" ry="4.5" transform="rotate(${(i*37)%180} ${f1(x)} ${f1(y)})" fill="${side?'#9cc070':'#5f7a52'}"/>`}
 let ol='';for(let i=0;i<14;i++){const a=i*2.1,rr=18+(i*13)%40,x=150+Math.cos(a)*rr*1.2,y=126+Math.sin(a)*rr*.6;ol+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="5" fill="${full?'#e8c25a':(x<150?l:r)?'#7a8a3a':'#3a4a2a'}" ${full?'stroke="#fff1c4" stroke-width="1"':''}/>`}
 return `<rect width="300" height="300" fill="#2a3050"/>${l?`<rect width="150" height="300" fill="#f0c070" opacity=".22"/>`:''}${r?`<rect x="150" width="150" height="300" fill="#f09060" opacity=".22"/>`:''}
 ${full?`<circle cx="150" cy="120" r="140" fill="url(#pzglow)" opacity=".7"/>`:''}${hills('#6b5a3a','#4e4028')}
 <path d="M140,236C144,200 134,186 128,170M160,236C156,200 168,186 176,166M150,236V150" stroke="#5a4028" stroke-width="12" fill="none" stroke-linecap="round"/>${lv}${ol}
 ${full?`<path d="M150,236V300" stroke="#e8c25a" stroke-width="5"/><circle cx="150" cy="262" r="6" fill="#ffe08a"/><circle cx="150" cy="262" r="22" fill="url(#pzglowS)"/>`:''}`}
const OP=[{e:'l',at:150,k:'sun'},{e:'r',at:150,k:'sun'}];
const oLab=T3('شجرة زيتون مباركة على تلّ','A blessed olive tree on a hill','Een gezegende olijfboom op een heuvel');
S.q_olive={label:oLab,art:oliveArt(0,0),ports:OP,sink:1,power:[{all:[{k:'sun',e:'l'},{k:'sun',e:'r'}],to:'q_oliveF'},{k:'sun',e:'l',to:'q_oliveL'},{k:'sun',e:'r',to:'q_oliveR'}]};
S.q_oliveL={label:T3('شجرة لا تصلها إلا شمس الصباح','A tree that only the morning sun reaches','Een boom die alleen de ochtendzon bereikt'),art:oliveArt(1,0),ports:OP,sink:1};
S.q_oliveR={label:T3('شجرة لا تصلها إلا شمس المساء','A tree that only the evening sun reaches','Een boom die alleen de avondzon bereikt'),art:oliveArt(0,1),ports:OP,sink:1};
S.q_oliveF={label:T3('لا شرقية ولا غربية: يكاد زيتها يضيء','Neither of the east nor of the west: its oil almost glows','Noch oostelijk noch westelijk: haar olie geeft bijna licht'),art:oliveArt(1,1),ports:[...OP,{e:'b',at:150,k:'oil'}],src:['oil'],sink:1};
const lampShape=(lit,y=0)=>`<g transform="translate(0 ${y})"><path d="M96,206C96,186 204,186 204,206C204,226 96,226 96,206Z" fill="#a0603a"/><path d="M200,200C222,196 236,188 242,180" stroke="#a0603a" stroke-width="12" stroke-linecap="round" fill="none"/>
 <path d="M104,206C118,214 182,214 196,206" stroke="#7a4426" stroke-width="3" fill="none"/><path d="M92,206C80,206 74,196 82,190" stroke="#a0603a" stroke-width="8" fill="none" stroke-linecap="round"/>
 ${lit?`<path d="M242,176C232,150 244,132 248,120C254,134 264,150 252,176Z" fill="#ffe08a"/><circle cx="248" cy="160" r="40" fill="url(#pzglow)"/>`:`<path d="M244,176V168" stroke="#2a1d14" stroke-width="3"/>`}</g>`;
S.q_lamp={label:T3('مصباح زيت لم يُوقَد','An oil lamp, not yet lit','Een olielamp, nog niet aangestoken'),art:`<rect width="300" height="300" fill="#2a1a12"/><rect y="226" width="300" height="74" fill="#3b2418"/>${lampShape(0,-10)}`};
const globe=(inner,lit)=>`<path d="M110,90C80,120 80,200 110,226H190C220,200 220,120 190,90Z" fill="${lit?'#fff6dc':'#cfe6f2'}" opacity="${lit?.55:.28}"/><path d="M110,90C80,120 80,200 110,226H190C220,200 220,120 190,90Z" fill="none" stroke="#e6f2f8" stroke-width="3" opacity=".8"/>
 <rect x="104" y="80" width="92" height="12" rx="4" fill="#b8892f"/><rect x="104" y="224" width="92" height="12" rx="4" fill="#b8892f"/><path d="M124,104C112,130 112,170 122,196" stroke="#fff" stroke-width="5" opacity=".45" fill="none" stroke-linecap="round"/>${inner||''}`;
const smallLamp=lit=>`<g transform="translate(150 190) scale(.5) translate(-170 -200)">${lampShape(lit)}</g>`;
S.q_glass={label:T3('زجاجة صافية فارغة','A clear, empty glass','Een helder, leeg glas'),art:`<rect width="300" height="300" fill="#1d2440"/><rect y="236" width="300" height="64" fill="#2a2030"/>${globe()}`,accept:{q_lamp:'q_glassL'}};
S.q_glassL={label:T3('المصباح في زجاجة','The lamp is in a glass','De lamp staat in een glas'),art:`<rect width="300" height="300" fill="#1d2440"/><rect y="236" width="300" height="64" fill="#2a2030"/>${globe(smallLamp(0))}`};
S.q_lamp.accept={q_glass:'q_glassL'};
const nicheArt=(inner,lit)=>`<rect width="300" height="300" fill="url(#pzwall)"/><rect width="300" height="300" fill="#2a1a12" opacity="${lit?0:.25}"/>
 <path d="${arch(60,110,180,270)}" fill="#8a6a2a"/><path d="${arch(72,114,156,262)}" fill="${lit?'#f6d98a':'#3b2418'}"/>
 ${lit?`<circle cx="150" cy="170" r="150" fill="url(#pzglow)"/>`:''}${[0,1,2,3,4].map(i=>`<polygon points="${star8(42+i*54,36,9)}" fill="${TE}" opacity=".7"/>`).join('')}
 <g transform="translate(150 168) scale(.62) translate(-150 -158)">${inner||''}</g>
 ${lit?`<g transform="translate(150 132)" fill="#fff6dc" opacity=".9">${[0,1,2,3,4,5,6,7].map(i=>`<rect x="-1.5" y="-82" width="3" height="30" transform="rotate(${i*45})"/>`).join('')}</g>`:''}
 <rect y="262" width="300" height="38" fill="#cdb98f"/>`;
S.q_niche={label:T3('مِشكاة: كوّة في الجدار','A niche in the wall','Een nis in de muur'),art:nicheArt(),accept:{q_glassL:'q_nicheGL'}};
S.q_nicheGL={label:T3('في المشكاة مصباح، والمصباح في زجاجة','In the niche a lamp; the lamp in a glass','In de nis een lamp; de lamp in een glas'),art:nicheArt(globe(smallLamp(0))),ports:[{e:'t',at:150,k:'oil'}],power:[{k:'oil',to:'q_nicheLit'}]};
S.q_nicheLit={label:T3('نور على نور','Light upon light','Licht op licht'),art:nicheArt(globe(smallLamp(1),1),1),ports:[{e:'t',at:150,k:'oil'}]};

/* =====================================================================
   2 · Every living thing from water (21:30)
   ===================================================================== */
const WT=(d,on)=>on?`<path d="${d}" stroke="#2f7fa8" stroke-width="18" fill="none" stroke-linecap="round"/><path d="${d}" stroke="url(#pzwater)" stroke-width="12" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#e6f6ff" stroke-width="2" fill="none" stroke-dasharray="6 14" opacity=".8"/>`
 :`<path d="${d}" stroke="#8a6a3a" stroke-width="18" fill="none" stroke-linecap="round" opacity=".6"/><path d="${d}" stroke="#a88a5a" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/>`;
const dryBg=on=>`<rect width="300" height="300" fill="${on?'url(#pzday)':'#e9cf98'}"/>${on?'':`<rect width="300" height="300" fill="#f4dca8" opacity=".5"/>`}`;
const crack=`<path d="M30,270l20,-12l10,10l22,-6M200,280l16,-10l12,8l18,-4M120,250l10,8l16,-6" stroke="#8a6a3a" stroke-width="1.5" fill="none" opacity=".6"/>`;
const W={};
W.cloud={lab:T3('سحابة مثقلة بالمطر','A cloud heavy with rain','Een wolk vol regen'),src:1,ports:[{e:'b',at:150}],art:()=>`<rect width="300" height="300" fill="#5a6f8f"/><rect width="300" height="300" fill="url(#pzday)" opacity=".35"/>
 ${[[110,110,52],[160,96,60],[210,116,46],[80,130,36]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#dfe6ee"/>`).join('')}<rect x="44" y="120" width="210" height="46" rx="23" fill="#dfe6ee"/><rect x="44" y="140" width="210" height="26" rx="13" fill="#b8c4d4"/>
 ${[0,1,2,3,4,5,6,7,8].map(i=>`<line x1="${70+i*20}" y1="${180+(i%3)*12}" x2="${64+i*20}" y2="${206+(i%3)*12}" stroke="#9fd3ff" stroke-width="3" stroke-linecap="round"/>`).join('')}${WT('M150,230V300',1)}`};
W.spring={lab:T3('نبع بين الصخور','A spring among rocks','Een bron tussen de rotsen'),ports:[{e:'t',at:150},{e:'r',at:220}],art:on=>`${dryBg(on)}<path d="M0,150C40,120 100,110 150,120C200,110 260,130 300,150V300H0Z" fill="${on?'#8a7a6a':'#b89a6a'}"/>
 <path d="M30,170L70,140L110,176ZM190,160L240,130L280,170Z" fill="${on?'#6a5a4a':'#9a7a4a'}"/>${WT('M150,0V150C150,200 190,220 300,220',on)}${on?'':crack}${on?`<path d="M60,240c6,-14 12,-14 18,0M90,256c6,-14 12,-14 18,0" stroke="#4f8a40" stroke-width="4" fill="none"/>`:''}`};
W.field={lab:T3('حقل','A field','Een veld'),ports:[{e:'l',at:220},{e:'r',at:110}],art:on=>`${dryBg(on)}<rect y="150" width="300" height="150" fill="${on?'url(#pzgreen)':'#d8b77a'}"/>
 ${[...Array(9)].map((_,i)=>`<path d="M${20+i*32},${280-i%2*6}c${on?'0,-40 4,-60 10,-70':'0,-10 2,-14 4,-16'}" stroke="${on?'#a8d070':'#9a7a4a'}" stroke-width="4" fill="none"/>${on?`<ellipse cx="${30+i*32}" cy="${210-i%2*6}" rx="5" ry="10" fill="#e8d070"/>`:''}`).join('')}
 ${WT('M0,220C80,220 120,200 150,170C180,140 220,110 300,110',on)}${on?'':crack}`};
W.palm={lab:T3('نخلة','A date palm','Een dadelpalm'),ports:[{e:'l',at:110},{e:'t',at:150}],art:on=>`${dryBg(on)}<rect y="220" width="300" height="80" fill="${on?'#9a8a5a':'#d8b77a'}"/>
 <path d="M200,280C196,220 204,160 210,96" stroke="#8a6a3a" stroke-width="14" fill="none"/>${[[-70,30],[-40,-10],[0,-30],[40,-10],[70,30],[-90,60],[90,60]].map(([dx,dy])=>`<path d="M210,96Q${210+dx/2},${80+dy/2} ${210+dx},${96+dy+30}" stroke="${on?'#4f8a40':'#a08a5a'}" stroke-width="10" fill="none" stroke-linecap="round"/>`).join('')}
 ${on?[0,1,2,3,4].map(i=>`<circle cx="${198+i*6}" cy="${112+(i%2)*6}" r="5" fill="#a0402a"/>`).join(''):''}${WT('M0,110C70,110 110,120 130,150C150,180 140,60 150,0',on)}`};
W.flock={lab:T3('غنم عطشى عند حوض','Thirsty sheep at a trough','Dorstige schapen bij een trog'),ports:[{e:'b',at:150},{e:'l',at:200}],art:on=>`${dryBg(on)}<rect y="210" width="300" height="90" fill="${on?'#9a8a5a':'#d8b77a'}"/>
 <rect x="110" y="196" width="140" height="28" rx="6" fill="#8a6a4a"/><rect x="116" width="128" height="${on?18:4}" y="${on?202:216}" rx="4" fill="${on?'#7cc8e8':'#6a4a2a'}"/>
 ${[[90,180],[160,164],[230,178]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="30" ry="20" fill="#f4f1ea"/><circle cx="${x+(i===1?0:28)}" cy="${y+(on?14:-6)}" r="11" fill="#3a2a20"/><path d="M${x-18},${y+16}v20M${x+14},${y+16}v20" stroke="#3a2a20" stroke-width="5"/>`).join('')}
 ${WT('M150,300V260C150,240 120,210 0,200',on)}`};
W.village={lab:T3('قرية فيها بئر جافة','A village with a dry well','Een dorp met een droge put'),ports:[{e:'r',at:200}],art:on=>`${dryBg(on)}<rect y="150" width="300" height="150" fill="${on?'#c9b07a':'#e0c48a'}"/>
 ${[[20,120,70,80],[100,100,60,100]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#e7d5ad" stroke="#b39660"/><path d="${arch(x+w/2-10,y+h-30,20,y+h)}" fill="#5a3a20"/>`).join('')}
 <ellipse cx="200" cy="236" rx="40" ry="12" fill="#8a6a4a"/><path d="M160,236V210H240V236" fill="#b39660"/><ellipse cx="200" cy="210" rx="40" ry="10" fill="${on?'#7cc8e8':'#3a2a1a'}"/>
 ${on?`<circle cx="120" cy="248" r="10" fill="#c98f62"/><path d="M108,290C108,262 132,262 132,290Z" fill="#147a72"/><path d="M140,254c10,-6 20,-6 26,0v18h-26z" fill="#a0603a"/>`:''}${WT('M300,200C270,200 250,206 240,210',on)}`};
W.mirage={lab:T3('سراب يلمع كأنه ماء','A mirage that shines like water','Een luchtspiegeling die glanst als water'),ports:[{e:'l',at:220},{e:'r',at:110}],k:'mirage',art:()=>`<rect width="300" height="300" fill="#f4dca8"/><rect y="140" width="300" height="160" fill="#e9c88a"/>
 <rect y="186" width="300" height="20" fill="#cfe6f2" opacity=".55"/><rect y="194" width="300" height="5" fill="#fff" opacity=".6"/>${WT('M0,220C80,220 120,200 150,170C180,140 220,110 300,110',0)}<circle cx="240" cy="60" r="26" fill="#fff6d0"/><circle cx="240" cy="60" r="60" fill="url(#pzglowS)" opacity=".6"/>`};
for(const [k,w] of Object.entries(W)){const kind=w.k||'water',ps=w.ports.map(p=>({...p,k:kind}));
 if(w.src)S['q_w_'+k]={label:w.lab,art:w.art(1),src:['water'],ports:ps};
 else if(w.k)S['q_w_'+k]={label:w.lab,art:w.art(0),ports:ps};
 else{S['q_w_'+k]={label:w.lab,art:w.art(0),ports:ps,power:[{k:'water',to:'q_w_'+k+'On'}]};S['q_w_'+k+'On']={label:w.lab,art:w.art(1),ports:ps}}}

/* =====================================================================
   3 · The bee (16:68-69)
   ===================================================================== */
const bee=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="-6" cy="-8" rx="9" ry="6" fill="#e6f2f8" opacity=".85"/><ellipse cx="6" cy="-8" rx="9" ry="6" fill="#e6f2f8" opacity=".85"/><ellipse cx="0" cy="0" rx="12" ry="8" fill="#f2c14e"/><path d="M-4,-7v14M3,-7v14" stroke="#2a1d14" stroke-width="3"/><circle cx="12" cy="-1" r="5" fill="#2a1d14"/></g>`;
const path=(d,on)=>on?`<path d="${d}" stroke="#f2c14e" stroke-width="2.5" fill="none" stroke-dasharray="3 7"/>`:`<path d="${d}" stroke="#7a6a4a" stroke-width="2" fill="none" stroke-dasharray="2 9" opacity=".5"/>`;
const flower=(x,y,c,r=16,n=6)=>`${[...Array(n)].map((_,i)=>{const a=i*2*Math.PI/n;return `<ellipse cx="${f1(x+Math.cos(a)*r)}" cy="${f1(y+Math.sin(a)*r)}" rx="${r*.7}" ry="${r*.45}" transform="rotate(${f1(a*180/Math.PI)} ${f1(x+Math.cos(a)*r)} ${f1(y+Math.sin(a)*r)})" fill="${c}"/>`}).join('')}<circle cx="${x}" cy="${y}" r="${r*.45}" fill="#f2c14e"/>`;
const meadow=on=>`<rect width="300" height="300" fill="url(#pzday)"/><rect y="200" width="300" height="100" fill="url(#pzgreen)"/>`;
const B={
 hive:{lab:T3('بيت النحل في شقّ جبل','A bees’ home in a crack of the mountain','Een bijenhuis in een spleet in de berg'),src:1,ports:[{e:'r',at:110}],art:()=>`<rect width="300" height="300" fill="url(#pzday)"/><path d="M0,300V120L60,60L120,100L180,40L250,90L300,70V300Z" fill="#8a7a6a"/><path d="M0,300V170L80,130L160,170L240,140L300,160V300Z" fill="#6a5a4a"/>
  <path d="M120,150C110,180 116,214 130,230C150,240 170,234 176,214C184,186 170,156 150,148Z" fill="#2a1d14"/>${[0,1,2,3].map(i=>`<path d="M${132+(i%2)*14},${172+i*14}l7,-4l7,4v8l-7,4l-7,-4z" fill="#e09a2a"/>`).join('')}
  ${path('M160,170C200,130 250,110 300,110',1)}${bee(214,124)}${bee(170,190,.7)}`},
 f1:{lab:T3('زهر رمّان أحمر','Red pomegranate blossom','Rode granaatappelbloesem'),ports:[{e:'l',at:110},{e:'r',at:200}],art:on=>`${meadow()}<path d="M150,300V150" stroke="#4f7a3a" stroke-width="6"/>${[[110,150],[190,130],[150,100],[200,190],[100,200]].map(([x,y])=>flower(x,y,'#d8443a')).join('')}
  ${path('M0,110C60,110 120,90 150,110C180,130 220,200 300,200',on)}${on?bee(150,108):''}`},
 f2:{lab:T3('زهر برتقال أبيض','White orange blossom','Witte sinaasappelbloesem'),ports:[{e:'l',at:200},{e:'b',at:150}],art:on=>`${meadow()}<circle cx="150" cy="120" r="80" fill="#3f7040"/>${[[110,90],[180,80],[150,140],[200,140],[100,150]].map(([x,y])=>flower(x,y,'#f8f4ea',13,5)).join('')}${[[130,110],[176,116]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10" fill="#f0a040"/>`).join('')}
  <rect x="142" y="190" width="16" height="70" fill="#6a4a2a"/>${path('M0,200C60,200 110,170 140,150C170,130 150,250 150,300',on)}${on?bee(146,146):''}`},
 f3:{lab:T3('زعتر بزهر بنفسجي','Thyme with violet flowers','Tijm met paarse bloemen'),ports:[{e:'t',at:150},{e:'l',at:90}],art:on=>`${meadow()}${[...Array(14)].map((_,i)=>`<path d="M${30+i*18},300V${210-(i%3)*16}" stroke="#4f7a3a" stroke-width="3"/>${[0,1,2].map(j=>`<circle cx="${30+i*18+(j%2?4:-4)}" cy="${206-(i%3)*16+j*8}" r="5" fill="#9a6ad0"/>`).join('')}`).join('')}
  ${path('M150,0C150,60 160,150 120,180C90,200 40,120 0,90',on)}${on?bee(124,176):''}`},
 comb:{lab:T3('أقراص الشمع في جذع شجرة','Honeycomb in a hollow tree trunk','Honingraat in een holle boomstam'),ports:[{e:'r',at:90},{e:'l',at:190}],art:on=>`<rect width="300" height="300" fill="#3f5a3a"/><rect x="60" y="0" width="180" height="300" fill="#6a4a2a"/><path d="M90,40C80,120 86,230 100,280H200C214,230 220,120 210,40Z" fill="#2a1a10"/>
  ${[...Array(18)].map((_,i)=>{const x=110+(i%4)*24+(Math.floor(i/4)%2)*12,y=70+Math.floor(i/4)*36;const c=on?['#f7d36a','#e09a2a','#c06a1a','#f0b84a'][i%4]:'#8a6a3a';return `<path d="M${x},${y}l12,-7l12,7v14l-12,7l-12,-7z" fill="${c}" stroke="#2a1a10" stroke-width="2"/>`}).join('')}
  ${path('M300,90C250,90 230,140 200,170C170,190 60,190 0,190',on)}${on?bee(230,110)+bee(60,190,.8):''}`},
 cup:{lab:T3('ولد مريض ينتظر','A sick boy waiting','Een zieke jongen die wacht'),ports:[{e:'r',at:190}],art:on=>`<rect width="300" height="300" fill="url(#pzwall)"/><rect y="220" width="300" height="80" fill="#cdb98f"/>
  <rect x="30" y="180" width="160" height="50" rx="10" fill="#efe2c2"/><circle cx="60" cy="176" r="20" fill="#c98f62"/><path d="M80,170C120,150 180,160 190,190" fill="#1d3f86"/>
  ${on?`<path d="M200,170h40v44c0,10 -40,10 -40,0z" fill="url(#pzhoney)"/><path d="M200,170h40" stroke="#fff6dc" stroke-width="3"/><circle cx="220" cy="190" r="60" fill="url(#pzglowS)" opacity=".5"/><path d="M60,186c6,4 12,4 18,0" stroke="#5a2a14" stroke-width="2" fill="none"/>`:`<path d="M200,170h40v44c0,10 -40,10 -40,0z" fill="none" stroke="#8a6a3a" stroke-width="3"/><path d="M58,188c6,-4 12,-4 18,0" stroke="#5a2a14" stroke-width="2" fill="none"/>`}${path('M300,190C270,190 250,184 244,190',on)}`}};
for(const [k,b] of Object.entries(B)){const ps=b.ports.map(p=>({...p,k:'bee'}));
 if(b.src)S['q_b_'+k]={label:b.lab,art:b.art(1),src:['bee'],ports:ps};
 else{S['q_b_'+k]={label:b.lab,art:b.art(0),ports:ps,power:[{k:'bee',to:'q_b_'+k+'On'}]};S['q_b_'+k+'On']={label:b.lab,art:b.art(1),ports:ps}}}

/* =====================================================================
   4 · The moon and the old date stalk (36:39)
   ===================================================================== */
const PH=[{lab:T3('بدر','A full moon','Volle maan'),d:'M150,60A60,60 0 1 1 149.9,60Z'},{lab:T3('نصف القمر','A half moon','Halve maan'),d:'M150,60A60,60 0 0 1 150,180Z'},
 {lab:T3('هلال','A crescent','Een sikkel'),d:'M150,60A60,60 0 0 1 150,180A36,60 0 0 0 150,60Z'},{lab:T3('آخر الشهر: هلال رقيق مقوّس','The end of the month: a thin, curved crescent','Eind van de maand: een dunne, kromme sikkel'),d:'M150,60A60,60 0 0 1 150,180A50,60 0 0 0 150,60Z'}];
const moonSky=(d,glow,stalk)=>`<rect width="300" height="300" fill="url(#pznight)"/>${stars(40,230,2)}<circle cx="150" cy="120" r="90" fill="url(#pzglowS)" opacity="${glow?.6:.25}"/>
 <g transform="rotate(-24 150 120)"><circle cx="150" cy="120" r="60" fill="#0e1838" opacity=".6"/><path d="${d}" fill="${glow?'#ffe3a0':'#f2e6c0'}"/></g>
 ${stalk?`<g transform="rotate(-24 150 120)"><path d="M150,60A60,60 0 0 1 150,180" stroke="#c9a467" stroke-width="5" fill="none" opacity=".85"/>${[0,1,2,3,4,5].map(i=>{const a=-Math.PI/2+i*Math.PI/5.2;return `<line x1="${f1(150+60*Math.cos(a))}" y1="${f1(120+60*Math.sin(a))}" x2="${f1(150+70*Math.cos(a))}" y2="${f1(120+70*Math.sin(a))}" stroke="#c9a467" stroke-width="2.5"/>`}).join('')}</g>`:''}
 <path d="M0,262C80,250 200,270 300,256V300H0Z" fill="#0b1022"/>`;
PH.forEach((p,i)=>{S['q_moon'+i]={label:p.lab,art:moonSky(p.d),tap:[{x:150,y:120,r:80,set:'q_moon'+((i+1)%4)}],...(i===3?{accept:{q_stalk:'q_moonM'}}:{})}});
S.q_moonM={label:T3('عاد كالعرجون القديم','It returned like the old date stalk','Hij keerde terug als de oude dadeltros-steel'),art:moonSky(PH[3].d,1,1)};
const palmTop=`<path d="M150,300C146,240 150,180 156,140" stroke="#8a6a3a" stroke-width="16" fill="none"/>${[[-90,30],[-56,-16],[0,-40],[56,-16],[90,30],[-110,70],[110,70]].map(([dx,dy])=>`<path d="M156,140Q${156+dx/2},${120+dy/2} ${156+dx},${140+dy+34}" stroke="#3f6a3a" stroke-width="12" fill="none" stroke-linecap="round"/>`).join('')}`;
S.q_palm={label:T3('نخلة في الليل','A date palm at night','Een dadelpalm in de nacht'),zoom:[{x:156,y:150,r:60,to:'q_crownF'}],art:`<rect width="300" height="300" fill="url(#pznight)"/>${stars(20,150,4)}${palmTop}<path d="M0,270C80,260 200,276 300,262V300H0Z" fill="#0b1022"/>`};
const crown=(k)=>`<rect width="300" height="300" fill="#1a2440"/>${[[-160,-20],[-60,-160],[100,-150],[170,0]].map(([dx,dy])=>`<path d="M150,150L${150+dx},${150+dy}" stroke="#3f6a3a" stroke-width="26" stroke-linecap="round"/>`).join('')}<circle cx="150" cy="150" r="34" fill="#6a4a2a"/>
 ${k==='f'?`<path d="M150,170C150,220 170,250 200,262" stroke="#c9a467" stroke-width="8" fill="none"/>${[...Array(16)].map((_,i)=>`<circle cx="${f1(160+(i%4)*12+(i>7?10:0))}" cy="${f1(206+Math.floor(i/4)*14)}" r="7" fill="#a0402a"/>`).join('')}`
 :k==='o'?`<g><path d="M150,170C122,196 116,240 136,272" stroke="#d8b46a" stroke-width="9" fill="none" stroke-linecap="round"/>${[0,1,2,3,4].map(i=>`<path d="M${f1(140-i*2)},${f1(190+i*16)}l-14,${i%2?4:-4}" stroke="#d8b46a" stroke-width="3"/>`).join('')}</g>`
 :`<path d="M150,170C122,196 116,240 136,272" stroke="#d8b46a" stroke-width="2" fill="none" stroke-dasharray="3 6" opacity=".5"/>`}`;
S.q_crownF={label:T3('عِذق ممتلئ بالتمر','A stalk full of dates','Een steel vol dadels'),up:'q_palm',tap:[{x:180,y:230,r:60,set:'q_crownO'}],art:crown('f')};
S.q_crownO={label:T3('بعد الحصاد بزمن: عرجون قديم يابس مقوّس','Long after the harvest: an old stalk, dry and curved','Lang na de oogst: een oude steel, droog en krom'),up:'q_palm',peels:[{x:100,y:170,w:80,h:110,make:'q_stalk',left:'q_crownE'}],art:crown('o')};
S.q_crownE={label:T3('رأس النخلة','The crown of the palm','De kruin van de palm'),up:'q_palm',art:crown('e')};
S.q_stalk={label:T3('عرجون قديم','An old date stalk','Een oude dadelsteel'),art:`<rect width="300" height="300" fill="#2a2030"/><path d="M180,40C110,90 100,200 150,270" stroke="#d8b46a" stroke-width="14" fill="none" stroke-linecap="round"/>${[0,1,2,3,4,5].map(i=>`<path d="M${f1(150-i*6+(i>3?(i-3)*14:0))},${f1(80+i*32)}l-22,${i%2?6:-6}" stroke="#d8b46a" stroke-width="5"/>`).join('')}`};
S.q_alm={label:T3('تقويم المنازل: ثمانٍ وعشرون منزلة للقمر','An almanac of the 28 lunar stations','Een almanak met de 28 maanstations'),art:`<rect width="300" height="300" fill="url(#pzpaper)"/><circle cx="150" cy="150" r="110" fill="none" stroke="#8a6a2a" stroke-width="2"/><circle cx="150" cy="150" r="80" fill="none" stroke="#c9b48a" stroke-width="1.5"/>
 ${[...Array(28)].map((_,i)=>{const a=i*2*Math.PI/28-Math.PI/2;return `<circle cx="${f1(150+95*Math.cos(a))}" cy="${f1(150+95*Math.sin(a))}" r="${i===27?7:4}" fill="${i===27?G:'#7a5a1c'}"/>`}).join('')}${AR(150,162,34,'مَنَازِل','#5a3a10','text-anchor="middle"')}`};

/* =====================================================================
   5 · One grain, seven ears (2:261)
   ===================================================================== */
const coin=(x,y,r=22)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#e2ac46" stroke="#8a6a2a" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r*.66}" fill="none" stroke="#fff1c4" stroke-width="1.5" opacity=".7"/>`;
S.q_giver={label:T3('رجل معه صُرّة نقود','A man with a purse of coins','Een man met een geldbuidel'),zoom:[{x:196,y:200,r:40,to:'q_purse'}],
 art:`<rect width="300" height="300" fill="url(#pzwall)"/><path d="${arch(40,70,220,300)}" fill="#e3d1a8"/><circle cx="130" cy="100" r="30" fill="#c98f62"/><path d="M100,92C100,62 160,62 160,92C150,78 110,78 100,92Z" fill="#f4f1ea"/>
 <path d="M70,300C70,170 190,160 196,300Z" fill="#147a72"/><path d="M176,190C176,176 216,176 216,190L210,222H182Z" fill="#8a5a30"/><path d="M180,186h32" stroke="#e2ac46" stroke-width="3"/>`};
const purseArt=c=>`<rect width="300" height="300" fill="#3b2418"/><path d="M60,130C60,90 240,90 240,130L222,260H78Z" fill="#8a5a30"/><path d="M64,128h172" stroke="#e2ac46" stroke-width="6"/>${c?coin(150,190,34):`<circle cx="150" cy="190" r="30" fill="#2a160c" opacity=".5"/>`}`;
S.q_purse={label:T3('في الصرّة قطعة نقد','A coin in the purse','Een munt in de buidel'),up:'q_giver',peels:[{x:100,y:140,w:100,h:100,make:'q_coin',left:'q_purseE'}],art:purseArt(1)};
S.q_purseE={label:T3('صرّة فارغة','An empty purse','Een lege buidel'),up:'q_giver',art:purseArt(0)};
S.q_coin={label:T3('قطعة نقد','A coin','Een munt'),art:`<rect width="300" height="300" fill="#3b2418"/>${coin(150,150,70)}`};
S.q_chest={label:T3('صندوق مقفل كُنزت فيه النقود','A locked chest where coins are hoarded','Een afgesloten kist waarin munten worden opgepot'),art:`<rect width="300" height="300" fill="#2a1a12"/><rect x="50" y="130" width="200" height="120" fill="#5a3420"/><path d="M50,130C50,80 250,80 250,130Z" fill="#6f4228"/>
 ${[80,150,220].map(x=>`<rect x="${x-6}" y="96" width="12" height="154" fill="#8a6a3a"/>`).join('')}<rect x="132" y="150" width="36" height="40" rx="4" fill="#b8892f"/><circle cx="150" cy="166" r="6" fill="#2a160c"/><path d="M147,168h6v12h-6z" fill="#2a160c"/>`};
const handArt=k=>{const soil=k!=='hand';return `<rect width="300" height="300" fill="${soil?'#6a8a4a':'#e7d5ad'}"/>${soil?`<rect width="300" height="300" fill="url(#pzday)" opacity=".5"/><rect y="170" width="300" height="130" fill="#7a5230"/>`:''}
 ${k==='hand'?`<path d="M60,300V200C60,170 90,150 150,150C210,150 240,170 240,200V300Z" fill="#c98f62"/><path d="M80,180C100,200 120,206 150,206M90,214C120,226 180,226 214,210M150,160C150,190 160,230 180,260" stroke="#9a6440" stroke-width="3" fill="none"/>${[70,110,150,190].map((x,i)=>`<path d="M${x+10},152C${x+6},110 ${x+30},100 ${x+30},150" fill="#c98f62" stroke="#9a6440" stroke-width="2"/>`).join('')}`:''}
 ${soil?`<path d="M0,214C80,206 220,224 300,212M0,244C80,236 220,256 300,242M0,276C100,268 200,288 300,274" stroke="#5a3a20" stroke-width="4" fill="none"/><path d="M80,180C100,200 120,206 150,206M90,214C120,226 180,226 214,210" stroke="#5a3a20" stroke-width="3" fill="none" opacity=".5"/>`:''}
 ${k==='seed'?`<ellipse cx="150" cy="224" rx="8" ry="5" fill="#e8c25a" stroke="#8a6a2a"/>`:''}
 ${k==='grown'?[...Array(7)].map((_,i)=>{const a=-Math.PI/2+(i-3)*.2,x2=150+Math.cos(a)*150,y2=226+Math.sin(a)*150;return `<path d="M150,226Q${f1(150+(x2-150)*.4)},${f1(226-60)} ${f1(x2)},${f1(y2+30)}" stroke="#c9a040" stroke-width="3" fill="none"/><ellipse cx="${f1(x2)}" cy="${f1(y2+30)}" rx="9" ry="24" transform="rotate(${f1((a+Math.PI/2)*57)} ${f1(x2)} ${f1(y2+30)})" fill="#e8c25a" stroke="#a07a2a"/>`}).join('')+`<circle cx="150" cy="80" r="120" fill="url(#pzglowS)" opacity=".4"/>`:''}`};
S.q_hand={label:T3('يد محتاج ممدودة','The open hand of someone in need','De open hand van iemand in nood'),art:handArt('hand'),accept:{q_coin:'q_seed'}};
S.q_seed={label:T3('صارت النقود في اليد حبّةً في الأرض','The coin in the hand has become a seed in the earth','De munt in de hand is een zaadje in de aarde geworden'),art:handArt('seed'),ports:[{e:'t',at:150,k:'sun'}],power:[{k:'sun',to:'q_grown'}]};
S.q_grown={label:T3('أنبتت سبع سنابل','It grew seven ears','Het bracht zeven aren voort'),art:handArt('grown'),ports:[{e:'t',at:150,k:'sun'}],zoom:[{x:150,y:110,r:80,to:'q_ear'}]};
S.q_ear={label:T3('في كل سنبلة مئة حبّة','In every ear a hundred grains','In elke aar honderd korrels'),up:'q_grown',art:`<rect width="300" height="300" fill="#f6e7b8"/><circle cx="150" cy="150" r="150" fill="url(#pzglowS)" opacity=".5"/>
 ${[...Array(100)].map((_,i)=>{const x=60+(i%10)*20,y=40+Math.floor(i/10)*22;return `<ellipse cx="${x}" cy="${y}" rx="6" ry="9" fill="#e8c25a" stroke="#a07a2a" stroke-width="1.2"/>`}).join('')}<rect x="90" y="262" width="120" height="30" rx="15" fill="#0b1430cc"/><text x="150" y="283" text-anchor="middle" font-family="'Nur Arabic','Reem Kufi',sans-serif" font-size="18" fill="#ffe3a0">100 × 7 = 700</text>`};
S.q_skySun={label:T3('سماء مشمسة','A sunny sky','Een zonnige hemel'),src:['sun'],ports:[{e:'b',at:150,k:'sun'}],art:`<rect width="300" height="300" fill="url(#pzday)"/><circle cx="150" cy="120" r="90" fill="url(#pzglow)"/><circle cx="150" cy="120" r="30" fill="#ffe08a" stroke="#fff6d0" stroke-width="3"/><path d="M150,150V300" stroke="#fff1c4" stroke-width="3" opacity=".6"/>`};

NurPZ.scenes(S);

const SRC=(ar,en,nl)=>T3('المصدر: '+ar,'Source: '+en,'Bron: '+nl);
NurPZ.add({id:'quran-signs',subject:'quran',start:0,
 title:T3('آيات تعيشها','Verses you live','Verzen die je beleeft'),
 levels:[
 {id:'nur',grid:[2,3],par:6,reveal:'نور',
  title:T3('نور على نور','Light upon light','Licht op licht'),
  cards:[{id:'sunW',scene:'q_sunW',at:0},{id:'sunE',scene:'q_sunE',at:1},{id:'olive',scene:'q_olive',at:2},{id:'lamp',scene:'q_lamp',at:3},{id:'glass',scene:'q_glass',at:4},{id:'niche',scene:'q_niche',at:5}],
  goal:{scene:{niche:'q_nicheLit'}},
  sol:[['move','sunE',0],['move','olive',1],['drop','lamp','glass'],['drop','glass','niche'],['move','niche',4]],
  hint:T3('الآية تصف كل شيء بالترتيب: مشكاة فيها مصباح، والمصباح في زجاجة، يوقد من زيتونة لا شرقية ولا غربية. ضع المصباح في الزجاجة، والزجاجة في المشكاة. ثم ضع الزيتونة حيث تصلها الشمس من الشرق صباحًا ومن الغرب مساءً، والمشكاة تحتها.',
   'The verse describes everything in order: a niche with a lamp in it, the lamp in a glass, lit from an olive tree neither of the east nor of the west. Put the lamp in the glass and the glass in the niche. Then put the olive tree where the sun reaches it from the east in the morning and from the west in the evening, with the niche below it.',
   'Het vers beschrijft alles op volgorde: een nis met een lamp erin, de lamp in een glas, aangestoken met olie van een olijfboom die noch oostelijk noch westelijk is. Zet de lamp in het glas en het glas in de nis. Zet dan de olijfboom waar de zon hem ’s ochtends uit het oosten en ’s avonds uit het westen bereikt, met de nis eronder.'),
  learn:{h:T3('مثل نوره','The parable of His light','De gelijkenis van Zijn licht'),
   ar:'مَثَلُ نُورِهِۦ كَمِشْكَوٰةٍ فِيهَا مِصْبَاحٌ ۖ ٱلْمِصْبَاحُ فِى زُجَاجَةٍ ۖ ٱلزُّجَاجَةُ كَأَنَّهَا كَوْكَبٌ دُرِّىٌّ يُوقَدُ مِن شَجَرَةٍ مُّبَٰرَكَةٍ زَيْتُونَةٍ لَّا شَرْقِيَّةٍ وَلَا غَرْبِيَّةٍ يَكَادُ زَيْتُهَا يُضِىٓءُ وَلَوْ لَمْ تَمْسَسْهُ نَارٌ ۚ نُّورٌ عَلَىٰ نُورٍ',key:'نُّورٌ عَلَىٰ نُورٍ',
   tr:T3('','“The example of His light is like a niche within which is a lamp; the lamp is within glass, the glass as if it were a brilliant star, lit from a blessed olive tree, neither of the east nor of the west, whose oil would almost glow even if untouched by fire. Light upon light.” (Qur’an 24:35)','“De gelijkenis van Zijn licht is als een nis waarin een lamp is; de lamp is in een glas, het glas is als een stralende ster, aangestoken met olie van een gezegende olijfboom, noch oostelijk noch westelijk, waarvan de olie bijna licht geeft, ook al raakt geen vuur haar aan. Licht op licht.” (Koran 24:35)'),
   p:T3('كل ما فعلتَه موجود في الآية: وضعتَ المصباح في الزجاجة، والزجاجة في المشكاة، ثم وضعتَ الزيتونة بين الشرق والغرب. قال سعيد بن جبير في «لا شرقية ولا غربية»: تصيبها الشمس إذا طلعت من الشرق وإذا غربت من الغرب، فلا تُنسب إلى أحدهما. لذلك صفا زيتها حتى كاد يضيء وحده، فلمّا وصل إلى المصباح صار نورًا على نور. وهذا مثلٌ ضربه الله لنوره.',
    'Everything you did is in the verse. You put the lamp in the glass and the glass in the niche, then you placed the olive tree between east and west. On “neither of the east nor of the west”, Saʿīd ibn Jubayr said: the sun reaches it when it rises in the east and when it sets in the west, so it is counted as neither. That is why its oil is so pure it almost glows by itself, and when it reached the lamp it became light upon light. Allah gives this as a parable of His light.',
    'Alles wat je deed staat in het vers. Je zette de lamp in het glas en het glas in de nis, en je plaatste de olijfboom tussen oost en west. Over “noch oostelijk noch westelijk” zei Saʿīd ibn Jubayr: de zon bereikt hem als ze opkomt in het oosten en als ze ondergaat in het westen, dus hij hoort bij geen van beide. Daarom is zijn olie zo zuiver dat ze bijna vanzelf licht geeft, en toen ze de lamp bereikte werd het licht op licht. Allah geeft dit als gelijkenis van Zijn licht.'),
   src:SRC('القرآن 24:35؛ تفسير ابن كثير للآية','Qur’an 24:35; Tafsir Ibn Kathir on this verse','Koran 24:35; Tafsir Ibn Kathir bij dit vers')}},
 {id:'ma',grid:[2,4],par:5,reveal:'ماء',
  title:T3('من الماء كل شيء حيّ','Every living thing from water','Al het levende uit water'),
  cards:[{id:'cloud',scene:'q_w_cloud',at:0},{id:'palm',scene:'q_w_palm',at:1},{id:'spring',scene:'q_w_spring',at:2},{id:'mirage',scene:'q_w_mirage',at:3},{id:'village',scene:'q_w_village',at:4},{id:'flock',scene:'q_w_flock',at:5},{id:'field',scene:'q_w_field',at:6}],
  goal:{powered:['village','flock','palm','field','spring']},
  sol:[['move','palm',4],['move','spring',5],['move','palm',5],['move','field',5]],
  hint:T3('اتبع الماء من السحابة: ينزل إلى النبع، ثم يجري في الحقل، ثم إلى النخلة، ثم إلى الغنم، ثم إلى القرية. انظر إلى حافة كل لوحة لترى من أين يدخل الماء ومن أين يخرج. وانتبه: ليس كل ما يلمع ماءً.',
   'Follow the water from the cloud: down to the spring, through the field, to the palm, to the sheep, and on to the village. Look at the edges of each panel to see where water comes in and where it goes out. And careful: not everything that shines is water.',
   'Volg het water vanuit de wolk: naar de bron, door het veld, naar de palm, naar de schapen en verder naar het dorp. Kijk naar de randen van elk paneel om te zien waar het water in- en uitgaat. En let op: niet alles wat glanst is water.'),
  learn:{h:T3('الماء أصل الحياة','Water, the source of life','Water, de bron van leven'),ar:'وَجَعَلْنَا مِنَ ٱلْمَآءِ كُلَّ شَىْءٍ حَىٍّ ۖ أَفَلَا يُؤْمِنُونَ',key:'وَجَعَلْنَا مِنَ ٱلْمَآءِ كُلَّ شَىْءٍ حَىٍّ',
   tr:T3('','“And We made from water every living thing. Then will they not believe?” (Qur’an 21:30)','“En Wij maakten uit water al het levende. Geloven zij dan niet?” (Koran 21:30)'),
   p:T3('حيثما وصل الماء الذي أجريتَه دبّت الحياة: اخضرّ الحقل، وأثمرت النخلة، وشربت الغنم، وامتلأت بئر القرية. وما لم يصله الماء بقي يابسًا. أمّا السراب فكان يلمع كالماء، لكنه لم يحمل قطرة. وقد شبّه القرآن في سورة النور (24:39) أعمال الكافرين بسراب يحسبه الظمآن ماءً.',
    'Wherever the water you led arrived, life came: the field turned green, the palm bore dates, the sheep drank and the village well filled. What the water did not reach stayed dry. The mirage shone like water but carried not a drop. In Sūrat an-Nūr (24:39) the Qur’an compares the deeds of those who disbelieve to a mirage that a thirsty person thinks is water.',
    'Overal waar het water dat jij leidde aankwam, kwam leven: het veld werd groen, de palm droeg dadels, de schapen dronken en de put van het dorp liep vol. Wat het water niet bereikte, bleef droog. De luchtspiegeling glansde als water, maar droeg geen druppel. In soera an-Nūr (24:39) vergelijkt de Koran de daden van wie niet gelooft met een luchtspiegeling die een dorstige voor water houdt.'),
   src:SRC('القرآن 21:30 و24:39','Qur’an 21:30 and 24:39','Koran 21:30 en 24:39')}},
 {id:'nahl',grid:[2,3],par:5,reveal:'نحل',
  title:T3('وأوحى ربّك إلى النحل','And your Lord inspired the bee','En je Heer gaf de bij in'),
  cards:[{id:'f3',scene:'q_b_f3',at:0},{id:'comb',scene:'q_b_comb',at:1},{id:'hive',scene:'q_b_hive',at:2},{id:'f1',scene:'q_b_f1',at:3},{id:'cup',scene:'q_b_cup',at:4},{id:'f2',scene:'q_b_f2',at:5}],
  goal:{powered:['f1','f2','f3','comb','cup']},
  sol:[['move','hive',0],['move','f1',1],['move','f2',2],['move','comb',4]],
  hint:T3('النحلة تخرج من بيتها في الجبل، وتأكل من كل الثمرات: الرمّان والبرتقال والزعتر، ثم تعود إلى الأقراص، ثم يصل العسل إلى الولد المريض. اتبع طريق النحلة على حواف اللوحات.',
   'The bee leaves its home in the mountain and eats from every kind of fruit: pomegranate, orange and thyme. Then it returns to the comb, and the honey reaches the sick boy. Follow the bee’s path along the edges of the panels.',
   'De bij verlaat haar huis in de berg en eet van elke soort vrucht: granaatappel, sinaasappel en tijm. Dan keert ze terug naar de raat, en de honing bereikt de zieke jongen. Volg het pad van de bij langs de randen van de panelen.'),
  learn:{h:T3('شراب مختلف ألوانه','A drink of varying colours','Een drank van verschillende kleuren'),
   ar:'ثُمَّ كُلِى مِن كُلِّ ٱلثَّمَرَٰتِ فَٱسْلُكِى سُبُلَ رَبِّكِ ذُلُلًا ۚ يَخْرُجُ مِنۢ بُطُونِهَا شَرَابٌ مُّخْتَلِفٌ أَلْوَٰنُهُۥ فِيهِ شِفَآءٌ لِّلنَّاسِ',key:'شَرَابٌ مُّخْتَلِفٌ أَلْوَٰنُهُۥ فِيهِ شِفَآءٌ لِّلنَّاسِ',
   tr:T3('','“Then eat from all the fruits and follow the ways of your Lord made easy. From their bellies comes a drink of varying colours, in which there is healing for people.” (Qur’an 16:69)','“Eet dan van alle vruchten en volg de wegen van je Heer, die gemakkelijk zijn gemaakt. Uit hun buiken komt een drank van verschillende kleuren, waarin genezing is voor de mensen.” (Koran 16:69)'),
   p:T3('رسمتَ طريق النحلة كما في الآيتين: بيتها في الجبل، ثم الأكل من كل الثمرات، ثم السير في سبل ربّها. ولأنّها أكلت من أزهار مختلفة، جاء العسل في الأقراص بألوان مختلفة، ثم وصل إلى الولد المريض: فيه شفاء للناس.',
    'You drew the bee’s path just as the two verses describe: its home in the mountain, then eating from every kind of fruit, then following the ways of its Lord. Because it fed on different flowers, the honey in the comb came in different colours, and then it reached the sick boy: in it there is healing for people.',
    'Je tekende het pad van de bij precies zoals de twee verzen beschrijven: haar huis in de berg, dan eten van elke vrucht, dan de wegen van haar Heer volgen. Omdat ze van verschillende bloemen at, kreeg de honing in de raat verschillende kleuren, en toen bereikte hij de zieke jongen: daarin is genezing voor de mensen.'),
   src:SRC('القرآن 16:68 و16:69','Qur’an 16:68–69','Koran 16:68–69')}},
 {id:'qamar',grid:[2,2],par:7,reveal:'قمر',
  title:T3('كالعرجون القديم','Like the old date stalk','Als de oude dadelsteel'),
  cards:[{id:'alm',scene:'q_alm',at:0},{id:'sky',scene:'q_moon0',at:1},{id:'palm',scene:'q_palm',at:2}],
  goal:{scene:{sky:'q_moonM'}},keep:['sky','palm'],onSolve:{palm:'q_palm'},
  sol:[['zoom','palm'],['tap','palm'],['tap','sky'],['tap','sky'],['tap','sky'],['peel','palm','q_stalk','sky']],
  hint:T3('اقترب من رأس النخلة. العِذق الممتلئ بالتمر ليس هو المقصود: دَع الزمن يمرّ حتى يصير عرجونًا قديمًا يابسًا مقوّسًا. ثم انقر على القمر حتى يصير في آخر الشهر هلالًا رقيقًا، وضع العرجون عليه.',
   'Look closer at the top of the palm. The stalk full of dates is not what is meant: let time pass until it becomes an old stalk, dry and curved. Then tap the moon until it reaches the end of the month as a thin crescent, and lay the stalk on it.',
   'Kijk beter naar de kruin van de palm. De steel vol dadels is niet bedoeld: laat de tijd verstrijken tot hij een oude steel is, droog en krom. Tik dan op de maan tot ze aan het eind van de maand een dunne sikkel is, en leg de steel erop.'),
  learn:{h:T3('منازل القمر','The stations of the moon','De stations van de maan'),ar:'وَٱلْقَمَرَ قَدَّرْنَٰهُ مَنَازِلَ حَتَّىٰ عَادَ كَٱلْعُرْجُونِ ٱلْقَدِيمِ',key:'حَتَّىٰ عَادَ كَٱلْعُرْجُونِ ٱلْقَدِيمِ',
   tr:T3('','“And the moon, We have determined for it stations until it returns like the old date stalk.” (Qur’an 36:39)','“En voor de maan hebben Wij stations bepaald, tot zij terugkeert als de oude dadelsteel.” (Koran 36:39)'),
   p:T3('سِرتَ بالقمر في منازله من البدر إلى آخر الشهر، ثم وضعتَ عليه العرجون فانطبق عليه. قال ابن عباس: العرجون هو أصل العِذق الذي يحمل التمر في النخلة. فإذا قدُم يبس وتقوّس، فصار يشبه الهلال الرقيق في آخر الشهر، وهذا معنى الآية.',
    'You moved the moon through its stations from full moon to the end of the month, then laid the stalk on it, and it fitted exactly. Ibn ʿAbbās said the ʿurjūn is the stem of the bunch that carries the dates on the palm. When it grows old, it dries and curves until it looks like the thin crescent at the end of the month. That is the meaning of the verse.',
    'Je liet de maan door haar stations gaan, van volle maan tot het eind van de maand, en legde de steel erop: hij paste precies. Ibn ʿAbbās zei dat de ʿurjūn de steel van de tros is die de dadels aan de palm draagt. Als hij oud wordt, droogt hij en kromt hij tot hij lijkt op de dunne sikkel aan het eind van de maand. Dat is de betekenis van het vers.'),
   src:SRC('القرآن 36:39؛ تفسير ابن كثير للآية','Qur’an 36:39; Tafsir Ibn Kathir on this verse','Koran 36:39; Tafsir Ibn Kathir bij dit vers')}},
 {id:'habba',grid:[2,3],par:5,reveal:'حبّة',
  title:T3('حبّة أنبتت سبع سنابل','A grain that grew seven ears','Een korrel die zeven aren voortbracht'),
  cards:[{id:'giver',scene:'q_giver',at:0},{id:'sky',scene:'q_skySun',at:1},{id:'chest',scene:'q_chest',at:2},{id:'hand',scene:'q_hand',at:3}],
  goal:{scene:{hand:'q_ear'}},keep:['giver','sky','hand'],onSolve:{giver:'q_giver'},
  sol:[['zoom','giver'],['peel','giver','q_coin','hand'],['move','hand',4],['zoom','hand']],
  hint:T3('افتح صرّة الرجل وخذ قطعة النقد، وضعها في يد المحتاج. انظر ماذا تصير. ثم ضعها تحت الشمس، واقترب من السنابل وعُدّ.',
   'Open the man’s purse, take the coin and put it in the open hand. Watch what it becomes. Then put it under the sun, look closer at the ears of grain, and count.',
   'Open de buidel van de man, neem de munt en leg die in de open hand. Kijk wat ze wordt. Zet het dan onder de zon, kijk beter naar de aren en tel.'),
  learn:{h:T3('الصدقة تنمو','Charity grows','Liefdadigheid groeit'),
   ar:'مَّثَلُ ٱلَّذِينَ يُنفِقُونَ أَمْوَٰلَهُمْ فِى سَبِيلِ ٱللَّهِ كَمَثَلِ حَبَّةٍ أَنۢبَتَتْ سَبْعَ سَنَابِلَ فِى كُلِّ سُنۢبُلَةٍ مِّا۟ئَةُ حَبَّةٍ',key:'سَبْعَ سَنَابِلَ فِى كُلِّ سُنۢبُلَةٍ مِّا۟ئَةُ حَبَّةٍ',
   tr:T3('','“The example of those who spend their wealth in the way of Allah is like a grain that grows seven ears; in every ear there are a hundred grains.” (Qur’an 2:261)','“De gelijkenis van wie hun bezit besteden op de weg van Allah is als een korrel die zeven aren voortbrengt; in elke aar zijn honderd korrels.” (Koran 2:261)'),
   p:T3('النقود التي وضعتَها في يد المحتاج صارت حبّة في الأرض، والحبّة أنبتت سبع سنابل، وفي السنبلة الواحدة مئة حبّة: سبعمئة من حبّة واحدة. أمّا النقود المقفل عليها في الصندوق فلم تنبت شيئًا، ولهذا غابت عن المشهد. وتكمل الآية: «وَٱللَّهُ يُضَٰعِفُ لِمَن يَشَآءُ».',
    'The coin you put in the open hand became a seed in the earth, the seed grew seven ears, and a single ear holds a hundred grains: seven hundred from one. The coins locked in the chest grew nothing, which is why they left the picture. The verse goes on: “And Allah multiplies for whom He wills.”',
    'De munt die je in de open hand legde werd een zaadje in de aarde, het zaadje bracht zeven aren voort, en één aar draagt honderd korrels: zevenhonderd uit één. De munten die in de kist opgesloten zaten brachten niets voort, en daarom verdwenen ze uit het beeld. Het vers gaat verder: “En Allah vermenigvuldigt voor wie Hij wil.”'),
   src:SRC('القرآن 2:261','Qur’an 2:261','Koran 2:261')}}
 ]});
})();
