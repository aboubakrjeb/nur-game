/* Nūr puzzle content: Hadith, levels 6 and up (pz-hadith2.js)
   The player does what the hadith says, so the hadith at the end names what they did.
   Hadith texts and numbers as on sunnah.com. Uses NurPZ.kit from pz-chapters.js and pz-kit2.js. */
(function(){
'use strict';
if(!window.NurPZ||!NurPZ.kit||!NurPZ.kit.person)return;
const {T3,AR,arch,f1,SRC,stars,person,trail,coin,glow,stream,hills,date}=NurPZ.kit;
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

/* =====================================================================
   11 · Seven whom Allah shades on the Day when there is no shade but His (Bukhari 660)
   Each of the seven is accepted into the shade; the two others are not.
   ===================================================================== */
const svBg=`<rect width="300" height="300" fill="url(#pzwall)"/><rect y="250" width="300" height="50" fill="#cdb98f"/>`;
const tag=(t,c='#5a3a10')=>AR(150,46,20,t,c,'text-anchor="middle"');
const SV={
 imam:{lab:T3('إمام عادل','A just ruler','Een rechtvaardige leider'),d:`${person(150,250,1.4,'#1d3f86',{mood:'glad'})}<path d="M70,140H230M150,120V140M80,140l-14,40h28ZM220,140l-14,40h28Z" stroke="#8a6a2a" stroke-width="4" fill="#e2ac46"/>${tag('إِمَامٌ عَادِلٌ')}`},
 shab:{lab:T3('شابّ نشأ في عبادة ربّه','A young man who grew up worshipping his Lord','Een jongeman die opgroeide met het aanbidden van zijn Heer'),d:`<path d="M80,262L100,190H200L220,262Z" fill="#147a72"/>${person(150,250,1.1,'#f4f1ea',{mood:'glad'})}${tag('شَابٌّ نَشَأَ فِي عِبَادَةِ رَبِّهِ')}`},
 masjid:{lab:T3('رجل قلبه معلّق في المساجد','A man whose heart is attached to the mosques','Een man wiens hart aan de moskeeën hangt'),d:`<rect x="150" y="130" width="120" height="120" fill="#efe2c2"/><path d="M170,130C170,90 250,90 250,130Z" fill="#147a72"/>${person(90,250,1.2,'#7a4a2a',{mood:'glad'})}<path d="M100,170C130,150 150,160 170,180" stroke="#b8542e" stroke-width="3" fill="none" stroke-dasharray="4 5"/><path d="M96,176c-6,-8 4,-14 8,-6c4,-8 14,-2 8,6l-8,8Z" fill="#b8542e"/>${tag('قَلْبُهُ مُعَلَّقٌ فِي المَسَاجِدِ')}`},
 tahab:{lab:T3('رجلان تحابّا في الله','Two men who loved each other for the sake of Allah','Twee mannen die elkaar liefhadden om Allah'),d:`${person(110,250,1.2,'#1d3f86',{mood:'glad'})}${person(190,250,1.2,'#147a72',{mood:'glad'})}<path d="M144,150c-8,-12 6,-20 12,-10c6,-10 20,-2 12,10l-12,12Z" fill="#e05a6a"/>${tag('تَحَابَّا فِي اللَّهِ')}`},
 khaf:{lab:T3('رجل دُعي إلى الحرام فقال: إني أخاف الله','A man called to wrongdoing who said: I fear Allah','Een man die tot het verbodene werd geroepen en zei: ik vrees Allah'),d:`${person(150,250,1.3,'#5a4a7a')}<path d="M60,170h50M60,170l12,-10M60,170l12,10" stroke="#5a3a10" stroke-width="4" fill="none"/>${AR(230,150,22,'لَا','#b8542e','text-anchor="middle"')}${tag('إِنِّي أَخَافُ اللَّهَ')}`},
 sirr:{lab:T3('رجل تصدّق فأخفى صدقته','A man who gave charity in secret','Een man die in het geheim liefdadigheid gaf'),d:`${person(110,250,1.2,'#147a72')}<path d="M140,206h40" stroke="#c98f62" stroke-width="10" stroke-linecap="round"/>${coin(196,206,12)}${person(230,256,.8,'#8a6a5a',{mood:'glad'})}<path d="M70,196C60,190 60,220 76,214" stroke="#5a3a10" stroke-width="3" fill="none" opacity=".5"/>${tag('أَخْفَى صَدَقَتَهُ')}`},
 dhikr:{lab:T3('رجل ذكر الله خاليًا ففاضت عيناه','A man who remembered Allah alone and his eyes overflowed','Een man die Allah alleen gedacht en wiens ogen overliepen'),d:`<rect width="300" height="250" fill="#1d2a50" opacity=".85"/>${stars(14,200,4)}${person(150,250,1.4,'#f4f1ea')}<path d="M144,152v8M156,152v8" stroke="#9fd3ff" stroke-width="3"/>${tag('ذَكَرَ اللَّهَ خَالِيًا','#fff1c4')}`},
 riya:{lab:T3('رجل تصدّق ليراه الناس','A man who gave charity to be seen by people','Een man die liefdadigheid gaf om door mensen gezien te worden'),d:`${person(150,250,1.3,'#b8542e')}${coin(110,150,16)}${coin(190,140,16)}${[60,240].map(x=>person(x,256,.7,'#8a8a8a')).join('')}<path d="M120,110l-20,-20M180,110l20,-20M150,104V80" stroke="#e2ac46" stroke-width="3"/>${tag('لِيَرَاهُ النَّاسُ','#8a3a1a')}`},
 zalim:{lab:T3('حاكم ظالم','An unjust ruler','Een onrechtvaardige leider'),d:`${person(150,250,1.4,'#3a2a2a')}<path d="M70,160H230M80,160l-6,40h28ZM220,160l-34,30h28Z" stroke="#5a3a10" stroke-width="4" fill="#7a6a5a"/>${tag('حَاكِمٌ ظَالِمٌ','#8a3a1a')}`}};
const SEVEN=['imam','shab','masjid','tahab','khaf','sirr','dhikr'];
for(const k in SV)S['h_sv_'+k]={label:SV[k].lab,art:`${svBg}${SV[k].d}`};
const shadeArt=n=>`<rect width="300" height="300" fill="${n>=7?'#f2d79a':'#f0b060'}"/>${n>=7?glow(150,150,170,.7):''}${n<7?`<circle cx="260" cy="40" r="60" fill="#fff1c4" opacity=".8"/>`:''}
 <path d="M10,110C60,40 240,40 290,110Z" fill="#147a72" opacity="${.35+n*.09}"/><rect x="10" y="110" width="280" height="150" fill="#0b4a44" opacity="${.08+n*.04}"/>
 ${[...Array(7)].map((_,i)=>`<g opacity="${i<n?1:.25}">${person(40+i*37,230,.62,['#1d3f86','#f4f1ea','#7a4a2a','#147a72','#5a4a7a','#147a72','#f4f1ea'][i],{mood:i<n?'glad':''})}</g>`).join('')}
 ${AR(150,286,20,n>=7?'سَبْعَةٌ يُظِلُّهُمُ اللَّهُ':`${n} مِنْ 7`,'#0b1430','text-anchor="middle"')}`;
for(let n=0;n<=7;n++)S['h_sv_s'+n]={label:n<7?T3('ظلّ يوم لا ظلّ إلا ظلّه','Shade on the Day when there is no shade but His','Schaduw op de Dag waarop er geen schaduw is dan de Zijne'):T3('سبعة في الظلّ','Seven in the shade','Zeven in de schaduw'),art:shadeArt(n),...(n<7?{accept:Object.fromEntries(SEVEN.map(k=>['h_sv_'+k,'h_sv_s'+(n+1)]))}:{})};

/* =====================================================================
   12 · Every joint owes a charity each day the sun rises (Bukhari 2989)
   A deed passes the day's light on only once it is done.
   ===================================================================== */
NurPZ.kinds({sadaqa:'#ffd98a'});
const D4=[{e:'l',at:150,k:'sadaqa'},{e:'r',at:150,k:'sadaqa'},{e:'t',at:150,k:'sadaqa'},{e:'b',at:150,k:'sadaqa'}];
const dayBg=done=>`<rect width="300" height="300" fill="${done?'#f6e0a0':'url(#pzday)'}"/>${done?glow(150,150,150,.5):''}<rect y="240" width="300" height="60" fill="url(#pzsand)"/>`;
const DEED={
 adl:{lab:[T3('رجلان يختصمان','Two men quarrelling','Twee mannen die ruziën'),T3('عدل بين اثنين','He judged fairly between two','Hij oordeelde eerlijk tussen twee')],w:'يَعْدِلُ بَيْنَ الاثْنَيْنِ',
  a:d=>`${person(70,250,1,'#1d3f86',{mood:d?'glad':'sad'})}${person(230,250,1,'#b8542e',{mood:d?'glad':'sad'})}${person(150,250,1.2,'#147a72')}${d?`<path d="M110,120H190M150,100V120M116,120l-10,24h20ZM184,120l-10,24h20Z" stroke="#8a6a2a" stroke-width="3" fill="#e2ac46"/>`:`<path d="M96,160l20,-10M204,160l-20,-10" stroke="#8a3a1a" stroke-width="4"/>`}`},
 daba:{lab:[T3('رجل لا يقدر على رفع متاعه','A man who cannot lift his load','Een man die zijn last niet kan optillen'),T3('أعانه على دابّته','He helped him with his mount','Hij hielp hem met zijn rijdier')],w:'يُعِينُ الرَّجُلَ عَلَى دَابَّتِهِ',
  a:d=>`<g transform="translate(200 250)"><ellipse cx="0" cy="-40" rx="44" ry="22" fill="#a08060"/><path d="M38,-50C50,-66 56,-80 64,-82" stroke="#a08060" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-30,-22V0M-10,-20V0M14,-20V0M32,-22V0" stroke="#806040" stroke-width="7"/>${d?`<rect x="-30" y="-84" width="56" height="30" rx="4" fill="#c9a467" stroke="#7a5a2a" stroke-width="2"/>`:''}</g>${d?'':`<rect x="40" y="220" width="56" height="30" rx="4" fill="#c9a467" stroke="#7a5a2a" stroke-width="2"/>`}${person(100,250,1.1,'#5a4a7a',{mood:d?'glad':'sad'})}${d?person(150,250,1,'#147a72',{mood:'glad'}):''}`},
 kalima:{lab:[T3('رجل حزين','A sad man','Een verdrietige man'),T3('كلمة طيّبة','A good word','Een goed woord')],w:'الكَلِمَةُ الطَّيِّبَةُ',
  a:d=>`${person(200,250,1.2,'#5a4a7a',{mood:d?'glad':'sad'})}${d?person(90,250,1.2,'#147a72',{mood:'glad'})+`<rect x="40" y="90" width="120" height="44" rx="14" fill="#fff6dc"/><path d="M90,134l-6,14l18,-14Z" fill="#fff6dc"/>${AR(100,120,18,'جَزَاكَ اللَّهُ خَيْرًا','#2a1d14','text-anchor="middle"')}`:''}`},
 khutwa:{lab:[T3('الطريق إلى المسجد','The way to the mosque','De weg naar de moskee'),T3('كل خطوة إلى الصلاة','Every step to the prayer','Elke stap naar het gebed')],w:'كُلُّ خَطْوَةٍ إِلَى الصَّلَاةِ',
  a:d=>`<rect x="200" y="130" width="90" height="110" fill="#efe2c2"/><path d="M215,130C215,96 275,96 275,130Z" fill="#147a72"/>${d?[40,80,120,160].map((x,i)=>`<ellipse cx="${x}" cy="${262-(i%2)*8}" rx="8" ry="4" fill="#8a6a3a"/><circle cx="${x}" cy="${232-(i%2)*8}" r="6" fill="#e2ac46"/>`).join('')+person(180,250,.9,'#147a72',{mood:'glad'}):person(50,250,.9,'#147a72')}`},
 adha:{lab:[T3('حجر في الطريق','A rock in the road','Een steen op de weg'),T3('أماط الأذى عن الطريق','He removed the harm from the road','Hij haalde het schadelijke van de weg')],w:'يُمِيطُ الأَذَى عَنِ الطَّرِيقِ',
  a:d=>`<path d="M0,262H300" stroke="#cdb98f" stroke-width="30"/>${d?`<path d="M30,270l20,-24l26,6l6,20Z" fill="#8a7a6a"/>${person(150,250,1,'#147a72',{mood:'glad'})}`:`<path d="M120,272l30,-40l40,10l10,32Z" fill="#8a7a6a" stroke="#5a4a3a" stroke-width="3"/>`}`}};
for(const k in DEED){const o=DEED[k];
 S['h_jt_'+k]={label:o.lab[0],art:`${dayBg(0)}${o.a(0)}${AR(150,46,18,'؟','#5a3a10','text-anchor="middle"')}`,ports:D4,sink:1,tap:[{x:150,y:180,r:110,set:'h_jt_'+k+'D'}]};
 S['h_jt_'+k+'D']={label:o.lab[1],art:(c,x)=>`${dayBg(x.on)}${o.a(1)}${AR(150,46,18,o.w,'#5a3a10','text-anchor="middle"')}${AR(150,74,18,'صَدَقَةٌ','#147a72','text-anchor="middle"')}`,ports:D4}}
S.h_jt_mock={label:T3('رجل يسخر من الناس','A man mocking people','Een man die mensen bespot'),art:`${dayBg(0)}${person(110,250,1.2,'#8a3a3a')}${person(210,250,1,'#5a4a7a',{mood:'sad'})}<rect x="40" y="90" width="120" height="40" rx="14" fill="#e8cfc0"/>${AR(100,118,18,'هَا هَا!','#8a3a1a','text-anchor="middle"')}`,ports:D4,sink:1};
const sunrise=`<rect width="300" height="300" fill="url(#pzdawn)"/>${glow(150,200,120,.9)}<circle cx="150" cy="210" r="46" fill="#ffd060"/>${hills('#6a5a4a','#5a4a3a')}${AR(150,70,20,'كُلَّ يَوْمٍ تَطْلُعُ فِيهِ الشَّمْسُ','#fff1c4','text-anchor="middle"')}`;
S.h_jt_sun={label:T3('يوم جديد تطلع فيه الشمس','A new day: the sun rises','Een nieuwe dag: de zon komt op'),art:sunrise,src:['sadaqa'],ports:D4};
const bones=on=>`<rect width="300" height="300" fill="${on?'#f6e0a0':'url(#pzpaper)'}"/>${on?glow(150,150,150,.7):''}<g stroke="${on?'#e2ac46':'#b8a888'}" stroke-width="7" stroke-linecap="round" fill="none"><circle cx="150" cy="70" r="24"/><path d="M150,94V180M150,110L104,150L90,196M150,110L196,150L210,196M150,180L120,230L116,276M150,180L180,230L184,276"/></g>${[[104,150],[196,150],[120,230],[180,230],[150,110],[150,180]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="${on?'#ffd98a':'#d8c8a8'}"/>`).join('')}${AR(150,292,16,on?'كُلُّ سُلَامَى عَلَيْهِ صَدَقَةٌ':'سُلَامَى: المَفَاصِل','#5a3a10','text-anchor="middle"')}`;
S.h_jt_body={label:T3('مفاصل الجسد','The joints of the body','De gewrichten van het lichaam'),art:(c,x)=>bones(x.on),ports:D4,sink:1};

/* =====================================================================
   13 · A believer is not stung twice from the same hole (Bukhari 6133)
   ===================================================================== */
NurPZ.kinds({mashy:'#e9c98a'});
const sandT=`<rect width="300" height="300" fill="url(#pzsand)"/>${[...Array(14)].map((_,i)=>`<circle cx="${(i*67)%300}" cy="${(i*103)%300}" r="${2+(i%3)}" fill="#b39660"/>`).join('')}`;
const PE={l:[0,150],r:[300,150],t:[150,0],b:[150,300]};
const roadT=(a,b,on)=>`${sandT}<path d="M${PE[a]}Q150,150 ${PE[b]}" stroke="#8a6a3a" stroke-width="78" fill="none"/><path d="M${PE[a]}Q150,150 ${PE[b]}" stroke="#e6d2a6" stroke-width="66" fill="none"/>${trail(`M${PE[a]}Q150,150 ${PE[b]}`,on,'#e9c98a')}`;
for(const [a,b] of [['l','r'],['l','b'],['t','r'],['l','t'],['b','r']])S['h_jr_'+a+b]={label:T3('طريق في الرمل','A path in the sand','Een pad in het zand'),art:(c,x)=>roadT(a,b,x.on),ports:[{e:a,at:150,k:'mashy'},{e:b,at:150,k:'mashy'}]};
const holeT=stung=>`${roadT('l','r',stung)}<ellipse cx="150" cy="170" rx="34" ry="16" fill="#2a1a0a"/><path d="M130,168c10,-20 30,-20 40,-4" stroke="#6a7a2a" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="170" cy="162" r="5" fill="#6a7a2a"/>
 ${stung?`<circle cx="150" cy="120" r="46" fill="#b8542e" opacity=".25"/>${AR(150,80,22,'لُدِغَ هُنَا!','#8a3a1a','text-anchor="middle"')}`:AR(150,80,20,'جُحْرٌ','#5a3a10','text-anchor="middle"')}`;
S.h_jr_hole={label:T3('جحر فيه عقرب','A hole with a scorpion in it','Een hol met een schorpioen erin'),art:(c,x)=>holeT(x.on),ports:[{e:'l',at:150,k:'mashy'},{e:'r',at:150,k:'mashy'}],sink:1};
S.h_jr_start={label:T3('مسافر لُدغ من هذا الجحر مرّة','A traveller once stung at this hole','Een reiziger die bij dit hol al eens gestoken werd'),art:`${sandT}<path d="M150,150H300" stroke="#cdb98f" stroke-width="70"/>${person(120,220,1.3,'#147a72')}<path d="M100,160c-4,6 -4,12 2,14" stroke="#b8542e" stroke-width="4" fill="none"/>${AR(150,60,18,'لُدِغْتُ مَرَّةً','#5a3a10','text-anchor="middle"')}`,src:['mashy'],ports:[{e:'r',at:150,k:'mashy'}]};
const homeT=on=>`<rect width="300" height="300" fill="${on?'#f2d79a':'url(#pzday)'}"/>${on?glow(150,150,150,.6):''}<rect y="180" width="300" height="120" fill="url(#pzsand)"/><path d="M0,150H120" stroke="#cdb98f" stroke-width="70"/><rect x="140" y="100" width="130" height="120" fill="#efe2c2" stroke="#b39660" stroke-width="3"/><path d="${arch(185,160,40,220)}" fill="#6f4228"/>${on?person(110,220,1.1,'#147a72',{mood:'glad'})+AR(150,60,20,'وَصَلَ سَالِمًا','#5a3a10','text-anchor="middle"'):''}`;
S.h_jr_home={label:T3('البيت','Home','Thuis'),art:homeT(0),ports:[{e:'l',at:150,k:'mashy'}],sink:1,power:[{k:'mashy',to:'h_jr_homeOn'}]};
S.h_jr_homeOn={label:T3('وصل سالمًا من طريق آخر','He arrived safely by another way','Hij kwam veilig aan via een andere weg'),art:homeT(1),ports:S.h_jr_home.ports,sink:1};

/* =====================================================================
   14 · Make things easy and do not make them hard; give good news and do not drive people away (Bukhari 69)
   ===================================================================== */
NurPZ.kinds({yusr:'#9fe3c8'});
const Y4=[{e:'l',at:150,k:'yusr'},{e:'r',at:150,k:'yusr'},{e:'t',at:150,k:'yusr'},{e:'b',at:150,k:'yusr'}];
const say=(t,good,on)=>`<rect width="300" height="300" fill="${on?'#f2e2bc':'url(#pzwall)'}"/>${on?glow(150,150,140,.5):''}<rect y="250" width="300" height="50" fill="#cdb98f"/>${person(70,260,1,'#147a72',{mood:good?'glad':'sad'})}
 <rect x="110" y="70" width="178" height="110" rx="18" fill="${good?'#fff6dc':'#e8cfc0'}" stroke="${good?'#9fe3c8':'#b8542e'}" stroke-width="3"/><path d="M120,170l-24,30l44,-26Z" fill="${good?'#fff6dc':'#e8cfc0'}"/>${t.map((l,i)=>AR(199,110+i*34,19,l,good?'#2a1d14':'#8a3a1a','text-anchor="middle"')).join('')}`;
const YS={
 e1:{g:1,t:['صَلِّ مَعَنَا','وَتَعَلَّمْ شَيْئًا فَشَيْئًا'],lab:T3('يسّر: تعلّم شيئًا فشيئًا','Make it easy: learn a little at a time','Maak het makkelijk: leer beetje bij beetje')},
 e2:{g:1,t:['اللَّهُ غَفُورٌ رَحِيمٌ'],lab:T3('بشّر: الله غفور رحيم','Give good news: Allah is Forgiving, Merciful','Geef goed nieuws: Allah is Vergevend, Barmhartig')},
 e3:{g:1,t:['أَهْلًا وَسَهْلًا!'],lab:T3('ترحيب وابتسامة','A welcome and a smile','Een welkom en een glimlach')},
 h1:{g:0,t:['احْفَظْ كُلَّ شَيْءٍ','اليَوْمَ!'],lab:T3('عسّر: احفظ كل شيء اليوم','Make it hard: memorise everything today','Maak het zwaar: leer alles vandaag uit je hoofd')},
 h2:{g:0,t:['لَنْ يَغْفِرَ اللَّهُ لَكَ'],lab:T3('نفّر: لن يغفر الله لك','Drive away: Allah will never forgive you','Jaag weg: Allah zal je nooit vergeven')},
 h3:{g:0,t:['أَخْطَأْتَ! اخْرُجْ'],lab:T3('صراخ عند الخطأ','Shouting at a mistake','Schreeuwen bij een fout')}};
for(const k in YS){const o=YS[k];S['h_ys_'+k]={label:o.lab,art:o.g?(c,x)=>say(o.t,1,x.on):say(o.t,0,0),ports:Y4,...(o.g?{}:{sink:1})}}
const newArt=`<rect width="300" height="300" fill="url(#pzday)"/><rect y="230" width="300" height="70" fill="url(#pzsand)"/>${person(150,250,1.5,'#7a4a2a')}${AR(150,60,22,'رَجُلٌ جَدِيدٌ يُرِيدُ أَنْ يَتَعَلَّمَ','#0b1430','text-anchor="middle"')}`;
S.h_ys_new={label:T3('رجل جديد يريد أن يتعلّم','A newcomer who wants to learn','Een nieuwkomer die wil leren'),art:newArt,src:['yusr'],ports:Y4};
const mqArt=on=>`<rect width="300" height="300" fill="${on?'#f2d79a':'url(#pzday)'}"/>${on?glow(150,150,160,.6):''}<rect y="240" width="300" height="60" fill="#c9b07a"/><rect x="50" y="130" width="200" height="110" fill="#efe2c2"/><path d="M90,130C90,70 210,70 210,130Z" fill="#147a72"/><path d="${arch(130,180,40,240)}" fill="#5a3420"/>
 ${on?[90,150,210].map((x,i)=>person(x,250,.7,['#7a4a2a','#147a72','#1d3f86'][i],{mood:'glad'})).join('')+AR(150,40,20,'يَسِّرُوا وَلَا تُعَسِّرُوا','#0b1430','text-anchor="middle"'):''}`;
S.h_ys_mq={label:T3('المسجد','The mosque','De moskee'),art:mqArt(0),ports:Y4,sink:1,power:[{k:'yusr',to:'h_ys_mqOn'}]};
S.h_ys_mqOn={label:T3('عاد إلى المسجد فرحًا','He came back to the mosque, happy','Hij kwam blij terug naar de moskee'),art:mqArt(1),ports:Y4,sink:1};

/* =====================================================================
   15 · The people of the ship: those above hold the hands of those below (Bukhari 2493)
   ===================================================================== */
NurPZ.kinds({ma2:'#9fd3ff'});
const hull=(top)=>`<rect width="300" height="300" fill="${top?'url(#pzday)':'#3a2a1a'}"/>${top?`<rect y="230" width="300" height="70" fill="url(#pzwater)"/>`:''}<rect y="${top?200:0}" width="300" height="${top?40:300}" fill="${top?'#8a5a30':'#5a3a20'}"/>${top?'':[0,1,2,3].map(i=>`<path d="M0,${70*i+40}H300" stroke="#3a2414" stroke-width="3"/>`).join('')}`;
const bucketArt=`${hull(1)}<path d="M60,200V60" stroke="#6a4a2a" stroke-width="8"/><path d="M60,60H160V120" stroke="#3a2a1a" stroke-width="3" fill="none"/><path d="M140,120h40l-6,34h-28Z" fill="#8a6a3a" stroke="#3a2a1a" stroke-width="2"/><ellipse cx="160" cy="124" rx="18" ry="5" fill="url(#pzwater)"/>${person(230,200,1,'#1d3f86')}${AR(150,40,20,'اسْتَقَوْا مِنَ المَاءِ','#0b1430','text-anchor="middle"')}<path d="M276,150H300" stroke="#9fd3ff" stroke-width="5"/>`;
S.h_sf_bucket={label:T3('أعلى السفينة: دلو من البحر','The top of the ship: a bucket from the sea','Het bovendek: een emmer uit de zee'),art:bucketArt,src:['ma2'],ports:[{e:'r',at:150,k:'ma2'}]};
const upArt=(hold)=>`${hull(1)}${person(110,200,1.2,'#147a72',{mood:hold?'glad':''})}${person(200,200,1.2,'#7a2a4a',{mood:hold?'glad':''})}
 ${hold?`<path d="M150,180V300" stroke="#c98f62" stroke-width="12" stroke-linecap="round"/><path d="M150,200V300" stroke="#9fd3ff" stroke-width="4" stroke-dasharray="6 6"/>${AR(150,46,20,'أَخَذُوا عَلَى أَيْدِيهِمْ','#147a72','text-anchor="middle"')}<path d="M276,150H300" stroke="#9fd3ff" stroke-width="5"/>`:`<path d="M60,120l20,10M240,120l-20,10" stroke="#5a3a10" stroke-width="3"/>${AR(150,46,20,'تَرَكُوهُمْ وَمَا أَرَادُوا؟','#8a3a1a','text-anchor="middle"')}`}<path d="M0,150H24" stroke="#9fd3ff" stroke-width="5"/>`;
const UP=[{e:'l',at:150,k:'ma2'}],UPH=[{e:'l',at:150,k:'ma2'},{e:'r',at:150,k:'ma2'},{e:'b',at:150,k:'ma2'}];
S.h_sf_up={label:T3('أهل أعلى السفينة لا يبالون','The people on top do not care','De mensen boven trekken zich er niets van aan'),art:upArt(0),ports:UP,sink:1,tap:[{x:150,y:150,r:120,set:'h_sf_upH'}]};
S.h_sf_upH={label:T3('أهل الأعلى يأخذون على أيدي من تحتهم','The people on top hold the hands of those below','De mensen boven houden de handen vast van wie onder hen zit'),art:upArt(1),ports:UPH,tap:[{x:150,y:150,r:120,set:'h_sf_up'}]};
const lowArt=ok=>`${hull(0)}${ok?glow(150,150,140,.5):''}${person(110,270,1.2,'#5a4a7a',{mood:ok?'glad':''})}${person(200,270,1.2,'#8a6a3a',{mood:ok?'glad':''})}
 ${ok?`<path d="M150,0V60" stroke="#9fd3ff" stroke-width="6"/><path d="M140,60h20l-4,24h-12Z" fill="#8a6a3a"/>${AR(150,130,20,'نَجَوْا جَمِيعًا','#ffe3a0','text-anchor="middle"')}<path d="M60,286l16,-30" stroke="#8a8a90" stroke-width="5"/>`
 :`<path d="M236,286V230" stroke="#8a8a90" stroke-width="6"/><path d="M226,230h20" stroke="#8a8a90" stroke-width="6"/><circle cx="236" cy="292" r="5" fill="#9fd3ff"/>${AR(150,130,18,'لَوْ أَنَّا خَرَقْنَا فِي نَصِيبِنَا خَرْقًا','#ffe3a0','text-anchor="middle"')}`}`;
S.h_sf_low={label:T3('أسفل السفينة: يريدون خرقها ليأخذوا الماء','The bottom of the ship: they want to make a hole to get water','Onderin het schip: ze willen een gat maken om water te halen'),art:lowArt(0),ports:[{e:'t',at:150,k:'ma2'}],sink:1,power:[{k:'ma2',to:'h_sf_lowOk'}]};
S.h_sf_lowOk={label:T3('جاءهم الماء فتركوا الخرق','The water reached them, so they left the drilling','Het water bereikte hen, dus ze lieten het boren'),art:lowArt(1),ports:S.h_sf_low.ports,sink:1};

/* =====================================================================
   16 · Whoever believes in Allah and the Last Day: does not harm his neighbour, honours his guest, says good or stays silent (Bukhari 6018)
   ===================================================================== */
NurPZ.kinds({iman:'#9fe3c8'});
const H4=k=>[{e:'l',at:150,k},{e:'r',at:150,k},{e:'t',at:150,k},{e:'b',at:150,k}];
const homeBg=on=>`<rect width="300" height="300" fill="${on?'#f2e2bc':'url(#pzwall)'}"/>${on?glow(150,150,140,.4):''}<rect y="250" width="300" height="50" fill="#cdb98f"/>`;
const JD={
 jar:{s:['bad','good'],lab:{bad:T3('يؤذي جاره بالضجيج','Bothering his neighbour with noise','Zijn buurman lastigvallen met lawaai'),good:T3('لا يؤذي جاره','Not harming his neighbour','Zijn buurman geen kwaad doen')},w:{bad:'يُؤْذِي جَارَهُ',good:'فَلَا يُؤْذِ جَارَهُ'},
  a:s=>`<rect x="20" y="110" width="110" height="140" fill="#efe2c2"/><rect x="170" y="110" width="110" height="140" fill="#e8d8b8"/><path d="M150,110V250" stroke="#8a6a3a" stroke-width="6"/>${person(75,250,1,'#1d3f86',{mood:s==='good'?'glad':''})}${person(225,250,1,'#7a2a4a',{mood:s==='good'?'glad':'sad'})}${s==='bad'?[0,1,2].map(i=>`<path d="M${108+i*14},${140-i*6}a${14+i*10},${14+i*10} 0 0 1 0,${28+i*20}" stroke="#b8542e" stroke-width="4" fill="none"/>`).join(''):`<path d="M150,104c-14,-12 -26,-22 -26,-32c0,-12 18,-14 26,-2c8,-12 26,-10 26,2c0,10 -12,20 -26,32Z" fill="#d0546a"/>`}`},
 dayf:{s:['bad','good'],lab:{bad:T3('ضيف عند الباب ولا أحد يستقبله','A guest at the door and no one welcomes him','Een gast aan de deur en niemand verwelkomt hem'),good:T3('أكرم ضيفه','He honoured his guest','Hij eerde zijn gast')},w:{bad:'ضَيْفٌ عِنْدَ البَابِ',good:'فَلْيُكْرِمْ ضَيْفَهُ'},
  a:s=>`<path d="${arch(30,140,80,250)}" fill="#6f4228"/>${person(70,250,1,'#7a4a2a',{mood:s==='good'?'glad':''})}${s==='good'?`${person(170,250,1,'#1d3f86',{mood:'glad'})}<ellipse cx="240" cy="230" rx="40" ry="12" fill="#b8892f"/>${[220,240,260].map(x=>`<circle cx="${x}" cy="222" r="8" fill="#d8a45a"/>`).join('')}<path d="M226,206c0,-10 8,-10 8,0M246,204c0,-10 8,-10 8,0" stroke="#e0e0e0" stroke-width="2" fill="none"/>`:''}`},
 kalam:{s:['bad','good','samt'],lab:{bad:T3('كلام سيّئ','A bad word','Een slecht woord'),good:T3('قال خيرًا','He said something good','Hij zei iets goeds'),samt:T3('سكت','He kept silent','Hij zweeg')},w:{bad:'كَلَامٌ سَيِّئٌ',good:'فَلْيَقُلْ خَيْرًا',samt:'أَوْ لِيَصْمُتْ'},
  a:s=>`${person(90,250,1.3,'#1d3f86',{mood:s==='bad'?'':'glad'})}${person(220,250,1.1,'#3f7a3a',{mood:s==='bad'?'sad':'glad'})}${s==='samt'?`<path d="M80,180h20" stroke="#2a1d14" stroke-width="3"/><circle cx="130" cy="130" r="18" fill="#fff6dc"/>${AR(130,138,20,'…','#5a3a10','text-anchor="middle"')}`:`<rect x="110" y="96" width="130" height="44" rx="14" fill="${s==='bad'?'#e8cfc0':'#fff6dc'}"/><path d="M120,140l-12,18l30,-18Z" fill="${s==='bad'?'#e8cfc0':'#fff6dc'}"/>${AR(175,126,18,s==='bad'?'أَنْتَ غَبِيّ!':'بَارَكَ اللَّهُ فِيكَ',s==='bad'?'#8a3a1a':'#2a1d14','text-anchor="middle"')}`}`}};
for(const k in JD){const o=JD[k];o.s.forEach((s,i)=>{const good=s!=='bad';
 S['h_jd_'+k+'_'+s]={label:o.lab[s],art:(c,x)=>`${homeBg(good&&x.on)}${o.a(s)}${AR(150,50,20,o.w[s],good?'#147a72':'#8a3a1a','text-anchor="middle"')}`,ports:H4('iman'),...(good?{}:{sink:1}),tap:[{x:150,y:170,r:130,set:'h_jd_'+k+'_'+o.s[(i+1)%o.s.length]}]}})}
S.h_jd_iman={label:T3('من كان يؤمن بالله واليوم الآخر','Whoever believes in Allah and the Last Day','Wie in Allah en de Laatste Dag gelooft'),art:`<rect width="300" height="300" fill="url(#pzday)"/>${glow(150,150,130,.7)}<rect x="40" y="90" width="220" height="120" rx="16" fill="#fff6dc" opacity=".9"/>${AR(150,140,20,'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ','#147a72','text-anchor="middle"')}${AR(150,180,20,'وَالْيَوْمِ الآخِرِ','#147a72','text-anchor="middle"')}`,src:['iman'],ports:H4('iman')};
const streetArt=on=>`<rect width="300" height="300" fill="${on?'#f2d79a':'url(#pzday)'}"/>${on?glow(150,150,160,.6):''}<rect y="230" width="300" height="70" fill="url(#pzsand)"/>${[40,110,190,260].map((x,i)=>`<rect x="${x-30}" y="${120+(i%2)*20}" width="60" height="${110-(i%2)*20}" fill="${['#efe2c2','#e8d8b8','#efe2c2','#e8d8b8'][i]}"/>`).join('')}${on?[70,150,230].map((x,i)=>person(x,262,.7,['#1d3f86','#7a2a4a','#3f7a3a'][i],{mood:'glad'})).join('')+AR(150,60,20,'حَيٌّ آمِنٌ سَعِيدٌ','#5a3a10','text-anchor="middle"'):AR(150,60,20,'الحَيّ','#5a3a10','text-anchor="middle"')}`;
S.h_jd_end={label:T3('الحيّ','The neighbourhood','De buurt'),art:streetArt(0),ports:H4('iman'),sink:1,power:[{k:'iman',to:'h_jd_endOn'}]};
S.h_jd_endOn={label:T3('حيّ آمن سعيد','A safe, happy neighbourhood','Een veilige, blije buurt'),art:streetArt(1),ports:H4('iman'),sink:1};

/* =====================================================================
   17 · The Muslim is the one from whose tongue and hand the Muslims are safe (Bukhari 10)
   Each man has two taps: his mouth and his hand.
   ===================================================================== */
NurPZ.kinds({salim:'#9fe3c8'});
const lsArt=(t,h,on,robe)=>`<rect width="300" height="300" fill="${on?'#f2e2bc':'url(#pzday)'}"/>${on?glow(150,150,140,.4):''}<rect y="250" width="300" height="50" fill="url(#pzsand)"/>
 <g transform="translate(150 250) scale(1.8)"><path d="M-24,0L-20,-40C-18,-50 -10,-54 0,-54C10,-54 18,-50 20,-40L24,0Z" fill="${robe}"/><rect x="-4" y="-60" width="8" height="8" fill="#c98f62"/><circle cx="0" cy="-70" r="13" fill="#c98f62"/><path d="M-14,-72C-14,-90 14,-90 14,-72C9,-79 -9,-79 -14,-72Z" fill="#f4f1ea"/><circle cx="-4.5" cy="-69" r="1.4" fill="#2a1d14"/><circle cx="4.5" cy="-69" r="1.4" fill="#2a1d14"/>
 ${t?`<path d="M-5,-64c2,4 8,4 10,0" stroke="#2a1d14" stroke-width="1.8" fill="none"/>`:`<ellipse cx="0" cy="-62" rx="4" ry="3" fill="#2a1d14"/>`}
 ${h?`<path d="M20,-40C26,-28 26,-16 22,-8" stroke="${robe}" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="22" cy="-7" r="4.5" fill="#c98f62"/>`:`<path d="M20,-40C30,-46 36,-56 38,-64" stroke="${robe}" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="38" cy="-66" r="5" fill="#c98f62"/><path d="M38,-66L54,-94" stroke="#6a4a2a" stroke-width="4"/>`}
 <path d="M-20,-40C-26,-28 -26,-16 -22,-8" stroke="${robe}" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="-22" cy="-7" r="4.5" fill="#c98f62"/></g>
 ${t?'':`<rect x="10" y="60" width="110" height="40" rx="12" fill="#e8cfc0"/>${AR(65,88,16,'يَا كَذَّاب!','#8a3a1a','text-anchor="middle"')}`}
 ${AR(150,290,16,t&&h?'سَلِمَ النَّاسُ مِنْ لِسَانِهِ وَيَدِهِ':!t&&!h?'لِسَانٌ يُؤْذِي وَيَدٌ تُؤْذِي':!t?'لِسَانٌ يُؤْذِي':'يَدٌ تُؤْذِي',t&&h?'#147a72':'#8a3a1a','text-anchor="middle"')}`;
for(const m of ['a','b','c'])for(const t of [0,1])for(const h of [0,1]){const id=`h_ls_${m}${t}${h}`,robe={a:'#1d3f86',b:'#7a4a2a',c:'#3f7a3a'}[m];
 S[id]={label:t&&h?T3('سلم الناس من لسانه ويده','People are safe from his tongue and his hand','Mensen zijn veilig voor zijn tong en zijn hand'):T3('رجل يؤذي الناس','A man who hurts people','Een man die mensen pijn doet'),art:(c,x)=>lsArt(t,h,x.on,robe),ports:H4('salim'),...(t&&h?{}:{sink:1}),
  tap:[{x:150,y:130,r:32,set:`h_ls_${m}${1-t}${h}`},{x:205,y:180,r:60,set:`h_ls_${m}${t}${1-h}`}]}}
S.h_ls_start={label:T3('أناس يمشون في الطريق','People walking down the road','Mensen die over de weg lopen'),art:`<rect width="300" height="300" fill="url(#pzday)"/><rect y="200" width="300" height="100" fill="url(#pzsand)"/><path d="M0,250H300" stroke="#cdb98f" stroke-width="40"/>${[70,130].map((x,i)=>person(x,250,.9,['#3f7a3a','#7a2a4a'][i])).join('')}${person(210,256,.6,'#b8542e')}${AR(150,70,20,'المَارَّةُ','#0b1430','text-anchor="middle"')}`,src:['salim'],ports:H4('salim')};
const safeEnd=on=>`<rect width="300" height="300" fill="${on?'#f2d79a':'url(#pzday)'}"/>${on?glow(150,150,150,.6):''}<rect y="200" width="300" height="100" fill="url(#pzsand)"/><path d="M0,250H300" stroke="#cdb98f" stroke-width="40"/>${on?[90,150,210].map((x,i)=>person(x,250,.9,['#3f7a3a','#7a2a4a','#b8542e'][i],{mood:'glad'})).join('')+AR(150,70,20,'وَصَلُوا سَالِمِينَ','#5a3a10','text-anchor="middle"'):AR(150,70,20,'آخِرُ الطَّرِيقِ','#5a3a10','text-anchor="middle"')}`;
S.h_ls_end={label:T3('آخر الطريق','The end of the road','Het einde van de weg'),art:safeEnd(0),ports:H4('salim'),sink:1,power:[{k:'salim',to:'h_ls_endOn'}]};
S.h_ls_endOn={label:T3('وصلوا سالمين','They arrived safe','Ze kwamen veilig aan'),art:safeEnd(1),ports:H4('salim'),sink:1};

/* =====================================================================
   18 · Each of you is a shepherd, responsible for his flock (Bukhari 2409)
   ===================================================================== */
NurPZ.kinds({r_imam:'#ffd98a',r_rajul:'#ffd98a',r_mara:'#ffd98a',r_khadim:'#ffd98a'});
const wom=(x,y,s,robe)=>person(x,y,s,robe,{cap:robe})+`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-16,-66C-18,-92 18,-92 16,-66L14,-50H-14Z" fill="${robe}"/><circle cx="0" cy="-70" r="10" fill="#c98f62"/><circle cx="-3.5" cy="-71" r="1.3" fill="#2a1d14"/><circle cx="3.5" cy="-71" r="1.3" fill="#2a1d14"/></g>`;
const RA={
 imam:{lab:T3('الإمام (الحاكم)','The leader','De leider'),w:'الإِمَامُ رَاعٍ',a:`${person(150,260,1.6,'#1d3f86')}<path d="M110,110l10,-24l14,14l16,-20l16,20l14,-14l10,24Z" fill="#e2ac46"/>`,flab:T3('الناس في البلد','The people of the land','De mensen van het land'),fw:'رَعِيَّتُهُ: النَّاسُ',f:`<rect x="20" y="110" width="260" height="130" fill="#e8d8b8"/>${[50,100,150,200,250].map((x,i)=>person(x,250,.6,['#3f7a3a','#7a2a4a','#b8542e','#5a4a7a','#147a72'][i])).join('')}`},
 rajul:{lab:T3('الرجل في أهله','A man in his family','Een man in zijn gezin'),w:'الرَّجُلُ فِي أَهْلِهِ رَاعٍ',a:`${person(150,260,1.6,'#147a72')}<path d="${arch(100,140,100,260)}" fill="none" stroke="#6f4228" stroke-width="6"/>`,flab:T3('أهله: زوجته وأولاده','His family: his wife and children','Zijn gezin: zijn vrouw en kinderen'),fw:'رَعِيَّتُهُ: أَهْلُهُ',f:`${wom(110,250,1,'#7a2a4a')}${person(180,250,.7,'#1d3f86')}${person(220,250,.6,'#b8542e')}`},
 mara:{lab:T3('المرأة في بيت زوجها','A woman in her husband’s home','Een vrouw in het huis van haar man'),w:'المَرْأَةُ رَاعِيَةٌ',a:`${wom(150,260,1.6,'#7a2a4a')}`,flab:T3('البيت والأولاد','The home and the children','Het huis en de kinderen'),fw:'رَعِيَّتُهَا: البَيْتُ',f:`<rect x="70" y="120" width="160" height="120" fill="#efe2c2"/><path d="M60,120L150,60L240,120Z" fill="#b8542e"/><path d="${arch(130,180,40,240)}" fill="#6f4228"/>${person(90,262,.6,'#1d3f86')}${person(220,262,.6,'#3f7a3a')}`},
 khadim:{lab:T3('الخادم في مال سيّده','A worker with his master’s property','Een knecht met het bezit van zijn meester'),w:'الخَادِمُ رَاعٍ',a:`${person(150,260,1.6,'#8a6a3a')}<rect x="190" y="160" width="40" height="30" fill="#c9a467" stroke="#7a5a2a" stroke-width="2"/>`,flab:T3('مال سيّده','His master’s property','Het bezit van zijn meester'),fw:'رَعِيَّتُهُ: مَالُ سَيِّدِهِ',f:`<rect x="80" y="150" width="140" height="90" rx="6" fill="#8a5a30" stroke="#4a3018" stroke-width="3"/><rect x="80" y="150" width="140" height="24" fill="#a0703a"/>${[110,150,190].map(x=>coin(x,140,16)).join('')}`}};
