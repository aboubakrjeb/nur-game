/* Nūr puzzle content: Hadith, levels 6 and up (pz-hadith2.js)
   The player does what the hadith says, so the hadith at the end names what they did.
   Hadith texts and numbers as on sunnah.com. Uses NurPZ.kit from pz-chapters.js and pz-kit2.js. */
(function(){
'use strict';
if(!window.NurPZ||!NurPZ.kit||!NurPZ.kit.person)return;
const {T3,AR,arch,f1,SRC,stars,person,trail,coin,glow,stream}=NurPZ.kit;
const S={};
const room=(warm)=>`<rect width="300" height="300" fill="${warm?'#f2d79a':'url(#pzwall)'}"/>${warm?glow(150,140,170,.6):''}<rect y="240" width="300" height="60" fill="#cdb98f"/>`;

/* =====================================================================
   6 · Feed the hungry, visit the sick, free the captive (Bukhari 5649)
   ===================================================================== */
const bread=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="34" ry="14" fill="#d8a45a" stroke="#8a5a2a" stroke-width="2"/><path d="M-20,-4c6,-4 12,-4 18,0M2,-6c6,-4 12,-4 18,0" stroke="#8a5a2a" stroke-width="2" fill="none"/></g>`;
S.h2_basket={label:T3('سلّة خبز','A basket of bread','Een mand brood'),art:`${room(0)}<path d="M60,170H240L220,250H80Z" fill="#a0703a" stroke="#6a4420" stroke-width="3"/>${[0,1,2,3,4].map(i=>`<path d="M${72+i*36},176L${90+i*30},246" stroke="#6a4420" stroke-width="2"/>`).join('')}${bread(110,160)}${bread(180,156)}${bread(146,140)}<path d="M70,170C90,90 210,90 230,170" stroke="#6a4420" stroke-width="6" fill="none"/>`,
 peels:[{x:60,y:110,w:180,h:80,make:'h2_bread',keep:1}]};
S.h2_bread={label:T3('خبز','Bread','Brood'),art:`<rect width="300" height="300" fill="#3b2418"/>${bread(150,150,2.6)}`};
S.h2_hungry={label:T3('رجل جائع','A hungry man','Een hongerige man'),art:`${room(0)}${person(150,250,1.6,'#6a5a4a',{mood:'sad'})}<path d="M126,200c8,6 40,6 48,0" stroke="#4a3a2a" stroke-width="3" fill="none"/><ellipse cx="220" cy="244" rx="30" ry="7" fill="#8a6a4a"/>`,accept:{h2_bread:'h2_fed'}};
S.h2_fed={label:T3('أطعمتَ الجائع','You fed the hungry man','Je gaf de hongerige te eten'),art:`${room(1)}${person(150,250,1.6,'#6a5a4a',{mood:'glad'})}<ellipse cx="220" cy="244" rx="30" ry="7" fill="#8a6a4a"/>${bread(220,232,.9)}`};
S.h2_visitor={label:T3('أنت، في طريقك','You, on your way','Jij, onderweg'),art:`<rect width="300" height="300" fill="url(#pzday)"/><rect y="230" width="300" height="70" fill="url(#pzsand)"/>${trail('M0,250C80,250 200,250 300,250',1,'#e9c98a')}${person(150,246,1.5,'#147a72',{mood:'glad'})}<path d="M178,200h26v30h-26z" fill="#e2ac46" stroke="#8a6a2a" stroke-width="2"/>`};
const bed=(warm,vis)=>`${room(warm)}<rect x="40" y="190" width="200" height="50" rx="10" fill="#efe2c2"/><rect x="40" y="230" width="200" height="14" fill="#a0703a"/><circle cx="74" cy="182" r="22" fill="#c98f62"/><path d="M92,180C130,160 200,170 236,196" fill="#1d3f86"/>
 <path d="M66,186c4,${vis?4:-4} 12,${vis?4:-4} 16,0" stroke="#5a2a14" stroke-width="2" fill="none"/>${vis?person(260,240,1.1,'#147a72',{mood:'glad'})+`<path d="M236,214h20v24h-20z" fill="#e2ac46"/>`:''}`;
S.h2_sick={label:T3('مريض في فراشه وحده','A sick man alone in bed','Een zieke man alleen in bed'),art:bed(0,0),accept:{h2_visitor:'h2_visited'}};
S.h2_visited={label:T3('عدتَ المريض','You visited the sick man','Je bezocht de zieke'),art:bed(1,1)};
S.h2_purse={label:T3('صرّة مال','A purse of money','Een geldbuidel'),art:`${room(0)}<path d="M90,150C90,110 210,110 210,150L196,240H104Z" fill="#8a5a30"/><path d="M96,148h108" stroke="#e2ac46" stroke-width="6"/>${coin(150,196,30)}`,
 peels:[{x:100,y:150,w:100,h:90,make:'h2_ransom',keep:1}]};
S.h2_ransom={label:T3('فداء الأسير','The captive’s ransom','Het losgeld van de gevangene'),art:`<rect width="300" height="300" fill="#3b2418"/>${coin(120,150,46)}${coin(180,170,40)}`};
const cell=(free)=>`<rect width="300" height="300" fill="${free?'url(#pzday)':'#2a2030'}"/>${free?`<rect y="236" width="300" height="64" fill="url(#pzsand)"/>${glow(150,140,150,.5)}`:`<rect y="236" width="300" height="64" fill="#1a1420"/>`}
 ${person(150,246,1.5,'#6a5a4a',{mood:free?'glad':'sad'})}${free?`<path d="M90,250l-20,8M210,250l20,8" stroke="#8a8a9a" stroke-width="5"/><circle cx="60" cy="262" r="8" fill="none" stroke="#8a8a9a" stroke-width="4"/>`
 :`<path d="M120,236c10,10 50,10 60,0" stroke="#8a8a9a" stroke-width="6" fill="none"/>${[40,80,220,260].map(x=>`<rect x="${x}" y="0" width="10" height="300" fill="#4a4a5a"/>`).join('')}`}`;
S.h2_captive={label:T3('أسير مقيّد','A captive in chains','Een gevangene in ketenen'),art:cell(0),accept:{h2_ransom:'h2_freed'}};
S.h2_freed={label:T3('فككتَ الأسير','You set the captive free','Je liet de gevangene vrij'),art:cell(1)};

/* =====================================================================
   7 · Whoever plants: what a bird, a person or an animal eats is charity (Bukhari 2320)
   ===================================================================== */
const field=`<rect width="300" height="300" fill="url(#pzday)"/><rect y="200" width="300" height="100" fill="#7a5230"/><path d="M0,214C80,206 220,224 300,212M0,244C80,236 220,256 300,242" stroke="#5a3a20" stroke-width="4" fill="none"/>`;
S.h2_farmer={label:T3('مزارع في يده بذرة','A farmer with a seed in his hand','Een boer met een zaadje in zijn hand'),art:`${field}${person(130,230,1.5,'#147a72',{mood:'glad'})}<circle cx="164" cy="214" r="7" fill="#e8c25a" stroke="#8a6a2a"/>`,
 peels:[{x:144,y:190,w:44,h:44,make:'h2_seed',left:'h2_farmerE'}]};
S.h2_farmerE={label:T3('مزارع زرع بذرته','A farmer who has sown his seed','Een boer die zijn zaadje heeft gezaaid'),art:`${field}${person(130,230,1.5,'#147a72',{mood:'glad'})}`};
S.h2_seed={label:T3('بذرة','A seed','Een zaadje'),art:`<rect width="300" height="300" fill="#3b2418"/><ellipse cx="150" cy="150" rx="40" ry="26" fill="#e8c25a" stroke="#8a6a2a" stroke-width="4"/>`};
const TP=[{e:'t',at:150,k:'water'}],FP=[{e:'l',at:150,k:'fruit'},{e:'r',at:150,k:'fruit'},{e:'b',at:150,k:'fruit'}];
const soil=(k)=>`<rect width="300" height="300" fill="url(#pzday)"/><rect y="220" width="300" height="80" fill="#7a5230"/>${stream('M150,0V60',k!=='bare',8)}
 ${k==='sown'?`<ellipse cx="150" cy="230" rx="7" ry="5" fill="#e8c25a"/><path d="M150,226c-4,-10 2,-16 0,-22" stroke="#4f8a40" stroke-width="3" fill="none"/>`:''}
 ${k==='tree'?`<path d="M150,230V130" stroke="#6a4a2a" stroke-width="16"/><circle cx="150" cy="110" r="74" fill="#3f7040"/><circle cx="110" cy="130" r="44" fill="#4f8a40"/><circle cx="192" cy="128" r="44" fill="#4f8a40"/>
  ${[[120,96],[170,90],[100,140],[200,140],[150,150],[140,70],[180,124]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#f08a4a" stroke="#a0401a"/>`).join('')}${trail('M76,150H0',1,'#f08a4a')}${trail('M224,150H300',1,'#f08a4a')}${trail('M150,230V300',1,'#f08a4a')}`:''}`;
S.h2_soil={label:T3('أرض محروثة','Ploughed earth','Geploegde aarde'),art:soil('bare'),accept:{h2_seed:'h2_sown'}};
S.h2_sown={label:T3('بذرة في الأرض تنتظر الماء','A seed in the earth, waiting for water','Een zaadje in de aarde dat op water wacht'),art:soil('sown'),ports:TP,power:[{k:'water',to:'h2_tree'}]};
S.h2_tree={label:T3('صارت البذرة شجرة مثمرة','The seed has become a fruit tree','Het zaadje is een fruitboom geworden'),art:soil('tree'),ports:[...TP,...FP],src:['fruit']};
S.h2_cloud={label:T3('سحابة ممطرة','A rain cloud','Een regenwolk'),src:['water'],ports:[{e:'b',at:150,k:'water'}],art:`<rect width="300" height="300" fill="#5a6f8f"/>${[[110,110,52],[160,96,60],[210,116,46],[80,130,36]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#dfe6ee"/>`).join('')}<rect x="44" y="120" width="210" height="46" rx="23" fill="#dfe6ee"/>
 ${[0,1,2,3,4,5,6].map(i=>`<line x1="${80+i*22}" y1="${184+(i%3)*12}" x2="${74+i*22}" y2="${210+(i%3)*12}" stroke="#9fd3ff" stroke-width="3" stroke-linecap="round"/>`).join('')}${stream('M150,236V300',1,8)}`};
const bird=(x,y,s,on)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="24" ry="14" fill="#7a8ab0"/><circle cx="22" cy="-10" r="10" fill="#7a8ab0"/><path d="M30,-10l12,${on?6:2}l-12,4" fill="#e2ac46"/><path d="M-6,-6C-20,-30 -40,-30 -44,-22C-32,-18 -20,-10 -10,2Z" fill="#5a6a90"/><circle cx="25" cy="-12" r="2" fill="#000"/></g>`;
const goat=(x,y,s,on)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-30" rx="34" ry="18" fill="#e7d9c0"/><ellipse cx="-34" cy="${on?-26:-44}" rx="12" ry="9" fill="#e7d9c0"/><path d="M-36,${on?-34:-52}l-6,-12M-30,${on?-34:-52}l2,-12" stroke="#8a6a4a" stroke-width="3"/><path d="M-20,-14V8M-6,-14V8M10,-14V8M22,-14V8" stroke="#e7d9c0" stroke-width="6"/></g>`;
const EAT={
 bird:{lab:T3('طائر','A bird','Een vogel'),p:{e:'r',at:150},d:'M300,150H200',draw:on=>`${bird(130,140,1.8,on)}`,bg:'url(#pzday)'},
 goat:{lab:T3('عنزة','A goat','Een geit'),p:{e:'l',at:150},d:'M0,150H90',draw:on=>goat(170,230,1.7,on),bg:'url(#pzday)'},
 man:{lab:T3('عابر سبيل جائع','A hungry traveller','Een hongerige reiziger'),p:{e:'t',at:150},d:'M150,0V90',draw:on=>person(150,264,1.5,'#7a2a4a',{mood:on?'glad':'sad'}),bg:'url(#pzday)'}};
