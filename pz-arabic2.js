/* Nūr puzzle content: Arabic, levels 6 and up (pz-arabic2.js)
   Each level makes the player build or read words, so the result card names what they just did.
   Uses NurPZ.kit from pz-chapters.js and pz-kit2.js. */
(function(){
'use strict';
if(!window.NurPZ||!NurPZ.kit||!NurPZ.kit.person)return;
const {T3,AR,INK,star8,arch,f1,SRC,stars,person,glow}=NurPZ.kit;
const S={};
const lat=(x,y,s,t,fill='#7a5a1c')=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="'Reem Kufi',sans-serif" font-size="${s}" fill="${fill}">${t}</text>`;
const paper=on=>`<rect width="300" height="300" fill="${on?'#f6e0a0':'url(#pzpaper)'}"/>${on?glow(150,150,150,.6):''}<rect x="14" y="14" width="272" height="272" rx="10" fill="none" stroke="#c9a467" stroke-width="2"/>`;
const plug=(on,c)=>`<path d="M150,0V26" stroke="${on?c:'#c9b48a'}" stroke-width="${on?6:3}" stroke-linecap="round"${on?'':' stroke-dasharray="3 5"'}/>`;

/* =====================================================================
   6 · Short vowels change the word: عَلَم · عِلْم · عَلِمَ
   ===================================================================== */
const V=[{n:'alam',k:'k_alam',w:'عَلَـم',t:'ʿalam',lab:T3('عَلَم','ʿalam','ʿalam')},{n:'ilm',k:'k_ilm',w:'عِلْـم',t:'ʿilm',lab:T3('عِلْم','ʿilm','ʿilm')},{n:'alima',k:'k_alima',w:'عَلِـمَ',t:'ʿalima',lab:T3('عَلِمَ','ʿalima','ʿalima')}];
const KCOL={k_alam:'#ffd98a',k_ilm:'#9fd3ff',k_alima:'#9fe3c8'};
V.forEach((v,i)=>{const nx='a_v_'+V[(i+1)%3].n,ps=[{e:'t',at:150,k:v.k}],art=on=>`${paper(on)}${plug(on,KCOL[v.k])}${AR(150,178,104,v.w,on?'#5a3a10':INK,'text-anchor="middle"')}${lat(150,268,22,v.t)}`;
 S['a_v_'+v.n]={label:v.lab,art:art(0),ports:ps,tap:[{x:150,y:150,r:140,set:nx}],power:[{k:v.k,to:'a_v_'+v.n+'On'}]};
 S['a_v_'+v.n+'On']={label:v.lab,art:art(1),ports:ps}});
const pic=(k,body,lab)=>({label:lab,src:[k],ports:[{e:'b',at:150,k}],art:`${body}<path d="M150,274V300" stroke="${KCOL[k]}" stroke-width="5" stroke-linecap="round"/>`});
S.a_p_flag=pic('k_alam',`<rect width="300" height="300" fill="url(#pzday)"/><path d="M0,250C80,236 200,256 300,240V300H0Z" fill="#9a8a5a"/><rect x="60" y="150" width="110" height="100" fill="#cdb98f"/>${[0,1,2,3].map(i=>`<rect x="${60+i*30}" y="138" width="18" height="14" fill="#cdb98f"/>`).join('')}
 <path d="M150,150V40" stroke="#5a3a20" stroke-width="5"/><path d="M152,44C190,30 210,60 250,46V104C210,118 190,88 152,102Z" fill="#147a72"/><polygon points="${star8(200,74,12)}" fill="#ffe3a0"/>`,T3('راية مرفوعة فوق حصن','A flag raised over a fort','Een vlag boven een fort'));
S.a_p_book=pic('k_ilm',`<rect width="300" height="300" fill="#2a1a12"/>${glow(150,120,130,.6)}<path d="M40,200L150,220L260,200V110L150,130L40,110Z" fill="#f6ecd2" stroke="#8a6a2a" stroke-width="3"/><path d="M150,130V220" stroke="#8a6a2a" stroke-width="3"/>
 ${[0,1,2,3].map(i=>`<path d="M60,${130+i*16}H136M164,${130+i*16}H240" stroke="#8a6a2a" stroke-width="2" opacity=".6"/>`).join('')}<rect x="110" y="234" width="80" height="30" rx="6" fill="#6f4228"/>`,T3('كتاب مفتوح يُتعلَّم منه','An open book to learn from','Een open boek om van te leren'));
S.a_p_knew=pic('k_alima',`<rect width="300" height="300" fill="url(#pzwall)"/><rect y="240" width="300" height="60" fill="#cdb98f"/>${person(130,244,1.4,'#1d3f86',{mood:'glad'})}<rect x="170" y="120" width="60" height="76" rx="4" fill="#f6ecd2" stroke="#8a6a2a" stroke-width="2" transform="rotate(10 200 158)"/>
 <path d="M178,140h40M178,156h40M178,172h28" stroke="#8a6a2a" stroke-width="2" transform="rotate(10 200 158)"/><circle cx="130" cy="80" r="22" fill="#ffe3a0"/><path d="M130,66V84M130,90v4" stroke="#5a3a10" stroke-width="5" stroke-linecap="round"/>`,T3('رجل قرأ الرسالة فعرف الخبر','A man read the letter and came to know the news','Een man las de brief en wist toen het nieuws'));

/* =====================================================================
   7 · The long vowels ا و ي: نار · نور · فيل
   ===================================================================== */
const LC={k_nar:'#ff9a5a',k_nur:'#fff1c4',k_fil:'#cfe0ff'};
const LET=[{m:'a_alif',ch:'ا',x:40},{m:'a_waw',ch:'و',x:120},{m:'a_ya',ch:'ي',x:200}];
S.a_tray={label:T3('صينية فيها حروف المدّ: ا و ي','A tray with the long vowels: ا و ي','Een blad met de lange klinkers: ا و ي'),
 art:(c,ctx)=>`<rect width="300" height="300" fill="url(#pzwood)"/><rect x="20" y="80" width="260" height="140" rx="14" fill="#3b2418" stroke="#c9973f" stroke-width="3"/>${LET.map(l=>(ctx.peeled||{})[l.m]?`<rect x="${l.x+4}" y="100" width="52" height="100" rx="8" fill="#2a160c"/>`:`<rect x="${l.x+4}" y="100" width="52" height="100" rx="8" fill="#f6ecd2"/>${AR(l.x+30,180,64,l.ch,INK,'text-anchor="middle"')}`).join('')}${AR(150,60,24,'حُرُوفُ المَدّ','#f6e7b8','text-anchor="middle"')}`,
 peels:LET.map(l=>({x:l.x,y:96,w:60,h:108,make:l.m}))};
LET.forEach(l=>{S[l.m]={label:T3('الحرف '+l.ch,'The letter '+l.ch,'De letter '+l.ch),art:`<rect width="300" height="300" fill="#f6ecd2"/>${AR(150,220,200,l.ch,INK,'text-anchor="middle"')}`}});
const gap=(a,b,t)=>`${paper(0)}${AR(214,186,96,a,INK,'text-anchor="middle"')}<rect x="122" y="104" width="56" height="96" rx="8" fill="none" stroke="#b8542e" stroke-width="3" stroke-dasharray="8 6"/>${AR(86,186,96,b,INK,'text-anchor="middle"')}${lat(150,256,20,t)}`;
S.a_nr={label:T3('ن … ر: ينقصها حرف','n … r: a letter is missing','n … r: er ontbreekt een letter'),art:gap('ن','ر','n _ r'),accept:{a_alif:'a_nar',a_waw:'a_nur'}};
S.a_fl={label:T3('ف … ل: ينقصها حرف','f … l: a letter is missing','f … l: er ontbreekt een letter'),art:gap('ف','ل','f _ l'),accept:{a_ya:'a_fil'}};
const WORD={nar:{k:'k_nar',w:'نَار',t:'nār'},nur:{k:'k_nur',w:'نُور',t:'nūr'},fil:{k:'k_fil',w:'فِيل',t:'fīl'}};
for(const [n,o] of Object.entries(WORD)){const ps=[{e:'t',at:150,k:o.k}],art=on=>`${paper(on)}${plug(on,LC[o.k])}${AR(150,196,110,o.w,on?'#5a3a10':INK,'text-anchor="middle"')}${lat(150,258,22,o.t)}`;
 S['a_'+n]={label:T3(o.w,o.t,o.t),art:art(0),ports:ps,power:[{k:o.k,to:'a_'+n+'On'}]};S['a_'+n+'On']={label:T3(o.w,o.t,o.t),art:art(1),ports:ps}}
const pic2=(k,body,lab)=>({label:lab,src:[k],ports:[{e:'b',at:150,k}],art:`${body}<path d="M150,274V300" stroke="${LC[k]}" stroke-width="5" stroke-linecap="round"/>`});
S.a_p_fire=pic2('k_nar',`<rect width="300" height="300" fill="#1a1024"/>${glow(150,170,140,.7)}${[0,1,2,3].map(i=>`<path d="M${90+i*40},240L${110+i*40},170L${130+i*40},240Z" fill="#6a3a20"/>`).join('')}
 <path d="M110,236C90,190 130,170 120,120C150,150 160,110 156,80C190,120 210,170 190,236Z" fill="#ff7a3a"/><path d="M130,236C124,206 150,196 146,160C170,186 178,210 170,236Z" fill="#ffd98a"/>`,T3('نار تتّقد','A burning fire','Een brandend vuur'));
S.a_p_lamp=pic2('k_nur',`<rect width="300" height="300" fill="#0b1430"/>${stars(20,200,3)}${glow(150,130,150,.9)}<path d="M120,60H180L170,80H130Z" fill="#b8892f"/><path d="M130,80C100,110 100,170 130,190H170C200,170 200,110 170,80Z" fill="#fff6dc" opacity=".8"/>
 <path d="M140,140C140,120 150,110 150,100C150,110 160,120 160,140C160,152 140,152 140,140Z" fill="#ffd98a"/><path d="M150,40V60" stroke="#b8892f" stroke-width="3"/>`,T3('قنديل يشعّ نورًا','A lantern shining with light','Een lantaarn die licht geeft'));
S.a_p_elephant=pic2('k_fil',`<rect width="300" height="300" fill="url(#pzday)"/><rect y="236" width="300" height="64" fill="#9a8a5a"/><ellipse cx="160" cy="160" rx="80" ry="56" fill="#9aa4b4"/><circle cx="84" cy="140" r="42" fill="#9aa4b4"/><ellipse cx="100" cy="134" rx="22" ry="30" fill="#8a94a4"/>
 <path d="M54,150C40,190 50,220 66,226" stroke="#9aa4b4" stroke-width="18" fill="none" stroke-linecap="round"/><circle cx="72" cy="130" r="4" fill="#2a1d14"/>${[110,150,190,220].map(x=>`<rect x="${x}" y="196" width="22" height="44" fill="#9aa4b4"/>`).join('')}<path d="M62,160l-18,8" stroke="#f4f1ea" stroke-width="5" stroke-linecap="round"/>`,T3('فيل','An elephant','Een olifant'));

/* =====================================================================
   8 · The shadda doubles a letter: دَرَسَ / دَرَّسَ · كَسَرَ / كَسَّرَ
   ===================================================================== */
NurPZ.kinds({k_daras:'#9fd3ff',k_darrasa:'#ffd98a',k_kasara:'#ff9a5a',k_kassara:'#e88ad0',k_mu:'#9fd3ff',k_mua:'#ffd0e0',k_ta:'#9fe3c8',k_taa:'#ffd98a'});
/* the shadda mark, drawn as a path so it sits in the middle of its tile */
const shd=(x,y,s)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M-24,-6C-24,14 -10,14 -8,-2C-6,16 6,16 8,-2C10,14 24,14 24,-6" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
const scarf=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-17,-66C-19,-94 19,-94 17,-66C17,-56 12,-52 0,-50C-12,-52 -17,-56 -17,-66Z" fill="${c}"/><path d="M-22,-46C-14,-58 14,-58 22,-46L20,-38H-20Z" fill="${c}"/></g>`;
const woman=(x,y,s,robe,mood)=>person(x,y,s,robe,{cap:robe,mood})+scarf(x,y,s,robe)+`<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-70" r="11" fill="#c98f62"/><circle cx="-4.5" cy="-71" r="1.4" fill="#2a1d14"/><circle cx="4.5" cy="-71" r="1.4" fill="#2a1d14"/><path d="M-4,-65c2,3 6,3 8,0" stroke="#2a1d14" stroke-width="1.6" fill="none"/></g>`;
const board=`<rect x="150" y="60" width="130" height="90" rx="4" fill="#1f3a2a" stroke="#8a6a3a" stroke-width="5"/>`;
const desk=`<rect x="20" y="210" width="140" height="14" fill="#8a5a30"/><path d="M30,224v40M150,224v40" stroke="#6a4420" stroke-width="6"/>`;
const PICS={
 daras:{k:'k_daras',lab:T3('طالب يقرأ درسه','A student reading his lesson','Een leerling die zijn les leest'),art:`<rect width="300" height="300" fill="url(#pzwall)"/><rect y="250" width="300" height="50" fill="#cdb98f"/>${person(90,250,1.2,'#1d3f86')}${desk}<path d="M60,206l30,-14l30,14Z" fill="#f6ecd2" stroke="#8a6a2a"/><circle cx="210" cy="90" r="40" fill="url(#pzglowS)"/>`},
 darrasa:{k:'k_darrasa',lab:T3('معلّم يعلّم طلّابه','A teacher teaching his students','Een leraar die zijn leerlingen lesgeeft'),art:`<rect width="300" height="300" fill="url(#pzwall)"/><rect y="250" width="300" height="50" fill="#cdb98f"/>${board}${AR(215,118,30,'د ر س','#f6ecd2','text-anchor="middle"')}${person(120,250,1.3,'#147a72')}${[40,80].map(x=>person(x,270,.55,'#1d3f86')).join('')}${person(240,280,.55,'#7a2a4a')}`},
 kasara:{k:'k_kasara',lab:T3('كوب فيه شقّ واحد','A cup with a single crack','Een beker met één barst'),art:`<rect width="300" height="300" fill="#e7d5ad"/><rect y="230" width="300" height="70" fill="#8a5a30"/><path d="M100,110H200L190,230H110Z" fill="#2f7fa8" stroke="#1d4a70" stroke-width="4"/><path d="M200,140c30,0 30,50 -4,50" stroke="#1d4a70" stroke-width="8" fill="none"/><path d="M150,110l-10,30l14,20l-8,30" stroke="#0a1a2a" stroke-width="4" fill="none"/>`},
 kassara:{k:'k_kassara',lab:T3('جرّة تحطّمت قطعًا كثيرة','A jar smashed into many pieces','Een kruik die in vele stukken is gebroken'),art:`<rect width="300" height="300" fill="#e7d5ad"/><rect y="230" width="300" height="70" fill="#8a5a30"/>${[[60,236,0],[100,246,40],[140,232,-30],[180,248,70],[220,238,20],[250,250,-60],[120,256,15],[200,226,100]].map(([x,y,r])=>`<path d="M${x},${y}l18,-10l14,12l-10,14Z" fill="#b8542e" stroke="#7a3a1a" stroke-width="2" transform="rotate(${r} ${x} ${y})"/>`).join('')}`}};
const pk=(k,body,lab)=>({label:lab,src:[k],ports:[{e:'b',at:150,k}],art:`${body}<path d="M150,276V300" stroke="#e2ac46" stroke-width="5" stroke-linecap="round"/>`});
for(const [n,p] of Object.entries(PICS))S['a_pp_'+n]=pk(p.k,p.art,p.lab);
const card=(w,t,on,k)=>`${paper(on)}${plug(on,'#e2ac46')}${AR(150,186,86,w,on?'#5a3a10':INK,'text-anchor="middle"')}${lat(150,262,20,t)}`;
const SHW={daras:{w:'دَرَسَ',t:'darasa · he studied'},darrasa:{w:'دَرَّسَ',t:'darrasa · he taught'},kasara:{w:'كَسَرَ',t:'kasara · he broke'},kassara:{w:'كَسَّرَ',t:'kassara · he smashed'}};
for(const [n,o] of Object.entries(SHW)){const k=PICS[n].k,ps=[{e:'t',at:150,k}];
 S['a_w_'+n]={label:T3(o.w,o.t,o.t),art:card(o.w,o.t,0),ports:ps,power:[{k,to:'a_w_'+n+'On'}]};S['a_w_'+n+'On']={label:T3(o.w,o.t,o.t),art:card(o.w,o.t,1),ports:ps}}
S.a_w_daras.accept={a_sh0:'a_w_darrasa',a_sh1:'a_w_darrasa'};S.a_w_kasara.accept={a_sh0:'a_w_kassara',a_sh1:'a_w_kassara'};
S.a_shtray={label:T3('شدّتان','Two shaddas','Twee shadda’s'),art:(c,x)=>`<rect width="300" height="300" fill="url(#pzwood)"/><rect x="30" y="80" width="240" height="140" rx="14" fill="#3b2418" stroke="#c9973f" stroke-width="3"/>${[0,1].map(i=>(x.peeled||{})['a_sh'+i]?`<rect x="${60+i*100}" y="100" width="80" height="100" rx="8" fill="#2a160c"/>`:`<rect x="${60+i*100}" y="100" width="80" height="100" rx="8" fill="#f6ecd2"/>${shd(100+i*100,150,1.2)}`).join('')}${AR(150,60,24,'الشَّدَّة','#f6e7b8','text-anchor="middle"')}`,
 peels:[0,1].map(i=>({x:56+i*100,y:96,w:88,h:108,make:'a_sh'+i}))};
[0,1].forEach(i=>{S['a_sh'+i]={label:T3('شدّة','A shadda','Een shadda'),art:`<rect width="300" height="300" fill="#f6ecd2"/>${shd(150,150,3.4)}`}});

/* =====================================================================
   9 · Written from right to left: س ل ا م
   ===================================================================== */
const tile=(ch,t)=>`<rect width="300" height="300" fill="url(#pzpaper)"/><rect x="14" y="14" width="272" height="272" rx="10" fill="none" stroke="#c9a467" stroke-width="2"/>${AR(150,196,150,ch,INK,'text-anchor="middle"')}${lat(150,268,20,t)}`;
S.a_l_s={label:T3('السين في أول الكلمة','Sīn at the start of a word','Sīn aan het begin van een woord'),art:tile('سـ','s')};
S.a_l_l={label:T3('اللام في وسط الكلمة','Lām in the middle of a word','Lām in het midden van een woord'),art:tile('ـلـ','l')};
S.a_l_a={label:T3('الألف في آخر الكلمة','Alif at the end of a word','Alif aan het eind van een woord'),art:tile('ـا','ā')};
S.a_l_m={label:T3('الميم وحدها','Mīm on its own','Mīm alleen'),art:tile('م','m')};
S.a_l_sad={label:T3('الصاد في أول الكلمة','Ṣād at the start of a word','Ṣād aan het begin van een woord'),art:tile('صـ','ṣ')};
const greetArt=k=>`<rect width="300" height="300" fill="${k?'#f6e0a0':'url(#pzday)'}"/>${k?glow(150,150,150,.6):''}<rect y="240" width="300" height="60" fill="url(#pzsand)"/>${person(90,250,1.3,'#147a72',{mood:'glad'})}${person(210,250,1.3,'#1d3f86',{mood:'glad'})}
 <rect x="20" y="40" width="${k?260:120}" height="50" rx="16" fill="#fff6dc"/>${k?AR(150,76,26,'السَّلَامُ عَلَيْكُمْ · وَعَلَيْكُمُ السَّلَامُ','#2a1d14','text-anchor="middle"'):AR(80,76,30,'؟','#2a1d14','text-anchor="middle"')}`;
S.a_greet={label:T3('رجلان يلتقيان','Two men meet','Twee mannen ontmoeten elkaar'),art:greetArt(0)};
S.a_greetOn={label:T3('السلام عليكم، وعليكم السلام','Peace be upon you, and upon you be peace','Vrede zij met jou, en met jou zij vrede'),art:greetArt(1)};

/* =====================================================================
   10 · ة for women: مُعَلِّم / مُعَلِّمَة · طَالِب / طَالِبَة
   Behind each door is someone; step in to see who, then write the word for them.
   ===================================================================== */
const door=n=>`<rect width="300" height="300" fill="url(#pzwall)"/><rect y="260" width="300" height="40" fill="#cdb98f"/><path d="${arch(90,120,120,260)}" fill="#6f4228" stroke="#3a2414" stroke-width="4"/><circle cx="186" cy="196" r="6" fill="#e2ac46"/>${AR(150,80,40,['١','٢','٣','٤'][n],'#5a3a10','text-anchor="middle"')}`;
const WHO=[{k:'k_mua',lab:T3('معلّمة','A woman teacher','Een lerares'),d:()=>`${board}${AR(215,118,30,'أ ب ت','#f6ecd2','text-anchor="middle"')}${woman(110,250,1.4,'#7a2a4a','glad')}`},
 {k:'k_ta',lab:T3('طالب','A boy student','Een leerling (jongen)'),d:()=>`${person(110,250,1.3,'#1d3f86',{mood:'glad'})}${desk.replace('20','140').replace('M30,224v40M150,224v40','M150,224v40M270,224v40')}<path d="M180,206l30,-14l30,14Z" fill="#f6ecd2" stroke="#8a6a2a"/>`},
 {k:'k_mu',lab:T3('معلّم','A man teacher','Een leraar'),d:()=>`${board}${AR(215,118,30,'١ ٢ ٣','#f6ecd2','text-anchor="middle"')}${person(110,250,1.4,'#147a72',{mood:'glad'})}`},
 {k:'k_taa',lab:T3('طالبة','A girl student','Een leerling (meisje)'),d:()=>`${woman(110,250,1.15,'#b8542e','glad')}<rect x="140" y="210" width="140" height="14" fill="#8a5a30"/><path d="M150,224v40M270,224v40" stroke="#6a4420" stroke-width="6"/><path d="M180,206l30,-14l30,14Z" fill="#f6ecd2" stroke="#8a6a2a"/>`}];
WHO.forEach((w,i)=>{S['a_door'+i]={label:T3('باب مغلق: من وراءه؟','A closed door: who is behind it?','Een gesloten deur: wie is erachter?'),art:door(i),zoom:[{x:150,y:190,r:80,to:'a_in'+i}]};
 S['a_in'+i]={label:w.lab,up:'a_door'+i,src:[w.k],ports:[{e:'b',at:150,k:w.k}],art:`<rect width="300" height="300" fill="url(#pzwall)"/><rect y="250" width="300" height="50" fill="#cdb98f"/>${w.d()}<path d="M150,276V300" stroke="#e2ac46" stroke-width="5" stroke-linecap="round"/>`}});
const FW={mu:{k:'k_mu',w:'مُعَلِّم',t:'muʿallim'},mua:{k:'k_mua',w:'مُعَلِّمَة',t:'muʿallima'},ta:{k:'k_ta',w:'طَالِب',t:'ṭālib'},taa:{k:'k_taa',w:'طَالِبَة',t:'ṭāliba'}};
for(const [n,o] of Object.entries(FW)){const ps=[{e:'t',at:150,k:o.k}],art=on=>`${paper(on)}${plug(on,'#e2ac46')}${AR(150,180,70,o.w,on?'#5a3a10':INK,'text-anchor="middle"')}${lat(150,258,22,o.t)}`;
 S['a_f_'+n]={label:T3(o.w,o.t,o.t),art:art(0),ports:ps,power:[{k:o.k,to:'a_f_'+n+'On'}]};S['a_f_'+n+'On']={label:T3(o.w,o.t,o.t),art:art(1),ports:ps}}
S.a_f_mu.accept={a_tm0:'a_f_mua',a_tm1:'a_f_mua'};S.a_f_ta.accept={a_tm0:'a_f_taa',a_tm1:'a_f_taa'};
S.a_tmtray={label:T3('حرفا تاء مربوطة','Two tāʾ marbūṭa letters','Twee tāʾ marbūṭa’s'),art:(c,x)=>`<rect width="300" height="300" fill="url(#pzwood)"/><rect x="30" y="80" width="240" height="140" rx="14" fill="#3b2418" stroke="#c9973f" stroke-width="3"/>${[0,1].map(i=>(x.peeled||{})['a_tm'+i]?`<rect x="${60+i*100}" y="100" width="80" height="100" rx="8" fill="#2a160c"/>`:`<rect x="${60+i*100}" y="100" width="80" height="100" rx="8" fill="#f6ecd2"/>${AR(100+i*100,180,72,'ة',INK,'text-anchor="middle"')}`).join('')}${AR(150,60,22,'التَّاءُ المَرْبُوطَة','#f6e7b8','text-anchor="middle"')}`,
 peels:[0,1].map(i=>({x:56+i*100,y:96,w:88,h:108,make:'a_tm'+i}))};
[0,1].forEach(i=>{S['a_tm'+i]={label:T3('تاء مربوطة','Tāʾ marbūṭa','Tāʾ marbūṭa'),art:`<rect width="300" height="300" fill="#f6ecd2"/>${AR(150,220,200,'ة',INK,'text-anchor="middle"')}`}});

NurPZ.scenes(S);
NurPZ.add({id:'arabic-vowels',subject:'arabic',start:5,
 title:T3('أصوات الحروف','The sounds of the letters','De klanken van de letters'),
 levels:[
 {id:'haraka',grid:[2,3],par:6,diff:0,reveal:'حركة',
  title:T3('عَلَم، عِلْم، عَلِمَ','ʿalam, ʿilm, ʿalima','ʿalam, ʿilm, ʿalima'),
  cards:[{id:'flag',scene:'a_p_flag',at:0},{id:'book',scene:'a_p_book',at:1},{id:'knew',scene:'a_p_knew',at:2},{id:'w1',scene:'a_v_ilm',at:3},{id:'w2',scene:'a_v_alima',at:4},{id:'w3',scene:'a_v_alam',at:5}],
  goal:{powered:['w1','w2','w3']},
  sol:[['tap','w1'],['tap','w1'],['tap','w2'],['tap','w2'],['tap','w3'],['tap','w3']],
  hint:T3('الكلمات الثلاث لها الحروف نفسها: ع ل م. انقر على الكلمة لتغيّر حركاتها، حتى تطابق الصورة التي فوقها: الراية عَلَم، والكتاب عِلْم، والرجل الذي عرف الخبر عَلِمَ.',
   'All three words have the same letters: ع ل م. Tap a word to change its short vowels until it matches the picture above it: the flag is ʿalam, the book is ʿilm, and the man who came to know the news is ʿalima.',
   'De drie woorden hebben dezelfde letters: ع ل م. Tik op een woord om de korte klinkers te veranderen tot het past bij de afbeelding erboven: de vlag is ʿalam, het boek is ʿilm, en de man die het nieuws te weten kwam is ʿalima.'),
  learn:{h:T3('الحركات تغيّر المعنى','Short vowels change the meaning','Korte klinkers veranderen de betekenis'),ar:'عَلَم · عِلْم · عَلِمَ',key:'عَلَم · عِلْم · عَلِمَ',
   tr:T3('','ʿalam (a flag) · ʿilm (knowledge) · ʿalima (he knew)','ʿalam (een vlag) · ʿilm (kennis) · ʿalima (hij wist)'),
   p:T3('الحروف نفسها، ع ل م، صارت ثلاث كلمات لمّا غيّرتَ حركاتها: بالفتحتين «عَلَم» وهو الراية، وبالكسرة والسكون «عِلْم» وهو المعرفة، وبالفتحة والكسرة والفتحة «عَلِمَ» أي عرف. فالحركة القصيرة، الفتحة ( َ ) والضمة ( ُ ) والكسرة ( ِ )، جزء من الكلمة وإن كانت صغيرة. والسكون ( ْ ) يعني أن الحرف بلا حركة. لذلك يُشكَّل القرآن كاملًا، حتى لا يُقرأ حرف بحركة غير حركته.',
    'The same letters, ع ل م, became three words when you changed their short vowels: with two a-vowels it is ʿalam, a flag; with an i-vowel and a sukūn it is ʿilm, knowledge; with a, i, a it is ʿalima, he knew. A short vowel, fatḥa ( َ ) for a, ḍamma ( ُ ) for u and kasra ( ِ ) for i, is small, but it is part of the word. The sukūn ( ْ ) means the letter has no vowel. That is why the whole Qur’an is written with its vowels, so that no letter is read with the wrong one.',
    'Dezelfde letters, ع ل م, werden drie woorden toen je hun korte klinkers veranderde: met twee a-klanken is het ʿalam, een vlag; met een i-klank en een sukūn is het ʿilm, kennis; met a, i, a is het ʿalima, hij wist. Een korte klinker, fatḥa ( َ ) voor a, ḍamma ( ُ ) voor oe en kasra ( ِ ) voor i, is klein, maar hoort bij het woord. De sukūn ( ْ ) betekent dat de letter geen klinker heeft. Daarom wordt de hele Koran met klinkertekens geschreven, zodat geen letter verkeerd gelezen wordt.'),
   src:SRC('قواعد الإملاء والنحو العربي','The rules of Arabic spelling and grammar','De regels van Arabische spelling en grammatica')}},
 {id:'madd',grid:[2,4],par:5,diff:0,reveal:'نور',
  title:T3('حروف المدّ: ا و ي','The long vowels: ا و ي','De lange klinkers: ا و ي'),
  cards:[{id:'fire',scene:'a_p_fire',at:0},{id:'eleph',scene:'a_p_elephant',at:1},{id:'lamp',scene:'a_p_lamp',at:2},{id:'tray',scene:'a_tray',at:3},{id:'w1',scene:'a_nr',at:4},{id:'w2',scene:'a_nr',at:5},{id:'w3',scene:'a_fl',at:6}],
  goal:{powered:['w1','w2','w3']},keep:['fire','eleph','lamp','w1','w2','w3'],
  sol:[['peel','tray','a_alif','w1'],['move','w3',5],['peel','tray','a_waw','w2'],['peel','tray','a_ya','w3']],
  hint:T3('خذ حرفًا من الصينية وضعه في الفراغ، لتصير الكلمة اسم الصورة التي فوقها. النار: ن ا ر. النور: ن و ر. الفيل: ف ي ل. وإن كانت الكلمة تحت الصورة الخطأ فحرّكها.',
   'Take a letter from the tray and put it in the gap, so the word becomes the name of the picture above it. Fire: ن ا ر (nār). Light: ن و ر (nūr). Elephant: ف ي ل (fīl). If a word is under the wrong picture, move it.',
   'Neem een letter van het blad en zet die in het gat, zodat het woord de naam wordt van de afbeelding erboven. Vuur: ن ا ر (nār). Licht: ن و ر (nūr). Olifant: ف ي ل (fīl). Staat een woord onder de verkeerde afbeelding, verplaats het dan.'),
  learn:{h:T3('حروف المدّ','The long vowels','De lange klinkers'),ar:'نَار · نُور · فِيل',key:'نَار · نُور · فِيل',
   tr:T3('','nār (fire) · nūr (light) · fīl (elephant)','nār (vuur) · nūr (licht) · fīl (olifant)'),
   p:T3('أدخلتَ حرف مدّ بين حرفين فصارت كلمة: الألف تمدّ صوت الفتحة (نَار)، والواو تمدّ صوت الضمة (نُور)، والياء تمدّ صوت الكسرة (فِيل). ولاحظ أن «ن ـ ر» صارت كلمتين مختلفتين: نار ونور، والفرق حرف واحد. هذه الحروف الثلاثة هي حروف المدّ واللين، ويطيل القارئ بها الصوت عند تلاوة القرآن.',
    'You put a long vowel between two letters and it became a word: alif stretches the a-sound (nār), wāw stretches the u-sound (nūr), and yāʾ stretches the i-sound (fīl). Notice that “n _ r” became two different words, nār (fire) and nūr (light), and the difference is one letter. These three letters are the letters of madd: when reciting the Qur’an, the reader draws out the sound on them.',
    'Je zette een lange klinker tussen twee letters en het werd een woord: alif rekt de a-klank (nār), wāw rekt de oe-klank (nūr), en yāʾ rekt de i-klank (fīl). Zie hoe “n _ r” twee verschillende woorden werd, nār (vuur) en nūr (licht), en het verschil is één letter. Deze drie letters zijn de letters van madd: bij het reciteren van de Koran rekt de lezer de klank erop.'),
   src:SRC('قواعد الإملاء العربي وأحكام التجويد','The rules of Arabic spelling and of tajwīd','De regels van Arabische spelling en van tajwīd')}},
{id:'shadda',grid:[2,5],par:4,diff:0,reveal:'شدّة',
  title:T3('الشدّة: حرف مكرّر','The shadda: a doubled letter','De shadda: een dubbele letter'),
  cards:[{id:'p1',scene:'a_pp_daras',at:0},{id:'p2',scene:'a_pp_darrasa',at:1},{id:'p3',scene:'a_pp_kasara',at:2},{id:'p4',scene:'a_pp_kassara',at:3},{id:'tray',scene:'a_shtray',at:4},
   {id:'w1',scene:'a_w_daras',at:5},{id:'w2',scene:'a_w_kasara',at:6},{id:'w3',scene:'a_w_daras',at:7},{id:'w4',scene:'a_w_kasara',at:8}],
  goal:{powered:['w1','w2','w3','w4']},keep:['p1','p2','p3','p4','w1','w2','w3','w4'],
  sol:[['move','w3',6],['peel','tray','a_sh0','w3'],['peel','tray','a_sh1','w4']],
  hint:T3('ضع كل كلمة تحت صورتها. الطالب «دَرَسَ»، والمعلّم «دَرَّسَ»، والكوب «كَسَرَ»، والجرّة المحطّمة «كَسَّرَ». الشدّة تجعل الفعل أقوى أو أكثر: خذها من الصينية وضعها على الكلمة التي تحتاجها.',
   'Put each word under its picture. The student is darasa (he studied), the teacher darrasa (he taught), the cup kasara (he broke), the smashed jar kassara (he smashed). A shadda makes the verb stronger or more: take one from the tray and put it on the word that needs it.',
   'Zet elk woord onder zijn afbeelding. De leerling is darasa (hij studeerde), de leraar darrasa (hij gaf les), de beker kasara (hij brak), de verbrijzelde kruik kassara (hij sloeg stuk). Een shadda maakt het werkwoord sterker of meer: neem er een van het blad en zet hem op het woord dat hem nodig heeft.'),
  learn:{h:T3('الشدّة','The shadda','De shadda'),ar:'دَرَسَ ← دَرَّسَ · كَسَرَ ← كَسَّرَ',key:'دَرَّسَ · كَسَّرَ',
   tr:T3('','darasa (he studied) → darrasa (he taught) · kasara (he broke) → kassara (he smashed)','darasa (hij studeerde) → darrasa (hij gaf les) · kasara (hij brak) → kassara (hij sloeg stuk)'),
   p:T3('الشدّة ( ّ ) علامة صغيرة فوق الحرف، معناها أن الحرف مكتوب مرة ويُنطق مرتين: الأولى ساكنة والثانية متحرّكة. وحين وضعتَها على عين الفعل تغيّر المعنى: «دَرَسَ» تعلّم بنفسه، و«دَرَّسَ» علّم غيره. و«كَسَرَ» شقّ الكوب، و«كَسَّرَ» حطّم الجرّة قطعًا كثيرة. فالشدّة في الفعل كثيرًا ما تدلّ على الكثرة أو على فعل الشيء بغيرك.',
    'The shadda ( ّ ) is a small mark above a letter. It means the letter is written once but said twice: first without a vowel, then with one. When you put it on the middle letter of the verb, the meaning changed: darasa means he studied himself, darrasa means he taught others. Kasara means he cracked the cup, kassara means he smashed the jar into many pieces. In verbs, a shadda often means doing something a lot, or doing it to someone else.',
    'De shadda ( ّ ) is een klein teken boven een letter. Het betekent dat de letter één keer wordt geschreven maar twee keer wordt uitgesproken: eerst zonder klinker, dan met. Toen je hem op de middelste letter van het werkwoord zette, veranderde de betekenis: darasa is hij studeerde zelf, darrasa is hij gaf anderen les. Kasara is hij brak de beker, kassara is hij sloeg de kruik in vele stukken. In werkwoorden betekent een shadda vaak iets veel doen, of het bij een ander doen.'),
   src:SRC('قواعد الإملاء والصرف العربي','The rules of Arabic spelling and word forms','De regels van Arabische spelling en woordvormen')}},
 {id:'salam',grid:[2,4],par:4,diff:0,reveal:'سلام',
  title:T3('من اليمين إلى اليسار','From right to left','Van rechts naar links'),
  cards:[{id:'l',scene:'a_l_l',at:0},{id:'sad',scene:'a_l_sad',at:1},{id:'greet',scene:'a_greet',at:2},{id:'m',scene:'a_l_m',at:3},{id:'a',scene:'a_l_a',at:5},{id:'s',scene:'a_l_s',at:6}],
  goal:{seq:['s','l','a','m']},keep:['s','l','a','m','greet'],onSolve:{greet:'a_greetOn'},
  sol:[['move','s',7],['move','l',6],['move','m',4]],
  hint:T3('اكتب كلمة «سلام» في صفّ واحد. العربية تُكتب من اليمين إلى اليسار: السين في أقصى اليمين، ثم اللام، ثم الألف، ثم الميم. انظر إلى شكل كل حرف: هل يتّصل بما قبله وبما بعده؟',
   'Write the word salām (peace) in one row. Arabic is written from right to left: sīn on the far right, then lām, then alif, then mīm. Look at the shape of each letter: does it join the letter before it, and the one after it?',
   'Schrijf het woord salām (vrede) in één rij. Arabisch wordt van rechts naar links geschreven: sīn helemaal rechts, dan lām, dan alif, dan mīm. Kijk naar de vorm van elke letter: verbindt hij met de letter ervoor, en met die erna?'),
  learn:{h:T3('اتجاه الكتابة','The direction of writing','De schrijfrichting'),ar:'س + ل + ا + م = سَلَام',key:'سَلَام',
   tr:T3('','s + l + ā + m = salām (peace)','s + l + ā + m = salām (vrede)'),
   p:T3('كتبتَ «سلام» من اليمين إلى اليسار. واخترتَ لكل حرف شكله الصحيح: السين في أول الكلمة تتّصل بما بعدها، واللام في وسطها تتّصل من الجهتين، والألف في آخر الجزء تتّصل بما قبلها فقط، لأنها لا تتّصل بما بعدها أبدًا، ولذلك جاءت الميم بعدها وحدها. أمّا الصاد فتشبه السين في الصوت، لكنها حرف آخر. والسلام تحية المسلمين: «السلام عليكم».',
    'You wrote salām from right to left, and you chose the right shape for each letter: sīn at the start joins the letter after it, lām in the middle joins on both sides, and alif joins only the letter before it, because alif never joins forward. That is why mīm after it stands on its own. Ṣād sounds a little like sīn, but it is a different letter. Salām is the greeting of Muslims: “as-salāmu ʿalaykum”, peace be upon you.',
    'Je schreef salām van rechts naar links, en koos voor elke letter de juiste vorm: sīn aan het begin verbindt met de letter erna, lām in het midden verbindt aan twee kanten, en alif verbindt alleen met de letter ervoor, omdat alif nooit naar voren verbindt. Daarom staat mīm erna alleen. Ṣād klinkt een beetje als sīn, maar is een andere letter. Salām is de groet van moslims: “as-salāmu ʿalaykum”, vrede zij met jou.'),
   src:SRC('قواعد الكتابة العربية','The rules of Arabic writing','De regels van het Arabische schrift')}},
 {id:'marbuta',grid:[2,5],par:9,diff:1,reveal:'ة',
  title:T3('مُعَلِّم ومُعَلِّمَة','Muʿallim and muʿallima','Muʿallim en muʿallima'),
  cards:[{id:'d1',scene:'a_door0',at:0},{id:'d2',scene:'a_door1',at:1},{id:'d3',scene:'a_door2',at:2},{id:'d4',scene:'a_door3',at:3},{id:'tray',scene:'a_tmtray',at:4},
   {id:'w1',scene:'a_f_mu',at:5},{id:'w2',scene:'a_f_mu',at:6},{id:'w3',scene:'a_f_ta',at:7},{id:'w4',scene:'a_f_ta',at:8}],
  goal:{powered:['w1','w2','w3','w4']},keep:['d1','d2','d3','d4','w1','w2','w3','w4'],
  sol:[['zoom','d1'],['zoom','d2'],['zoom','d3'],['zoom','d4'],['move','w3',6],['peel','tray','a_tm0','w1'],['peel','tray','a_tm1','w4']],
  hint:T3('ادخل من كل باب لترى من وراءه. ثم ضع تحت كل باب الكلمة التي تصفه، وزد التاء المربوطة «ة» على الكلمة إذا كانت لامرأة أو فتاة.',
   'Step through each door to see who is behind it. Then put the word that names them under each door, and add tāʾ marbūṭa (ة) to the word when it is for a woman or a girl.',
   'Stap door elke deur om te zien wie erachter is. Zet dan onder elke deur het woord dat die persoon noemt, en voeg tāʾ marbūṭa (ة) toe als het om een vrouw of meisje gaat.'),
  learn:{h:T3('التاء المربوطة','Tāʾ marbūṭa','Tāʾ marbūṭa'),ar:'مُعَلِّم ← مُعَلِّمَة · طَالِب ← طَالِبَة',key:'مُعَلِّمَة · طَالِبَة',
   tr:T3('','muʿallim (a teacher, man) → muʿallima (a teacher, woman) · ṭālib (a student, boy) → ṭāliba (a student, girl)','muʿallim (leraar) → muʿallima (lerares) · ṭālib (leerling, jongen) → ṭāliba (leerling, meisje)'),
   p:T3('رأيتَ من وراء كل باب، ثم كتبتَ الكلمة التي تناسبه: زدتَ التاء المربوطة «ة» على «مُعَلِّم» فصارت «مُعَلِّمَة»، وعلى «طَالِب» فصارت «طَالِبَة». فالتاء المربوطة أشهر علامة للمؤنّث في العربية، وقبلها فتحة دائمًا. وتُنطق هاءً إذا وقفتَ عليها، وتاءً إذا وصلتَ الكلام: «مُعَلِّمَةُ القُرْآنِ».',
    'You saw who was behind each door, then wrote the word that fits: you added tāʾ marbūṭa (ة) to muʿallim to make muʿallima, and to ṭālib to make ṭāliba. Tāʾ marbūṭa is the most common sign of the feminine in Arabic, and the letter before it always has a fatḥa. When you stop on it, it sounds like h; when the speech goes on, it sounds like t: muʿallimatu l-qurʾān, the woman who teaches the Qur’an.',
    'Je zag wie er achter elke deur was en schreef het woord dat past: je voegde tāʾ marbūṭa (ة) toe aan muʿallim en kreeg muʿallima, en aan ṭālib en kreeg ṭāliba. Tāʾ marbūṭa is het bekendste teken van het vrouwelijke in het Arabisch, en de letter ervoor heeft altijd een fatḥa. Als je erop stopt klinkt hij als h; als je doorpraat klinkt hij als t: muʿallimatu l-qurʾān, de lerares van de Koran.'),
   src:SRC('قواعد الإملاء والنحو العربي','The rules of Arabic spelling and grammar','De regels van Arabische spelling en grammatica')}}
 ]});
})();