for(const k in RA){const o=RA[k],kk='r_'+k;
 S['h_ra_'+k]={label:o.lab,src:[kk],ports:[{e:'b',at:150,k:kk}],art:`<rect width="300" height="300" fill="url(#pzday)"/><rect y="260" width="300" height="40" fill="url(#pzsand)"/>${o.a}${AR(150,40,20,o.w,'#0b1430','text-anchor="middle"')}<path d="M150,276V300" stroke="#ffd98a" stroke-width="5"/>`};
 const fa=on=>`<rect width="300" height="300" fill="${on?'#f2d79a':'url(#pzwall)'}"/>${on?glow(150,170,150,.5):''}<rect y="250" width="300" height="50" fill="#cdb98f"/>${o.f}${AR(150,40,18,o.fw,on?'#147a72':'#5a3a10','text-anchor="middle"')}<path d="M150,0V24" stroke="${on?'#ffd98a':'#c9b48a'}" stroke-width="5"/>`;
 S['h_rf_'+k]={label:o.flab,art:fa(0),ports:[{e:'t',at:150,k:kk}],sink:1,power:[{k:kk,to:'h_rf_'+k+'On'}]};
 S['h_rf_'+k+'On']={label:o.flab,art:fa(1),ports:[{e:'t',at:150,k:kk}],sink:1}}