for(const [k,e] of Object.entries(EAT)){const art=on=>`<rect width="300" height="300" fill="${e.bg}"/><rect y="230" width="300" height="70" fill="#9a8a5a"/>${on?glow(150,150,140,.5):''}${trail(e.d,on,'#f08a4a')}${e.draw(on)}${on?`<circle cx="${k==='bird'?178:k==='goat'?118:150}" cy="${k==='bird'?132:k==='goat'?206:150}" r="9" fill="#f08a4a" stroke="#a0401a"/>`:''}`,ps=[{...e.p,k:'fruit'}];
 S['h2_e_'+k]={label:e.lab,art:art(0),ports:ps,sink:1,power:[{k:'fruit',to:'h2_e_'+k+'On'}]};
 S['h2_e_'+k+'On']={label:T3('أكل من الشجرة: لك به صدقة','It ate from the tree: a charity for you','Hij at van de boom: een liefdadigheid voor jou'),art:art(1),ports:ps,sink:1}}

/* =====================================================================
   8 · The upper hand is better than the lower hand (Bukhari 1429)
   ===================================================================== */
NurPZ.kinds({give:'#e2ac46',quran:'#fff1c4',teach:'#ffd98a',love:'#ffd0e0'});
/* a hand seen from the side: giving (palm down, from above) or asking (palm up, from below), centred on x */
const hand=(x,give,c)=>give?`<path d="M${x},0V96" stroke="${c}" stroke-width="44"/><rect x="${x-26}" y="90" width="52" height="14" rx="4" fill="#efe2c2"/><path d="M${x-30},104C${x-34},150 ${x+34},150 ${x+30},104Z" fill="#c98f62" stroke="#9a6440" stroke-width="2"/>${[-15,-5,5,15].map(f=>`<path d="M${x+f},132v18" stroke="#c98f62" stroke-width="9" stroke-linecap="round"/>`).join('')}`
 :`<path d="M${x},300V200" stroke="${c}" stroke-width="44"/><rect x="${x-26}" y="192" width="52" height="14" rx="4" fill="#efe2c2"/><path d="M${x-44},150C${x-40},196 ${x+40},196 ${x+44},150C${x+20},170 ${x-20},170 ${x-44},150Z" fill="#c98f62" stroke="#9a6440" stroke-width="2"/>`;
