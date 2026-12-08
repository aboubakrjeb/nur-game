/* Nūr puzzle content: Hadith (pz-hadith.js)
   Five levels, each built on one authentic hadith. The player does what the hadith describes,
   so its words at the end name what they have just done. References follow sunnah.com numbering.
   Uses NurPZ.kit from pz-chapters.js. */
(function(){
'use strict';
if(!window.NurPZ||!NurPZ.kit)return;
const {G,TE,TL,INK,star8,arch,T3,AR}=NurPZ.kit;
const S={};
const f1=n=>n.toFixed(1);
const stars=(n,h=200,seed=1)=>{let o='';for(let i=0;i<n;i++){const x=(i*137.5*seed+31)%300,y=(i*71.3+17)%h;o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${(i%3)*.45+.5}" fill="#f6e7b8" opacity="${(.25+(i%5)*.13).toFixed(2)}"/>`}return o};
const person=(x,y,s,robe,cap='#f4f1ea',skin='#c98f62',mood='')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24,0L-20,-40C-18,-50 -10,-54 0,-54C10,-54 18,-50 20,-40L24,0Z" fill="${robe}"/><path d="M-20,-40C-26,-28 -26,-16 -22,-8M20,-40C26,-28 26,-16 22,-8" stroke="${robe}" stroke-width="9" stroke-linecap="round" fill="none" opacity=".85"/><circle cx="-22" cy="-7" r="4.5" fill="${skin}"/><circle cx="22" cy="-7" r="4.5" fill="${skin}"/><path d="M0,-50V-6" stroke="#000" stroke-opacity=".12" stroke-width="2"/><rect x="-4" y="-60" width="8" height="8" fill="${skin}"/><circle cx="0" cy="-70" r="13" fill="${skin}"/><path d="M-14,-72C-14,-90 14,-90 14,-72C9,-79 -9,-79 -14,-72Z" fill="${cap}"/>${mood==='angry'?`<path d="M-9,-76l6,3M9,-76l-6,3M-5,-63h10" stroke="#2a1d14" stroke-width="2" fill="none"/>`:mood==='shout'?`<ellipse cx="0" cy="-63" rx="4" ry="3.5" fill="#2a1d14"/><path d="M-9,-77l6,3M9,-77l-6,3" stroke="#2a1d14" stroke-width="2"/>`:`<path d="M-4,-64c2,2 6,2 8,0" stroke="#2a1d14" stroke-width="1.6" fill="none"/>`}<circle cx="-4.5" cy="-69" r="1.4" fill="#2a1d14"/><circle cx="4.5" cy="-69" r="1.4" fill="#2a1d14"/></g>`;
const road=(d,on,w=26)=>`<path d="${d}" stroke="#a88a5a" stroke-width="${w+8}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${on?'#f0dcae':'#d8bf8a'}" stroke-width="${w}" fill="none" stroke-linecap="round"/>${on?`<path d="${d}" stroke="#fff6dc" stroke-width="2" fill="none" stroke-dasharray="4 10"/>`:''}`;
const desert=(night)=>`<rect width="300" height="300" fill="${night?'url(#pznight)':'url(#pzday)'}"/>${night?stars(30,160):''}<path d="M0,170C60,150 140,160 200,150C240,144 280,156 300,150V300H0Z" fill="${night?'#3a3048':'url(#pzsand)'}"/>`;

/* =====================================================================
   1 · Actions are by intentions (Bukhari 1, Muslim 1907)
   ===================================================================== */
const KINDS=['road','roadD','roadR','roadA'];
S.h_makkah={label:T3('مكة: بداية الهجرة','Makkah: where the hijra begins','Mekka: waar de hidjra begint'),src:['road'],ports:[{e:'r',at:220,k:'road'}],
 art:`${desert(0)}<path d="M20,170V120L60,96L100,120V170Z" fill="#c9b07a"/><rect x="120" y="108" width="54" height="62" fill="#1a1a1a"/><path d="M120,124H174" stroke="#c9a14a" stroke-width="6"/>${[0,1,2,3].map(i=>`<path d="M${200+i*24},170V${140-i%2*10}h16V170Z" fill="#b39660"/>`).join('')}
 ${road('M150,300C150,250 200,220 300,220',1)}${AR(150,60,30,'مكة','#2b3d78','text-anchor="middle"')}`};
const INT={D:{lab:T3('نيّته: مال يصيبه','His intention: wealth to gain','Zijn intentie: rijkdom verwerven'),ic:`<circle cx="150" cy="120" r="34" fill="#e2ac46" stroke="#8a6a2a" stroke-width="4"/><circle cx="150" cy="120" r="22" fill="none" stroke="#fff1c4" stroke-width="2"/>`},
 R:{lab:T3('نيّته: امرأة يتزوّجها','His intention: a woman to marry','Zijn intentie: een vrouw om mee te trouwen'),ic:`<circle cx="150" cy="128" r="28" fill="none" stroke="#e2ac46" stroke-width="8"/><polygon points="${star8(150,94,12)}" fill="#cfe6f2"/>`},
 A:{lab:T3('نيّته: الله ورسوله','His intention: Allah and His Messenger','Zijn intentie: Allah en Zijn Boodschapper'),ic:`<circle cx="150" cy="120" r="60" fill="url(#pzglow)"/>`+AR(150,140,52,'لله','#5a2a0a','text-anchor="middle"')}};
const travArt=(k,go)=>`${desert(0)}${road('M0,220H300',go)}${person(150,214,1.3,'#147a72')}<path d="M180,140L196,214" stroke="#8a6a3a" stroke-width="5"/>
 <path d="M156,170c-5,-7 -15,-3 -10,5l10,10l10,-10c5,-8 -5,-12 -10,-5z" fill="#d8443a"/><circle cx="156" cy="176" r="20" fill="none" stroke="#fff1c4" stroke-width="1.5" stroke-dasharray="3 4" opacity=".7"/>`;
for(const k of ['D','R','A']){const nx={D:'R',R:'A',A:'D'}[k];
 S['h_trav'+k]={label:T3('مهاجر يمشي في الطريق: الطريق نفسه، فما نيّته؟','A traveller making hijra: the road is the same, but what is his intention?','Een reiziger op hidjra: de weg is dezelfde, maar wat is zijn intentie?'),art:travArt(k,0),zoom:[{x:156,y:176,r:28,to:'h_heart'+k}],ports:[{e:'l',at:220,k:'road'}],power:[{k:'road',to:'h_trav'+k+'Go'}]};
 S['h_trav'+k+'Go']={label:T3('المهاجر في طريقه','The traveller on his way','De reiziger onderweg'),art:travArt(k,1),zoom:[{x:156,y:176,r:28,to:'h_heart'+k}],ports:[{e:'l',at:220,k:'road'},{e:'r',at:220,k:'road'+k}],src:['road'+k]};
 S['h_heart'+k]={label:INT[k].lab,up:'h_trav'+k,tap:[{x:150,y:120,r:80,set:'h_heart'+nx}],art:`<rect width="300" height="300" fill="#4e1418"/><path d="M150,250C60,190 30,130 60,90C90,50 140,64 150,100C160,64 210,50 240,90C270,130 240,190 150,250Z" fill="#8a2a2e" stroke="#e2ac46" stroke-width="3"/>${INT[k].ic}`}}
S.h_bend={label:T3('طريق في الصحراء','A road through the desert','Een weg door de woestijn'),ports:KINDS.flatMap(k=>[{e:'l',at:220,k,hide:k!=='road'},{e:'t',at:150,k,hide:k!=='road'}]),
 art:(c,x)=>`${desert(0)}${road('M0,220C100,220 150,200 150,140V0',x.on)}${[[60,150],[240,200],[220,120]].map(([a,b])=>`<path d="M${a},${b}c-4,-20 4,-30 4,-30c0,0 8,10 4,30z" fill="#6a8a4a"/>`).join('')}`};
const madArt=k=>`<rect width="300" height="300" fill="${k==='A'?'#f6e0a0':'url(#pzday)'}"/>${k==='A'?`<circle cx="150" cy="100" r="150" fill="url(#pzglow)"/>`:''}<path d="M0,190H300V300H0Z" fill="url(#pzsand)"/>
 ${[[20,120,60],[200,130,70]].map(([x,y,w])=>`<rect x="${x}" y="${y}" width="${w}" height="${190-y}" fill="#e7d5ad" stroke="#b39660"/>`).join('')}<path d="M100,190V130C100,100 200,100 200,130V190Z" fill="#f4f1ea"/><path d="M118,132C118,96 182,96 182,132Z" fill="${k==='A'?'#147a72':'#3f8a6a'}"/>
 <rect x="226" y="60" width="16" height="70" fill="#e7d5ad"/>${road('M150,300V200',!!k)}${AR(150,60,30,'المدينة','#2b3d78','text-anchor="middle"')}
 ${k&&k!=='A'?`<g opacity=".95"><rect x="40" y="226" width="220" height="56" rx="12" fill="#0b1430cc"/><g transform="translate(78 254) scale(.5) translate(-150 -120)">${INT[k].ic}</g>${AR(176,264,20,'هجرته إلى ما هاجر إليه','#ffe3a0','text-anchor="middle"')}</g>`:''}`;
S.h_madina={label:T3('المدينة تنتظر المهاجر','Madinah awaits the traveller','Medina wacht op de reiziger'),art:madArt(''),ports:KINDS.slice(1).map(k=>({e:'b',at:150,k,hide:k!=='roadA'})),sink:1,power:[{k:'roadA',to:'h_madinaA'},{k:'roadD',to:'h_madinaD'},{k:'roadR',to:'h_madinaR'}]};
for(const k of ['A','D','R'])S['h_madina'+k]={label:k==='A'?T3('هجرته إلى الله ورسوله','His hijra is to Allah and His Messenger','Zijn hidjra is naar Allah en Zijn Boodschapper'):T3('وصل، لكنّ هجرته إلى ما هاجر إليه','He arrived, but his hijra is for what he migrated for','Hij kwam aan, maar zijn hidjra is voor datgene waarvoor hij vertrok'),art:madArt(k),ports:KINDS.slice(1).map(x=>({e:'b',at:150,k:x,hide:1})),sink:1};

/* =====================================================================
   2 · The thorny branch (Bukhari 652, Muslim 1914)
   ===================================================================== */
S.h_home={label:T3('بيت يخرج منه شيخ كفيف وطفل إلى المسجد','A blind old man and a child leave home for the mosque','Een blinde oude man en een kind gaan van huis naar de moskee'),src:['walk'],ports:[{e:'r',at:230,k:'walk'}],
 art:`${desert(1)}<rect x="20" y="96" width="140" height="150" fill="#3a3048" stroke="#5a4a68"/><path d="${arch(70,180,40,246)}" fill="#f0bf55" opacity=".8"/>${road('M150,246C200,240 240,230 300,230',1)}
 ${person(196,232,1,'#5a4a68','#f4f1ea')}<path d="M214,170L224,232" stroke="#c9a467" stroke-width="4"/>${person(240,236,.75,'#147a72','#e2ac46')}`};
const roadArt=k=>`${desert(1)}${k!=='dark'?`<circle cx="150" cy="0" r="200" fill="url(#pzglowS)" opacity=".5"/>`:''}${road('M0,230H300',k==='clear')}
 ${k==='seen'?`<g><path d="M60,232C110,210 180,240 250,222" stroke="#4a3020" stroke-width="7" fill="none"/>${[...Array(12)].map((_,i)=>`<path d="M${70+i*15},${226+(i%3)*4}l${i%2?6:-6},-12" stroke="#4a3020" stroke-width="3"/>`).join('')}</g>`:''}
 ${k==='dark'?`<rect width="300" height="300" fill="#050a20" opacity=".55"/>`:''}`;
S.h_roadDark={label:T3('طريق مظلم','A dark road','Een donkere weg'),art:roadArt('dark'),ports:[{e:'l',at:230,k:'walk'},{e:'t',at:150,k:'lamp',hide:1}],sink:1,power:[{k:'lamp',to:'h_roadSeen'}]};
S.h_roadSeen={label:T3('غصن شوك على الطريق','A thorny branch lying across the road','Een doornige tak dwars over de weg'),art:roadArt('seen'),ports:[{e:'l',at:230,k:'walk'},{e:'t',at:150,k:'lamp',hide:1}],sink:1,peels:[{x:50,y:190,w:210,h:70,make:'h_branch',left:'h_roadClear'}]};
S.h_roadClear={label:T3('طريق خالٍ من الأذى','A road clear of harm','Een weg zonder hindernis'),art:roadArt('clear'),ports:[{e:'l',at:230,k:'walk'},{e:'r',at:230,k:'walk'},{e:'t',at:150,k:'lamp',hide:1}]};
S.h_branch={label:T3('الغصن بعيدًا عن الطريق','The branch, away from the road','De tak, weg van de weg'),art:`<rect width="300" height="300" fill="#2a2030"/><path d="M40,180C110,150 190,190 260,160" stroke="#4a3020" stroke-width="10" fill="none"/>${[...Array(12)].map((_,i)=>`<path d="M${52+i*17},${168+(i%3)*5}l${i%2?8:-8},-16" stroke="#4a3020" stroke-width="4"/>`).join('')}`};
S.h_lantern={label:T3('فانوس','A lantern','Een lantaarn'),src:['lamp'],ports:[{e:'b',at:150,k:'lamp'}],
 art:`<rect width="300" height="300" fill="url(#pznight)"/><circle cx="150" cy="150" r="150" fill="url(#pzglow)" opacity=".7"/><line x1="150" y1="0" x2="150" y2="70" stroke="#6b5a3a" stroke-width="3"/><path d="M128,70h44l14,24h-72z" fill="#e2ac46"/>
 <path d="M108,94h84l12,30-12,96h-84l-12,-96z" fill="#f6d98a" stroke="#e2ac46" stroke-width="4"/>${[0,1].map(i=>`<polygon points="${star8(150,140+i*44,14)}" fill="#e2ac46" opacity=".6"/>`).join('')}<path d="M108,220h84l-22,24h-40z" fill="#e2ac46"/><path d="M150,244V300" stroke="#ffd98a" stroke-width="3" opacity=".7"/>`};
S.h_bend2={label:T3('منعطف نحو المسجد','A turn towards the mosque','Een bocht naar de moskee'),ports:[{e:'l',at:230,k:'walk'},{e:'t',at:150,k:'walk'}],art:(c,x)=>`${desert(1)}${road('M0,230C100,230 150,210 150,150V0',x.on)}`};
const mosqueArt=on=>`<rect width="300" height="300" fill="url(#pznight)"/>${stars(20,120)}${on?`<circle cx="150" cy="150" r="150" fill="url(#pzglow)" opacity=".6"/>`:''}<path d="M40,250V140H260V250Z" fill="#3a3048"/><path d="M90,140C90,80 210,80 210,140Z" fill="#147a72"/><rect x="236" y="50" width="18" height="90" fill="#3a3048"/>
 <path d="${arch(130,186,40,250)}" fill="${on?'#f6d98a':'#1a1530'}"/>${road('M150,300V250',on)}${on?person(120,246,.6,'#5a4a68')+person(176,248,.45,'#147a72','#e2ac46'):''}`;
S.h_mosque={label:T3('المسجد','The mosque','De moskee'),art:mosqueArt(0),ports:[{e:'b',at:150,k:'walk'}],power:[{k:'walk',to:'h_mosqueIn'}]};
S.h_mosqueIn={label:T3('وصلا إلى المسجد بسلام','They reached the mosque safely','Ze kwamen veilig aan bij de moskee'),art:mosqueArt(1),ports:[{e:'b',at:150,k:'walk'}]};

/* =====================================================================
   3 · Water for a thirsty dog (Bukhari 2363, Muslim 2244)
   ===================================================================== */
const manArt=shoe=>`${desert(0)}<ellipse cx="150" cy="262" rx="90" ry="10" fill="#a88a5a" opacity=".5"/>${person(150,246,1.4,'#8a5a30')}
 <path d="M118,246v12M182,246v12" stroke="#c98f62" stroke-width="10"/>${shoe?`<path d="M104,256h30l6,12h-40z" fill="#5a3420"/><path d="M166,256h30l6,12h-40z" fill="#5a3420"/><path d="M110,232h24v26h-24zM166,232h24v26h-24z" fill="#5a3420"/>`:`<path d="M108,262h28M164,262h28" stroke="#c98f62" stroke-width="8" stroke-linecap="round"/>`}`;
S.h_man={label:T3('رجل عطشان شرب من البئر، وفي رجليه خفّان من جلد','A thirsty man who drank from the well, wearing leather socks','Een dorstige man die uit de put dronk, met leren sokken aan'),art:manArt(1),peels:[{x:96,y:220,w:110,h:56,make:'h_khuff',left:'h_manB'}]};
S.h_manB={label:T3('نزع خفّه','He took off his leather sock','Hij trok zijn leren sok uit'),art:manArt(0)};
S.h_khuff={label:T3('خفّ من جلد','A leather sock','Een leren sok'),art:`<rect width="300" height="300" fill="#3b2418"/><path d="M110,60h70v150l50,20v30h-130z" fill="#5a3420" stroke="#8a5a30" stroke-width="4"/>`};
S.h_well={label:T3('بئر عميقة','A deep well','Een diepe put'),zoom:[{x:150,y:180,r:60,to:'h_wellIn'}],art:`${desert(0)}<ellipse cx="150" cy="180" rx="90" ry="26" fill="#6a5a4a"/><ellipse cx="150" cy="176" rx="74" ry="18" fill="#1a1210"/><path d="M60,180V240C60,262 240,262 240,240V180" fill="#8a7a6a"/>${[0,1,2].map(i=>`<path d="M${70+i*60},200v40" stroke="#6a5a4a" stroke-width="2"/>`).join('')}`};
const wellIn=k=>`<rect width="300" height="300" fill="#2a2018"/>${[...Array(8)].map((_,i)=>`<rect x="${(i%2)*30-20}" y="${i*38}" width="340" height="36" fill="none" stroke="#3a2e22" stroke-width="2"/>`).join('')}<ellipse cx="150" cy="40" rx="140" ry="30" fill="url(#pzday)" opacity=".8"/>
 <rect y="240" width="300" height="60" fill="url(#pzwater)"/><path d="M0,244C60,236 120,252 180,242C230,236 270,248 300,242" stroke="#e6f6ff" stroke-width="2" fill="none"/>
 ${k==='full'?`<path d="M120,150h56v70l36,14v20h-92z" fill="#5a3420" stroke="#8a5a30" stroke-width="3"/><ellipse cx="148" cy="152" rx="28" ry="6" fill="#7cc8e8"/>`:''}`;
S.h_wellIn={label:T3('الماء في قاع البئر','The water at the bottom of the well','Het water op de bodem van de put'),up:'h_well',art:wellIn(''),accept:{h_khuff:'h_wellFull'}};
S.h_wellFull={label:T3('ملأ خفّه ماءً','He filled his sock with water','Hij vulde zijn sok met water'),up:'h_well',art:wellIn('full'),peels:[{x:100,y:130,w:120,h:130,make:'h_khuffW',left:'h_wellIn2'}]};
S.h_wellIn2={label:T3('الماء في قاع البئر','The water at the bottom of the well','Het water op de bodem van de put'),up:'h_well',art:wellIn('')};
S.h_khuffW={label:T3('خفّ مملوء ماءً','A leather sock full of water','Een leren sok vol water'),art:`<rect width="300" height="300" fill="#3b2418"/><path d="M110,60h70v150l50,20v30h-130z" fill="#5a3420" stroke="#8a5a30" stroke-width="4"/><ellipse cx="145" cy="62" rx="35" ry="8" fill="#7cc8e8"/>`};
const dogArt=d=>`${desert(0)}<ellipse cx="150" cy="250" rx="110" ry="12" fill="#a88a5a" opacity=".5"/>
 <path d="M80,230C80,190 110,176 160,180C190,182 200,196 200,214V244H186V220H110V244H94V230Z" fill="#c9a06a"/><path d="M196,198C206,170 238,166 250,186C256,196 252,214 236,216C222,218 206,212 196,204Z" fill="#c9a06a"/><path d="M228,172l8,-20l8,22z" fill="#a07a4a"/><circle cx="238" cy="190" r="3" fill="#2a1d14"/>
 <path d="M80,210C64,196 60,180 66,170" stroke="#c9a06a" stroke-width="8" fill="none" stroke-linecap="round"/>
 ${d?`<path d="M206,216h40l-6,20h-28z" fill="#5a3420"/><ellipse cx="226" cy="217" rx="20" ry="4" fill="#7cc8e8"/>`:`<path d="M244,212c2,10 -2,18 -6,22" stroke="#d8443a" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M230,244c10,-4 20,-4 30,0" stroke="#6a4a2a" stroke-width="3" fill="none"/>`}`;
S.h_dog={label:T3('كلب يلهث ويأكل الثرى من العطش','A dog panting, eating the damp earth from thirst','Een hond die hijgt en van dorst de vochtige aarde eet'),art:dogArt(0),accept:{h_khuffW:'h_dogDrink'}};
S.h_dogDrink={label:T3('سقى الكلب','He gave the dog water','Hij gaf de hond water'),art:dogArt(1),src:['mercy'],ports:[{e:'t',at:150,k:'mercy'}]};
const skyArt=on=>`<rect width="300" height="300" fill="url(#pzday)"/>${on?`<circle cx="150" cy="300" r="220" fill="url(#pzglow)" opacity=".8"/>${[0,1,2,3,4,5,6].map(i=>`<path d="M150,300L${f1(150+Math.cos(-Math.PI*(i+1)/8)*300)},${f1(300+Math.sin(-Math.PI*(i+1)/8)*300)}" stroke="#fff6dc" stroke-width="6" opacity=".35"/>`).join('')}`:''}
 ${[[70,80,30],[110,70,36],[220,110,26],[250,104,20]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#f4f8fb" opacity=".85"/>`).join('')}`;
S.h_sky={label:T3('السماء','The sky','De hemel'),art:skyArt(0),ports:[{e:'b',at:150,k:'mercy',hide:1}],power:[{k:'mercy',to:'h_skyLit'}]};
S.h_skyLit={label:T3('فشكر الله له فغفر له','Allah thanked him and forgave him','Allah was hem dankbaar en vergaf hem'),art:skyArt(1),ports:[{e:'b',at:150,k:'mercy',hide:1}]};

/* =====================================================================
   4 · The strong one (Bukhari 6114, Muslim 2609)
   ===================================================================== */
const face=(x,y,mood,robe)=>person(x,y,1.9,robe,'#f4f1ea','#c98f62',mood);
const heat=(on,dir)=>on?`<path d="M${dir>0?190:110},150${[1,2,3,4,5].map(i=>`l${dir*11},${i%2?-14:14}`).join('')}" stroke="#ff7a5a" stroke-width="5" fill="none" stroke-linejoin="round"/>`:'';
const room=(hot)=>`<rect width="300" height="300" fill="${hot?'#5a2a24':'url(#pzwall)'}"/>${hot?`<rect width="300" height="300" fill="#ff7a5a" opacity=".12"/>`:''}<rect y="250" width="300" height="50" fill="${hot?'#3a1a14':'#cdb98f'}"/>`;
S.h_shout={label:T3('رجل يصرخ غاضبًا','A man shouting in anger','Een man die boos schreeuwt'),art:`${room(1)}${face(130,246,'shout','#8a2a2e')}${heat(1,1)}`,src:['anger'],ports:[{e:'r',at:150,k:'anger'},{e:'r',at:150,k:'calm',hide:1}],power:[{k:'calm',to:'h_shoutCalm'}]};
S.h_shoutCalm={label:T3('هدأ الرجل','The man has calmed down','De man is gekalmeerd'),art:`${room(0)}${face(130,246,'calm','#8a2a2e')}`,ports:[{e:'r',at:150,k:'calm',hide:1}]};
const MP2=[{e:'l',at:150,k:'anger'},{e:'r',at:150,k:'anger'}];
S.h_man0={label:T3('رجل هادئ','A calm man','Een kalme man'),art:`${room(0)}${face(150,246,'calm','#147a72')}`,ports:MP2,sink:1,power:[{k:'anger',to:'h_manAngry'}]};
S.h_manAngry={label:T3('الغضب انتقل إليه، وقبضتاه مشدودتان','The anger has passed into him; his fists are clenched','De woede is op hem overgegaan; zijn vuisten zijn gebald'),art:`${room(1)}${face(150,246,'angry','#147a72')}<circle cx="114" cy="214" r="12" fill="#c98f62"/><circle cx="186" cy="214" r="12" fill="#c98f62"/>${heat(1,1)}`,ports:MP2,src:['anger'],zoom:[{x:150,y:214,r:50,to:'h_fists'}]};
S.h_fists={label:T3('قبضتان مشدودتان','Two clenched fists','Twee gebalde vuisten'),up:'h_man0',tap:[{x:150,y:150,r:110,set:'h_hands'}],art:`<rect width="300" height="300" fill="#5a2a24"/>${[100,200].map(x=>`<rect x="${x-34}" y="110" width="68" height="80" rx="22" fill="#c98f62" stroke="#9a6440" stroke-width="3"/>${[0,1,2].map(i=>`<path d="M${x-30},${130+i*20}h60" stroke="#9a6440" stroke-width="2"/>`).join('')}`).join('')}`};
S.h_hands={label:T3('ملك نفسه: فتح يديه وهدأ','He controlled himself: he opened his hands and grew calm','Hij beheerste zich: hij opende zijn handen en werd kalm'),up:'h_manCalm',art:`<rect width="300" height="300" fill="#1f4a44"/><circle cx="150" cy="150" r="140" fill="#9fe3c8" opacity=".15"/>${[100,200].map(x=>`<path d="M${x-30},200V130c0,-10 10,-10 10,0V110c0,-10 10,-10 10,0v-6c0,-10 10,-10 10,0v8c0,-10 10,-10 10,0v40c6,-10 16,-6 12,4l-12,44z" fill="#c98f62" stroke="#9a6440" stroke-width="2"/>`).join('')}`};
S.h_manCalm={label:T3('الشديد: يملك نفسه عند الغضب','The strong one: he controls himself in anger','De sterke: hij beheerst zich in woede'),art:`${room(0)}<circle cx="150" cy="170" r="120" fill="#9fe3c8" opacity=".2"/>${face(150,246,'calm','#147a72')}<path d="M110,150c-20,0 -30,20 -20,30" stroke="#9fe3c8" stroke-width="3" fill="none"/>`,ports:[{e:'l',at:150,k:'anger',hide:1},{e:'l',at:150,k:'calm',hide:1}],src:['calm'],sink:1};
const friendArt=hurt=>`${room(hurt)}${face(150,246,hurt?'angry':'calm','#1d3f86')}${hurt?`<path d="M80,262l20,-14l14,10l20,-12" stroke="#d8c08a" stroke-width="6" fill="none"/><path d="M200,256l16,-10l10,12" stroke="#d8c08a" stroke-width="6" fill="none"/>`:`<path d="M90,250C90,236 210,236 210,250C210,266 90,266 90,250Z" fill="#d8c08a"/><path d="M100,246C130,240 170,240 200,246" stroke="#147a72" stroke-width="3"/>`}`;
S.h_friend={label:T3('أخ يحمل صحنًا','A brother holding a bowl','Een broeder met een schaal'),art:friendArt(0),ports:[{e:'l',at:150,k:'anger'}],sink:1,power:[{k:'anger',to:'h_friendHurt'}]};
S.h_friendHurt={label:T3('وصل الغضب إليه فانكسر الصحن','The anger reached him and the bowl broke','De woede bereikte hem en de schaal brak'),art:friendArt(1),ports:[{e:'l',at:150,k:'anger'}],sink:1};
const wrestle=fight=>`${room(fight)}<ellipse cx="150" cy="262" rx="120" ry="16" fill="#a88a5a"/>${person(118,250,1.1,'#6a4a2a','#2a1d14')}${person(182,250,1.1,'#4a3a6a','#2a1d14')}<path d="M136,200L164,196" stroke="#c98f62" stroke-width="10"/>${fight?heat(1,1):''}`;
S.h_wrestle={label:T3('مُصارِعان: من يصرع الناس','Two wrestlers: the one who throws people down','Twee worstelaars: wie mensen tegen de grond werkt'),art:wrestle(0),ports:MP2,power:[{k:'anger',to:'h_wrestleF'}]};
S.h_wrestleF={label:T3('المصارعة لا تطفئ الغضب','Wrestling does not put out anger','Worstelen dooft woede niet'),art:wrestle(1),ports:MP2,src:['anger']};

/* =====================================================================
   5 · Like a building, each part holding the other (Bukhari 481, Muslim 2585)
   ===================================================================== */
const stone=(pts,firm,teeth)=>`<rect width="300" height="300" fill="url(#pzday)"/><rect width="300" height="300" fill="#e7d5ad" opacity=".35"/><path d="${pts}" fill="${firm?'#e7c98a':'#cdb08a'}" stroke="${firm?'#e2ac46':'#8a6a4a'}" stroke-width="${firm?5:3}"/>${teeth||''}${firm?`<path d="${pts}" fill="url(#pzglowS)" opacity=".35"/>`:''}`;
const zell=(x,y)=>`<polygon points="${star8(x,y,16)}" fill="${TL}" opacity=".7"/><polygon points="${star8(x,y,8)}" fill="${G}"/>`;
const vL=firm=>stone('M300,40L300,150L230,160C200,170 170,200 150,300H0V40Z',firm,`${zell(90,120)}${zell(200,90)}<path d="M300,88h-14v24h14" fill="#8a6a4a"/>`);
const vR=firm=>stone('M0,40L0,150L70,160C100,170 130,200 150,300H300V40Z',firm,`${zell(210,120)}${zell(100,90)}<path d="M0,88h14v24h-14" fill="#8a6a4a"/>`);
const key=(s)=>stone('M0,40H300V150C240,156 190,170 150,190C110,170 60,156 0,150Z',s!=='',`${zell(150,96)}<path d="M0,88h14v24h-14M300,88h-14v24h14" fill="#8a6a4a"/>${s==='h'?`<path d="M150,190V300" stroke="#e7d5ad" stroke-width="0"/>`:''}
 ${s==='hands'?`<g transform="translate(150 240)"><path d="M-70,40C-70,0 -40,-20 0,-20C40,-20 70,0 70,40" fill="#c98f62"/>${[-45,-22,0,22,45].map((x,i)=>`<rect x="${x-8}" y="${-40+(i%2)*6}" width="16" height="50" rx="8" fill="${i%2?'#b87a50':'#c98f62'}" stroke="#9a6440"/>`).join('')}</g>`:''}`);
const pillar=`<rect width="300" height="300" fill="url(#pzday)"/><rect width="300" height="300" fill="#e7d5ad" opacity=".35"/><rect x="100" y="0" width="100" height="270" fill="#cdb08a" stroke="#8a6a4a" stroke-width="3"/>${[60,140,220].map(y=>`<path d="M100,${y}H200" stroke="#8a6a4a" stroke-width="2"/>`).join('')}<rect x="80" y="262" width="140" height="20" fill="#8a6a4a"/><rect y="280" width="300" height="20" fill="#6a5a4a"/>`;
S.h_pL={label:T3('عمود قائم على الأرض','A pillar standing on the ground','Een pilaar op de grond'),art:pillar,src:['hold'],ports:[{e:'t',at:150,k:'hold'}]};
S.h_pR={...S.h_pL};
S.h_vL={label:T3('حجر الجهة اليسرى من القوس','The left stone of the arch','De linkersteen van de boog'),art:vL(0),ports:[{e:'b',at:150,k:'hold'},{e:'r',at:100,k:'hold'}],power:[{k:'hold',to:'h_vLF'}]};
S.h_vLF={label:T3('الحجر مشدود','The stone is held','De steen wordt gedragen'),art:vL(1),ports:[{e:'b',at:150,k:'hold'},{e:'r',at:100,k:'hold'}]};
S.h_vR={label:T3('حجر الجهة اليمنى من القوس','The right stone of the arch','De rechtersteen van de boog'),art:vR(0),ports:[{e:'b',at:150,k:'hold'},{e:'l',at:100,k:'hold'}],power:[{k:'hold',to:'h_vRF'}]};
S.h_vRF={label:T3('الحجر مشدود','The stone is held','De steen wordt gedragen'),art:vR(1),ports:[{e:'b',at:150,k:'hold'},{e:'l',at:100,k:'hold'}]};
const KP=[{e:'l',at:100,k:'hold'},{e:'r',at:100,k:'hold'}];
S.h_key={label:T3('حجر القفل في أعلى القوس','The keystone at the top of the arch','De sluitsteen bovenaan de boog'),art:key(''),ports:KP,power:[{all:[{k:'hold',e:'l'},{k:'hold',e:'r'}],to:'h_keyF'},{k:'hold',to:'h_keyH'}]};
S.h_keyH={label:T3('يشدّه جانب واحد فقط: يميل','Held from one side only: it tilts','Maar aan één kant gedragen: hij helt over'),art:`<g transform="rotate(4 150 150)">${key('h')}</g>`,ports:KP};
S.h_keyF={label:T3('يشدّ بعضه بعضًا','Each part holds the other','Elk deel houdt het andere vast'),art:key('f'),ports:KP};
S.h_keyHands={label:T3('وشبّك بين أصابعه','And he interlaced his fingers','En hij vlocht zijn vingers ineen'),art:key('hands'),ports:KP};
S.h_loose={label:T3('حجر وحده، لا يمسك شيئًا','A stone on its own, holding nothing','Een losse steen die niets vasthoudt'),art:`<rect width="300" height="300" fill="url(#pzday)"/><rect width="300" height="300" fill="#e7d5ad" opacity=".35"/><rect y="270" width="300" height="30" fill="#6a5a4a"/><path d="M110,270L120,200H190L196,270Z" fill="#b8a07a" stroke="#8a6a4a" stroke-width="3"/>`};
NurPZ.scenes(S);

const SRC=(ar,en,nl)=>T3('المصدر: '+ar,'Source: '+en,'Bron: '+nl);
NurPZ.add({id:'hadith-deeds',subject:'hadith',start:0,
 title:T3('أعمال صغيرة، أجر عظيم','Small deeds, great weight','Kleine daden, groot gewicht'),
 levels:[
 {id:'niyya',grid:[2,3],par:8,reveal:'نية',
  title:T3('إنما الأعمال بالنيات','Actions are by intentions','Daden gaan naar de intenties'),
  cards:[{id:'bend',scene:'h_bend',at:0},{id:'makkah',scene:'h_makkah',at:1},{id:'madina',scene:'h_madina',at:3},{id:'trav',scene:'h_travD',at:4}],
  goal:{scene:{madina:'h_madinaA'}},
  sol:[['move','madina',2],['move','makkah',3],['move','bend',5],['zoom','trav'],['tap','trav'],['tap','trav'],['up','trav']],
  hint:T3('صِل الطريق من مكة إلى المدينة عبر المهاجر والصحراء. سيصل المهاجر، لكن انظر ماذا يجد. الطريق لا يتغيّر: اقترب من قلبه وغيّر ما ينويه.',
   'Join the road from Makkah to Madinah through the traveller and the desert. He will arrive, but look at what he finds. The road does not change: look closer at his heart and change what he intends.',
   'Verbind de weg van Mekka naar Medina via de reiziger en de woestijn. Hij komt aan, maar kijk wat hij vindt. De weg verandert niet: kijk beter naar zijn hart en verander wat hij van plan is.'),
  learn:{h:T3('النيّة','The intention','De intentie'),
   ar:'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى، فَمَنْ كَانَتْ هِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ فَهِجْرَتُهُ إِلَى اللَّهِ وَرَسُولِهِ، وَمَنْ كَانَتْ هِجْرَتُهُ لِدُنْيَا يُصِيبُهَا أَوِ امْرَأَةٍ يَتَزَوَّجُهَا فَهِجْرَتُهُ إِلَى مَا هَاجَرَ إِلَيْهِ',key:'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ',
   tr:T3('','“Actions are only by intentions, and everyone gets only what he intended. Whoever’s hijra was to Allah and His Messenger, his hijra is to Allah and His Messenger. Whoever’s hijra was for worldly gain or to marry a woman, his hijra is for what he migrated for.”','“Daden worden alleen beoordeeld naar de intenties, en ieder krijgt alleen wat hij beoogde. Wiens hidjra naar Allah en Zijn Boodschapper was, diens hidjra is naar Allah en Zijn Boodschapper. Wiens hidjra was om wereldse winst of om met een vrouw te trouwen, diens hidjra is voor datgene waarvoor hij vertrok.”'),
   p:T3('في كل مرة سار المهاجر الطريقَ نفسه ووصل إلى المدينة نفسها، والذي تغيّر هو ما في قلبه فقط. حين كانت نيّته المال أو الزواج، وصل إلى ما نواه. وحين جعلتَها لله ورسوله، أضاءت هجرته. هذا أوّل حديث في صحيح البخاري.',
    'Every time, the traveller walked the same road and reached the same Madinah. The only thing that changed was what was in his heart. When his intention was wealth or marriage, he arrived at what he intended. When you made it for Allah and His Messenger, his hijra lit up. This is the first hadith in Sahih al-Bukhari.',
    'Elke keer liep de reiziger dezelfde weg en bereikte hij hetzelfde Medina. Het enige wat veranderde was wat er in zijn hart was. Toen zijn intentie rijkdom of een huwelijk was, kwam hij aan bij wat hij beoogde. Toen jij het voor Allah en Zijn Boodschapper maakte, lichtte zijn hidjra op. Dit is de eerste hadith in Sahih al-Bukhari.'),
   src:SRC('صحيح البخاري 1 و54، صحيح مسلم 1907، عن عمر بن الخطاب','Sahih al-Bukhari 1 and 54, Sahih Muslim 1907, narrated by ʿUmar ibn al-Khaṭṭāb','Sahih al-Bukhari 1 en 54, Sahih Muslim 1907, overgeleverd door ʿUmar ibn al-Khaṭṭāb')}},
 {id:'ghusn',grid:[2,3],par:7,reveal:'أذى',
  title:T3('غصن شوك على الطريق','A thorny branch on the road','Een doornige tak op de weg'),
  cards:[{id:'lantern',scene:'h_lantern',at:0},{id:'road',scene:'h_roadDark',at:1},{id:'home',scene:'h_home',at:2},{id:'bend',scene:'h_bend2',at:3},{id:'mosque',scene:'h_mosque',at:4}],
  goal:{scene:{mosque:'h_mosqueIn'}},
  sol:[['move','mosque',5],['move','road',4],['move','lantern',1],['peel','road','h_branch',0],['move','home',3],['move','mosque',2]],
  hint:T3('الشيخ الكفيف والطفل يريدان الوصول إلى المسجد. الطريق مظلم، فضع الفانوس فوقه لترى ما فيه. ثم أزِل الأذى عن الطريق، وصِل البيت بالمسجد.',
   'The blind old man and the child want to reach the mosque. The road is dark, so put the lantern above it to see what lies there. Then remove the harm from the road, and join the house to the mosque.',
   'De blinde oude man en het kind willen de moskee bereiken. De weg is donker, dus zet de lantaarn erboven om te zien wat er ligt. Haal dan het obstakel van de weg en verbind het huis met de moskee.'),
  learn:{h:T3('إماطة الأذى عن الطريق','Removing harm from the road','Hindernissen van de weg halen'),
   ar:'بَيْنَمَا رَجُلٌ يَمْشِي بِطَرِيقٍ وَجَدَ غُصْنَ شَوْكٍ عَلَى الطَّرِيقِ فَأَخَّرَهُ، فَشَكَرَ اللَّهُ لَهُ، فَغَفَرَ لَهُ',key:'وَجَدَ غُصْنَ شَوْكٍ عَلَى الطَّرِيقِ فَأَخَّرَهُ',
   tr:T3('','“While a man was walking along a road, he found a thorny branch on the road and moved it aside. Allah thanked him for it and forgave him.”','“Terwijl een man over een weg liep, vond hij een doornige tak op de weg en schoof die opzij. Allah was hem daarvoor dankbaar en vergaf hem.”'),
   p:T3('رأيتَ الغصن حين أضأتَ الطريق، ثم أبعدتَه، فمرّ الشيخ والطفل بسلام. وهذا بالضبط ما فعله الرجل في الحديث. عملٌ صغير لا يراه أحد، لكنّ الله شكره له وغفر له. وفي حديث آخر عدّ النبي ﷺ إماطة الأذى عن الطريق صدقة (البخاري 2989، مسلم 1009).',
    'You saw the branch once you lit the road, moved it aside, and the old man and the child passed safely. That is exactly what the man in the hadith did. It was a small deed that nobody saw, yet Allah thanked him for it and forgave him. In another hadith the Prophet ﷺ counted removing harm from the road as charity (Bukhari 2989, Muslim 1009).',
    'Je zag de tak toen je de weg verlichtte, schoof hem opzij, en de oude man en het kind kwamen veilig voorbij. Dat is precies wat de man in de hadith deed. Een kleine daad die niemand zag, maar Allah was hem dankbaar en vergaf hem. In een andere hadith rekende de Profeet ﷺ het weghalen van hindernissen van de weg tot liefdadigheid (Bukhari 2989, Muslim 1009).'),
   src:SRC('صحيح البخاري 652، صحيح مسلم 1914، عن أبي هريرة','Sahih al-Bukhari 652, Sahih Muslim 1914, narrated by Abū Hurayra','Sahih al-Bukhari 652, Sahih Muslim 1914, overgeleverd door Abū Hurayra')}},
 {id:'kalb',grid:[2,2],par:5,reveal:'رحمة',
  title:T3('ماء لكلب عطشان','Water for a thirsty dog','Water voor een dorstige hond'),
  cards:[{id:'dog',scene:'h_dog',at:0},{id:'man',scene:'h_man',at:1},{id:'sky',scene:'h_sky',at:2},{id:'well',scene:'h_well',at:3}],
  goal:{scene:{sky:'h_skyLit',dog:'h_dogDrink'}},keep:['dog','sky','man','well'],onSolve:{well:'h_well'},
  sol:[['move','sky',0],['zoom','well'],['peel','man','h_khuff','well'],['peel','well','h_khuffW','dog']],
  hint:T3('ليس عند الرجل دلو. انزل إلى البئر، واملأ ما معه بالماء: خذ خفّه، ثم اسقِ الكلب. وضع السماء فوق الكلب.',
   'The man has no bucket. Go down into the well and fill what he has with water: take his leather sock, then give the dog a drink. Put the sky above the dog.',
   'De man heeft geen emmer. Ga de put in en vul wat hij heeft met water: neem zijn leren sok, en geef de hond dan te drinken. Zet de hemel boven de hond.'),
  learn:{h:T3('في كل كبد رطبة أجر','There is reward in every living creature','Er is beloning in elk levend wezen'),
   ar:'فَمَلأَ خُفَّهُ مَاءً، فَسَقَى الكَلْبَ، فَشَكَرَ اللَّهُ لَهُ فَغَفَرَ لَهُ ... فِي كُلِّ ذَاتِ كَبِدٍ رَطْبَةٍ أَجْرٌ',key:'فِي كُلِّ ذَاتِ كَبِدٍ رَطْبَةٍ أَجْرٌ',
   tr:T3('','“He filled his leather sock with water and gave the dog a drink, so Allah thanked him and forgave him … There is a reward for kindness to every living creature.”','“Hij vulde zijn leren sok met water en gaf de hond te drinken, en Allah was hem dankbaar en vergaf hem … Er is beloning voor goedheid tegenover elk levend wezen.”'),
   p:T3('أخبر النبي ﷺ عن رجل اشتدّ عليه العطش فنزل بئرًا فشرب، ثم خرج فإذا كلب يلهث ويأكل الثرى من العطش. فنزل البئر مرة أخرى، وملأ خفّه ماءً، وأمسكه بفمه حتى رقي، فسقى الكلب، فشكر الله له فغفر له. وهذا ما فعلتَه خطوة خطوة. فسأل الصحابة: وإنّ لنا في البهائم أجرًا؟ فقال: في كل ذات كبد رطبة أجر.',
    'The Prophet ﷺ told of a man who became very thirsty, went down a well and drank. When he came out, he saw a dog panting and eating damp earth from thirst. He went down the well again, filled his leather sock with water, held it in his mouth as he climbed up, and gave the dog a drink. Allah thanked him and forgave him. You did the same, step by step. The Companions asked whether there is reward even for animals, and he said: there is a reward for every living creature.',
    'De Profeet ﷺ vertelde over een man die erge dorst kreeg, in een put afdaalde en dronk. Toen hij eruit kwam, zag hij een hond die hijgde en van dorst vochtige aarde at. Hij daalde opnieuw af, vulde zijn leren sok met water, hield die in zijn mond terwijl hij omhoog klom, en gaf de hond te drinken. Allah was hem dankbaar en vergaf hem. Jij deed hetzelfde, stap voor stap. De metgezellen vroegen of er zelfs voor dieren beloning is, en hij zei: er is beloning voor elk levend wezen.'),
   src:SRC('صحيح البخاري 2363، صحيح مسلم 2244، عن أبي هريرة','Sahih al-Bukhari 2363, Sahih Muslim 2244, narrated by Abū Hurayra','Sahih al-Bukhari 2363, Sahih Muslim 2244, overgeleverd door Abū Hurayra')}},
 {id:'ghadab',grid:[2,3],par:5,reveal:'حلم',
  title:T3('مَن الشديد؟','Who is the strong one?','Wie is de sterke?'),
  cards:[{id:'shout',scene:'h_shout',at:0},{id:'wrestle',scene:'h_wrestle',at:1},{id:'friend',scene:'h_friend',at:2},{id:'man',scene:'h_man0',at:4}],
  goal:{scene:{shout:'h_shoutCalm',man:'h_manCalm',friend:'h_friend'}},keep:['shout','man','friend'],
  sol:[['move','man',1],['zoom','man'],['tap','man'],['up','man']],
  hint:T3('الغضب ينتقل من لوحة إلى أخرى، والمصارعة لا توقفه. ضع الرجل الهادئ بجانب الغاضب، ثم اقترب من يديه حين يصله الغضب، وساعده أن يملك نفسه.',
   'Anger passes from one panel to the next, and wrestling does not stop it. Put the calm man next to the angry one. When the anger reaches him, look closer at his hands and help him control himself.',
   'Woede gaat van het ene paneel over op het volgende, en worstelen houdt haar niet tegen. Zet de kalme man naast de boze. Als de woede hem bereikt, kijk dan beter naar zijn handen en help hem zich te beheersen.'),
  learn:{h:T3('القوّة الحقيقية','Real strength','Echte kracht'),ar:'لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ',key:'إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ',
   tr:T3('','“The strong one is not the one who throws people down in wrestling. The strong one is the one who controls himself when he is angry.”','“De sterke is niet degene die anderen bij het worstelen tegen de grond werkt. De sterke is degene die zich beheerst als hij boos is.”'),
   p:T3('حين كان المصارعان بجانب الغاضب، زادت المصارعة الغضب ووصل إلى الأخ فانكسر صحنه. وحين وصل الغضب إلى الرجل، كاد ينتقل منه أيضًا، لكنه ملك نفسه، ففتح يديه، فتوقّف الغضب عنده، وعاد الهدوء إلى الغاضب، وسلم الأخ وصحنه. هذه هي القوّة التي قصدها النبي ﷺ.',
    'With the wrestlers beside the angry man, wrestling only made the anger grow, and it reached the brother and broke his bowl. When the anger reached the calm man, it almost passed through him too, but he controlled himself and opened his hands. The anger stopped with him, the angry man calmed down, and the brother and his bowl were safe. That is the strength the Prophet ﷺ meant.',
    'Met de worstelaars naast de boze man werd de woede alleen maar groter, en ze bereikte de broeder en brak zijn schaal. Toen de woede de kalme man bereikte, ging ze bijna ook door hem heen, maar hij beheerste zich en opende zijn handen. De woede stopte bij hem, de boze man kalmeerde, en de broeder en zijn schaal bleven heel. Dat is de kracht die de Profeet ﷺ bedoelde.'),
   src:SRC('صحيح البخاري 6114، صحيح مسلم 2609، عن أبي هريرة','Sahih al-Bukhari 6114, Sahih Muslim 2609, narrated by Abū Hurayra','Sahih al-Bukhari 6114, Sahih Muslim 2609, overgeleverd door Abū Hurayra')}},
 {id:'bunyan',grid:[2,3],par:5,reveal:'بنيان',
  title:T3('كالبنيان يشدّ بعضه بعضًا','Like a building, each part holding the other','Als een gebouw waarvan elk deel het andere vasthoudt'),
  cards:[{id:'key',scene:'h_key',at:0},{id:'pR',scene:'h_pR',at:1},{id:'vL',scene:'h_vL',at:2},{id:'vR',scene:'h_vR',at:3},{id:'loose',scene:'h_loose',at:4},{id:'pL',scene:'h_pL',at:5}],
  goal:{scene:{key:'h_keyF',vL:'h_vLF',vR:'h_vRF'}},onSolve:{key:'h_keyHands'},keep:['key','vL','vR','pL','pR'],
  sol:[['move','vL',0],['move','key',1],['move','pR',5],['move','pL',3]],
  hint:T3('ابنِ قوسًا: عمودان على الأرض، وفوق كل عمود حجر، وفي الأعلى حجر القفل. حجر القفل لا يثبت حتى يشدّه الحجران من الجهتين معًا. والحجر الذي وحده لا مكان له في القوس.',
   'Build an arch: two pillars on the ground, a stone on each pillar, and the keystone at the top. The keystone only holds when both stones press on it from each side at once. The stone that stands alone has no place in the arch.',
   'Bouw een boog: twee pilaren op de grond, op elke pilaar een steen, en bovenaan de sluitsteen. De sluitsteen blijft pas staan als beide stenen er tegelijk van elke kant tegen drukken. De steen die alleen staat, hoort niet in de boog.'),
  learn:{h:T3('المؤمنون بنيان واحد','Believers are one building','Gelovigen zijn één gebouw'),ar:'إِنَّ الْمُؤْمِنَ لِلْمُؤْمِنِ كَالْبُنْيَانِ، يَشُدُّ بَعْضُهُ بَعْضًا. وَشَبَّكَ أَصَابِعَهُ',key:'يَشُدُّ بَعْضُهُ بَعْضًا',
   tr:T3('','“A believer to another believer is like a building whose parts hold each other up.” And he interlaced his fingers.','“Een gelovige is voor een andere gelovige als een gebouw waarvan de delen elkaar steunen.” En hij vlocht zijn vingers ineen.'),
   p:T3('لم يثبت حجر القفل حين شدّه جانب واحد، وثبت حين شدّه الجانبان معًا، فقام القوس كلّه. والحجر الذي بقي وحده لم يحمل شيئًا ولم يحمله شيء. وحين قال النبي ﷺ هذا الحديث شبّك بين أصابعه، كما صار حجر القفل في آخر اللغز.',
    'The keystone did not hold while only one side pressed on it. It held when both sides pressed together, and then the whole arch stood. The stone that stayed alone carried nothing, and nothing carried it. When the Prophet ﷺ said this hadith, he interlaced his fingers, just as the keystone became at the end of the puzzle.',
    'De sluitsteen bleef niet staan zolang maar één kant ertegen drukte. Hij bleef staan toen beide kanten samen drukten, en toen stond de hele boog. De steen die alleen bleef, droeg niets en werd door niets gedragen. Toen de Profeet ﷺ deze hadith uitsprak, vlocht hij zijn vingers ineen, zoals de sluitsteen aan het eind van de puzzel werd.'),
   src:SRC('صحيح البخاري 481، صحيح مسلم 2585، عن أبي موسى الأشعري','Sahih al-Bukhari 481, Sahih Muslim 2585, narrated by Abū Mūsā al-Ashʿarī','Sahih al-Bukhari 481, Sahih Muslim 2585, overgeleverd door Abū Mūsā al-Ashʿarī')}}
 ]});
})();