/* =====================================================================
   19 · The good companion and the bad: the musk-carrier and the blacksmith’s bellows (Bukhari 5534)
   A boy next to the bellows is burnt or smells smoke, whoever else is beside him.
   ===================================================================== */
NurPZ.kinds({misk:'#e8b8e0',kir:'#8a8a8a'});
const muskArt=`<rect width="300" height="300" fill="#f2e2d8"/>${glow(150,150,140,.5)}<rect y="250" width="300" height="50" fill="#cdb98f"/>${person(150,250,1.4,'#7a2a6a',{mood:'glad'})}${[90,210].map(x=>`<path d="M${x-14},200h28v30h-28Z" fill="#b8a0c8" stroke="#5a3a6a" stroke-width="2"/><rect x="${x-6}" y="190" width="12" height="10" fill="#5a3a6a"/>`).join('')}${[0,1,2,3].map(i=>`<path d="M${60+i*60},120c-10,-14 10,-24 0,-40" stroke="#c88ad0" stroke-width="3" fill="none"/>`).join('')}${AR(150,44,20,'حَامِلُ المِسْكِ','#5a3a6a','text-anchor="middle"')}`;
S.h_js_misk={label:T3('حامل المسك: جليس صالح','The musk-carrier: a good companion','De muskusdrager: een goede metgezel'),art:muskArt,src:['misk'],ports:H4('misk')};
const kirArt=`<rect width="300" height="300" fill="#4a3a32"/><rect y="250" width="300" height="50" fill="#3a2a22"/>${glow(150,200,90,.6)}<path d="M100,240h100l-10,-40h-80Z" fill="#2a2a2a"/><path d="M120,200c0,-30 60,-30 60,0" fill="#ff7a2a"/>${person(240,250,1.1,'#3a3a3a')}<path d="M40,220L90,200L80,240Z" fill="#7a4a2a"/>${[0,1,2,3].map(i=>`<ellipse cx="${80+i*50}" cy="${100-i*10}" rx="34" ry="18" fill="#6a6a6a" opacity=".8"/>`).join('')}${[0,1,2].map(i=>`<circle cx="${130+i*20}" cy="${170-i*14}" r="3" fill="#ffb04a"/>`).join('')}${AR(150,44,20,'نَافِخُ الكِيرِ','#ffd0a0','text-anchor="middle"')}`;
S.h_js_kir={label:T3('نافخ الكير: جليس سوء','The bellows-blower: a bad companion','De blaasbalgblazer: een slechte metgezel'),art:kirArt,src:['kir'],ports:H4('kir')};
const kidArt=(st,robe)=>`<rect width="300" height="300" fill="${st==='misk'?'#f2e2d8':st==='kir'?'#8a7a6a':'url(#pzwall)'}"/>${st==='misk'?glow(150,150,130,.5):''}<rect y="250" width="300" height="50" fill="#cdb98f"/>${person(150,250,1.5,robe,{mood:st==='misk'?'glad':st==='kir'?'sad':''})}
 ${st==='misk'?[0,1,2].map(i=>`<path d="M${100+i*50},110c-10,-14 10,-24 0,-40" stroke="#c88ad0" stroke-width="3" fill="none"/>`).join('')+AR(150,44,20,'رِيحٌ طَيِّبَةٌ','#5a3a6a','text-anchor="middle"'):st==='kir'?`${[0,1,2].map(i=>`<circle cx="${130+i*20}" cy="${200+(i%2)*14}" r="6" fill="#2a1a1a"/>`).join('')}<ellipse cx="150" cy="80" rx="80" ry="24" fill="#6a6a6a" opacity=".8"/>${AR(150,44,20,'يُحْرِقُ ثِيَابَكَ','#fff1c4','text-anchor="middle"')}`:AR(150,44,20,'مَنْ أُجَالِسُ؟','#5a3a10','text-anchor="middle"')}`;
for(const [b,robe] of [['b1','#1d3f86'],['b2','#3f7a3a']]){
 S['h_js_'+b]={label:T3('ولد يختار جليسه','A boy choosing whom to sit with','Een jongen die kiest bij wie hij zit'),art:kidArt('',robe),ports:[...H4('misk'),...H4('kir')],sink:1,power:[{k:'kir',to:'h_js_'+b+'K'},{k:'misk',to:'h_js_'+b+'M'}]};
 S['h_js_'+b+'M']={label:T3('وجد منه ريحًا طيبة','He found a good smell from him','Hij rook een goede geur van hem'),art:kidArt('misk',robe),ports:[...H4('misk'),...H4('kir')],sink:1};
 S['h_js_'+b+'K']={label:T3('أحرق الكير ثيابه','The bellows burnt his clothes','De blaasbalg verbrandde zijn kleren'),art:kidArt('kir',robe),ports:[...H4('misk'),...H4('kir')],sink:1}}

/* =====================================================================
   20 · The Muslim is the brother of the Muslim: help, relief, covering — and Allah does the same for you (Bukhari 2442)
   ===================================================================== */