const GA=[{at:80,c:'#147a72'},{at:150,c:'#1d3f86'},{at:220,c:'#b8542e'}];
GA.forEach((g,i)=>{
 S['h2_g'+i]={label:T3('اليد العليا: يد تعطي','The upper hand: a hand that gives','De hogere hand: een hand die geeft'),src:['give'],ports:[{e:'b',at:g.at,k:'give'}],
  art:`<rect width="300" height="300" fill="#efe2c2"/>${hand(g.at,1,g.c)}${[0,1,2].map(j=>coin(g.at,190+j*36,12)).join('')}`};
 const recv=on=>`<rect width="300" height="300" fill="#e7d5ad"/>${on?glow(g.at,150,120,.5):''}${hand(g.at,0,'#6a5a4a')}${on?coin(g.at-12,160,12)+coin(g.at+10,154,12):''}${on?`<path d="M${g.at},0V130" stroke="#e2ac46" stroke-width="3" stroke-dasharray="4 6"/>`:''}`;
 S['h2_r'+i]={label:T3('اليد السفلى: يد تسأل','The lower hand: a hand that asks','De lagere hand: een hand die vraagt'),art:recv(0),ports:[{e:'t',at:g.at,k:'give'}],sink:1,power:[{k:'give',to:'h2_r'+i+'On'}]};
 S['h2_r'+i+'On']={label:T3('أخذت اليد السفلى العطاء','The lower hand received the gift','De lagere hand kreeg de gave'),art:recv(1),ports:[{e:'t',at:g.at,k:'give'}],sink:1}});