NurPZ.kinds({k_haja:'#ffd98a',k_kurba:'#ffd98a',k_satr:'#ffd98a'});
const AKH={
 haja:{lab:[T3('أخ يحتاج إلى من يحمل معه','A brother who needs help carrying','Een broer die hulp nodig heeft met dragen'),T3('كان في حاجة أخيه','He helped his brother with his need','Hij hielp zijn broer met wat hij nodig had')],w:['يَحْتَاجُ عَوْنًا','فِي حَاجَةِ أَخِيهِ'],
  a:d=>`${person(d?100:150,250,1.2,'#7a4a2a',{mood:d?'glad':'sad'})}<rect x="${d?124:120}" y="${d?150:214}" width="90" height="40" rx="4" fill="#c9a467" stroke="#7a5a2a" stroke-width="3"/>${d?person(220,250,1.2,'#147a72',{mood:'glad'}):''}`,
  r:'كَانَ اللَّهُ فِي حَاجَتِهِ',rl:T3('كان الله في حاجته','Allah helps him with his need','Allah helpt hem met wat hij nodig heeft')},
 kurba:{lab:[T3('أخ سقط في حفرة','A brother who fell into a pit','Een broer die in een kuil is gevallen'),T3('فرّج عنه كربته','He relieved his distress','Hij nam zijn nood weg')],w:['فِي كُرْبَةٍ','فَرَّجَ عَنْ مُسْلِمٍ كُرْبَةً'],
  a:d=>d?`<ellipse cx="200" cy="260" rx="70" ry="20" fill="#3a2a1a"/>${person(90,250,1.2,'#7a4a2a',{mood:'glad'})}${person(150,250,1.2,'#147a72',{mood:'glad'})}`:`<ellipse cx="150" cy="250" rx="90" ry="34" fill="#3a2a1a"/>${person(150,270,1,'#7a4a2a',{mood:'sad'})}<rect y="250" width="300" height="50" fill="#cdb98f"/><path d="M60,250h180" stroke="#3a2a1a" stroke-width="10"/>`,
  r:'فَرَّجَ اللَّهُ عَنْهُ كُرْبَةً',rl:T3('فرّج الله عنه كربة يوم القيامة','Allah relieves a distress of his on the Day of Judgement','Allah neemt een nood van hem weg op de Dag des Oordeels')},
 satr:{lab:[T3('أخ أخطأ والناس ينظرون','A brother made a mistake and people are watching','Een broer maakte een fout en mensen kijken'),T3('ستر أخاه','He covered for his brother','Hij bedekte zijn broer')],w:['زَلَّةٌ أَمَامَ النَّاسِ','مَنْ سَتَرَ مُسْلِمًا'],
  a:d=>`${person(120,250,1.2,'#7a4a2a',{mood:d?'glad':'sad'})}<path d="M150,240l40,4l-6,10Z" fill="#8a6a3a"/><ellipse cx="200" cy="256" rx="30" ry="8" fill="#9fd3ff"/>${d?`<rect x="170" y="150" width="70" height="100" rx="8" fill="#147a72"/>${person(205,250,1.2,'#147a72',{mood:'glad'})}`:[60,240,270].map(x=>`<circle cx="${x}" cy="110" r="10" fill="#c98f62"/><circle cx="${x-3}" cy="108" r="1.5" fill="#2a1d14"/><circle cx="${x+3}" cy="108" r="1.5" fill="#2a1d14"/>`).join('')}`,
  r:'سَتَرَهُ اللَّهُ يَوْمَ القِيَامَةِ',rl:T3('ستره الله يوم القيامة','Allah covers him on the Day of Judgement','Allah bedekt hem op de Dag des Oordeels')}};
for(const k in AKH){const o=AKH[k],kk='k_'+k;
 S['h_ak_'+k]={label:o.lab[0],art:`${homeBg(0)}${o.a(0)}${AR(150,46,20,o.w[0],'#8a3a1a','text-anchor="middle"')}`,tap:[{x:150,y:180,r:120,set:'h_ak_'+k+'D'}]};
 S['h_ak_'+k+'D']={label:o.lab[1],art:`${homeBg(1)}${o.a(1)}${AR(150,46,20,o.w[1],'#147a72','text-anchor="middle"')}<path d="M150,276V300" stroke="#ffd98a" stroke-width="5"/>`,src:[kk],ports:[{e:'b',at:150,k:kk}]};
 const ra=on=>`<rect width="300" height="300" fill="${on?'#f6e0a0':'#2a2440'}"/>${on?glow(150,150,150,.8):stars(12,300,9)}${AR(150,150,22,o.r,on?'#5a3a10':'#b8a8d8','text-anchor="middle"')}<path d="M150,0V24" stroke="${on?'#ffd98a':'#6a6080'}" stroke-width="5"/>`;
 S['h_ar_'+k]={label:o.rl,art:ra(0),ports:[{e:'t',at:150,k:kk}],sink:1,power:[{k:kk,to:'h_ar_'+k+'On'}]};
 S['h_ar_'+k+'On']={label:o.rl,art:ra(1),ports:[{e:'t',at:150,k:kk}],sink:1}}

/* =====================================================================
   21 · Islam is built on five (Bukhari 8)
   Each part of the roof needs its own pillar under it, in the order of the hadith.
   ===================================================================== */
NurPZ.kinds({bn1:'#ffd98a',bn2:'#ffd98a',bn3:'#ffd98a',bn4:'#ffd98a',bn5:'#ffd98a'});
const BN=[['shahada','الشَّهَادَةُ',T3('شهادة أن لا إله إلا الله وأن محمدًا رسول الله','Bearing witness that there is no god but Allah and that Muhammad is His messenger','Getuigen dat er geen god is dan Allah en dat Mohammed Zijn boodschapper is'),`<path d="M150,90v-30" stroke="#147a72" stroke-width="10" stroke-linecap="round"/><circle cx="150" cy="48" r="8" fill="#147a72"/>`],
 ['salah','الصَّلَاةُ',T3('إقام الصلاة','Establishing the prayer','Het gebed verrichten'),`<rect x="120" y="70" width="60" height="30" rx="4" fill="#147a72"/><path d="M128,70a22,22 0 0 1 44,0Z" fill="#147a72"/>`],
 ['zakah','الزَّكَاةُ',T3('إيتاء الزكاة','Giving zakat','Zakat geven'),coin(150,70,20)],
 ['hajj','الحَجُّ',T3('الحجّ','The pilgrimage','De bedevaart'),`<rect x="126" y="50" width="48" height="44" fill="#1a1a1a"/><rect x="126" y="60" width="48" height="6" fill="#e2ac46"/>`],
 ['sawm','صَوْمُ رَمَضَانَ',T3('صوم رمضان','Fasting Ramadan','Het vasten van Ramadan'),`<circle cx="150" cy="70" r="24" fill="#ffe38a"/><circle cx="162" cy="62" r="22" fill="#efe2c2"/>`]];
const pillarArt=(i,on)=>{const [,w,,ic]=BN[i];return `<rect width="300" height="300" fill="${on?'#f6e8c0':'url(#pzwall)'}"/>${on?glow(150,150,140,.4):''}${ic}<rect x="110" y="110" width="80" height="170" fill="${on?'#fff6dc':'#e8dcc0'}" stroke="#b8a070" stroke-width="3"/>${[130,150,170].map(x=>`<path d="M${x},118V272" stroke="#cbb88a" stroke-width="3"/>`).join('')}<rect x="96" y="100" width="108" height="16" fill="#d8c49a"/><rect x="96" y="276" width="108" height="16" fill="#d8c49a"/>${AR(150,206,22,w,'#2a1d14','text-anchor="middle" stroke="#fff6dc" stroke-width="5" paint-order="stroke"')}<path d="M150,0V100" stroke="${on?'#ffd98a':'#c9b48a'}" stroke-width="5"/>`};
BN.forEach(([n,,lab],i)=>{S['h_bn_'+n]={label:lab,art:(c,x)=>pillarArt(i,x.on),src:['bn'+(i+1)],ports:[{e:'t',at:150,k:'bn'+(i+1)}]}});
const roofArt=(i,on)=>{const s=4-i,y=x=>f1(170-140*(1-Math.abs(x-750)/750)),x0=s*300,x1=x0+300;const pts=[`0,${y(x0)}`,...(x0<750&&x1>750?[`${750-x0},30`]:[]),`300,${y(x1)}`,'300,170','0,170'].join(' ');return `<rect width="300" height="300" fill="url(#pzday)"/>${on?glow(150,220,140,.5):''}<polygon points="${pts}" fill="${on?'#147a72':'#9ab8b0'}"/>${s===2?'<circle cx="150" cy="22" r="10" fill="#e2ac46"/>':''}<rect y="170" width="300" height="40" fill="${on?'#e8d8a8':'#d8ccb0'}"/>${AR(150,198,26,'١٢٣٤٥'[i],'#5a3a10','text-anchor="middle"')}<path d="M150,210V300" stroke="${on?'#ffd98a':'#c9b48a'}" stroke-width="5" stroke-dasharray="${on?'0':'6 6'}"/>`};
for(let i=0;i<5;i++){S['h_bn_r'+i]={label:T3('سقف الإسلام: الركن '+'١٢٣٤٥'[i],'The roof of Islam: pillar '+(i+1),'Het dak van de islam: zuil '+(i+1)),art:roofArt(i,0),ports:[{e:'b',at:150,k:'bn'+(i+1)}],sink:1,power:[{k:'bn'+(i+1),to:'h_bn_r'+i+'On'}]};
 S['h_bn_r'+i+'On']={label:T3('قام الركن','The pillar stands','De zuil staat'),art:roofArt(i,1),ports:[{e:'b',at:150,k:'bn'+(i+1)}],sink:1}}

/* =====================================================================
   22 · Allah wrote the good deeds and the bad (Bukhari 6491)
   ===================================================================== */
NurPZ.kinds({hs1:'#9fe3c8',hs10:'#ffd98a',hs0:'#e8a0a0'});
const HS={niyya:['hs1',T3('نوى أن يتصدّق ولم يستطع','He meant to give charity but could not','Hij wilde liefdadigheid geven maar kon het niet'),'هَمَّ بِحَسَنَةٍ فَلَمْ يَعْمَلْهَا',`${person(150,250,1.3,'#1d3f86')}<ellipse cx="210" cy="90" rx="50" ry="34" fill="#fff6dc"/><circle cx="186" cy="138" r="8" fill="#fff6dc"/><circle cx="172" cy="156" r="5" fill="#fff6dc"/>${coin(210,90,18)}`],
 amal:['hs10',T3('تصدّق فعلًا','He actually gave charity','Hij gaf echt liefdadigheid'),'هَمَّ بِحَسَنَةٍ فَعَمِلَهَا',`${person(110,250,1.2,'#1d3f86',{mood:'glad'})}${person(210,250,1.2,'#7a6a5a',{mood:'glad'})}${coin(160,190,16)}`],
 taraka:['hs1',T3('همّ بأخذ ما ليس له ثم تركه لله','He thought of taking what was not his, then left it for Allah','Hij dacht erover te nemen wat niet van hem was, en liet het toen voor Allah'),'هَمَّ بِسَيِّئَةٍ فَلَمْ يَعْمَلْهَا',`${person(110,250,1.2,'#1d3f86',{mood:'glad'})}<rect x="170" y="200" width="70" height="40" fill="#8a5a30"/>${[184,204,224].map(x=>`<circle cx="${x}" cy="196" r="10" fill="#d0402a"/>`).join('')}<path d="M140,200l20,-10" stroke="#1d3f86" stroke-width="8" stroke-linecap="round"/><path d="M150,170l14,14M164,170l-14,14" stroke="#147a72" stroke-width="5"/>`],
 sayyia:['hs0',T3('عمل السيّئة','He did the bad deed','Hij deed de slechte daad'),'هَمَّ بِسَيِّئَةٍ فَعَمِلَهَا',`${person(140,250,1.2,'#1d3f86',{mood:'sad'})}<rect x="200" y="200" width="70" height="40" fill="#8a5a30"/><circle cx="174" cy="200" r="10" fill="#d0402a"/>${[214,234,254].map(x=>`<circle cx="${x}" cy="196" r="10" fill="#d0402a"/>`).join('')}`]};
for(const n in HS){const [k,lab,w,a]=HS[n];const art=on=>`<rect width="300" height="300" fill="${on?'#f2e2bc':'url(#pzwall)'}"/>${on?glow(150,160,140,.4):''}<rect y="250" width="300" height="50" fill="#cdb98f"/>${a}${AR(150,40,17,w,'#2a1d14','text-anchor="middle"')}<path d="M150,276V300" stroke="${on?'#ffd98a':'#c9b48a'}" stroke-width="5"/>`;
 S['h_hs_'+n]={label:lab,art:art(0),ports:[{e:'b',at:150,k}],sink:1,power:[{k,to:'h_hs_'+n+'On'}]};
 S['h_hs_'+n+'On']={label:lab,art:art(1),ports:[{e:'b',at:150,k}],sink:1}}
const REC={hs1:['حَسَنَةً كَامِلَةً','+١',T3('حسنة كاملة','One full good deed','Eén volledige goede daad'),'#147a72'],hs10:['عَشْرَ حَسَنَاتٍ إِلَى سَبْعِمِائَةِ ضِعْفٍ','+١٠ … ٧٠٠',T3('عشر حسنات إلى سبعمائة ضعف وأكثر','Ten good deeds, up to seven hundred times and more','Tien goede daden, tot zevenhonderd keer en meer'),'#b8892f'],hs0:['سَيِّئَةً وَاحِدَةً','−١',T3('سيّئة واحدة','One bad deed','Eén slechte daad'),'#8a3a1a']};
for(const k in REC){const [w,num,lab,c]=REC[k];S['h_hs_rec_'+k]={label:lab,src:[k],ports:[{e:'t',at:150,k}],art:`<rect width="300" height="300" fill="#3b2418"/><path d="M50,40h200v220h-200Z" fill="#f6ecd2"/><path d="M40,40a10,10 0 0 1 20,0v220a10,10 0 0 1 -20,0ZM240,40a10,10 0 0 1 20,0v220a10,10 0 0 1 -20,0Z" fill="#d8c49a"/>${AR(150,140,52,num,c,'text-anchor="middle"')}${AR(150,200,k==='hs10'?14:20,w,'#2a1d14','text-anchor="middle"')}<path d="M150,0V40" stroke="#ffd98a" stroke-width="5"/>`}}

/* =====================================================================
   23 · Three men in the cave, and the rock that moved for sincere deeds (Bukhari 2272)
   ===================================================================== */
const caveA=n=>`<rect width="300" height="300" fill="${n===3?'url(#pzday)':'#2a2018'}"/><path d="M0,300V120C40,40 260,40 300,120V300Z" fill="#6a5040"/><path d="M60,300V170C80,110 220,110 240,170V300Z" fill="#1a120c"/>${[0,1,2].map(i=>person(110+i*40,290,.55,['#3f7a3a','#7a2a4a','#1d3f86'][i],{mood:n===3?'glad':n?'':'sad'})).join('')}<g transform="translate(${n*50} 0)"><path d="M70,300C50,220 90,150 150,150C210,150 250,220 230,300Z" fill="#8a7a6a" stroke="#5a4a3a" stroke-width="4"/></g>${n===3?glow(150,200,120,.5):''}${AR(150,40,18,['سَدَّتِ الصَّخْرَةُ الغَارَ','انْفَرَجَتْ شَيْئًا','انْفَرَجَتْ أَكْثَرَ','فَخَرَجُوا يَمْشُونَ'][n],n===3?'#0b1430':'#e8dcc0','text-anchor="middle"')}`;
const GDEED={birr:['h_gh_birr',T3('سقى والديه قبل أهله، وانتظرهما حتى الفجر','He served his old parents their milk before anyone else, waiting until dawn','Hij gaf zijn oude ouders hun melk vóór iedereen, en wachtte tot de dageraad'),'بِرُّ الوَالِدَيْنِ',`${person(110,250,1.1,'#3f7a3a')}<rect x="130" y="200" width="22" height="24" rx="4" fill="#f4f1ea" stroke="#8a8a8a" stroke-width="2"/>${[200,250].map(x=>`<rect x="${x-26}" y="226" width="52" height="24" fill="#a0503a"/><circle cx="${x}" cy="218" r="11" fill="#c98f62"/><path d="M${x-12},216h24" stroke="#f4f1ea" stroke-width="6"/>`).join('')}<circle cx="60" cy="60" r="14" fill="#e8ecf8"/>`],
 iffa:['h_gh_iffa',T3('ترك الحرام وهو قادر عليه، خوفًا من الله','He left what was forbidden although he could do it, out of fear of Allah','Hij liet het verbodene, hoewel hij het kon doen, uit vrees voor Allah'),'تَرَكَ الحَرَامَ لِلَّهِ',`${person(150,250,1.3,'#7a2a4a')}<path d="M80,120c0,-30 50,-30 50,0" stroke="#147a72" stroke-width="5" fill="none"/><path d="M200,160l40,40M240,160l-40,40" stroke="#b8542e" stroke-width="8" stroke-linecap="round"/>`],
 amana:['h_gh_amana',T3('حفظ أجر العامل ونمّاه، ثم أعطاه كلّه','He kept a worker’s wage, grew it into herds, then gave him all of it','Hij bewaarde het loon van een arbeider, liet het groeien tot kuddes, en gaf hem alles'),'أَدَّى الأَمَانَةَ كُلَّهَا',`${person(80,250,1.1,'#1d3f86',{mood:'glad'})}${[150,190,230,260].map((x,i)=>`<ellipse cx="${x}" cy="${236-i%2*8}" rx="20" ry="12" fill="${['#f4f1ea','#c08a4a','#f4f1ea','#7a5a3a'][i]}"/><circle cx="${x+18}" cy="${228-i%2*8}" r="7" fill="${['#f4f1ea','#c08a4a','#f4f1ea','#7a5a3a'][i]}"/>`).join('')}`],
 riya:['h_gh_riya',T3('تصدّق ليمدحه الناس','He gave charity so people would praise him','Hij gaf liefdadigheid zodat mensen hem zouden prijzen'),'لِيَرَاهُ النَّاسُ',`${person(150,250,1.3,'#8a6a3a')}${coin(150,180,14)}${[50,250].map(x=>`<circle cx="${x}" cy="130" r="12" fill="#c98f62"/><circle cx="${x-4}" cy="128" r="1.6" fill="#2a1d14"/><circle cx="${x+4}" cy="128" r="1.6" fill="#2a1d14"/>`).join('')}`]};
for(const n in GDEED){const [id,lab,w,a]=GDEED[n];S[id]={label:lab,art:`<rect width="300" height="300" fill="url(#pzwall)"/><rect y="250" width="300" height="50" fill="#cdb98f"/>${a}${AR(150,44,20,w,n==='riya'?'#8a3a1a':'#147a72','text-anchor="middle"')}`}}
const ok3=['h_gh_birr','h_gh_iffa','h_gh_amana'];
for(let n=0;n<=3;n++)S['h_gh_rock'+n]={label:n<3?T3('صخرة سدّت الغار','A rock that closed the cave','Een rots die de grot afsloot'):T3('انفرجت الصخرة فخرجوا','The rock moved and they walked out','De rots schoof weg en ze liepen naar buiten'),art:caveA(n),...(n<3?{accept:Object.fromEntries(ok3.map(k=>[k,'h_gh_rock'+(n+1)]))}:{})};

/* =====================================================================
   24 · The mother who split one date between her two daughters (Bukhari 1418)
   ===================================================================== */
NurPZ.kinds({nisf:'#ffd98a'});
S.h_bt_date={label:T3('تمرة واحدة، كل ما كان في البيت','One date: all there was in the house','Eén dadel: alles wat er in huis was'),art:`<rect width="300" height="300" fill="url(#pzwall)"/>${glow(150,150,100,.5)}<ellipse cx="150" cy="190" rx="70" ry="18" fill="#b8892f"/>${date(150,170,4)}${AR(150,60,20,'تَمْرَةٌ وَاحِدَةٌ','#5a3a10','text-anchor="middle"')}`};
const momArt=st=>`<rect width="300" height="300" fill="${st===2?'#f2e2bc':'url(#pzwall)'}"/>${st===2?glow(150,160,140,.5):''}<rect y="250" width="300" height="50" fill="#cdb98f"/>${wom(150,250,1.6,'#5a4a7a')}${st===1?date(190,200,2.4):st===2?date(80,200,2)+date(220,200,2)+'<path d="M0,150H40M260,150H300" stroke="#ffd98a" stroke-width="6"/>':''}${AR(150,40,18,['أُمٌّ فَقِيرَةٌ تَسْأَلُ','فِي يَدِهَا تَمْرَةٌ','قَسَمَتْهَا بَيْنَ ابْنَتَيْهَا'][st],'#5a3a10','text-anchor="middle"')}${st===2?AR(150,74,15,'وَلَمْ تَأْكُلْ مِنْهَا','#147a72','text-anchor="middle"'):''}`;
S.h_bt_mom={label:T3('أمّ فقيرة','A poor mother','Een arme moeder'),art:momArt(0),accept:{h_bt_date:'h_bt_momD'}};
S.h_bt_momD={label:T3('في يدها تمرة واحدة','One date in her hand','Eén dadel in haar hand'),art:momArt(1),tap:[{x:170,y:180,r:120,set:'h_bt_momS'}]};
S.h_bt_momS={label:T3('قسمت التمرة بين ابنتيها ولم تأكل','She split the date between her daughters and ate none','Ze verdeelde de dadel tussen haar dochters en at zelf niets'),art:momArt(2),src:['nisf'],ports:[{e:'l',at:150,k:'nisf'},{e:'r',at:150,k:'nisf'}]};
const girlArt=(on,robe)=>`<rect width="300" height="300" fill="${on?'#f2e2bc':'url(#pzwall)'}"/>${on?glow(150,160,130,.5):''}<rect y="250" width="300" height="50" fill="#cdb98f"/>${wom(150,250,1.1,robe)}${on?date(196,214,2)+AR(150,60,18,'نِصْفُ تَمْرَةٍ','#147a72','text-anchor="middle"'):AR(150,60,18,'جَائِعَةٌ','#8a3a1a','text-anchor="middle"')}`;
for(const [g,robe] of [['g1','#b8542e'],['g2','#3f7a3a']]){
 S['h_bt_'+g]={label:T3('بنت صغيرة جائعة','A hungry little girl','Een hongerig meisje'),art:girlArt(0,robe),ports:[{e:'l',at:150,k:'nisf'},{e:'r',at:150,k:'nisf'}],sink:1,power:[{k:'nisf',to:'h_bt_'+g+'On'}]};
 S['h_bt_'+g+'On']={label:T3('أكلت نصف التمرة','She ate half the date','Ze at een halve dadel'),art:girlArt(1,robe),ports:[{e:'l',at:150,k:'nisf'},{e:'r',at:150,k:'nisf'}],sink:1}}

/* =====================================================================
   25 · The merchant who said “let it go”, and Allah let it go for him (Bukhari 2078)
   ===================================================================== */
NurPZ.kinds({tj:'#9fe3c8'});
const TJ4=[{e:'l',at:150,k:'tj'},{e:'r',at:150,k:'tj'},{e:'t',at:150,k:'tj'},{e:'b',at:150,k:'tj'}];
S.h_tj_tajir={label:T3('تاجر يقرض الناس','A merchant who lends to people','Een koopman die mensen geld leent'),art:`<rect width="300" height="300" fill="url(#pzwall)"/>${glow(150,150,130,.5)}<rect y="250" width="300" height="50" fill="#cdb98f"/>${person(110,250,1.4,'#5a2a7a',{mood:'glad'})}${person(210,250,.9,'#3f7a3a')}${person(255,250,.8,'#b8542e')}<rect x="20" y="70" width="210" height="44" rx="14" fill="#fff6dc"/>${AR(125,100,17,'تَجَاوَزُوا عَنْهُ','#147a72','text-anchor="middle"')}`,src:['tj'],ports:TJ4};
const debtArt=(st,rich)=>`<rect width="300" height="300" fill="${st==='afw'||st==='paid'?'#f2e2bc':'url(#pzwall)'}"/>${st==='afw'?glow(150,160,140,.5):''}<rect y="250" width="300" height="50" fill="#cdb98f"/>${person(110,250,1.2,rich?'#1d3f86':'#7a6a5a',{mood:st==='press'?'sad':'glad'})}${person(220,250,.9,'#3f7a3a')}
 ${st==='afw'?`<rect x="160" y="110" width="70" height="80" fill="#f6ecd2" stroke="#7a5a2a" stroke-width="2"/><path d="M160,110L230,190M230,110L160,190" stroke="#147a72" stroke-width="5"/>`:st==='paid'?coin(170,180,16)+coin(200,186,16):`<rect x="160" y="110" width="70" height="80" fill="#f6ecd2" stroke="#7a5a2a" stroke-width="2"/>${AR(195,156,16,'دَيْنٌ','#8a3a1a','text-anchor="middle"')}`}
 ${rich?'':`<path d="M70,260h80" stroke="#8a7a6a" stroke-width="3"/><path d="M84,190l8,6M128,190l-8,6" stroke="#5a4a3a" stroke-width="2"/>`}
 ${AR(150,44,18,st==='afw'?'تَجَاوَزُوا عَنْهُ':st==='paid'?'غَنِيٌّ قَضَى دَيْنَهُ':rich?'غَنِيٌّ يَقْدِرُ عَلَى القَضَاءِ':'مُعْسِرٌ لَا يَجِدُ مَا يَقْضِي','#5a3a10','text-anchor="middle"')}`;
for(const d of ['m1','m2']){S['h_tj_'+d]={label:T3('مُعسِر يُطالَب بدَينه','A man in hardship pressed for his debt','Een man in nood die om zijn schuld wordt gemaand'),art:debtArt('press',0),ports:TJ4,sink:1,tap:[{x:150,y:160,r:130,set:'h_tj_'+d+'A'}]};
 S['h_tj_'+d+'A']={label:T3('تجاوزوا عنه','They let his debt go','Ze schonken hem zijn schuld'),art:debtArt('afw',0),ports:TJ4,tap:[{x:150,y:160,r:130,set:'h_tj_'+d}]}}