/* =====================================================================
   9 · Love for your brother what you love for yourself (Bukhari 13)
   ===================================================================== */
const lampI=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14,-30H14L10,-20H-10Z" fill="#b8892f"/><path d="M-10,-20C-24,-6 -24,20 -10,30H10C24,20 24,-6 10,-20Z" fill="#fff6dc" opacity=".85"/><path d="M-4,6C-4,-2 0,-6 0,-10C0,-6 4,-2 4,6C4,12 -4,12 -4,6Z" fill="#ffd98a"/></g>`;
const loaf=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="30" ry="14" fill="#d8a45a" stroke="#8a5a2a" stroke-width="2"/><path d="M-16,-4c6,-4 12,-4 18,0" stroke="#8a5a2a" stroke-width="2" fill="none"/></g>`;
const blanket=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-34" y="-24" width="68" height="48" rx="6" fill="#7a2a4a"/>${[-20,0,20].map(v=>`<path d="M${v},-24V24" stroke="#e2ac46" stroke-width="3"/>`).join('')}</g>`;
const potC=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22,-24H22L28,20C20,32 -20,32 -28,20Z" fill="#a0603a"/><path d="M0,-24l-6,16l8,10l-6,20" stroke="#2a160c" stroke-width="3" fill="none"/></g>`;
S.h2_you={label:T3('بيتك','Your home','Jouw huis'),zoom:[{x:150,y:170,r:90,to:'h2_room'}],art:`<rect width="300" height="300" fill="url(#pznight)"/>${stars(16,120,2)}<rect y="240" width="300" height="60" fill="#3a3048"/><rect x="70" y="120" width="160" height="120" fill="#e7d5ad"/><path d="M60,120L150,60L240,120Z" fill="#b8542e"/><rect x="120" y="150" width="60" height="50" fill="#ffd98a"/>${glow(150,175,80,.7)}${AR(150,40,22,'أَنْتَ','#f6e7b8','text-anchor="middle"')}`};
S.h2_room={label:T3('في بيتك أشياء تحبّها، وشيء لا تحبّه','In your home: things you love, and one you do not','In jouw huis: dingen waar je van houdt, en één ding niet'),up:'h2_you',
 art:`<rect width="300" height="300" fill="#f2d79a"/>${glow(150,150,150,.5)}<rect y="240" width="300" height="60" fill="#cdb98f"/>${lampI(60,120,1.6)}${loaf(150,140,1.4)}${blanket(240,130,1.2)}${potC(150,230,1.2)}<path d="M120,262h60" stroke="#7a3a1a" stroke-width="2"/>`,
 peels:[{x:20,y:60,w:80,h:110,make:'h2_lamp',keep:1},{x:105,y:100,w:90,h:80,make:'h2_loaf',keep:1},{x:195,y:90,w:90,h:90,make:'h2_blanket',keep:1},{x:110,y:190,w:80,h:70,make:'h2_pot',keep:1}]};
S.h2_lamp={label:T3('قنديل','A lantern','Een lantaarn'),art:`<rect width="300" height="300" fill="#2a1a12"/>${glow(150,150,120,.7)}${lampI(150,150,3.6)}`};
S.h2_loaf={label:T3('خبز طيّب','Good bread','Goed brood'),art:`<rect width="300" height="300" fill="#3b2418"/>${loaf(150,150,3)}`};
S.h2_blanket={label:T3('غطاء دافئ','A warm blanket','Een warme deken'),art:`<rect width="300" height="300" fill="#3b2418"/>${blanket(150,150,2.6)}`};
S.h2_pot={label:T3('جرّة مكسورة لا تحبّها','A cracked jar you would not want','Een gebarsten kruik die je zelf niet zou willen'),art:`<rect width="300" height="300" fill="#3b2418"/>${potC(150,150,3)}`};
const nbr=(k,on)=>{const dark=k==='dark'&&!on;return `<rect width="300" height="300" fill="${dark?'#0a0e1c':'url(#pznight)'}"/>${stars(12,120,3)}<rect y="240" width="300" height="60" fill="#3a3048"/>
 <rect x="40" y="110" width="220" height="130" fill="${on?'#e7d5ad':'#8a7a6a'}"/>${on?glow(150,180,110,.5):''}
 ${person(150,236,1.3,'#6a5a4a',{mood:on?'glad':'sad'})}${k==='dark'&&on?lampI(220,170,1.2):''}${k==='hungry'&&on?loaf(214,214,.9):''}${k==='cold'?(on?blanket(150,206,1.4):`${[0,1,2].map(i=>`<path d="M${70+i*16},${60+i*10}c6,8 -6,16 0,24" stroke="#cfe0ff" stroke-width="2" fill="none"/>`).join('')}`):''}
 ${AR(150,40,22,'أَخُوك','#f6e7b8','text-anchor="middle"')}`};
const NB={dark:{lab:T3('أخوك في بيت مظلم','Your brother in a dark home','Je broer in een donker huis'),acc:'h2_lamp',lit:T3('أحببتَ له النور كما تحبّه لنفسك','You loved light for him as you love it for yourself','Je gunde hem licht zoals je het jezelf gunt')},
 hungry:{lab:T3('أخوك جائع','Your brother is hungry','Je broer heeft honger'),acc:'h2_loaf',lit:T3('أحببتَ له الطعام كما تحبّه لنفسك','You loved food for him as you love it for yourself','Je gunde hem eten zoals je het jezelf gunt')},
 cold:{lab:T3('أخوك يرتجف من البرد','Your brother is shivering with cold','Je broer rilt van de kou'),acc:'h2_blanket',lit:T3('أحببتَ له الدفء كما تحبّه لنفسك','You loved warmth for him as you love it for yourself','Je gunde hem warmte zoals je het jezelf gunt')}};