S.h_tj_g={label:T3('غنيّ قضى دينه','A rich man who paid his debt','Een rijke man die zijn schuld betaalde'),art:debtArt('paid',1),ports:TJ4};
const tjEnd=on=>`<rect width="300" height="300" fill="${on?'#f6e0a0':'#2a2440'}"/>${on?glow(150,150,150,.8):stars(12,300,7)}${AR(150,140,22,'فَتَجَاوَزَ اللَّهُ عَنْهُ',on?'#5a3a10':'#b8a8d8','text-anchor="middle"')}${AR(150,180,15,on?'كَمَا تَجَاوَزَ عَنِ النَّاسِ':'…',on?'#5a3a10':'#b8a8d8','text-anchor="middle"')}`;
S.h_tj_end={label:T3('فتجاوز الله عنه','So Allah let his sins go','Dus vergaf Allah hem'),art:tjEnd(0),ports:TJ4,sink:1,power:[{k:'tj',to:'h_tj_endOn'}]};
S.h_tj_endOn={label:T3('فتجاوز الله عنه','So Allah let his sins go','Dus vergaf Allah hem'),art:tjEnd(1),ports:TJ4,sink:1};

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
   src:SRC('صحيح البخاري 5027، عن عثمان بن عفان','Sahih al-Bukhari 5027, narrated by ʿUthmān ibn ʿAffān','Sahih al-Bukhari 5027, overgeleverd door ʿUthmān ibn ʿAffān')}},
{id:'zill',grid:[2,5],par:8,diff:1,reveal:'ظل',
  title:T3('سبعة يظلّهم الله','Seven whom Allah shades','Zeven die Allah schaduw geeft'),
  cards:[{id:'imam',scene:'h_sv_imam',at:0},{id:'riya',scene:'h_sv_riya',at:1},{id:'shade',scene:'h_sv_s0',at:2},{id:'shab',scene:'h_sv_shab',at:3},{id:'masjid',scene:'h_sv_masjid',at:4},
   {id:'tahab',scene:'h_sv_tahab',at:5},{id:'zalim',scene:'h_sv_zalim',at:6},{id:'khaf',scene:'h_sv_khaf',at:7},{id:'sirr',scene:'h_sv_sirr',at:8},{id:'dhikr',scene:'h_sv_dhikr',at:9}],
  goal:{scene:{shade:'h_sv_s7'}},keep:['shade'],
  sol:[['drop','imam','shade'],['drop','shab','shade'],['drop','masjid','shade'],['drop','tahab','shade'],['drop','khaf','shade'],['drop','sirr','shade'],['drop','dhikr','shade']],
  hint:T3('في الحديث سبعة أصناف من الناس يظلّهم الله يوم القيامة. اسحب كل واحد منهم إلى الظلّ. اثنان من الناس هنا ليسا من السبعة: الظلّ لا يقبلهما.',
   'The hadith names seven kinds of people whom Allah shades on the Day of Judgement. Drag each of them into the shade. Two of the people here are not among the seven, and the shade will not take them.',
   'De hadith noemt zeven soorten mensen die Allah schaduw geeft op de Dag des Oordeels. Sleep elk van hen in de schaduw. Twee van de mensen hier horen niet bij de zeven, en de schaduw neemt hen niet aan.'),
  learn:{h:T3('السبعة في الظلّ','The seven in the shade','De zeven in de schaduw'),
   ar:'سَبْعَةٌ يُظِلُّهُمُ اللَّهُ فِي ظِلِّهِ يَوْمَ لاَ ظِلَّ إِلاَّ ظِلُّهُ: الإِمَامُ الْعَادِلُ، وَشَابٌّ نَشَأَ فِي عِبَادَةِ رَبِّهِ، وَرَجُلٌ قَلْبُهُ مُعَلَّقٌ فِي الْمَسَاجِدِ، وَرَجُلاَنِ تَحَابَّا فِي اللَّهِ اجْتَمَعَا عَلَيْهِ وَتَفَرَّقَا عَلَيْهِ، وَرَجُلٌ ... قَالَ إِنِّي أَخَافُ اللَّهَ، وَرَجُلٌ تَصَدَّقَ أَخْفَى حَتَّى لاَ تَعْلَمَ شِمَالُهُ مَا تُنْفِقُ يَمِينُهُ، وَرَجُلٌ ذَكَرَ اللَّهَ خَالِيًا فَفَاضَتْ عَيْنَاهُ',key:'يَوْمَ لاَ ظِلَّ إِلاَّ ظِلُّهُ',
   tr:T3('','“Seven are shaded by Allah in His shade on the Day when there is no shade but His: a just ruler; a young man who grew up worshipping his Lord; a man whose heart is attached to the mosques; two men who love each other for Allah, meeting for it and parting for it; a man who … says, ‘I fear Allah’; a man who gives charity so secretly that his left hand does not know what his right hand gives; and a man who remembers Allah alone and his eyes overflow.”','“Zeven krijgen schaduw van Allah in Zijn schaduw op de Dag waarop er geen schaduw is dan de Zijne: een rechtvaardige leider; een jongeman die opgroeide met het aanbidden van zijn Heer; een man wiens hart aan de moskeeën hangt; twee mannen die elkaar liefhebben om Allah, die daarvoor samenkomen en daarvoor uiteengaan; een man die … zegt: ‘Ik vrees Allah’; een man die zo in het geheim geeft dat zijn linkerhand niet weet wat zijn rechterhand geeft; en een man die Allah alleen gedenkt en wiens ogen overlopen.”'),
   p:T3('أدخلتَ السبعة في الظلّ. أمّا الذي تصدّق ليراه الناس فقد فعل عكس السادس، لأن الصدقة هنا في الخفاء، والحاكم الظالم عكس الأوّل. وأكثر السبعة أعمال لا يراها الناس: قلب معلّق بالمسجد، وحبّ في الله، وخوف من الله، وصدقة خفية، ودمعة في خلوة.',
    'You brought the seven into the shade. The man who gave charity to be seen did the opposite of the sixth, whose charity was secret, and the unjust ruler is the opposite of the first. Most of the seven are deeds people cannot see: a heart attached to the mosque, love for Allah’s sake, fear of Allah, secret charity, and tears when alone.',
    'Je bracht de zeven in de schaduw. De man die gaf om gezien te worden deed het tegenovergestelde van de zesde, wiens gift geheim was, en de onrechtvaardige leider is het tegenovergestelde van de eerste. De meeste van de zeven zijn daden die mensen niet zien: een hart dat aan de moskee hangt, liefde om Allah, vrees voor Allah, geheime liefdadigheid, en tranen als je alleen bent.'),
   src:SRC('صحيح البخاري 660، عن أبي هريرة','Sahih al-Bukhari 660, narrated by Abū Hurayra','Sahih al-Bukhari 660, overgeleverd door Abū Hurayra')}},
 {id:'sulama',grid:[2,4],par:7,diff:1,reveal:'صدقة',
  title:T3('كلّ سلامى عليه صدقة','Every joint owes a charity','Elk gewricht is een liefdadigheid verschuldigd'),
  cards:[{id:'sun',scene:'h_jt_sun',at:0},{id:'adl',scene:'h_jt_adl',at:1},{id:'mock',scene:'h_jt_mock',at:2},{id:'daba',scene:'h_jt_daba',at:3},
   {id:'kalima',scene:'h_jt_kalima',at:4},{id:'khutwa',scene:'h_jt_khutwa',at:5},{id:'adha',scene:'h_jt_adha',at:6},{id:'body',scene:'h_jt_body',at:7}],
  goal:{scene:{adl:'h_jt_adlD',daba:'h_jt_dabaD',kalima:'h_jt_kalimaD',khutwa:'h_jt_khutwaD',adha:'h_jt_adhaD'},powered:['adl','daba','kalima','khutwa','adha','body']},keep:['sun','adl','daba','kalima','khutwa','adha','body'],
  sol:[['tap','adl'],['tap','daba'],['tap','kalima'],['tap','khutwa'],['tap','adha'],['move','daba',2]],
  hint:T3('طلعت الشمس، وعلى كل مفصل في الجسد صدقة. انقر على كل مشهد لتفعل الخير فيه: اعدل بين المختصمين، وأعن الرجل على دابّته، وقل كلمة طيبة، وامشِ إلى الصلاة، وأمِط الحجر عن الطريق. ثم صِل نور اليوم بكل هذه الصدقات حتى يصل إلى الجسد. والسخرية ليست صدقة.',
   'The sun has risen, and every joint of the body owes a charity. Tap each scene to do the good in it: judge fairly between the two, help the man with his mount, say a good word, walk to the prayer, and move the rock off the road. Then link the day’s light through all these charities until it reaches the body. Mocking people is not a charity.',
   'De zon is opgekomen, en elk gewricht van het lichaam is een liefdadigheid verschuldigd. Tik op elke scène om het goede te doen: oordeel eerlijk tussen de twee, help de man met zijn rijdier, zeg een goed woord, loop naar het gebed, en haal de steen van de weg. Verbind dan het licht van de dag door al deze daden tot het het lichaam bereikt. Mensen bespotten is geen liefdadigheid.'),
  learn:{h:T3('صدقة كلّ يوم','A charity every day','Elke dag een liefdadigheid'),
   ar:'كُلُّ سُلاَمَى مِنَ النَّاسِ عَلَيْهِ صَدَقَةٌ كُلَّ يَوْمٍ تَطْلُعُ فِيهِ الشَّمْسُ، يَعْدِلُ بَيْنَ الاِثْنَيْنِ صَدَقَةٌ، وَيُعِينُ الرَّجُلَ عَلَى دَابَّتِهِ فَيَحْمِلُ عَلَيْهَا أَوْ يَرْفَعُ عَلَيْهَا مَتَاعَهُ صَدَقَةٌ، وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ، وَكُلُّ خَطْوَةٍ يَخْطُوهَا إِلَى الصَّلاَةِ صَدَقَةٌ، وَيُمِيطُ الأَذَى عَنِ الطَّرِيقِ صَدَقَةٌ',key:'وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ',
   tr:T3('','“Every joint of a person owes a charity every day the sun rises. Judging fairly between two is a charity. Helping a man with his mount, lifting him onto it or lifting his load onto it, is a charity. A good word is a charity. Every step taken to the prayer is a charity. Removing harm from the road is a charity.”','“Elk gewricht van een mens is elke dag dat de zon opkomt een liefdadigheid verschuldigd. Eerlijk oordelen tussen twee is liefdadigheid. Een man helpen met zijn rijdier, hem erop tillen of zijn last erop tillen, is liefdadigheid. Een goed woord is liefdadigheid. Elke stap naar het gebed is liefdadigheid. Iets schadelijks van de weg halen is liefdadigheid.”'),
   p:T3('فعلتَ الصدقات الخمس في الحديث، وليس في واحدة منها مال: عدل، وعون، وكلمة، وخطوة، وإماطة حجر. فكل إنسان يقدر على الصدقة كل يوم، غنيًّا كان أو فقيرًا، شكرًا لله على مفاصل جسده التي يتحرّك بها.',
    'You did the five charities in the hadith, and not one of them needs money: fairness, help, a word, a step, moving a rock. So every person can give charity every day, rich or poor, as thanks to Allah for the joints of the body they move with.',
    'Je deed de vijf liefdadigheden uit de hadith, en geen ervan kost geld: eerlijkheid, hulp, een woord, een stap, een steen weghalen. Zo kan ieder mens elke dag liefdadigheid geven, rijk of arm, als dank aan Allah voor de gewrichten waarmee hij beweegt.'),
   src:SRC('صحيح البخاري 2989، عن أبي هريرة','Sahih al-Bukhari 2989, narrated by Abū Hurayra','Sahih al-Bukhari 2989, overgeleverd door Abū Hurayra')}},
 {id:'juhr',grid:[2,4],par:5,diff:2,reveal:'جحر',
  title:T3('لا يُلدغ المؤمن من جحر مرّتين','A believer is not stung twice from one hole','Een gelovige wordt niet twee keer uit hetzelfde hol gestoken'),
  cards:[{id:'start',scene:'h_jr_start',at:0},{id:'hole',scene:'h_jr_hole',at:1},{id:'lr',scene:'h_jr_lr',at:2},{id:'home',scene:'h_jr_home',at:3},
   {id:'br',scene:'h_jr_br',at:4},{id:'lt',scene:'h_jr_lt',at:5},{id:'lb',scene:'h_jr_lb',at:6},{id:'tr',scene:'h_jr_tr',at:7}],
  goal:{scene:{home:'h_jr_homeOn'}},keep:['start','lb','tr','lt','br','home'],
  sol:[['move','lb',1],['move','tr',5],['move','lt',6],['move','br',2]],
  hint:T3('الطريق المستقيم يمرّ بالجحر الذي لُدغ منه المسافر من قبل. ابنِ له طريقًا آخر إلى البيت يلتفّ حول الجحر من الأسفل.',
   'The straight road passes the hole where the traveller was stung before. Build him another road home that goes round the hole, underneath it.',
   'De rechte weg loopt langs het hol waar de reiziger al eens gestoken werd. Bouw een andere weg naar huis die om het hol heen gaat, eronderdoor.'),
  learn:{h:T3('العبرة من التجربة','Learning from what happened','Leren van wat er gebeurde'),
   ar:'لاَ يُلْدَغُ الْمُؤْمِنُ مِنْ جُحْرٍ وَاحِدٍ مَرَّتَيْنِ',key:'مِنْ جُحْرٍ وَاحِدٍ مَرَّتَيْنِ',
   tr:T3('','“A believer is not stung from the same hole twice.”','“Een gelovige wordt niet twee keer uit hetzelfde hol gestoken.”'),
   p:T3('لُدغ المسافر مرّة من هذا الجحر، فلم يمرّ به ثانية، بل بنيتَ له طريقًا آخر وإن كان أطول. والمؤمن يتعلّم من خطئه: إذا أصابه ضرر من باب مرّة، انتبه فلا يدخل منه مرّة أخرى.',
    'The traveller was stung once at this hole, so he did not pass it again: you built him another road, even though it was longer. A believer learns from a mistake: if harm came to him through one door once, he takes care not to go through that door again.',
    'De reiziger werd één keer bij dit hol gestoken, dus hij ging er niet nog eens langs: je bouwde een andere weg, ook al was die langer. Een gelovige leert van een fout: als er via een deur één keer schade kwam, let hij op dat hij niet nog eens door die deur gaat.'),
   src:SRC('صحيح البخاري 6133، عن أبي هريرة','Sahih al-Bukhari 6133, narrated by Abū Hurayra','Sahih al-Bukhari 6133, overgeleverd door Abū Hurayra')}},
 {id:'yassiru',grid:[2,4],par:3,diff:1,reveal:'يسر',
  title:T3('يسّروا ولا تعسّروا','Make it easy, not hard','Maak het makkelijk, niet zwaar'),
  cards:[{id:'new',scene:'h_ys_new',at:0},{id:'h1',scene:'h_ys_h1',at:1},{id:'e1',scene:'h_ys_e1',at:2},{id:'h2',scene:'h_ys_h2',at:3},
   {id:'h3',scene:'h_ys_h3',at:4},{id:'e2',scene:'h_ys_e2',at:5},{id:'mq',scene:'h_ys_mq',at:6},{id:'e3',scene:'h_ys_e3',at:7}],
  goal:{powered:['e1','e2','e3','mq']},keep:['new','e1','e2','e3','mq'],
  sol:[['move','e1',1],['move','e3',2]],
  hint:T3('رجل جديد يريد أن يتعلّم. صِله بالمسجد عبر الكلمات الثلاث التي تيسّر وتبشّر، كلّها. الكلمات التي تعسّر وتنفّر توقفه في مكانه.',
   'A newcomer wants to learn. Link him to the mosque through all three sayings that make things easy and give good news. The sayings that make things hard and drive people away stop him where he is.',
   'Een nieuwkomer wil leren. Verbind hem met de moskee via alle drie de uitspraken die het makkelijk maken en goed nieuws geven. De uitspraken die het zwaar maken en mensen wegjagen, houden hem tegen.'),
  learn:{h:T3('التيسير والتبشير','Making it easy, giving good news','Het makkelijk maken, goed nieuws geven'),
   ar:'يَسِّرُوا وَلاَ تُعَسِّرُوا، وَبَشِّرُوا وَلاَ تُنَفِّرُوا',key:'يَسِّرُوا وَلاَ تُعَسِّرُوا',
   tr:T3('','“Make things easy and do not make them hard. Give good news and do not drive people away.”','“Maak het makkelijk en maak het niet zwaar. Geef goed nieuws en jaag mensen niet weg.”'),
   p:T3('وصل الرجل الجديد إلى المسجد بالترحيب، وبأن يتعلّم شيئًا فشيئًا، وبأن الله غفور رحيم. أمّا «احفظ كل شيء اليوم» فتعسير، و«لن يغفر الله لك» تنفير، والصراخ عند الخطأ يُبعده. والتيسير لا يعني ترك الدين، بل أن تعلّمه برفق وبالتدريج.',
    'The newcomer reached the mosque through a welcome, through learning a little at a time, and through hearing that Allah is Forgiving and Merciful. “Memorise everything today” makes it hard, “Allah will never forgive you” drives him away, and shouting at a mistake pushes him off. Making it easy does not mean leaving out the religion: it means teaching it gently and step by step.',
    'De nieuwkomer bereikte de moskee door een welkom, door beetje bij beetje te leren, en door te horen dat Allah Vergevend en Barmhartig is. “Leer alles vandaag uit je hoofd” maakt het zwaar, “Allah zal je nooit vergeven” jaagt hem weg, en schreeuwen bij een fout duwt hem weg. Het makkelijk maken betekent niet de religie weglaten: het betekent haar zacht en stap voor stap leren.'),
   src:SRC('صحيح البخاري 69، عن أنس بن مالك','Sahih al-Bukhari 69, narrated by Anas ibn Mālik','Sahih al-Bukhari 69, overgeleverd door Anas ibn Mālik')}},
 {id:'safina',grid:[2,3],par:7,diff:1,reveal:'نجاة',
  title:T3('مثل القوم في السفينة','The people in the ship','De mensen in het schip'),
  cards:[{id:'up1',scene:'h_sf_up',at:0},{id:'low1',scene:'h_sf_low',at:1},{id:'bucket',scene:'h_sf_bucket',at:2},{id:'low2',scene:'h_sf_low',at:3},{id:'up2',scene:'h_sf_up',at:4}],
  goal:{scene:{low1:'h_sf_lowOk',low2:'h_sf_lowOk'}},keep:['bucket','up1','up2','low1','low2'],
  sol:[['move','bucket',0],['move','up1',1],['move','up2',2],['move','low2',5],['tap','up1'],['tap','up2']],
  hint:T3('في الصف الأعلى سطح السفينة: الدلو من البحر أوّلًا، ثم أهل الأعلى. وتحت كل جماعة منهم أهل الأسفل. انقر على أهل الأعلى ليأخذوا على أيدي من تحتهم ويعطوهم الماء، فلا يخرقوا السفينة.',
   'The top row is the deck: the bucket from the sea first, then the people on top. Under each group of them are the people below. Tap the people on top so they hold the hands of those below and give them water, so they do not make a hole in the ship.',
   'De bovenste rij is het dek: eerst de emmer uit de zee, dan de mensen boven. Onder elke groep zitten de mensen beneden. Tik op de mensen boven zodat ze de handen van wie beneden zit vasthouden en hun water geven, zodat ze geen gat in het schip maken.'),
  learn:{h:T3('أهل السفينة','The people of the ship','De mensen van het schip'),
   ar:'فَإِنْ يَتْرُكُوهُمْ وَمَا أَرَادُوا هَلَكُوا جَمِيعًا، وَإِنْ أَخَذُوا عَلَى أَيْدِيهِمْ نَجَوْا وَنَجَوْا جَمِيعًا',key:'نَجَوْا وَنَجَوْا جَمِيعًا',
   tr:T3('','“If they leave them to do what they want, they all perish; and if they hold their hands, they are saved, and all are saved.”','“Als ze hen laten doen wat ze willen, gaan ze allemaal ten onder; en als ze hun handen vasthouden, worden ze gered, en allen worden gered.”'),
   p:T3('ضرب النبي ﷺ مثلًا بقوم في سفينة: من في الأسفل إذا أرادوا الماء مرّوا على من فوقهم، فقالوا: لو خرقنا في نصيبنا خرقًا ولم نؤذِ من فوقنا. فلم تترك أهل الأعلى ينظرون بعيدًا، بل أخذوا على أيدي من تحتهم وأوصلوا إليهم الماء، فنجا الجميع. فالمجتمع سفينة واحدة: خطأ بعض الناس يغرق الجميع، والنصيحة والعون ينجّيان الجميع.',
    'The Prophet ﷺ gave the example of people in a ship. Those below had to pass those above to get water, so they said: “If only we made a hole in our own part and did not trouble those above us.” You did not let the people on top look away: they held the hands of those below and brought them water, and everyone was saved. A community is one ship: some people’s mistake can sink everyone, and advice and help save everyone.',
    'De Profeet ﷺ gaf het voorbeeld van mensen in een schip. Wie beneden zat moest langs wie boven zat om water te halen, dus zeiden ze: “Als we nu eens een gat maakten in ons eigen deel, dan hoeven we de mensen boven niet lastig te vallen.” Jij liet de mensen boven niet wegkijken: ze hielden de handen vast van wie beneden zat en brachten hun water, en iedereen werd gered. Een gemeenschap is één schip: de fout van sommigen kan iedereen laten zinken, en raad en hulp redden iedereen.'),
   src:SRC('صحيح البخاري 2493، عن النعمان بن بشير','Sahih al-Bukhari 2493, narrated by an-Nuʿmān ibn Bashīr','Sahih al-Bukhari 2493, overgeleverd door an-Nuʿmān ibn Bashīr')}},
{id:'jar',grid:[2,3],par:4,diff:1,reveal:'جار',
  title:T3('من كان يؤمن بالله واليوم الآخر','Whoever believes in Allah and the Last Day','Wie in Allah en de Laatste Dag gelooft'),
  cards:[{id:'iman',scene:'h_jd_iman',at:0},{id:'jar',scene:'h_jd_jar_bad',at:2},{id:'dayf',scene:'h_jd_dayf_bad',at:3},{id:'kalam',scene:'h_jd_kalam_bad',at:4},{id:'end',scene:'h_jd_end',at:5}],
  goal:{scene:{jar:'h_jd_jar_good',dayf:'h_jd_dayf_good',end:'h_jd_endOn'},powered:['jar','dayf','kalam']},keep:['iman','jar','dayf','kalam','end'],
  sol:[['move','jar',1],['tap','jar'],['tap','dayf'],['tap','kalam']],
  hint:T3('الإيمان يجري من بطاقة إلى بطاقة حتى يصل إلى الحيّ، لكن الفعل السيّئ يوقفه. انقر على كل فعل ليصير كما في الحديث، وضع الجار بجانب الإيمان. في الكلام خياران صحيحان.',
   'Faith flows from card to card until it reaches the neighbourhood, but a bad deed stops it. Tap each deed to make it as the hadith says, and put the neighbour next to faith. For speech there are two right choices.',
   'Geloof stroomt van kaart naar kaart tot het de buurt bereikt, maar een slechte daad houdt het tegen. Tik op elke daad om hem te maken zoals de hadith zegt, en zet de buurman naast het geloof. Bij spreken zijn er twee goede keuzes.'),
  learn:{h:T3('الجار والضيف والكلام','The neighbour, the guest and speech','De buurman, de gast en het spreken'),
   ar:'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلاَ يُؤْذِ جَارَهُ، وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيُكْرِمْ ضَيْفَهُ، وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',key:'فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
   tr:T3('','“Whoever believes in Allah and the Last Day should not harm his neighbour. Whoever believes in Allah and the Last Day should honour his guest. Whoever believes in Allah and the Last Day should say something good or keep silent.”','“Wie in Allah en de Laatste Dag gelooft, doet zijn buurman geen kwaad. Wie in Allah en de Laatste Dag gelooft, eert zijn gast. Wie in Allah en de Laatste Dag gelooft, zegt iets goeds of zwijgt.”'),
   p:T3('أوقفتَ الضجيج عن الجار، واستقبلتَ الضيف بالطعام، وجعلتَ الكلمة السيّئة كلمة طيّبة أو سكوتًا. ثلاث مرّات يبدأ النبي ﷺ بقوله: من كان يؤمن بالله واليوم الآخر، ليعلّمنا أن الإيمان لا يبقى في القلب فقط، بل يظهر في البيت والباب واللسان. فإن لم تجد كلمة خير فالسكوت خير.',
    'You stopped the noise that bothered the neighbour, welcomed the guest with food, and turned the bad word into a good word or silence. Three times the Prophet ﷺ begins with “whoever believes in Allah and the Last Day”, to teach that faith does not stay only in the heart: it shows at home, at the door and on the tongue. If you cannot find a good word, silence is good.',
    'Je stopte het lawaai dat de buurman stoorde, ontving de gast met eten, en maakte van het slechte woord een goed woord of stilte. Drie keer begint de Profeet ﷺ met “wie in Allah en de Laatste Dag gelooft”, om te leren dat geloof niet alleen in het hart blijft: het is te zien thuis, aan de deur en op de tong. Als je geen goed woord vindt, is zwijgen goed.'),
   src:SRC('صحيح البخاري 6018، عن أبي هريرة','Sahih al-Bukhari 6018, narrated by Abū Hurayra','Sahih al-Bukhari 6018, overgeleverd door Abū Hurayra')}},
 {id:'lisan',grid:[2,3],par:4,diff:1,reveal:'لسان',
  title:T3('من سلم المسلمون من لسانه ويده','From whose tongue and hand people are safe','Voor wiens tong en hand mensen veilig zijn'),
  cards:[{id:'start',scene:'h_ls_start',at:0},{id:'a',scene:'h_ls_a01',at:1},{id:'c',scene:'h_ls_c00',at:3},{id:'b',scene:'h_ls_b10',at:4},{id:'end',scene:'h_ls_end',at:5}],
  goal:{scene:{a:'h_ls_a11',b:'h_ls_b11',c:'h_ls_c11',end:'h_ls_endOn'}},keep:['start','a','b','c','end'],
  sol:[['tap','a',0],['tap','b',1],['tap','c',0],['tap','c',1]],
  hint:T3('الناس لا يمرّون بسلام عند من يؤذيهم. انقر على فم كل رجل ليقول خيرًا، وعلى يده لينزلها عن الأذى، حتى يسلم الناس من لسانه ويده جميعًا.',
   'People cannot pass safely by someone who hurts them. Tap each man’s mouth so he speaks well, and his hand so he lowers it, until people are safe from the tongue and the hand of all of them.',
   'Mensen kunnen niet veilig langs iemand die hen pijn doet. Tik op de mond van elke man zodat hij goed spreekt, en op zijn hand zodat hij hem laat zakken, tot mensen veilig zijn voor de tong en de hand van allemaal.'),
  learn:{h:T3('المسلم الحقيقي','The true Muslim','De echte moslim'),
   ar:'الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ، وَالْمُهَاجِرُ مَنْ هَجَرَ مَا نَهَى اللَّهُ عَنْهُ',key:'مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ',
   tr:T3('','“The Muslim is the one from whose tongue and hand the Muslims are safe, and the emigrant is the one who leaves what Allah has forbidden.”','“De moslim is degene voor wiens tong en hand de moslims veilig zijn, en de emigrant is degene die verlaat wat Allah verboden heeft.”'),
   p:T3('غيّرتَ الكلمة الجارحة إلى كلمة طيّبة، وأنزلتَ اليد التي تريد الضرب، فمرّ الناس سالمين. اسم «المسلم» من السلامة: من يسلم الناس من أذاه. والأذى يكون باللسان، كالسبّ والكذب، وباليد، كالضرب والأخذ. والمهاجر الحقيقي من يترك ما نهى الله عنه.',
    'You changed the hurtful word into a kind one and lowered the hand that wanted to hit, so people passed by safely. The word “Muslim” comes from salāma, safety: the one people are safe from. Harm can come from the tongue, like insults and lies, and from the hand, like hitting and taking. And the true emigrant is the one who leaves what Allah has forbidden.',
    'Je veranderde het kwetsende woord in een vriendelijk woord en liet de hand zakken die wilde slaan, zodat de mensen veilig voorbij gingen. Het woord “moslim” komt van salāma, veiligheid: degene voor wie mensen veilig zijn. Kwaad kan komen van de tong, zoals schelden en liegen, en van de hand, zoals slaan en afpakken. En de echte emigrant is wie verlaat wat Allah verboden heeft.'),
   src:SRC('صحيح البخاري 10، عن عبد الله بن عمرو','Sahih al-Bukhari 10, narrated by ʿAbdullāh ibn ʿAmr','Sahih al-Bukhari 10, overgeleverd door ʿAbdullāh ibn ʿAmr')}},
 {id:'raai',grid:[2,4],par:2,diff:1,reveal:'راع',
  title:T3('كلّكم راعٍ','Each of you is a shepherd','Ieder van jullie is een herder'),
  cards:[{id:'rajul',scene:'h_ra_rajul',at:0},{id:'mara',scene:'h_ra_mara',at:1},{id:'imam',scene:'h_ra_imam',at:2},{id:'khadim',scene:'h_ra_khadim',at:3},
   {id:'fi',scene:'h_rf_imam',at:4},{id:'fr',scene:'h_rf_rajul',at:5},{id:'fm',scene:'h_rf_mara',at:6},{id:'fk',scene:'h_rf_khadim',at:7}],
  goal:{scene:{fi:'h_rf_imamOn',fr:'h_rf_rajulOn',fm:'h_rf_maraOn',fk:'h_rf_khadimOn'}},keep:['rajul','mara','imam','khadim','fi','fr','fm','fk'],
  sol:[['move','imam',0],['move','rajul',1]],
  hint:T3('في الصف الأعلى أربعة رعاة، وفي الأسفل من يرعاه كلّ واحد منهم. ضع كل راعٍ فوق رعيّته.',
   'In the top row are four shepherds, and below are the ones each of them looks after. Put each shepherd above his flock.',
   'In de bovenste rij staan vier herders, en daaronder wie ieder van hen verzorgt. Zet elke herder boven zijn kudde.'),
  learn:{h:T3('كلّنا مسؤول','We are all responsible','We zijn allemaal verantwoordelijk'),
   ar:'كُلُّكُمْ رَاعٍ وَمَسْئُولٌ عَنْ رَعِيَّتِهِ، فَالإِمَامُ رَاعٍ وَمَسْئُولٌ عَنْ رَعِيَّتِهِ، وَالرَّجُلُ فِي أَهْلِهِ رَاعٍ وَهُوَ مَسْئُولٌ عَنْ رَعِيَّتِهِ، وَالْمَرْأَةُ فِي بَيْتِ زَوْجِهَا رَاعِيَةٌ وَهْيَ مَسْئُولَةٌ عَنْ رَعِيَّتِهَا، وَالْخَادِمُ فِي مَالِ سَيِّدِهِ رَاعٍ وَهُوَ مَسْئُولٌ عَنْ رَعِيَّتِهِ',key:'كُلُّكُمْ رَاعٍ وَمَسْئُولٌ عَنْ رَعِيَّتِهِ',
   tr:T3('','“Each of you is a shepherd and is responsible for his flock. The leader is a shepherd and responsible for his flock; a man is a shepherd in his family and responsible for his flock; a woman is a shepherd in her husband’s home and responsible for her flock; and a worker is a shepherd of his master’s property and responsible for his flock.”','“Ieder van jullie is een herder en verantwoordelijk voor zijn kudde. De leider is een herder en verantwoordelijk voor zijn kudde; een man is herder in zijn gezin en verantwoordelijk voor zijn kudde; een vrouw is herderin in het huis van haar man en verantwoordelijk voor haar kudde; en een knecht is herder over het bezit van zijn meester en verantwoordelijk voor zijn kudde.”'),
   p:T3('وضعتَ كل راعٍ فوق ما يرعاه، فأضاءت الرعيّة كلها. الراعي يحفظ غنمه ويحميها، وهكذا كل واحد منّا عنده شيء أمانة: الحاكم الناس، والأب والأم البيت والأولاد، والعامل ما في يده. وأنت أيضًا راعٍ: على كتبك، وأغراضك، وإخوتك الصغار.',
    'You put each shepherd above what he looks after, and every flock lit up. A shepherd guards his sheep and protects them, and in the same way each of us has something in his trust: the leader the people, the father and mother the home and children, the worker what is in his hands. You are a shepherd too: of your books, your things and your little brothers and sisters.',
    'Je zette elke herder boven wat hij verzorgt, en elke kudde lichtte op. Een herder bewaakt en beschermt zijn schapen, en zo heeft ieder van ons iets in zijn zorg: de leider de mensen, vader en moeder het huis en de kinderen, de knecht wat hij in handen heeft. Jij bent ook een herder: van je boeken, je spullen en je kleine broers en zussen.'),
   src:SRC('صحيح البخاري 2409، عن عبد الله بن عمر','Sahih al-Bukhari 2409, narrated by ʿAbdullāh ibn ʿUmar','Sahih al-Bukhari 2409, overgeleverd door ʿAbdullāh ibn ʿUmar')}},
 {id:'jalis',grid:[3,3],par:3,diff:2,reveal:'جليس',
  title:T3('الجليس الصالح والجليس السوء','The good companion and the bad','De goede en de slechte metgezel'),
  cards:[{id:'kir',scene:'h_js_kir',at:4},{id:'misk',scene:'h_js_misk',at:8},{id:'b1',scene:'h_js_b1',at:3},{id:'b2',scene:'h_js_b2',at:5}],
  goal:{scene:{b1:'h_js_b1M',b2:'h_js_b2M'}},keep:['kir','misk','b1','b2'],
  sol:[['move','b1',0],['move','b2',2],['move','misk',1]],
  hint:T3('من جلس بجانب نافخ الكير أصابه الدخان والشرر، حتى لو كان حامل المسك بجانبه أيضًا. اجعل كل ولد بجانب حامل المسك وبعيدًا عن الكير.',
   'Whoever sits next to the bellows-blower gets smoke and sparks, even if the musk-carrier is next to him too. Put each boy next to the musk-carrier and away from the bellows.',
   'Wie naast de blaasbalgblazer zit, krijgt rook en vonken, ook als de muskusdrager ook naast hem zit. Zet elke jongen naast de muskusdrager en weg van de blaasbalg.'),
  learn:{h:T3('اختر جليسك','Choose your companion','Kies je metgezel'),
   ar:'مَثَلُ الْجَلِيسِ الصَّالِحِ وَالسَّوْءِ كَحَامِلِ الْمِسْكِ وَنَافِخِ الْكِيرِ، فَحَامِلُ الْمِسْكِ إِمَّا أَنْ يُحْذِيَكَ، وَإِمَّا أَنْ تَبْتَاعَ مِنْهُ، وَإِمَّا أَنْ تَجِدَ مِنْهُ رِيحًا طَيِّبَةً، وَنَافِخُ الْكِيرِ إِمَّا أَنْ يُحْرِقَ ثِيَابَكَ، وَإِمَّا أَنْ تَجِدَ رِيحًا خَبِيثَةً',key:'كَحَامِلِ الْمِسْكِ وَنَافِخِ الْكِيرِ',
   tr:T3('','“The good companion and the bad one are like the one who carries musk and the one who blows a blacksmith’s bellows. The musk-carrier will either give you some, or you will buy some from him, or at least you will find a good smell from him. The bellows-blower will either burn your clothes, or you will find a bad smell from him.”','“De goede en de slechte metgezel zijn als wie muskus draagt en wie de blaasbalg van een smid blaast. De muskusdrager geeft je er wat van, of je koopt van hem, of je ruikt tenminste een goede geur bij hem. De blaasbalgblazer verbrandt je kleren, of je ruikt een slechte geur bij hem.”'),
   p:T3('أبعدتَ الولدين عن الكير وأجلستهما بجانب حامل المسك، فخرجا برائحة طيّبة. الصديق يشبه ما تجلس بجانبه: الصديق الصالح لا تخسر منه أبدًا، فإمّا أن يعطيك خيرًا، أو تتعلّم منه، أو يبقى فيك أثر طيّب. والصديق السيّئ يضرّك ولو لم ترد ذلك، كالشرر والدخان.',
    'You moved the two boys away from the bellows and sat them next to the musk-carrier, and they came away smelling good. A friend is like what you sit next to: you never lose from a good friend, because either he gives you something good, or you learn from him, or a good trace stays on you. A bad friend harms you even if you do not want it, like sparks and smoke.',
    'Je haalde de twee jongens weg bij de blaasbalg en zette ze naast de muskusdrager, en ze gingen weg met een goede geur. Een vriend is als waar je naast zit: van een goede vriend verlies je nooit, want hij geeft je iets goeds, of je leert van hem, of er blijft iets goeds aan je hangen. Een slechte vriend schaadt je ook als je dat niet wilt, zoals vonken en rook.'),
   src:SRC('صحيح البخاري 5534، عن أبي موسى الأشعري','Sahih al-Bukhari 5534, narrated by Abū Mūsā al-Ashʿarī','Sahih al-Bukhari 5534, overgeleverd door Abū Mūsā al-Ashʿarī')}},
 {id:'akh',grid:[2,3],par:5,diff:2,reveal:'أخ',
  title:T3('المسلم أخو المسلم','The Muslim is the brother of the Muslim','De moslim is de broer van de moslim'),
  cards:[{id:'haja',scene:'h_ak_haja',at:0},{id:'kurba',scene:'h_ak_kurba',at:1},{id:'satr',scene:'h_ak_satr',at:2},
   {id:'rs',scene:'h_ar_satr',at:3},{id:'rh',scene:'h_ar_haja',at:4},{id:'rk',scene:'h_ar_kurba',at:5}],
  goal:{scene:{rh:'h_ar_hajaOn',rk:'h_ar_kurbaOn',rs:'h_ar_satrOn'}},keep:['haja','kurba','satr','rh','rk','rs'],
  sol:[['tap','haja'],['tap','kurba'],['tap','satr'],['move','rh',3],['move','rs',5]],
  hint:T3('في الأعلى ثلاثة إخوة يحتاجون إليك: انقر على كل واحد لتساعده. وفي الأسفل جزاء الله لمن يساعد. ضع تحت كل عمل جزاءه.',
   'At the top are three brothers who need you: tap each one to help him. Below is Allah’s reward for the one who helps. Put each deed’s reward under it.',
   'Bovenaan staan drie broers die jou nodig hebben: tik op elk om hem te helpen. Onderaan staat Allahs beloning voor wie helpt. Zet onder elke daad zijn beloning.'),
  learn:{h:T3('أخوك المسلم','Your Muslim brother','Je moslimbroer'),
   ar:'الْمُسْلِمُ أَخُو الْمُسْلِمِ، لاَ يَظْلِمُهُ وَلاَ يُسْلِمُهُ، وَمَنْ كَانَ فِي حَاجَةِ أَخِيهِ كَانَ اللَّهُ فِي حَاجَتِهِ، وَمَنْ فَرَّجَ عَنْ مُسْلِمٍ كُرْبَةً فَرَّجَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرُبَاتِ يَوْمِ الْقِيَامَةِ، وَمَنْ سَتَرَ مُسْلِمًا سَتَرَهُ اللَّهُ يَوْمَ الْقِيَامَةِ',key:'الْمُسْلِمُ أَخُو الْمُسْلِمِ',
   tr:T3('','“The Muslim is the brother of the Muslim: he does not wrong him and does not abandon him. Whoever helps his brother with a need, Allah helps him with his need. Whoever relieves a Muslim of a distress, Allah relieves him of a distress on the Day of Judgement. Whoever covers a Muslim, Allah covers him on the Day of Judgement.”','“De moslim is de broer van de moslim: hij doet hem geen onrecht en laat hem niet in de steek. Wie zijn broer helpt met wat hij nodig heeft, die helpt Allah met wat hij nodig heeft. Wie een moslim uit een nood helpt, die helpt Allah uit een nood op de Dag des Oordeels. Wie een moslim bedekt, die bedekt Allah op de Dag des Oordeels.”'),
   p:T3('حملتَ مع أخيك حِمله، وأخرجتَه من الحفرة، وسترتَ خطأه عن أعين الناس، ثم رأيت أن كل عمل له جزاء من جنسه: تساعد أخاك فيساعدك الله، وتفرّج عنه فيفرّج الله عنك، وتستره فيسترك الله. فالمسلم لا يترك أخاه وحده في الشدّة.',
    'You carried your brother’s load with him, pulled him out of the pit and hid his mistake from people’s eyes, and then you saw that each deed has a reward of the same kind: you help your brother and Allah helps you, you relieve him and Allah relieves you, you cover him and Allah covers you. A Muslim does not leave his brother alone in hardship.',
    'Je droeg de last van je broer met hem mee, trok hem uit de kuil en verborg zijn fout voor de ogen van de mensen, en toen zag je dat elke daad een beloning van dezelfde soort heeft: je helpt je broer en Allah helpt jou, je haalt hem uit de nood en Allah haalt jou eruit, je bedekt hem en Allah bedekt jou. Een moslim laat zijn broer niet alleen in moeilijkheden.'),
   src:SRC('صحيح البخاري 2442، عن عبد الله بن عمر','Sahih al-Bukhari 2442, narrated by ʿAbdullāh ibn ʿUmar','Sahih al-Bukhari 2442, overgeleverd door ʿAbdullāh ibn ʿUmar')}},
{id:'bunya',grid:[2,5],par:3,diff:1,reveal:'خمس',
  title:T3('بُني الإسلام على خمس','Islam is built on five','De islam is gebouwd op vijf'),
  cards:[{id:'r4',scene:'h_bn_r4',at:0},{id:'r3',scene:'h_bn_r3',at:1},{id:'r2',scene:'h_bn_r2',at:2},{id:'r1',scene:'h_bn_r1',at:3},{id:'r0',scene:'h_bn_r0',at:4},
   {id:'zakah',scene:'h_bn_zakah',at:5},{id:'shahada',scene:'h_bn_shahada',at:6},{id:'sawm',scene:'h_bn_sawm',at:7},{id:'hajj',scene:'h_bn_hajj',at:8},{id:'salah',scene:'h_bn_salah',at:9}],
  goal:{scene:{r0:'h_bn_r0On',r1:'h_bn_r1On',r2:'h_bn_r2On',r3:'h_bn_r3On',r4:'h_bn_r4On'}},keep:['r0','r1','r2','r3','r4','shahada','salah','zakah','hajj','sawm'],
  sol:[['move','shahada',9],['move','salah',8],['move','zakah',7]],
  hint:T3('ضع الأركان تحت السقف بالترتيب الذي في الحديث، من اليمين: الشهادة، ثم الصلاة، ثم الزكاة، ثم الحجّ، ثم صوم رمضان.',
   'Put the pillars under the roof in the order of the hadith, from the right: the shahāda, then the prayer, then zakat, then the pilgrimage, then fasting Ramadan.',
   'Zet de zuilen onder het dak in de volgorde van de hadith, van rechts: de shahāda, dan het gebed, dan de zakat, dan de bedevaart, dan het vasten van Ramadan.'),
  learn:{h:T3('أركان الإسلام','The pillars of Islam','De zuilen van de islam'),
   ar:'بُنِيَ الإِسْلاَمُ عَلَى خَمْسٍ: شَهَادَةِ أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامِ الصَّلاَةِ، وَإِيتَاءِ الزَّكَاةِ، وَالْحَجِّ، وَصَوْمِ رَمَضَانَ',key:'بُنِيَ الإِسْلاَمُ عَلَى خَمْسٍ',
   tr:T3('','“Islam is built on five: bearing witness that there is no god but Allah and that Muhammad is the messenger of Allah, establishing the prayer, giving zakat, the pilgrimage, and fasting Ramadan.”','“De islam is gebouwd op vijf: getuigen dat er geen god is dan Allah en dat Mohammed de boodschapper van Allah is, het gebed verrichten, zakat geven, de bedevaart, en het vasten van Ramadan.”'),
   p:T3('رفعتَ السقف على خمسة أركان. شبّه النبي ﷺ الإسلام ببناء: الشهادة أساسه، والصلاة والزكاة والحجّ والصوم أعمدته. وإذا سقط ركن مال البناء كلّه، ولهذا نحافظ عليها جميعًا.',
    'You raised the roof on five pillars. The Prophet ﷺ compared Islam to a building: the shahāda is its foundation, and prayer, zakat, the pilgrimage and fasting are its pillars. If one pillar falls the whole building leans, which is why we take care of all of them.',
    'Je zette het dak op vijf zuilen. De Profeet ﷺ vergeleek de islam met een gebouw: de shahāda is het fundament, en gebed, zakat, bedevaart en vasten zijn de zuilen. Als één zuil valt, helt het hele gebouw over, daarom zorgen we voor allemaal.'),
   src:SRC('صحيح البخاري 8، عن ابن عمر','Sahih al-Bukhari 8, narrated by Ibn ʿUmar','Sahih al-Bukhari 8, overgeleverd door Ibn ʿUmar')}},
 {id:'hasanat',grid:[2,4],par:3,diff:2,reveal:'حسنة',
  title:T3('إن الله كتب الحسنات والسيئات','Allah wrote the good and the bad deeds','Allah schreef de goede en de slechte daden'),
  cards:[{id:'sayyia',scene:'h_hs_sayyia',at:0},{id:'taraka',scene:'h_hs_taraka',at:1},{id:'amal',scene:'h_hs_amal',at:2},{id:'niyya',scene:'h_hs_niyya',at:3},
   {id:'b',scene:'h_hs_rec_hs1',at:4},{id:'c',scene:'h_hs_rec_hs10',at:5},{id:'a',scene:'h_hs_rec_hs1',at:6},{id:'d',scene:'h_hs_rec_hs0',at:7}],
  goal:{scene:{niyya:'h_hs_niyyaOn',amal:'h_hs_amalOn',taraka:'h_hs_tarakaOn',sayyia:'h_hs_sayyiaOn'}},keep:['niyya','amal','taraka','sayyia','a','b','c','d'],
  sol:[['move','a',7],['move','c',6],['move','b',5]],
  hint:T3('في الأعلى أربعة أحوال، وفي الأسفل ما يُكتب لكلٍّ منها. ضع تحت كل حال ما يكتبه الله له كما في الحديث. انتبه: من همّ بسيّئة ثم تركها لله لا تُكتب عليه سيّئة.',
   'At the top are four cases, and below is what is written for each. Put under each case what Allah writes for it, as in the hadith. Careful: whoever thinks of a bad deed and then leaves it for Allah does not get a bad deed written.',
   'Bovenaan staan vier gevallen, en eronder wat er voor elk geschreven wordt. Zet onder elk geval wat Allah ervoor schrijft, zoals in de hadith. Let op: wie aan een slechte daad denkt en die dan voor Allah laat, krijgt geen slechte daad opgeschreven.'),
  learn:{h:T3('كرم الله في الحساب','Allah’s generosity in the reckoning','Allahs vrijgevigheid bij de afrekening'),
   ar:'فَمَنْ هَمَّ بِحَسَنَةٍ فَلَمْ يَعْمَلْهَا كَتَبَهَا اللَّهُ لَهُ عِنْدَهُ حَسَنَةً كَامِلَةً، فَإِنْ هُوَ هَمَّ بِهَا فَعَمِلَهَا كَتَبَهَا اللَّهُ لَهُ عِنْدَهُ عَشْرَ حَسَنَاتٍ إِلَى سَبْعِمِائَةِ ضِعْفٍ إِلَى أَضْعَافٍ كَثِيرَةٍ، وَمَنْ هَمَّ بِسَيِّئَةٍ فَلَمْ يَعْمَلْهَا كَتَبَهَا اللَّهُ لَهُ عِنْدَهُ حَسَنَةً كَامِلَةً، فَإِنْ هُوَ هَمَّ بِهَا فَعَمِلَهَا كَتَبَهَا اللَّهُ لَهُ سَيِّئَةً وَاحِدَةً',key:'عَشْرَ حَسَنَاتٍ إِلَى سَبْعِمِائَةِ ضِعْفٍ',
   tr:T3('','“Whoever intends a good deed and does not do it, Allah writes it for him as one full good deed. If he intends it and does it, Allah writes it as ten good deeds, up to seven hundred times, up to many times more. Whoever intends a bad deed and does not do it, Allah writes it for him as one full good deed. If he intends it and does it, Allah writes it as one bad deed.”','“Wie een goede daad van plan is en hem niet doet, voor hem schrijft Allah één volledige goede daad. Als hij hem van plan is en doet, schrijft Allah tien goede daden, tot zevenhonderd keer, tot vele malen meer. Wie een slechte daad van plan is en hem niet doet, voor hem schrijft Allah één volledige goede daad. Als hij hem van plan is en doet, schrijft Allah één slechte daad.”'),
   p:T3('رأيتَ كيف يحسب الله: النيّة الطيّبة وحدها حسنة، والعمل الطيّب عشرة أضعاف وأكثر، وترك السيّئة لله حسنة، والسيّئة إن عُملت واحدة فقط. فلا تستصغر نيّة خير، ولا تيأس إن أخطأت.',
    'You saw how Allah counts: a good intention alone is a good deed, a good action is ten times and more, leaving a bad deed for Allah is a good deed, and a bad deed, if done, is only one. So never think a good intention is too small, and never give up hope if you make a mistake.',
    'Je zag hoe Allah telt: een goed voornemen alleen is al een goede daad, een goede handeling is tien keer en meer, een slechte daad laten voor Allah is een goede daad, en een slechte daad, als je hem doet, telt maar één keer. Vind een goed voornemen dus nooit te klein, en geef de hoop niet op als je een fout maakt.'),
   src:SRC('صحيح البخاري 6491، عن ابن عباس','Sahih al-Bukhari 6491, narrated by Ibn ʿAbbās','Sahih al-Bukhari 6491, overgeleverd door Ibn ʿAbbās')}},
 {id:'ghar',grid:[2,3],par:3,diff:1,reveal:'غار',
  title:T3('الثلاثة أصحاب الغار','The three men in the cave','De drie mannen in de grot'),
  cards:[{id:'riya',scene:'h_gh_riya',at:0},{id:'rock',scene:'h_gh_rock0',at:1},{id:'amana',scene:'h_gh_amana',at:2},{id:'birr',scene:'h_gh_birr',at:3},{id:'iffa',scene:'h_gh_iffa',at:5}],
  goal:{scene:{rock:'h_gh_rock3'}},keep:['rock'],
  sol:[['drop','birr','rock'],['drop','iffa','rock'],['drop','amana','rock']],
  hint:T3('سدّت صخرة الغار على ثلاثة رجال، فدعا كل واحد منهم الله بعمل صالح عمله لوجه الله وحده. اسحب إلى الصخرة الأعمال الخالصة لله، والصخرة تتحرّك قليلًا مع كل عمل.',
   'A rock closed the cave on three men, and each one called on Allah by a good deed he had done for Allah alone. Drag onto the rock the deeds done sincerely for Allah; the rock moves a little with each one.',
   'Een rots sloot de grot af voor drie mannen, en ieder van hen riep Allah aan met een goede daad die hij alleen voor Allah had gedaan. Sleep de daden die oprecht voor Allah waren naar de rots; de rots schuift bij elke daad een stukje.'),
  learn:{h:T3('العمل الخالص','The sincere deed','De oprechte daad'),
   ar:'اللَّهُمَّ فَإِنْ كُنْتُ فَعَلْتُ ذَلِكَ ابْتِغَاءَ وَجْهِكَ فَافْرُجْ عَنَّا مَا نَحْنُ فِيهِ، فَانْفَرَجَتِ الصَّخْرَةُ فَخَرَجُوا يَمْشُونَ',key:'ابْتِغَاءَ وَجْهِكَ',
   tr:T3('','“O Allah, if I did that seeking Your Face, then release us from what we are in.” And the rock moved away, and they walked out.','“O Allah, als ik dat deed om Uw Aangezicht te zoeken, bevrijd ons dan uit waar we in zitten.” En de rots schoof weg, en ze liepen naar buiten.'),
   p:T3('الأوّل برّ والديه حتى انتظرهما الليل كله، والثاني ترك الحرام وهو يقدر عليه خوفًا من الله، والثالث حفظ أجر عامل غائب ونمّاه ثم أعطاه كله. لكن العمل الذي يُفعل ليمدحه الناس لا يحرّك الصخرة: الذي ينفع عند الشدّة هو ما كان لله وحده.',
    'The first honoured his parents, waiting all night for them to wake. The second left something forbidden that he could have done, out of fear of Allah. The third kept an absent worker’s wage, grew it, and then gave him all of it. A deed done so that people will praise you does not move the rock: what helps in hardship is what was done for Allah alone.',
    'De eerste eerde zijn ouders en wachtte de hele nacht tot ze wakker werden. De tweede liet iets verbodens dat hij had kunnen doen, uit vrees voor Allah. De derde bewaarde het loon van een afwezige arbeider, liet het groeien en gaf hem toen alles. Een daad die je doet zodat mensen je prijzen, verschuift de rots niet: wat helpt in moeilijke tijden is wat alleen voor Allah gedaan werd.'),
   src:SRC('صحيح البخاري 2272، عن ابن عمر','Sahih al-Bukhari 2272, narrated by Ibn ʿUmar','Sahih al-Bukhari 2272, overgeleverd door Ibn ʿUmar')}},
 {id:'banat',grid:[2,3],par:4,diff:1,reveal:'تمرة',
  title:T3('تمرة بين ابنتين','One date between two daughters','Eén dadel tussen twee dochters'),
  cards:[{id:'g2',scene:'h_bt_g2',at:0},{id:'g1',scene:'h_bt_g1',at:1},{id:'date',scene:'h_bt_date',at:2},{id:'mom',scene:'h_bt_mom',at:4}],
  goal:{scene:{mom:'h_bt_momS',g1:'h_bt_g1On',g2:'h_bt_g2On'}},keep:['mom','g1','g2'],
  sol:[['drop','date','mom'],['move','g1',3],['move','g2',5],['tap','mom']],
  hint:T3('لم يكن في البيت إلا تمرة واحدة. أعطِها للأمّ، واجعل ابنتيها عن يمينها وشمالها، ثم انقر على الأمّ لترى ماذا فعلت بالتمرة.',
   'There was only one date in the house. Give it to the mother, put her two daughters on her right and left, then tap the mother to see what she did with the date.',
   'Er was maar één dadel in huis. Geef die aan de moeder, zet haar twee dochters rechts en links van haar, en tik dan op de moeder om te zien wat ze met de dadel deed.'),
  learn:{h:T3('رحمة الأمّ','A mother’s mercy','De barmhartigheid van een moeder'),
   ar:'دَخَلَتِ امْرَأَةٌ مَعَهَا ابْنَتَانِ لَهَا تَسْأَلُ، فَلَمْ تَجِدْ عِنْدِي شَيْئًا غَيْرَ تَمْرَةٍ فَأَعْطَيْتُهَا إِيَّاهَا، فَقَسَمَتْهَا بَيْنَ ابْنَتَيْهَا وَلَمْ تَأْكُلْ مِنْهَا … مَنِ ابْتُلِيَ مِنْ هَذِهِ الْبَنَاتِ بِشَيْءٍ كُنَّ لَهُ سِتْرًا مِنَ النَّارِ',key:'فَقَسَمَتْهَا بَيْنَ ابْنَتَيْهَا وَلَمْ تَأْكُلْ مِنْهَا',
   tr:T3('','ʿĀʾisha said: “A woman came in with her two daughters, asking. I found nothing with me but one date, so I gave it to her. She split it between her two daughters and ate none of it…” The Prophet ﷺ said: “Whoever is tested with something of these daughters, they will be a shield for him from the Fire.”','ʿĀʾisha zei: “Er kwam een vrouw binnen met haar twee dochters, die om iets vroeg. Ik had niets dan één dadel, dus gaf ik haar die. Ze verdeelde hem tussen haar twee dochters en at er zelf niets van…” De Profeet ﷺ zei: “Wie beproefd wordt met iets van deze dochters, voor hem zullen zij een schild zijn tegen het Vuur.”'),
   p:T3('كانت الأمّ جائعة مثل ابنتيها، لكنها قسمت التمرة الوحيدة بينهما ولم تأكل شيئًا. ولم تكن عائشة تملك إلا تمرة واحدة فأعطتها. وبشّر النبي ﷺ من يُحسن إلى البنات ويصبر عليهنّ بأنهنّ يكنّ له سترًا من النار.',
    'The mother was as hungry as her daughters, but she split the only date between them and ate nothing. ʿĀʾisha had only one date and still gave it. And the Prophet ﷺ gave good news to whoever is kind to daughters and patient with them: they will be his shield from the Fire.',
    'De moeder had net zoveel honger als haar dochters, maar ze verdeelde de enige dadel tussen hen en at zelf niets. ʿĀʾisha had maar één dadel en gaf die toch weg. En de Profeet ﷺ gaf goed nieuws aan wie goed is voor dochters en geduld met hen heeft: zij zullen zijn schild zijn tegen het Vuur.'),
   src:SRC('صحيح البخاري 1418، عن عائشة','Sahih al-Bukhari 1418, narrated by ʿĀʾisha','Sahih al-Bukhari 1418, overgeleverd door ʿĀʾisha')}},
 {id:'tajir',grid:[2,3],par:2,diff:1,reveal:'عفو',
  title:T3('تجاوزوا عنه','Let it go for him','Schenk het hem'),
  cards:[{id:'tajir',scene:'h_tj_tajir',at:2},{id:'m1',scene:'h_tj_m1',at:1},{id:'end',scene:'h_tj_end',at:0},{id:'g',scene:'h_tj_g',at:4},{id:'m2',scene:'h_tj_m2',at:5}],
  goal:{scene:{m1:'h_tj_m1A',m2:'h_tj_m2A',end:'h_tj_endOn'}},keep:['tajir','m1','m2','g','end'],
  sol:[['tap','m2'],['tap','m1']],
  hint:T3('كان التاجر يقول لفتيانه إذا رأوا مُعسِرًا: تجاوزوا عنه. انقر على كل مُعسِر لا يجد ما يقضي به دينه ليُعفى عنه. أمّا الغنيّ فقد قضى دينه.',
   'Whenever the merchant’s young men saw someone in hardship, he told them: let it go for him. Tap each man in hardship who cannot pay, so his debt is let go. The rich man has already paid.',
   'Als de jongemannen van de koopman iemand in nood zagen, zei hij: schenk het hem. Tik op elke man in nood die niet kan betalen, zodat zijn schuld kwijtgescholden wordt. De rijke man heeft al betaald.'),
  learn:{h:T3('من تجاوز تجاوز الله عنه','Let go, and Allah lets go','Wie kwijtscheldt, wordt kwijtgescholden'),
   ar:'كَانَ تَاجِرٌ يُدَايِنُ النَّاسَ، فَإِذَا رَأَى مُعْسِرًا قَالَ لِفِتْيَانِهِ تَجَاوَزُوا عَنْهُ، لَعَلَّ اللَّهَ أَنْ يَتَجَاوَزَ عَنَّا، فَتَجَاوَزَ اللَّهُ عَنْهُ',key:'تَجَاوَزُوا عَنْهُ',
   tr:T3('','“There was a merchant who lent to people. Whenever he saw someone in hardship, he told his young men: let it go for him, perhaps Allah will let it go for us. And Allah let it go for him.”','“Er was een koopman die mensen geld leende. Als hij iemand in nood zag, zei hij tegen zijn jongemannen: schenk het hem, misschien schenkt Allah het ons. En Allah schonk het hem.”'),
   p:T3('عفوتَ عن المُعسِرَين فتجاوز الله عن التاجر. الجزاء من جنس العمل: سهّل على الناس يسهّل الله عليك، وسامحهم يسامحك الله. وليس على من لا يجد ما يقضي حرج، والعفو عنه أفضل من الضغط عليه.',
    'You let the two men in hardship off their debts, and Allah let the merchant off. The reward is like the deed: make things easy for people and Allah makes them easy for you; forgive them and Allah forgives you. Someone who truly cannot pay is not to be pressed, and letting it go is better still.',
    'Je schold de twee mannen in nood hun schuld kwijt, en Allah schold de koopman kwijt. De beloning is als de daad: maak het mensen makkelijk en Allah maakt het jou makkelijk; vergeef hen en Allah vergeeft jou. Wie echt niet kan betalen, mag je niet opjagen, en kwijtschelden is nog beter.'),
   src:SRC('صحيح البخاري 2078، عن أبي هريرة','Sahih al-Bukhari 2078, narrated by Abū Hurayra','Sahih al-Bukhari 2078, overgeleverd door Abū Hurayra')}}
 ]});
})();