for(const [k,n] of Object.entries(NB)){S['h2_n_'+k]={label:n.lab,art:nbr(k,0),accept:{[n.acc]:'h2_n_'+k+'On'}};S['h2_n_'+k+'On']={label:n.lit,art:nbr(k,1)}}

/* =====================================================================
   10 · The best of you learn the Qur'an and teach it (Bukhari 5027)
   ===================================================================== */
const mushaf=`<rect width="300" height="300" fill="#2a1a12"/>${glow(150,140,140,.8)}<rect x="110" y="200" width="80" height="20" fill="#6f4228"/><path d="M70,200L150,160L230,200L150,190Z" fill="#6f4228"/><path d="M80,190L150,120L150,186Z" fill="#f6ecd2"/><path d="M220,190L150,120L150,186Z" fill="#efe2c2"/><path d="M150,120V186" stroke="#8a6a2a" stroke-width="2"/><path d="M150,150H300" stroke="#fff1c4" stroke-width="3" stroke-dasharray="4 7"/>${AR(150,70,26,'القُرْآن','#ffe3a0','text-anchor="middle"')}`;
S.h2_mushaf={label:T3('مصحف','A copy of the Qur’an','Een exemplaar van de Koran'),art:mushaf,src:['quran'],ports:[{e:'r',at:150,k:'quran'}]};
const book=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20,0L0,-8L20,0V18L0,10L-20,18Z" fill="#f6ecd2" stroke="#8a6a2a"/></g>`;
const learner=(robe,s,on,teaches,child)=>`<rect width="300" height="300" fill="${on?'#f2d79a':'url(#pzwall)'}"/>${on?glow(150,140,130,.6):''}<rect y="250" width="300" height="50" fill="#cdb98f"/>${person(150,252,s,robe,{mood:on?'glad':''})}${book(150,252-s*28,s*.9)}
 ${on&&teaches?`<circle cx="150" cy="${252-s*70}" r="${s*30}" fill="none" stroke="#e2ac46" stroke-width="3"/>`:''}${on&&!teaches&&!child?AR(150,40,18,'تعلّم ولم يعلّم','#7a3a1a','text-anchor="middle"'):''}`;
const ST=[{n:'s1',robe:'#147a72',s:1.4,in:{e:'l',at:150,k:'quran'},out:{e:'r',at:100}},{n:'s2',robe:'#1d3f86',s:1.3,in:{e:'l',at:100,k:'teach'},out:{e:'b',at:150}},
 {n:'s3',robe:'#7a2a4a',s:1.2,in:{e:'t',at:150,k:'teach'},out:{e:'l',at:200}},{n:'s4',robe:'#b8542e',s:.9,in:{e:'r',at:200,k:'teach'}}];
for(const t of ST){const ps=[t.in,...(t.out?[{...t.out,k:'teach'}]:[])];
 S['h2_'+t.n]={label:t.n==='s4'?T3('طفل يريد أن يتعلّم','A child who wants to learn','Een kind dat wil leren'):T3('متعلّم','A learner','Een leerling'),art:learner(t.robe,t.s,0),ports:ps,power:[{k:t.in.k,to:'h2_'+t.n+'L'}],...(t.out?{}:{sink:1})};
 S['h2_'+t.n+'L']={label:t.out?T3('تعلّم القرآن ثم علّمه','Learned the Qur’an, then taught it','Leerde de Koran en gaf hem door'):T3('تعلّم الطفل القرآن','The child learned the Qur’an','Het kind leerde de Koran'),art:learner(t.robe,t.s,1,!!t.out,!t.out),ports:ps,...(t.out?{src:['teach']}:{sink:1})}}
S.h2_keep={label:T3('متعلّم','A learner','Een leerling'),art:learner('#5a5a3a',1.3,0),ports:[{e:'l',at:100,k:'teach'},{e:'t',at:150,k:'teach'}],sink:1,power:[{k:'teach',to:'h2_keepL'}]};
S.h2_keepL={label:T3('تعلّم ولم يعلّم أحدًا','Learned, but taught no one','Leerde, maar gaf het aan niemand door'),art:learner('#5a5a3a',1.3,1,0),ports:S.h2_keep.ports,sink:1};

NurPZ.scenes(S);
NurPZ.add({id:'hadith-hands',subject:'hadith',start:5,
 title:T3('خير تصنعه بيدك','Good you do with your hands','Goed dat je met je handen doet'),
 levels:[
 {id:'atimu',grid:[2,3],par:4,diff:0,reveal:'خير',
  title:T3('أطعموا الجائع وعودوا المريض','Feed the hungry, visit the sick','Geef de hongerige te eten, bezoek de zieke'),
  cards:[{id:'basket',scene:'h2_basket',at:0},{id:'sick',scene:'h2_sick',at:1},{id:'purse',scene:'h2_purse',at:2},{id:'captive',scene:'h2_captive',at:3},{id:'hungry',scene:'h2_hungry',at:4},{id:'you',scene:'h2_visitor',at:5}],
  goal:{scene:{hungry:'h2_fed',sick:'h2_visited',captive:'h2_freed'}},keep:['hungry','sick','captive'],
  sol:[['peel','basket','h2_bread','hungry'],['drop','you','sick'],['peel','purse','h2_ransom','captive']],
  hint:T3('في الحديث ثلاثة أعمال. خذ خبزًا من السلّة وأعطه للجائع. اذهب أنت إلى المريض. وخذ من الصرّة فداء الأسير وأعطه للأسير.',
   'The hadith names three deeds. Take bread from the basket and give it to the hungry man. Go yourself to the sick man. And take the ransom from the purse and give it for the captive.',
   'De hadith noemt drie daden. Neem brood uit de mand en geef het aan de hongerige man. Ga zelf naar de zieke man. En neem het losgeld uit de buidel en geef het voor de gevangene.'),
  learn:{h:T3('ثلاثة أعمال','Three deeds','Drie daden'),ar:'أَطْعِمُوا الْجَائِعَ، وَعُودُوا الْمَرِيضَ، وَفُكُّوا الْعَانِيَ',key:'أَطْعِمُوا الْجَائِعَ، وَعُودُوا الْمَرِيضَ، وَفُكُّوا الْعَانِيَ',
   tr:T3('','“Feed the hungry, visit the sick, and set the captive free.”','“Geef de hongerige te eten, bezoek de zieke, en maak de gevangene vrij.”'),
   p:T3('فعلتَ الأعمال الثلاثة التي أمر بها النبي ﷺ: أعطيتَ الخبز للجائع، وذهبتَ بنفسك إلى المريض، ودفعتَ فداء الأسير حتى خرج حرًّا. قال سفيان: «العاني» هو الأسير (البخاري 5373). ولاحظ أن عيادة المريض لا تحتاج مالًا ولا طعامًا: يكفي أن تذهب إليه.',
    'You did the three deeds the Prophet ﷺ commanded: you gave bread to the hungry man, you went yourself to the sick man, and you paid the captive’s ransom so he walked out free. Sufyān said that al-ʿānī means the captive (Bukhari 5373). Notice that visiting the sick needs no money and no food: you only have to go.',
    'Je deed de drie daden die de Profeet ﷺ gebood: je gaf brood aan de hongerige man, je ging zelf naar de zieke, en je betaalde het losgeld van de gevangene zodat hij vrij naar buiten liep. Sufyān zei dat al-ʿānī de gevangene betekent (Bukhari 5373). Zie dat een zieke bezoeken geen geld en geen eten kost: je hoeft alleen te gaan.'),
   src:SRC('صحيح البخاري 5649 و5373، عن أبي موسى الأشعري','Sahih al-Bukhari 5649 and 5373, narrated by Abū Mūsā al-Ashʿarī','Sahih al-Bukhari 5649 en 5373, overgeleverd door Abū Mūsā al-Ashʿarī')}},
 {id:'ghars',grid:[3,3],par:7,diff:1,reveal:'غرس',
  title:T3('من غرس غرسًا','Whoever plants a tree','Wie een boom plant'),
  cards:[{id:'farmer',scene:'h2_farmer',at:0},{id:'bird',scene:'h2_e_bird',at:1},{id:'cloud',scene:'h2_cloud',at:2},{id:'man',scene:'h2_e_man',at:3},{id:'soil',scene:'h2_soil',at:5},{id:'goat',scene:'h2_e_goat',at:7}],
  goal:{powered:['bird','man','goat']},keep:['soil','cloud','bird','man','goat'],
  sol:[['peel','farmer','h2_seed','soil'],['move','soil',4],['move','cloud',1],['move','bird',3],['move','man',7],['move','goat',5]],
  hint:T3('ازرع البذرة في الأرض، وضع الأرض في الوسط تحت السحابة لتسقيها. فإذا صارت شجرة مثمرة، ضع حولها الطائر والإنسان والعنزة، كلٌّ حيث يصل إليه الثمر.',
   'Plant the seed in the earth, and put the earth in the middle under the cloud so the rain waters it. When it becomes a fruit tree, put the bird, the person and the goat around it, each where the fruit can reach it.',
   'Plant het zaadje in de aarde, en zet de aarde in het midden onder de wolk zodat de regen het water geeft. Als het een fruitboom wordt, zet dan de vogel, de mens en de geit eromheen, elk waar het fruit hem kan bereiken.'),
  learn:{h:T3('الغرس صدقة','Planting is charity','Planten is liefdadigheid'),
   ar:'مَا مِنْ مُسْلِمٍ يَغْرِسُ غَرْسًا، أَوْ يَزْرَعُ زَرْعًا، فَيَأْكُلُ مِنْهُ طَيْرٌ أَوْ إِنْسَانٌ أَوْ بَهِيمَةٌ، إِلاَّ كَانَ لَهُ بِهِ صَدَقَةٌ',key:'إِلاَّ كَانَ لَهُ بِهِ صَدَقَةٌ',
   tr:T3('','“There is no Muslim who plants a tree or sows a crop, and then a bird, a person or an animal eats from it, but it is a charity for him.”','“Er is geen moslim die een boom plant of een gewas zaait, waarna een vogel, een mens of een dier ervan eet, of het is voor hem een liefdadigheid.”'),
   p:T3('زرعتَ البذرة، وسقاها المطر فصارت شجرة، ثم أكل منها طائر وإنسان وعنزة: الثلاثة الذين ذكرهم الحديث. وكل لقمة أكلوها صدقة لمن زرع، وإن لم يعرف من أكل منها. لذلك جعل البخاري هذا الحديث أول باب في كتاب المزارعة: «فضل الزرع والغرس إذا أُكل منه».',
    'You sowed the seed, the rain watered it and it became a tree, and then a bird, a person and a goat ate from it: the three the hadith names. Every bite they took is a charity for the one who planted, even if he never knows who ate. That is why al-Bukhārī placed this hadith in the first chapter of his Book of Agriculture: “The virtue of sowing and planting when something is eaten from it”.',
    'Je zaaide het zaadje, de regen gaf het water en het werd een boom, en toen aten een vogel, een mens en een geit ervan: de drie die de hadith noemt. Elke hap die ze namen is een liefdadigheid voor wie plantte, ook als hij nooit weet wie ervan at. Daarom zette al-Bukhārī deze hadith in het eerste hoofdstuk van zijn Boek van de landbouw: “De verdienste van zaaien en planten als ervan gegeten wordt”.'),
   src:SRC('صحيح البخاري 2320، عن أنس بن مالك','Sahih al-Bukhari 2320, narrated by Anas ibn Mālik','Sahih al-Bukhari 2320, overgeleverd door Anas ibn Mālik')}},
{id:'ulya',grid:[2,3],par:5,diff:0,reveal:'عطاء',
  title:T3('اليد العليا خير من اليد السفلى','The upper hand is better than the lower hand','De hogere hand is beter dan de lagere hand'),
  cards:[{id:'r2',scene:'h2_r1',at:0},{id:'g3',scene:'h2_g2',at:1},{id:'r1',scene:'h2_r0',at:2},{id:'g1',scene:'h2_g0',at:3},{id:'g2',scene:'h2_g1',at:4},{id:'r3',scene:'h2_r2',at:5}],
  goal:{powered:['r1','r2','r3']},
  sol:[['move','g1',0],['move','g2',1],['move','g3',2],['move','r1',3]],
  hint:T3('ضع كل يد تعطي فوق يد تسأل، حيث تسقط النقود تمامًا في الكفّ.',
   'Put each giving hand above an asking hand, exactly where its coins fall into the palm.',
   'Zet elke gevende hand boven een vragende hand, precies waar de munten in de handpalm vallen.'),
  learn:{h:T3('اليد العليا','The upper hand','De hogere hand'),
   ar:'الْيَدُ الْعُلْيَا خَيْرٌ مِنَ الْيَدِ السُّفْلَى، فَالْيَدُ الْعُلْيَا هِيَ الْمُنْفِقَةُ، وَالسُّفْلَى هِيَ السَّائِلَةُ',key:'الْيَدُ الْعُلْيَا خَيْرٌ مِنَ الْيَدِ السُّفْلَى',
   tr:T3('','“The upper hand is better than the lower hand. The upper hand is the one that spends, and the lower is the one that asks.”','“De hogere hand is beter dan de lagere hand. De hogere hand is die welke geeft, en de lagere is die welke vraagt.”'),
   p:T3('وضعتَ اليد التي تعطي فوق اليد التي تسأل، فنزل العطاء من الأعلى إلى الأسفل. قال النبي ﷺ هذا وهو على المنبر يتكلّم عن الصدقة وعن التعفّف عن السؤال. فالحديث يدعو إلى أمرين: أن تعطي ما استطعت، وألّا تسأل الناس إلا لحاجة.',
    'You put each giving hand above an asking hand, so the gift came down from above. The Prophet ﷺ said this on the pulpit while speaking about charity and about not asking others. The hadith calls to two things: give what you can, and do not ask people unless you are in need.',
    'Je zette elke gevende hand boven een vragende hand, zodat de gave van boven naar beneden kwam. De Profeet ﷺ zei dit op de preekstoel, terwijl hij sprak over liefdadigheid en over niet vragen aan anderen. De hadith roept op tot twee dingen: geef wat je kunt, en vraag mensen niets tenzij je het nodig hebt.'),
   src:SRC('صحيح البخاري 1429، عن ابن عمر','Sahih al-Bukhari 1429, narrated by Ibn ʿUmar','Sahih al-Bukhari 1429, overgeleverd door Ibn ʿUmar')}},
 {id:'yuhibb',grid:[2,3],par:5,diff:0,reveal:'حبّ',
  title:T3('حتى يحبّ لأخيه','Until he loves for his brother','Tot hij voor zijn broer liefheeft'),
  cards:[{id:'you',scene:'h2_you',at:0},{id:'dark',scene:'h2_n_dark',at:1},{id:'hungry',scene:'h2_n_hungry',at:3},{id:'cold',scene:'h2_n_cold',at:5}],
  goal:{scene:{dark:'h2_n_darkOn',hungry:'h2_n_hungryOn',cold:'h2_n_coldOn'}},keep:['you','dark','hungry','cold'],
  sol:[['zoom','you'],['peel','you','h2_lamp','dark'],['peel','you','h2_loaf','hungry'],['peel','you','h2_blanket','cold']],
  hint:T3('ادخل بيتك وانظر ما فيه. أعطِ كل أخ ما تحبّه أنت لنفسك ويحتاجه هو: النور، والخبز، والدفء. أمّا الجرّة المكسورة فلا تحبّها لنفسك.',
   'Go into your home and see what is there. Give each brother something you love for yourself and he needs: light, bread, warmth. The cracked jar you would not want for yourself.',
   'Ga je huis binnen en kijk wat er is. Geef elke broer iets wat je jezelf gunt en wat hij nodig heeft: licht, brood, warmte. De gebarsten kruik zou je zelf niet willen.'),
  learn:{h:T3('من الإيمان','Part of faith','Een deel van het geloof'),
   ar:'لاَ يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',key:'حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',
   tr:T3('','“None of you truly believes until he loves for his brother what he loves for himself.”','“Niemand van jullie gelooft echt totdat hij voor zijn broer liefheeft wat hij voor zichzelf liefheeft.”'),
   p:T3('أعطيتَ إخوتك ما تحبّه لنفسك: النور لمن كان في الظلمة، والخبز للجائع، والدفء لمن يرتجف. ولم تُعطِ أحدًا الجرّة المكسورة، لأنك لا تحبّها لنفسك. وقد جعل البخاري هذا الحديث في كتاب الإيمان، تحت باب: «من الإيمان أن يحبّ لأخيه ما يحبّ لنفسه».',
    'You gave your brothers what you love for yourself: light for the one in the dark, bread for the hungry one, warmth for the one shivering. You gave no one the cracked jar, because you would not want it for yourself. Al-Bukhārī placed this hadith in his Book of Faith, under the chapter: “It is part of faith to love for your brother what you love for yourself.”',
    'Je gaf je broers wat je jezelf gunt: licht voor wie in het donker zat, brood voor wie honger had, warmte voor wie rilde. Niemand kreeg de gebarsten kruik, want die zou je zelf niet willen. Al-Bukhārī zette deze hadith in zijn Boek van het geloof, onder het hoofdstuk: “Het hoort bij het geloof dat je voor je broer liefhebt wat je voor jezelf liefhebt.”'),
   src:SRC('صحيح البخاري 13، عن أنس بن مالك','Sahih al-Bukhari 13, narrated by Anas ibn Mālik','Sahih al-Bukhari 13, overgeleverd door Anas ibn Mālik')}},
 {id:'allama',grid:[2,3],par:6,diff:1,reveal:'علّم',
  title:T3('من تعلّم القرآن وعلّمه','Whoever learns the Qur’an and teaches it','Wie de Koran leert en hem onderwijst'),
  cards:[{id:'keep',scene:'h2_keep',at:0},{id:'mushaf',scene:'h2_mushaf',at:1},{id:'s3',scene:'h2_s3',at:2},{id:'s2',scene:'h2_s2',at:3},{id:'s1',scene:'h2_s1',at:4},{id:'s4',scene:'h2_s4',at:5}],
  goal:{powered:['s4']},
  sol:[['move','mushaf',0],['move','s1',1],['move','s2',2],['move','s3',5],['move','s4',4]],
  hint:T3('يتعلّم الأول من المصحف، ثم يعلّم الذي بعده، وهكذا حتى يصل القرآن إلى الطفل. انتبه إلى المتعلّم الذي يأخذ ولا يعطي أحدًا: إن وضعته في الطريق انقطع.',
   'The first learns from the mushaf, then teaches the next, and so on until the Qur’an reaches the child. Watch out for the learner who takes but gives to no one: put him in the chain and it stops.',
   'De eerste leert uit de mushaf en onderwijst dan de volgende, en zo verder tot de Koran het kind bereikt. Let op de leerling die neemt maar aan niemand geeft: zet je hem in de keten, dan stopt die.'),
  learn:{h:T3('خيركم','The best of you','De besten onder jullie'),
   ar:'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',key:'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
   tr:T3('','“The best of you are those who learn the Qur’an and teach it.”','“De besten onder jullie zijn zij die de Koran leren en hem onderwijzen.”'),
   p:T3('أوصلتَ القرآن من المصحف إلى الطفل: كل من تعلّمه علّمه لمن بعده، فصار خيرًا ممن تعلّم فقط. وروى البخاري أن أبا عبد الرحمن السلمي، راوي هذا الحديث عن عثمان، جلس يُقرئ الناس القرآن سنين طويلة، وقال: «وذاك الذي أقعدني مقعدي هذا».',
    'You carried the Qur’an from the mushaf to the child: everyone who learned it taught it to the next, and so was better than one who only learned. Al-Bukhārī reports that Abū ʿAbd ar-Raḥmān as-Sulamī, who narrated this hadith from ʿUthmān, sat teaching people the Qur’an for many years, and said: “That is what has kept me sitting in this seat of mine.”',
    'Je bracht de Koran van de mushaf naar het kind: ieder die hem leerde gaf hem door aan de volgende, en was daarmee beter dan wie alleen leerde. Al-Bukhārī vertelt dat Abū ʿAbd ar-Raḥmān as-Sulamī, die deze hadith van ʿUthmān overleverde, jarenlang mensen de Koran leerde, en zei: “Dat is wat mij op deze plek heeft laten zitten.”'),
   src:SRC('صحيح البخاري 5027، عن عثمان بن عفان','Sahih al-Bukhari 5027, narrated by ʿUthmān ibn ʿAffān','Sahih al-Bukhari 5027, overgeleverd door ʿUthmān ibn ʿAffān')}}
 ]});
})();
