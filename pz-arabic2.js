/* Nūr puzzle content: Arabic, levels 6 and up (pz-arabic2.js)
   Each level makes the player build or read words, so the result card names what they just did.
   Uses NurPZ.kit from pz-chapters.js and pz-kit2.js. */
(function(){
'use strict';
if(!window.NurPZ||!NurPZ.kit||!NurPZ.kit.person)return;
const {T3,AR,INK,star8,arch,f1,SRC,stars,person,glow,date}=NurPZ.kit;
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

/* =====================================================================
   11 · One, two, many: كِتَاب · كِتَابَانِ · كُتُب
   ===================================================================== */
NurPZ.kinds({k_n1:'#e2ac46',k_n2:'#e2ac46',k_n3:'#e2ac46',k_nx:'#e2ac46'});
const book=(x,y,c,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-24" y="-34" width="48" height="68" rx="4" fill="${c}" stroke="#2a1d14" stroke-width="2.5"/><rect x="-18" y="-34" width="4" height="68" fill="#00000033"/><rect x="-8" y="-14" width="24" height="12" rx="2" fill="#f6ecd2"/></g>`;
const shelf=`<rect width="300" height="300" fill="url(#pzwall)"/><rect y="226" width="300" height="74" fill="#8a5a30"/>`;
const NPIC={n1:{k:'k_n1',lab:T3('كتاب واحد','One book','Eén boek'),art:shelf+book(150,190,'#147a72',1.4)},
 n2:{k:'k_n2',lab:T3('كتابان','Two books','Twee boeken'),art:shelf+book(110,190,'#147a72',1.3)+book(190,190,'#b8542e',1.3)},
 n3:{k:'k_n3',lab:T3('كتب كثيرة','Many books','Veel boeken'),art:shelf+['#147a72','#b8542e','#1d3f86','#7a2a4a','#c9a040','#3f7a3a'].map((c,i)=>book(50+i*40,190,c,1)).join('')+['#1d3f86','#c9a040','#147a72','#b8542e'].map((c,i)=>book(90+i*40,110,c,.9)).join('')}};
for(const [n,p] of Object.entries(NPIC))S['a_np_'+n]=pk(p.k,p.art,p.lab);
const NW={kitab:{k:'k_n1',w:'كِتَاب',t:'kitāb · one book'},kitaban:{k:'k_n2',w:'كِتَابَانِ',t:'kitābāni · two books'},kutub:{k:'k_n3',w:'كُتُب',t:'kutub · books'},kitabun:{k:'k_nx',w:'كِتَابُون',t:'kitābūn ?'}};
for(const [n,o] of Object.entries(NW)){const ps=[{e:'t',at:150,k:o.k}];
 S['a_nw_'+n]={label:T3(o.w,o.t,o.t),art:card(o.w,o.t,0),ports:ps,power:[{k:o.k,to:'a_nw_'+n+'On'}]};S['a_nw_'+n+'On']={label:T3(o.w,o.t,o.t),art:card(o.w,o.t,1),ports:ps}}
S.a_nw_kitab.accept={a_ani:'a_nw_kitaban'};
S.a_anitray={label:T3('ـانِ: علامة المثنّى','-āni: the sign of two','-āni: het teken van twee'),art:(c,x)=>`<rect width="300" height="300" fill="url(#pzwood)"/><rect x="30" y="70" width="240" height="160" rx="14" fill="#3b2418" stroke="#c9973f" stroke-width="3"/>${(x.peeled||{}).a_ani?`<rect x="90" y="90" width="120" height="120" rx="10" fill="#2a160c"/>`:`<rect x="90" y="90" width="120" height="120" rx="10" fill="#f6ecd2"/>${AR(150,176,64,'ـَانِ',INK,'text-anchor="middle"')}`}${AR(150,52,22,'المُثَنَّى','#f6e7b8','text-anchor="middle"')}${lat(150,268,18,'two of a thing','#f6e7b8')}`,
 peels:[{x:86,y:86,w:128,h:128,make:'a_ani'}]};
S.a_ani={label:T3('ـانِ','-āni','-āni'),art:`<rect width="300" height="300" fill="#f6ecd2"/>${AR(150,190,120,'ـَانِ',INK,'text-anchor="middle"')}`};

/* =====================================================================
   12 · A verbal sentence, right to left: قَرَأَ الوَلَدُ القُرْآنَ
   The doer takes ḍamma, the thing done takes fatḥa; the wrong endings are there to be left out.
   ===================================================================== */
const wtile=(w,t,role)=>`${paper(0)}${AR(150,170,64,w,INK,'text-anchor="middle"')}${lat(150,238,20,t)}${role?lat(150,270,15,role,'#9a7a4a'):''}`;
S.a_s_v={label:T3('قَرَأَ','qaraʾa · he read','qaraʾa · hij las'),art:wtile('قَرَأَ','qaraʾa','he read')};
S.a_s_s={label:T3('الوَلَدُ','al-waladu · the boy','al-waladu · de jongen'),art:wtile('الوَلَدُ','al-waladu','the boy')};
S.a_s_o={label:T3('القُرْآنَ','al-qurʾāna · the Qur’an','al-qurʾāna · de Koran'),art:wtile('القُرْآنَ','al-qurʾāna','the Qur’an')};
S.a_s_sx={label:T3('الوَلَدَ','al-walada · the boy','al-walada · de jongen'),art:wtile('الوَلَدَ','al-walada','the boy')};
S.a_s_ox={label:T3('القُرْآنُ','al-qurʾānu · the Qur’an','al-qurʾānu · de Koran'),art:wtile('القُرْآنُ','al-qurʾānu','the Qur’an')};
const readArt=on=>`<rect width="300" height="300" fill="${on?'#f6e0a0':'url(#pzwall)'}"/>${on?glow(150,150,150,.6):''}<rect y="250" width="300" height="50" fill="#cdb98f"/>${person(150,250,1.5,'#1d3f86',{mood:on?'glad':''})}<path d="M110,196l40,-14l40,14v26l-40,-14l-40,14Z" fill="#147a72" stroke="#0b4a44" stroke-width="2"/><path d="M150,182V208" stroke="#e2ac46" stroke-width="2"/>${on?AR(150,60,28,'قَرَأَ الوَلَدُ القُرْآنَ','#5a3a10','text-anchor="middle"'):''}`;
S.a_s_pic={label:T3('ولد يقرأ القرآن','A boy reading the Qur’an','Een jongen die de Koran leest'),art:readArt(0)};
S.a_s_picOn={label:T3('قرأ الولدُ القرآنَ','The boy read the Qur’an','De jongen las de Koran'),art:readArt(1)};

/* =====================================================================
   13 · Near and far, boy and girl: هٰذَا · هٰذِهِ · ذٰلِكَ · تِلْكَ
   ===================================================================== */
NurPZ.kinds({k_hadha:'#e2ac46',k_hadhihi:'#e2ac46',k_dhalika:'#e2ac46',k_tilka:'#e2ac46'});
const yard=`<rect width="300" height="300" fill="url(#pzday)"/><path d="M0,170C80,150 220,160 300,150V300H0Z" fill="#8ab04a"/><path d="M0,200C100,190 200,196 300,190V300H0Z" fill="#9ac05a"/><path d="M40,300L150,170L260,300" fill="#d8c39a" opacity=".6"/>`;
const girl=(x,y,s)=>woman(x,y,s,'#b8542e','glad');
const DPIC={hadha:{k:'k_hadha',lab:T3('ولد قريب','A boy close by','Een jongen dichtbij'),art:yard+person(150,280,1.9,'#1d3f86',{mood:'glad'})},
 hadhihi:{k:'k_hadhihi',lab:T3('بنت قريبة','A girl close by','Een meisje dichtbij'),art:yard+girl(150,280,1.9)},
 dhalika:{k:'k_dhalika',lab:T3('ولد بعيد','A boy far away','Een jongen ver weg'),art:yard+person(170,178,.55,'#1d3f86')+`<path d="M60,270L150,200" stroke="#5a3a10" stroke-width="3" stroke-dasharray="4 6"/>`},
 tilka:{k:'k_tilka',lab:T3('بنت بعيدة','A girl far away','Een meisje ver weg'),art:yard+girl(170,178,.55)+`<path d="M60,270L150,200" stroke="#5a3a10" stroke-width="3" stroke-dasharray="4 6"/>`}};
for(const [n,p] of Object.entries(DPIC))S['a_dp_'+n]=pk(p.k,p.art,p.lab);
const DW={hadha:{w:'هٰذَا',t:'hādhā · this (he)'},hadhihi:{w:'هٰذِهِ',t:'hādhihi · this (she)'},dhalika:{w:'ذٰلِكَ',t:'dhālika · that (he)'},tilka:{w:'تِلْكَ',t:'tilka · that (she)'}};
for(const [n,o] of Object.entries(DW)){const k=DPIC[n].k,ps=[{e:'t',at:150,k}];
 S['a_dw_'+n]={label:T3(o.w,o.t,o.t),art:card(o.w,o.t,0),ports:ps,power:[{k,to:'a_dw_'+n+'On'}]};S['a_dw_'+n+'On']={label:T3(o.w,o.t,o.t),art:card(o.w,o.t,1),ports:ps}}

/* =====================================================================
   14 · Where is the cat? فِي · عَلَى · تَحْتَ
   Tap a picture to move the cat; it lights when it matches the sentence above it.
   ===================================================================== */
NurPZ.kinds({k_fi:'#e2ac46',k_ala:'#e2ac46',k_taht:'#e2ac46'});
const PRE={fi:{w:'القِطَّةُ فِي الصُّنْدُوقِ',t:'the cat is in the box',k:'k_fi'},ala:{w:'القِطَّةُ عَلَى الصُّنْدُوقِ',t:'the cat is on the box',k:'k_ala'},taht:{w:'القِطَّةُ تَحْتَ الطَّاوِلَةِ',t:'the cat is under the table',k:'k_taht'}};
for(const [n,o] of Object.entries(PRE))S['a_ps_'+n]={label:T3(o.w,o.t,o.t),src:[o.k],ports:[{e:'b',at:150,k:o.k}],art:`${paper(0)}${AR(150,150,30,o.w,INK,'text-anchor="middle"')}${lat(150,210,18,o.t)}<path d="M150,276V300" stroke="#e2ac46" stroke-width="5" stroke-linecap="round"/>`};
const cat=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-16" rx="26" ry="16" fill="#e08a3a"/><circle cx="24" cy="-34" r="13" fill="#e08a3a"/><path d="M16,-44l3,-12l7,9M28,-45l6,-11l3,12" fill="#e08a3a"/><circle cx="28" cy="-36" r="2" fill="#2a1d14"/><path d="M-26,-16C-44,-20 -44,-40 -34,-44" stroke="#e08a3a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-14,-4v6M12,-4v6" stroke="#c06a2a" stroke-width="6"/></g>`;
const POS=['jamb','fi','ala','taht'];
const posArt=(p,on)=>`<rect width="300" height="300" fill="${on?'#f6e0a0':'url(#pzwall)'}"/>${on?glow(150,170,150,.6):''}<rect y="250" width="300" height="50" fill="#cdb98f"/>${plug(on,'#e2ac46')}
 <rect x="30" y="140" width="90" height="12" fill="#8a5a30"/><path d="M38,152V250M112,152V250" stroke="#6a4420" stroke-width="7"/>
 ${p==='fi'?cat(206,214,.9):''}<path d="M150,170H264V250H150Z" fill="#c9a467" stroke="#7a5a2a" stroke-width="3"/><path d="M150,170l14,-16H278l-14,16" fill="#b8944f" stroke="#7a5a2a" stroke-width="3"/>${p==='fi'?`<path d="M150,170H264V196H150Z" fill="#c9a467"/>`:''}
 ${p==='ala'?cat(206,172,1):p==='taht'?cat(78,250,.9):p==='jamb'?cat(130,250,.7):''}
 ${AR(150,62,24,{jamb:'بِجَانِبِ',fi:'فِي',ala:'عَلَى',taht:'تَحْتَ'}[p],on?'#5a3a10':'#7a6a5a','text-anchor="middle"')}`;
POS.forEach((p,i)=>{const nx=POS[(i+1)%4],ps=p==='jamb'?[]:[{e:'t',at:150,k:'k_'+p}];
 S['a_pc_'+p]={label:T3('أين القطّة؟','Where is the cat?','Waar is de kat?'),art:(c,x)=>posArt(p,x.on),ports:ps,tap:[{x:150,y:200,r:120,set:'a_pc_'+nx}]}});

/* =====================================================================
   15 · Question words: مَنْ · مَا · أَيْنَ · مَتَى
   Each question shows its answer; only the right question word fits the gap.
   ===================================================================== */
const QW={man:{w:'مَنْ',t:'man · who'},ma:{w:'مَا',t:'mā · what'},ayna:{w:'أَيْنَ',t:'ayna · where'},mata:{w:'مَتَى',t:'matā · when'}};
const QQ={
 ma:{q:'هٰذَا؟',a:'هٰذَا كِتَابٌ',t:'… is this? This is a book.',pic:book(52,100,'#147a72',.9)},
 man:{q:'هٰذَا؟',a:'هٰذَا أَبِي',t:'… is this? This is my father.',pic:person(52,140,.8,'#147a72')},
 ayna:{q:'القِطَّةُ؟',a:'تَحْتَ الطَّاوِلَةِ',t:'… is the cat? Under the table.',pic:`<rect x="14" y="84" width="76" height="8" fill="#8a5a30"/><path d="M20,92V140M84,92V140" stroke="#6a4420" stroke-width="5"/>${cat(48,140,.5)}`},
 mata:{q:'تَنَامُ؟',a:'فِي اللَّيْلِ',t:'… do you sleep? At night.',pic:`<circle cx="52" cy="100" r="38" fill="#1d2a50"/><path d="M60,74a26,26 0 1 0 0,52a34,34 0 0 1 0,-52Z" fill="#fff1c4"/>`}};
const qArt=(n,on)=>{const o=QQ[n];return `${paper(on)}${o.pic}${on?'':`<rect x="196" y="60" width="84" height="54" rx="8" fill="#fff6dc" stroke="#b8542e" stroke-width="3" stroke-dasharray="7 5"/>`}
 ${on?AR(238,104,46,QW[n].w,'#147a72','text-anchor="middle"'):''}${AR(142,104,34,o.q,INK,'text-anchor="middle"')}
 <path d="M30,150H270" stroke="#c9a467" stroke-width="2"/>${AR(150,206,34,'— '+o.a,'#5a3a10','text-anchor="middle"')}${lat(150,262,15,o.t)}`};
for(const n in QQ){S['a_qq_'+n]={label:T3('سؤال ينقصه حرف الاستفهام','A question missing its question word','Een vraag zonder vraagwoord'),art:qArt(n,0),accept:{['a_qw_'+n]:'a_qq_'+n+'On'}};
 S['a_qq_'+n+'On']={label:T3(QW[n].w+' '+QQ[n].q,QW[n].t,QW[n].t),art:qArt(n,1)}}
const QORD=['man','ma','ayna','mata'];
S.a_qtray={label:T3('كلمات السؤال','The question words','De vraagwoorden'),art:(c,x)=>`<rect width="300" height="300" fill="url(#pzwood)"/>${AR(150,44,22,'أَدَوَاتُ الاسْتِفْهَام','#f6e7b8','text-anchor="middle"')}${QORD.map((n,i)=>{const X=20+(i%2)*140,Y=64+Math.floor(i/2)*112;return (x.peeled||{})['a_qw_'+n]?`<rect x="${X}" y="${Y}" width="120" height="96" rx="10" fill="#2a160c"/>`:`<rect x="${X}" y="${Y}" width="120" height="96" rx="10" fill="#f6ecd2"/>${AR(X+60,Y+62,42,QW[n].w,INK,'text-anchor="middle"')}${lat(X+60,Y+88,13,QW[n].t.split(' · ')[1])}`}).join('')}`,
 peels:QORD.map((n,i)=>({x:20+(i%2)*140,y:64+Math.floor(i/2)*112,w:120,h:96,make:'a_qw_'+n}))};
for(const n of QORD)S['a_qw_'+n]={label:T3(QW[n].w,QW[n].t,QW[n].t),art:`<rect width="300" height="300" fill="#f6ecd2"/>${AR(150,190,110,QW[n].w,INK,'text-anchor="middle"')}`};

/* =====================================================================
   16 · Past, present, command: كَتَبَ · يَكْتُبُ · اُكْتُبْ
   ===================================================================== */
NurPZ.kinds({k_madi:'#e2ac46',k_mud:'#e2ac46',k_amr:'#e2ac46',k_ism:'#e2ac46'});
const roomB=`<rect width="300" height="300" fill="url(#pzwall)"/><rect y="250" width="300" height="50" fill="#cdb98f"/>`;
const TPIC={madi:{k:'k_madi',lab:T3('أمس: رسالة مكتوبة','Yesterday: a finished letter','Gisteren: een af geschreven brief'),art:`${roomB}<rect x="40" y="50" width="90" height="80" rx="6" fill="#fff6dc" stroke="#b39660" stroke-width="3"/>${AR(85,86,18,'أَمْسِ','#8a3a1a','text-anchor="middle"')}<path d="M60,108h50" stroke="#b39660" stroke-width="3"/><rect x="150" y="150" width="110" height="80" rx="4" fill="#f6ecd2" stroke="#8a6a2a" stroke-width="2"/>${[0,1,2,3].map(i=>`<path d="M165,${168+i*14}h80" stroke="#5a3a10" stroke-width="2"/>`).join('')}<path d="M196,250l14,-30" stroke="#5a3a10" stroke-width="4"/>${AR(205,140,16,'✓','#147a72','text-anchor="middle"')}`},
 mud:{k:'k_mud',lab:T3('الآن: ولد يكتب','Now: a boy writing','Nu: een jongen die schrijft'),art:`${roomB}${person(110,250,1.3,'#1d3f86')}<rect x="150" y="196" width="110" height="10" fill="#8a5a30"/><rect x="160" y="170" width="80" height="26" fill="#f6ecd2"/><path d="M174,184h30" stroke="#5a3a10" stroke-width="2"/><path d="M204,190l18,-24" stroke="#b8542e" stroke-width="5"/>${AR(80,70,18,'الآنَ','#147a72','text-anchor="middle"')}`},
 amr:{k:'k_amr',lab:T3('المعلّم يأمر: اكتب!','The teacher says: write!','De leraar zegt: schrijf!'),art:`${roomB}${person(90,250,1.3,'#147a72')}<path d="M112,182l40,-20" stroke="#147a72" stroke-width="9" stroke-linecap="round"/>${person(220,256,.9,'#1d3f86')}<rect x="120" y="60" width="140" height="56" rx="16" fill="#fff6dc"/><path d="M150,116l-14,20l34,-20Z" fill="#fff6dc"/>${AR(190,98,26,'!','#2a1d14','text-anchor="middle"')}`}};
for(const [n,p] of Object.entries(TPIC))S['a_tp_'+n]=pk(p.k,p.art,p.lab);
const TW={madi:{k:'k_madi',w:'كَتَبَ',t:'kataba · he wrote'},mud:{k:'k_mud',w:'يَكْتُبُ',t:'yaktubu · he writes'},amr:{k:'k_amr',w:'اُكْتُبْ',t:'uktub · write!'},ism:{k:'k_ism',w:'كَاتِب',t:'kātib · a writer'}};
for(const [n,o] of Object.entries(TW)){const ps=[{e:'t',at:150,k:o.k}];
 S['a_tw_'+n]={label:T3(o.w,o.t,o.t),art:card(o.w,o.t,0),ports:ps,power:[{k:o.k,to:'a_tw_'+n+'On'}]};S['a_tw_'+n+'On']={label:T3(o.w,o.t,o.t),art:card(o.w,o.t,1),ports:ps}}

/* =====================================================================
   17 · Pronouns: أَنَا · أَنْتَ · هُوَ · نَحْنُ (and هِيَ left over)
   The speaker is the boy in blue; an arrow shows who is meant.
   ===================================================================== */
NurPZ.kinds({k_ana:'#e2ac46',k_anta:'#e2ac46',k_huwa:'#e2ac46',k_nahnu:'#e2ac46',k_hiya:'#e2ac46'});
const arrow=(x1,y1,x2,y2)=>`<path d="M${x1},${y1}L${x2},${y2}" stroke="#b8542e" stroke-width="5" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="7" fill="#b8542e"/>`;
const PPIC={ana:{k:'k_ana',lab:T3('يشير إلى نفسه','Pointing to himself','Wijst naar zichzelf'),art:`${yard}${person(150,280,1.8,'#1d3f86',{mood:'glad'})}${arrow(210,130,166,150)}`},
 anta:{k:'k_anta',lab:T3('يكلّم صاحبه أمامه','Talking to his friend in front of him','Praat met zijn vriend tegenover hem'),art:`${yard}${person(90,280,1.4,'#1d3f86',{mood:'glad'})}${person(220,280,1.4,'#3f7a3a',{mood:'glad'})}${arrow(120,180,190,180)}`},
 huwa:{k:'k_huwa',lab:T3('يتحدّث عن ولد بعيد','Talking about a boy far away','Praat over een jongen ver weg'),art:`${yard}${person(80,280,1.4,'#1d3f86',{mood:'glad'})}${person(80+130,280,1.1,'#7a2a4a')}${person(240,184,.5,'#3f7a3a')}${arrow(110,180,226,150)}`},
 nahnu:{k:'k_nahnu',lab:T3('يشير إلى نفسه وأصحابه','Pointing to himself and his friends','Wijst naar zichzelf en zijn vrienden'),art:`${yard}${[70,130,190,250].map((x,i)=>person(x,280,1.1,i===0?'#1d3f86':['#3f7a3a','#7a2a4a','#b8542e'][i-1],{mood:'glad'})).join('')}<ellipse cx="160" cy="230" rx="130" ry="66" fill="none" stroke="#b8542e" stroke-width="4" stroke-dasharray="8 6"/>`}};
for(const [n,p] of Object.entries(PPIC))S['a_pp2_'+n]=pk(p.k,p.art,p.lab);
const PW={ana:{w:'أَنَا',t:'anā · I'},anta:{w:'أَنْتَ',t:'anta · you'},huwa:{w:'هُوَ',t:'huwa · he'},nahnu:{w:'نَحْنُ',t:'naḥnu · we'},hiya:{w:'هِيَ',t:'hiya · she'}};
for(const [n,o] of Object.entries(PW)){const k='k_'+n,ps=[{e:'t',at:150,k}];
 S['a_pw_'+n]={label:T3(o.w,o.t,o.t),art:card(o.w,o.t,0),ports:ps,power:[{k,to:'a_pw_'+n+'On'}]};S['a_pw_'+n+'On']={label:T3(o.w,o.t,o.t),art:card(o.w,o.t,1),ports:ps}}

/* =====================================================================
   18 · Colours agree with the noun: قَلَمٌ أَحْمَرُ · سَيَّارَةٌ حَمْرَاءُ · بَابٌ أَخْضَرُ · شَجَرَةٌ خَضْرَاءُ
   ===================================================================== */
NurPZ.kinds({k_ahmar:'#e2ac46',k_hamra:'#e2ac46',k_akhdar:'#e2ac46',k_khadra:'#e2ac46'});
const RED='#c83a2a',GRN='#3f8a3a';
const CPIC={ahmar:{k:'k_ahmar',lab:T3('قَلَمٌ (مذكّر)','A pen (masculine)','Een pen (mannelijk)'),n:'قَلَمٌ',art:`<g transform="rotate(-30 150 160)"><rect x="70" y="140" width="150" height="34" rx="6" fill="${RED}"/><path d="M220,140l40,17l-40,17Z" fill="#e8c88a"/><path d="M248,152l12,5l-12,5Z" fill="#2a1d14"/></g>`},
 hamra:{k:'k_hamra',lab:T3('سَيَّارَةٌ (مؤنّث)','A car (feminine)','Een auto (vrouwelijk)'),n:'سَيَّارَةٌ',art:`<path d="M50,200V170L90,130H200L240,170H260V200Z" fill="${RED}"/><path d="M100,138H150V168H76ZM160,138H196L226,168H160Z" fill="#cfe0ff"/><circle cx="95" cy="204" r="22" fill="#2a2a2a"/><circle cx="215" cy="204" r="22" fill="#2a2a2a"/>`},
 akhdar:{k:'k_akhdar',lab:T3('بَابٌ (مذكّر)','A door (masculine)','Een deur (mannelijk)'),n:'بَابٌ',art:`<rect x="90" y="60" width="120" height="180" rx="6" fill="${GRN}" stroke="#2a5a2a" stroke-width="4"/><rect x="106" y="80" width="88" height="60" fill="none" stroke="#2a5a2a" stroke-width="3"/><circle cx="190" cy="160" r="7" fill="#e2ac46"/>`},
 khadra:{k:'k_khadra',lab:T3('شَجَرَةٌ (مؤنّث)','A tree (feminine)','Een boom (vrouwelijk)'),n:'شَجَرَةٌ',art:`<path d="M150,250V160" stroke="#6a4a2a" stroke-width="20"/>${[[150,110,60],[100,140,44],[200,140,44]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${GRN}"/>`).join('')}`}};
for(const [n,p] of Object.entries(CPIC))S['a_cp_'+n]=pk(p.k,`<rect width="300" height="300" fill="#f6ecd2"/>${p.art}${AR(150,286,24,p.n,INK,'text-anchor="middle"')}`,p.lab);
const CW={ahmar:{w:'أَحْمَرُ',t:'aḥmaru · red (he)'},hamra:{w:'حَمْرَاءُ',t:'ḥamrāʾu · red (she)'},akhdar:{w:'أَخْضَرُ',t:'akhḍaru · green (he)'},khadra:{w:'خَضْرَاءُ',t:'khaḍrāʾu · green (she)'}};
for(const [n,o] of Object.entries(CW)){const k='k_'+n,ps=[{e:'t',at:150,k}],col=n==='ahmar'||n==='hamra'?RED:GRN;
 const art=on=>`${paper(on)}${plug(on,'#e2ac46')}<rect x="120" y="44" width="60" height="22" rx="11" fill="${col}"/>${AR(150,190,70,o.w,on?'#5a3a10':INK,'text-anchor="middle"')}${lat(150,262,18,o.t)}`;
 S['a_cw_'+n]={label:T3(o.w,o.t,o.t),art:art(0),ports:ps,power:[{k,to:'a_cw_'+n+'On'}]};S['a_cw_'+n+'On']={label:T3(o.w,o.t,o.t),art:art(1),ports:ps}}

/* =====================================================================
   19 · Arabic digits: ٤ ٥ ٦ ٨ (and ٧ left over)
   ===================================================================== */
const DG={4:'٤',5:'٥',6:'٦',7:'٧',8:'٨'};
NurPZ.kinds({k_d4:'#e2ac46',k_d5:'#e2ac46',k_d6:'#e2ac46',k_d7:'#e2ac46',k_d8:'#e2ac46'});
const CNT={4:{lab:T3('أربع تفاحات','Four apples','Vier appels'),it:(x,y)=>`<circle cx="${x}" cy="${y}" r="20" fill="#c83a2a"/><path d="M${x},${y-20}v-8" stroke="#5a3a1a" stroke-width="3"/>`},
 5:{lab:T3('خمس تمرات','Five dates','Vijf dadels'),it:(x,y)=>date(x,y,2.4)},
 6:{lab:T3('ستّة كتب','Six books','Zes boeken'),it:(x,y)=>book(x,y,'#147a72',.55)},
 8:{lab:T3('ثمانية نجوم','Eight stars','Acht sterren'),it:(x,y)=>`<polygon points="${star8(x,y,20,.5)}" fill="#e2ac46"/>`}};
for(const n of [4,5,6,8]){const o=CNT[n],k='k_d'+n;
 S['a_np2_'+n]=pk(k,`<rect width="300" height="300" fill="#f6ecd2"/>${[...Array(n)].map((_,i)=>o.it(60+(i%4)*60,90+Math.floor(i/4)*80)).join('')}`,o.lab)}
for(const n of [4,5,6,7,8]){const k='k_d'+n,ps=[{e:'t',at:150,k}],w=['','','','','أَرْبَعَة','خَمْسَة','سِتَّة','سَبْعَة','ثَمَانِيَة'][n];
 const art=on=>`${paper(on)}${plug(on,'#e2ac46')}<text x="150" y="200" text-anchor="middle" font-family="Amiri,serif" font-size="140" font-weight="700" fill="${on?'#5a3a10':INK}">${DG[n]}</text>${AR(150,262,22,w,'#7a5a1c','text-anchor="middle"')}`;
 S['a_dg_'+n]={label:T3(DG[n],String(n),String(n)),art:art(0),ports:ps,power:[{k,to:'a_dg_'+n+'On'}]};S['a_dg_'+n+'On']={label:T3(DG[n],String(n),String(n)),art:art(1),ports:ps}}

/* =====================================================================
   20 · Sound plurals: مُعَلِّمُونَ for men, مُعَلِّمَاتٌ for women
   The word takes the ending that fits it; ة falls away before ـَات.
   ===================================================================== */
NurPZ.kinds({k_mun:'#e2ac46',k_mat:'#e2ac46',k_slmun:'#e2ac46',k_slmat:'#e2ac46'});
const SPIC={mun:{k:'k_mun',lab:T3('معلّمون','Men teachers','Leraren (mannen)'),art:`${roomB}${board}${[60,110,160].map((x,i)=>person(x,250,.9,['#147a72','#1d3f86','#7a4a2a'][i],{mood:'glad'})).join('')}`},
 mat:{k:'k_mat',lab:T3('معلّمات','Women teachers','Leraressen'),art:`${roomB}${board}${[60,110,160].map((x,i)=>woman(x,250,.9,['#7a2a4a','#5a4a7a','#b8542e'][i],'glad')).join('')}`},
 slmun:{k:'k_slmun',lab:T3('رجال يصلّون','Men praying','Mannen die bidden'),art:`${roomB}${[70,150,230].map(x=>person(x,250,1,'#f4f1ea')).join('')}<path d="${arch(120,90,60,150)}" fill="#147a72"/>`},
 slmat:{k:'k_slmat',lab:T3('نساء يصلّين','Women praying','Vrouwen die bidden'),art:`${roomB}${[70,150,230].map(x=>woman(x,250,1,'#e8e0cc','')).join('')}<path d="${arch(120,90,60,150)}" fill="#147a72"/>`}};
for(const [n,p] of Object.entries(SPIC))S['a_sp_'+n]=pk(p.k,p.art,p.lab);
const SW={mu:{w:'مُعَلِّم',t:'muʿallim'},mua:{w:'مُعَلِّمَة',t:'muʿallima'},sl:{w:'مُسْلِم',t:'muslim'},sla:{w:'مُسْلِمَة',t:'muslima'},
 mun:{w:'مُعَلِّمُونَ',t:'muʿallimūna',k:'k_mun'},mat:{w:'مُعَلِّمَاتٌ',t:'muʿallimātun',k:'k_mat'},slmun:{w:'مُسْلِمُونَ',t:'muslimūna',k:'k_slmun'},slmat:{w:'مُسْلِمَاتٌ',t:'muslimātun',k:'k_slmat'}};
for(const [n,o] of Object.entries(SW)){const ps=o.k?[{e:'t',at:150,k:o.k}]:[];
 const art=on=>`${paper(on)}${o.k?plug(on,'#e2ac46'):''}${AR(150,186,o.w.length>8?54:70,o.w,on?'#5a3a10':INK,'text-anchor="middle"')}${lat(150,262,20,o.t)}`;
 S['a_sw_'+n]={label:T3(o.w,o.t,o.t),art:art(0),ports:ps,...(o.k?{power:[{k:o.k,to:'a_sw_'+n+'On'}]}:{})};if(o.k)S['a_sw_'+n+'On']={label:T3(o.w,o.t,o.t),art:art(1),ports:ps}}
S.a_sw_mu.accept={a_un:'a_sw_mun'};S.a_sw_mua.accept={a_at:'a_sw_mat'};S.a_sw_sl.accept={a_un:'a_sw_slmun'};S.a_sw_sla.accept={a_at:'a_sw_slmat'};
S.a_sptray={label:T3('علامتا الجمع: ـُونَ و ـَات','The plural endings: -ūna and -āt','De meervoudsuitgangen: -ūna en -āt'),art:`<rect width="300" height="300" fill="url(#pzwood)"/>${AR(150,44,20,'جَمْعُ السَّالِمِ','#f6e7b8','text-anchor="middle"')}${[['ـُونَ','for men',30],['ـَات','for women',160]].map(([w,t,x])=>`<rect x="${x}" y="70" width="110" height="160" rx="10" fill="#f6ecd2"/>${AR(x+55,160,46,w,INK,'text-anchor="middle"')}${lat(x+55,214,14,t)}`).join('')}`,
 peels:[{x:26,y:66,w:118,h:168,make:'a_un',keep:1},{x:156,y:66,w:118,h:168,make:'a_at',keep:1}]};
S.a_un={label:T3('ـُونَ','-ūna','-ūna'),art:`<rect width="300" height="300" fill="#f6ecd2"/>${AR(150,190,100,'ـُونَ',INK,'text-anchor="middle"')}`};
S.a_at={label:T3('ـَات','-āt','-āt'),art:`<rect width="300" height="300" fill="#f6ecd2"/>${AR(150,190,100,'ـَات',INK,'text-anchor="middle"')}`};

/* =====================================================================
   21 · Opposites: كَبِير صَغِير · طَوِيل قَصِير · حَارّ بَارِد · مَفْتُوح مُغْلَق
   Each pair has its own kind: a word lights up only beside its opposite.
   ===================================================================== */
NurPZ.kinds({op1:'#e2ac46',op2:'#e2ac46',op3:'#e2ac46',op4:'#e2ac46'});
const OPW={
 kabir:['كَبِيرٌ','kabīr · big','op1',`<g transform="translate(150 150) scale(1.4)"><ellipse cx="0" cy="0" rx="50" ry="34" fill="#8a8a9a"/><circle cx="-46" cy="-10" r="22" fill="#8a8a9a"/><path d="M-62,0c-10,20 -6,40 4,44" stroke="#8a8a9a" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-30,30v20M-10,30v20M20,30v20M40,30v20" stroke="#7a7a8a" stroke-width="12"/><circle cx="-50" cy="-16" r="3" fill="#2a1d14"/></g>`],
 saghir:['صَغِيرٌ','ṣaghīr · small','op1',`<g transform="translate(150 170)"><ellipse cx="0" cy="0" rx="12" ry="8" fill="#3a2a1a"/><circle cx="-14" cy="-2" r="6" fill="#3a2a1a"/><circle cx="14" cy="0" r="9" fill="#3a2a1a"/><path d="M-6,6l-6,8M0,6v9M6,6l6,8M-6,-6l-6,-8M6,-6l6,-8" stroke="#3a2a1a" stroke-width="2"/></g>`],
 tawil:['طَوِيلٌ','ṭawīl · tall','op2',`<rect x="140" y="40" width="20" height="160" fill="#7a5a2a"/><circle cx="150" cy="50" r="40" fill="#5a9a4a"/>`],
 qasir:['قَصِيرٌ','qaṣīr · short','op2',`<rect x="142" y="160" width="16" height="40" fill="#7a5a2a"/><circle cx="150" cy="156" r="30" fill="#5a9a4a"/>`],
 harr:['حَارٌّ','ḥārr · hot','op3',`<circle cx="150" cy="120" r="44" fill="#ffb03a"/>${Array.from({length:10},(_,i)=>{const a=i*Math.PI/5;return `<path d="M${f1(150+54*Math.cos(a))},${f1(120+54*Math.sin(a))}L${f1(150+72*Math.cos(a))},${f1(120+72*Math.sin(a))}" stroke="#ff7a2a" stroke-width="6" stroke-linecap="round"/>`}).join('')}`],
 barid:['بَارِدٌ','bārid · cold','op3',`${[0,1,2].map(i=>{const a=i*Math.PI/3;return `<path d="M${f1(150-70*Math.cos(a))},${f1(120-70*Math.sin(a))}L${f1(150+70*Math.cos(a))},${f1(120+70*Math.sin(a))}" stroke="#7cc8e8" stroke-width="8" stroke-linecap="round"/>`}).join('')}<circle cx="150" cy="120" r="12" fill="#cfe6f2"/>`],
 maftuh:['مَفْتُوحٌ','maftūḥ · open','op4',`<rect x="100" y="40" width="100" height="170" fill="#2a1d14"/><path d="M100,40L70,56V226L100,210Z" fill="#6f4228"/>${glow(150,130,60,.5)}`],
 mughlaq:['مُغْلَقٌ','mughlaq · closed','op4',`<rect x="100" y="40" width="100" height="170" fill="#6f4228" stroke="#3a2414" stroke-width="4"/><circle cx="182" cy="130" r="6" fill="#e2ac46"/><rect x="170" y="140" width="22" height="18" rx="3" fill="#8a8a8a"/>`]};
for(const n in OPW){const [w,t,k,pic]=OPW[n],ps=[{e:'l',at:150,k},{e:'r',at:150,k}];
 const art=on=>`${paper(on)}${pic}${AR(150,252,46,w,on?'#5a3a10':INK,'text-anchor="middle"')}${lat(150,284,16,t)}${on?`<path d="M0,150H18M282,150H300" stroke="#e2ac46" stroke-width="6"/>`:''}`;
 S['a_dd_'+n]={label:T3(w,t,t),art:(c,x)=>art(x.on),ports:ps}}
/* the engine lights a card only when a source reaches it: each pair's first word is a quiet source */
for(const n of ['kabir','tawil','harr','maftuh'])S['a_dd_'+n].src=[OPW[n][2]];

/* =====================================================================
   22 · The days of the week: الأَحَد one, الاِثْنَيْن two, الثُّلَاثَاء three, الأَرْبِعَاء four, الخَمِيس five
   ===================================================================== */
NurPZ.kinds({dy1:'#e2ac46',dy2:'#e2ac46',dy3:'#e2ac46',dy4:'#e2ac46',dy5:'#e2ac46',dy6:'#e2ac46',dy7:'#e2ac46'});
const DY4=k=>[{e:'l',at:150,k},{e:'r',at:150,k},{e:'t',at:150,k},{e:'b',at:150,k}];
const DAYS=[['ahad','الأَحَدُ','al-aḥad · Sunday','أَحَد = ١'],['ithnayn','الاِثْنَيْنِ','al-ithnayn · Monday','اِثْنَانِ = ٢'],['thulatha','الثُّلَاثَاءُ','ath-thulāthāʾ · Tuesday','ثَلَاثَة = ٣'],['arbia','الأَرْبِعَاءُ','al-arbiʿāʾ · Wednesday','أَرْبَعَة = ٤'],['khamis','الخَمِيسُ','al-khamīs · Thursday','خَمْسَة = ٥'],['jumua','الجُمُعَةُ','al-jumuʿa · Friday','يَوْمُ الاجْتِمَاعِ'],['sabt','السَّبْتُ','as-sabt · Saturday','']];
const dyArt=(i,on)=>{const [,w,t,hint]=DAYS[i];return `${paper(on)}${i<5?Array.from({length:i+1},(_,j)=>`<circle cx="${150+(j-i/2)*30}" cy="70" r="10" fill="${on?'#e2ac46':'#d8c49a'}"/>`).join(''):i===5?`<path d="M120,90a30,30 0 0 1 60,0Z" fill="${on?'#147a72':'#b8c8b8'}"/><rect x="116" y="90" width="68" height="10" fill="${on?'#147a72':'#b8c8b8'}"/>`:`<circle cx="150" cy="70" r="18" fill="${on?'#ffd98a':'#e8dcc0'}"/>`}${AR(150,170,54,w,on?'#5a3a10':INK,'text-anchor="middle"')}${hint?AR(150,226,22,hint,'#9a7a4a','text-anchor="middle"'):''}${lat(150,272,17,t)}`};
DAYS.forEach(([n],i)=>{const a='dy'+i,b='dy'+(i+1);
 if(i===0){S['a_ay_'+n]={label:T3(DAYS[i][1],DAYS[i][2],DAYS[i][2]),art:dyArt(0,1),src:['dy1'],ports:DY4('dy1')};return}
 S['a_ay_'+n]={label:T3(DAYS[i][1],DAYS[i][2],DAYS[i][2]),art:dyArt(i,0),ports:DY4(a),sink:1,power:[{k:a,to:'a_ay_'+n+'On'}]};
 S['a_ay_'+n+'On']={label:T3(DAYS[i][1],DAYS[i][2],DAYS[i][2]),art:dyArt(i,1),ports:i<6?[...DY4(a),...DY4(b)]:DY4(a),...(i<6?{src:[b]}:{sink:1})}});

/* =====================================================================
   23 · The word is a noun, a verb or a particle: اِسْم فِعْل حَرْف
   ===================================================================== */
const KL={bayt:['بَيْتٌ','bayt · house','ism'],qalam:['قَلَمٌ','qalam · pen','ism'],kataba:['كَتَبَ','kataba · he wrote','fil'],jalasa:['جَلَسَ','jalasa · he sat','fil'],fi:['فِي','fī · in','harf'],min:['مِنْ','min · from','harf']};
for(const n in KL)S['a_kl_'+n]={label:T3(KL[n][0],KL[n][1],KL[n][1]),art:`${paper(0)}${AR(150,170,72,KL[n][0],INK,'text-anchor="middle"')}${lat(150,240,20,KL[n][1])}`};
const KB={ism:['اِسْمٌ','ism · noun','شَيْءٌ أَوْ شَخْصٌ أَوْ مَكَانٌ','#147a72'],fil:['فِعْلٌ','fiʿl · verb','عَمَلٌ فِي زَمَنٍ','#b8542e'],harf:['حَرْفٌ','ḥarf · particle','يَرْبِطُ الكَلِمَاتِ','#5a4a7a']};
const kbArt=(b,got)=>{const [w,t,d,c]=KB[b];return `<rect width="300" height="300" fill="${got.length===2?'#f6e0a0':'#efe2c2'}"/>${got.length===2?glow(150,150,150,.5):''}<rect x="30" y="130" width="240" height="130" rx="12" fill="${c}" opacity=".85"/>${AR(150,62,40,w,c,'text-anchor="middle"')}${AR(150,104,18,d,'#5a3a10','text-anchor="middle"')}${got.map((n,i)=>AR(i?95:205,212,36,KL[n][0],'#fff6dc','text-anchor="middle"')).join('')}${lat(150,286,16,t)}`};
for(const b in KB){const ws=Object.keys(KL).filter(n=>KL[n][2]===b);
 S['a_kb_'+b+'0']={label:T3(KB[b][0],KB[b][1],KB[b][1]),art:kbArt(b,[]),accept:Object.fromEntries(ws.map(n=>['a_kl_'+n,'a_kb_'+b+'_'+n]))};
 for(const n of ws){const o=ws.find(m=>m!==n);S['a_kb_'+b+'_'+n]={label:T3(KB[b][0],KB[b][1],KB[b][1]),art:kbArt(b,[n]),accept:{['a_kl_'+o]:'a_kb_'+b+'2'}}}
 S['a_kb_'+b+'2']={label:T3(KB[b][0],KB[b][1],KB[b][1]),art:kbArt(b,ws)}}

/* =====================================================================
   24 · The present tense letters أ ن ت ي: أَكْتُبُ نَكْتُبُ تَكْتُبُ يَكْتُبُ
   The verb below each picture lights when its first letter fits the person above.
   ===================================================================== */
const MU={a:['أَكْتُبُ','aktubu · I write','k_ana'],n:['نَكْتُبُ','naktubu · we write','k_nahnu'],t:['تَكْتُبُ','taktubu · you write','k_anta'],y:['يَكْتُبُ','yaktubu · he writes','k_huwa']};
const MUo=['a','n','t','y'];
for(const p in MU){const [w,t,k]=MU[p],nx=MUo[(MUo.indexOf(p)+1)%4];
 const art=on=>`${paper(on)}${plug(on,'#e2ac46')}${AR(150,186,74,w,on?'#5a3a10':INK,'text-anchor="middle"')}${lat(150,262,20,t)}`;
 S['a_mu_'+p]={label:T3(w,t,t),art:(c,x)=>art(x.on),ports:[{e:'t',at:150,k}],tap:[{x:150,y:160,r:130,set:'a_mu_'+nx}]}}

/* =====================================================================
   25 · Possession (al-iḍāfa): كِتَابُ الوَلَدِ · بَابُ البَيْتِ · قَلَمُ المُعَلِّمِ
   The first word drops its al- and its tanwīn; the second keeps al- and takes a kasra.
   ===================================================================== */
NurPZ.kinds({id1:'#e2ac46',id2:'#e2ac46',id3:'#e2ac46'});
const IDF={1:{m:['الكِتَابُ','كِتَابٌ','كِتَابُ'],i:['الوَلَدُ','الوَلَدِ'],t:'kitābu l-waladi · the boy’s book',
  pic:`${person(110,250,1.3,'#1d3f86',{mood:'glad'})}${book(200,190,'#b8542e',1.4)}`},
 2:{m:['البَابُ','بَابٌ','بَابُ'],i:['البَيْتُ','البَيْتِ'],t:'bābu l-bayti · the door of the house',
  pic:`<rect x="60" y="120" width="180" height="130" fill="#efe2c2"/><path d="M50,120L150,60L250,120Z" fill="#b8542e"/><path d="${arch(120,170,60,250)}" fill="#6f4228"/>`},
 3:{m:['القَلَمُ','قَلَمٌ','قَلَمُ'],i:['المُعَلِّمُ','المُعَلِّمِ'],t:'qalamu l-muʿallimi · the teacher’s pen',
  pic:`${person(100,250,1.3,'#147a72',{mood:'glad'})}<path d="M160,200L250,110" stroke="#e2ac46" stroke-width="12" stroke-linecap="round"/><path d="M160,200l-10,10l14,-4Z" fill="#2a1d14"/>`}};
for(const r in IDF){const o=IDF[r],k='id'+r;
 o.m.forEach((w,j)=>{const ok=j===2;S[`a_id_m${r}_${j}`]={label:T3(w,w,w),art:`${paper(ok)}${AR(150,180,64,w,ok?'#5a3a10':INK,'text-anchor="middle"')}${ok?AR(150,238,18,'مُضَافٌ','#9a7a4a','text-anchor="middle"')+lat(150,266,15,'the thing owned'):''}${ok?`<path d="M0,150H20" stroke="#e2ac46" stroke-width="6"/>`:''}`,...(ok?{src:[k],ports:[{e:'l',at:150,k}]}:{}),tap:[{x:150,y:150,r:140,set:`a_id_m${r}_${(j+1)%3}`}]}});
 o.i.forEach((w,j)=>{const ok=j===1;S[`a_id_i${r}_${j}`]={label:T3(w,w,w),art:(c,x)=>`${paper(ok&&x.on)}${AR(150,180,60,w,ok&&x.on?'#5a3a10':INK,'text-anchor="middle"')}${ok?AR(150,238,18,'مُضَافٌ إِلَيْهِ','#9a7a4a','text-anchor="middle"')+lat(150,266,15,'the owner'):''}`,...(ok?{ports:[{e:'l',at:150,k},{e:'r',at:150,k}]}:{}),tap:[{x:150,y:150,r:140,set:`a_id_i${r}_${1-j}`}]}});
 const pa=on=>`<rect width="300" height="300" fill="${on?'#f6e0a0':'url(#pzwall)'}"/>${on?glow(150,160,140,.5):''}${o.pic}${on?AR(150,46,24,o.m[2]+' '+o.i[1],'#5a3a10','text-anchor="middle"')+lat(150,284,15,o.t):''}`;
 S['a_id_p'+r]={label:T3('صورة','A picture','Een plaatje'),art:pa(0),ports:[{e:'r',at:150,k}],sink:1,power:[{k,to:'a_id_p'+r+'On'}]};
 S['a_id_p'+r+'On']={label:T3(o.m[2]+' '+o.i[1],o.t,o.t),art:pa(1),ports:[{e:'r',at:150,k}],sink:1}}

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
   src:SRC('قواعد الإملاء والنحو العربي','The rules of Arabic spelling and grammar','De regels van Arabische spelling en grammatica')}},
{id:'muthanna',grid:[2,4],par:3,diff:1,reveal:'كتب',
  title:T3('واحد، اثنان، كثير','One, two, many','Eén, twee, veel'),
  cards:[{id:'n1',scene:'a_np_n1',at:0},{id:'n2',scene:'a_np_n2',at:1},{id:'n3',scene:'a_np_n3',at:2},{id:'tray',scene:'a_anitray',at:3},
   {id:'kutub',scene:'a_nw_kutub',at:4},{id:'w1',scene:'a_nw_kitab',at:5},{id:'w2',scene:'a_nw_kitab',at:6},{id:'bad',scene:'a_nw_kitabun',at:7}],
  goal:{powered:['w1','w2','kutub']},keep:['n1','n2','n3','w1','w2','kutub'],
  sol:[['move','kutub',6],['peel','tray','a_ani','w1']],
  hint:T3('ضع تحت كل صورة الكلمة التي تعدّ ما فيها. للكتابين: خذ «ـانِ» من الصينية وألصقها بكلمة «كِتَاب». وللكتب الكثيرة جمعٌ له شكل آخر، فـ«كِتَابُون» ليست كلمة عربية.',
   'Put the word that counts what is in each picture under it. For two books, take -āni from the tray and stick it onto kitāb. Many books have a plural with a shape of its own: kitābūn is not an Arabic word.',
   'Zet onder elke afbeelding het woord dat telt wat erin staat. Voor twee boeken: neem -āni van het blad en plak het aan kitāb. Veel boeken hebben een meervoud met een eigen vorm: kitābūn is geen Arabisch woord.'),
  learn:{h:T3('المفرد والمثنّى والجمع','Singular, dual and plural','Enkelvoud, tweevoud en meervoud'),ar:'كِتَاب · كِتَابَانِ · كُتُب',key:'كِتَابَانِ',
   tr:T3('','kitāb (one book) · kitābāni (two books) · kutub (books)','kitāb (één boek) · kitābāni (twee boeken) · kutub (boeken)'),
   p:T3('في العربية ثلاثة أعداد لا اثنان: المفرد لواحد، والمثنّى لاثنين، والجمع لثلاثة فأكثر. صنعتَ المثنّى بزيادة «ـانِ» على المفرد: كِتَاب ← كِتَابَانِ. أمّا الجمع فكثيرًا ما يغيّر شكل الكلمة من داخلها: كِتَاب ← كُتُب، ويسمّى جمع التكسير، لأن الكلمة «تتكسّر» ويتغيّر بناؤها.',
    'Arabic has three numbers, not two: singular for one, dual for two, plural for three or more. You made the dual by adding -āni to the singular: kitāb → kitābāni. The plural often changes the word from the inside: kitāb → kutub. It is called the “broken plural”, because the word is broken open and rebuilt.',
    'Het Arabisch heeft drie getallen, niet twee: enkelvoud voor één, tweevoud voor twee, meervoud voor drie of meer. Je maakte het tweevoud door -āni aan het enkelvoud toe te voegen: kitāb → kitābāni. Het meervoud verandert het woord vaak van binnenuit: kitāb → kutub. Dat heet het “gebroken meervoud”, omdat het woord wordt opengebroken en opnieuw gebouwd.'),
   src:SRC('قواعد النحو العربي: العدد','Arabic grammar: number','Arabische grammatica: getal')}},
 {id:'jumla',grid:[2,3],par:3,diff:2,reveal:'جملة',
  title:T3('قَرَأَ الوَلَدُ القُرْآنَ','The boy read the Qur’an','De jongen las de Koran'),
  cards:[{id:'s',scene:'a_s_s',at:0},{id:'ox',scene:'a_s_ox',at:1},{id:'v',scene:'a_s_v',at:2},{id:'o',scene:'a_s_o',at:3},{id:'pic',scene:'a_s_pic',at:4},{id:'sx',scene:'a_s_sx',at:5}],
  goal:{seq:['v','s','o']},keep:['v','s','o','pic'],onSolve:{pic:'a_s_picOn'},
  sol:[['move','o',0],['move','s',1]],
  hint:T3('اكتب الجملة في صفّ واحد من اليمين: الفعل أوّلًا، ثم من فعل، ثم ما وقع عليه الفعل. ومن فعل الفعل آخره ضمّة، وما وقع عليه الفعل آخره فتحة. اترك الكلمتين اللتين حركتهما خطأ.',
   'Write the sentence in one row, starting on the right: the verb first, then who did it, then what it was done to. The one who did it ends in ḍamma (-u), and what it was done to ends in fatḥa (-a). Leave out the two words with the wrong ending.',
   'Schrijf de zin in één rij, rechts beginnend: eerst het werkwoord, dan wie het deed, dan waarop het gedaan werd. Wie het deed eindigt op ḍamma (-u), en waarop het gedaan werd eindigt op fatḥa (-a). Laat de twee woorden met de verkeerde uitgang weg.'),
  learn:{h:T3('الجملة الفعلية','The verbal sentence','De werkwoordszin'),ar:'قَرَأَ ← الوَلَدُ ← القُرْآنَ',key:'قَرَأَ الوَلَدُ القُرْآنَ',
   tr:T3('','qaraʾa l-waladu l-qurʾāna: the boy read the Qur’an','qaraʾa l-waladu l-qurʾāna: de jongen las de Koran'),
   p:T3('رتّبتَ الجملة الفعلية: فعل، ثم فاعل، ثم مفعول به. الفاعل «الوَلَدُ» مرفوع وعلامته الضمّة، والمفعول به «القُرْآنَ» منصوب وعلامته الفتحة. والحركة في آخر الكلمة هي التي تقول من فعل ماذا، ولذلك تركتَ «الوَلَدَ» و«القُرْآنُ»: لو قلتهما لانقلب المعنى.',
    'You put the verbal sentence in order: verb, then doer (fāʿil), then object (mafʿūl bihi). The doer al-waladu takes ḍamma; the object al-qurʾāna takes fatḥa. The vowel at the end of the word tells who did what to whom. That is why you left out al-walada and al-qurʾānu: with them the meaning would turn upside down.',
    'Je zette de werkwoordszin op volgorde: werkwoord, dan wie het doet (fāʿil), dan het lijdend voorwerp (mafʿūl bihi). Wie het doet, al-waladu, krijgt ḍamma; het voorwerp, al-qurʾāna, krijgt fatḥa. De klinker aan het eind van het woord zegt wie wat met wie deed. Daarom liet je al-walada en al-qurʾānu weg: daarmee zou de betekenis omkeren.'),
   src:SRC('قواعد النحو العربي: الفاعل والمفعول به','Arabic grammar: the doer and the object','Arabische grammatica: onderwerp en lijdend voorwerp')}},
 {id:'ishara',grid:[2,4],par:3,diff:1,reveal:'هذا',
  title:T3('قريب أم بعيد؟','Near or far?','Dichtbij of ver weg?'),
  cards:[{id:'p1',scene:'a_dp_hadha',at:0},{id:'p2',scene:'a_dp_tilka',at:1},{id:'p3',scene:'a_dp_hadhihi',at:2},{id:'p4',scene:'a_dp_dhalika',at:3},
   {id:'w2',scene:'a_dw_tilka',at:4},{id:'w1',scene:'a_dw_hadha',at:5},{id:'w4',scene:'a_dw_dhalika',at:6},{id:'w3',scene:'a_dw_hadhihi',at:7}],
  goal:{powered:['w1','w2','w3','w4']},keep:['p1','p2','p3','p4','w1','w2','w3','w4'],
  sol:[['move','w1',4],['move','w3',6]],
  hint:T3('ضع تحت كل صورة اسم الإشارة المناسب: «هٰذَا» للولد القريب، و«هٰذِهِ» للبنت القريبة، و«ذٰلِكَ» للولد البعيد، و«تِلْكَ» للبنت البعيدة.',
   'Put the right pointing word under each picture: hādhā for the boy close by, hādhihi for the girl close by, dhālika for the boy far away, tilka for the girl far away.',
   'Zet het juiste aanwijzende woord onder elke afbeelding: hādhā voor de jongen dichtbij, hādhihi voor het meisje dichtbij, dhālika voor de jongen ver weg, tilka voor het meisje ver weg.'),
  learn:{h:T3('أسماء الإشارة','Pointing words','Aanwijzende woorden'),ar:'هٰذَا · هٰذِهِ · ذٰلِكَ · تِلْكَ',key:'هٰذَا · ذٰلِكَ',
   tr:T3('','hādhā (this, he) · hādhihi (this, she) · dhālika (that, he) · tilka (that, she)','hādhā (deze, hij) · hādhihi (deze, zij) · dhālika (die, hij) · tilka (die, zij)'),
   p:T3('اسم الإشارة يتغيّر بأمرين: القرب والبعد، والتذكير والتأنيث. للقريب «هٰذَا» و«هٰذِهِ»، وللبعيد «ذٰلِكَ» و«تِلْكَ». وفي أول سورة البقرة: «ذٰلِكَ الْكِتَابُ لَا رَيْبَ فِيهِ»، فأشار إلى القرآن بإشارة البعيد تعظيمًا لمنزلته.',
    'A pointing word changes with two things: near or far, and he or she. For near: hādhā and hādhihi. For far: dhālika and tilka. At the start of Sūrat al-Baqara: “Dhālika l-kitābu, that is the Book, there is no doubt in it” (2:2). It points to the Qur’an with the word for far, to show how high its rank is.',
    'Een aanwijzend woord verandert met twee dingen: dichtbij of ver, en hij of zij. Voor dichtbij: hādhā en hādhihi. Voor ver: dhālika en tilka. Aan het begin van Sūrat al-Baqara: “Dhālika l-kitābu, dat is het Boek, er is geen twijfel in” (2:2). Het wijst naar de Koran met het woord voor ver, om te tonen hoe hoog zijn rang is.'),
   src:SRC('قواعد النحو العربي: أسماء الإشارة؛ القرآن 2:2','Arabic grammar: pointing words; Qur’an 2:2','Arabische grammatica: aanwijzende woorden; Koran 2:2')}},
 {id:'jarr',grid:[2,3],par:7,diff:1,reveal:'في',
  title:T3('أين القطّة؟','Where is the cat?','Waar is de kat?'),
  cards:[{id:'s1',scene:'a_ps_fi',at:0},{id:'s2',scene:'a_ps_ala',at:1},{id:'s3',scene:'a_ps_taht',at:2},{id:'c1',scene:'a_pc_jamb',at:3},{id:'c2',scene:'a_pc_jamb',at:4},{id:'c3',scene:'a_pc_jamb',at:5}],
  goal:{powered:['c1','c2','c3']},keep:['s1','s2','s3','c1','c2','c3'],
  sol:[['tap','c1'],['tap','c2'],['tap','c2'],['tap','c3'],['tap','c3'],['tap','c3']],
  hint:T3('اقرأ الجملة في أعلى كل عمود، ثم انقر على الصورة تحتها لتنقل القطّة حتى تكون حيث تقول الجملة: فِي الصندوق، أو عَلَى الصندوق، أو تَحْتَ الطاولة.',
   'Read the sentence at the top of each column, then tap the picture under it to move the cat until it is where the sentence says: fī (in) the box, ʿalā (on) the box, or taḥta (under) the table.',
   'Lees de zin bovenaan elke kolom, en tik dan op de afbeelding eronder om de kat te verplaatsen tot ze is waar de zin zegt: fī (in) de doos, ʿalā (op) de doos, of taḥta (onder) de tafel.'),
  learn:{h:T3('أين؟ فِي · عَلَى · تَحْتَ','Where? fī · ʿalā · taḥta','Waar? fī · ʿalā · taḥta'),ar:'القِطَّةُ فِي الصُّنْدُوقِ · عَلَى الصُّنْدُوقِ · تَحْتَ الطَّاوِلَةِ',key:'فِي · عَلَى · تَحْتَ',
   tr:T3('','fī (in) · ʿalā (on) · taḥta (under) · bi-jānibi (next to)','fī (in) · ʿalā (op) · taḥta (onder) · bi-jānibi (naast)'),
   p:T3('نقلتَ القطّة حتى طابقت كل جملة. «فِي» و«عَلَى» حرفا جرّ، و«تَحْتَ» ظرف مكان، وكلّها تجرّ الاسم بعدها، فتنتهي الكلمة بكسرة: الصُّنْدُوقِ، الطَّاوِلَةِ. وبدأت القطّة «بِجَانِبِ» الصندوق، أي إلى جنبه.',
    'You moved the cat until each sentence was true. Fī and ʿalā are prepositions, and taḥta is a word of place; all of them put the noun after them into the genitive, so it ends in kasra (-i): aṣ-ṣundūqi, aṭ-ṭāwilati. The cat started bi-jānibi the box: next to it.',
    'Je verplaatste de kat tot elke zin klopte. Fī en ʿalā zijn voorzetsels, en taḥta is een plaatswoord; ze zetten allemaal het woord erna in de genitief, dus het eindigt op kasra (-i): aṣ-ṣundūqi, aṭ-ṭāwilati. De kat begon bi-jānibi de doos: ernaast.'),
   src:SRC('قواعد النحو العربي: حروف الجرّ والظروف','Arabic grammar: prepositions and words of place','Arabische grammatica: voorzetsels en plaatswoorden')}},
 {id:'istifham',grid:[2,3],par:4,diff:1,reveal:'؟',
  title:T3('مَنْ؟ مَا؟ أَيْنَ؟ مَتَى؟','Who? What? Where? When?','Wie? Wat? Waar? Wanneer?'),
  cards:[{id:'tray',scene:'a_qtray',at:0},{id:'q1',scene:'a_qq_man',at:1},{id:'q2',scene:'a_qq_ma',at:2},{id:'q3',scene:'a_qq_ayna',at:3},{id:'q4',scene:'a_qq_mata',at:4}],
  goal:{scene:{q1:'a_qq_manOn',q2:'a_qq_maOn',q3:'a_qq_aynaOn',q4:'a_qq_mataOn'}},keep:['q1','q2','q3','q4'],
  sol:[['peel','tray','a_qw_man','q1'],['peel','tray','a_qw_ma','q2'],['peel','tray','a_qw_ayna','q3'],['peel','tray','a_qw_mata','q4']],
  hint:T3('كل سؤال ينقصه أوّله، وتحته جوابه. اقرأ الجواب: إن كان شخصًا فالسؤال «مَنْ»، وإن كان شيئًا فـ«مَا»، وإن كان مكانًا فـ«أَيْنَ»، وإن كان وقتًا فـ«مَتَى». اسحب الكلمة من الصينية إلى مكانها.',
   'Each question is missing its first word, and its answer is under it. Read the answer: if it is a person, the question is man (who); a thing, mā (what); a place, ayna (where); a time, matā (when). Drag the word from the tray into the gap.',
   'Elke vraag mist zijn eerste woord, en het antwoord staat eronder. Lees het antwoord: is het een persoon, dan is de vraag man (wie); een ding, mā (wat); een plaats, ayna (waar); een tijd, matā (wanneer). Sleep het woord van het blad in het gat.'),
  learn:{h:T3('أدوات الاستفهام','Question words','Vraagwoorden'),ar:'مَنْ هٰذَا؟ · مَا هٰذَا؟ · أَيْنَ القِطَّةُ؟ · مَتَى تَنَامُ؟',key:'مَنْ · مَا · أَيْنَ · مَتَى',
   tr:T3('','man (who) · mā (what) · ayna (where) · matā (when)','man (wie) · mā (wat) · ayna (waar) · matā (wanneer)'),
   p:T3('عرفتَ السؤال من جوابه. «مَنْ» للعاقل، و«مَا» لغير العاقل من الأشياء، و«أَيْنَ» للمكان، و«مَتَى» للزمان. ولاحظ أن «مَنْ هٰذَا؟» و«مَا هٰذَا؟» تتشابهان، والجواب وحده فرّق بينهما: «أبي» شخص، و«كتاب» شيء.',
    'You found each question from its answer. Man is for people, mā for things, ayna for places, matā for times. Notice that man hādhā? and mā hādhā? look the same; only the answer told them apart: “my father” is a person, “a book” is a thing.',
    'Je vond elke vraag aan de hand van het antwoord. Man is voor mensen, mā voor dingen, ayna voor plaatsen, matā voor tijden. Merk op dat man hādhā? en mā hādhā? er hetzelfde uitzien; alleen het antwoord maakte het verschil: “mijn vader” is een persoon, “een boek” is een ding.'),
   src:SRC('قواعد النحو العربي: أدوات الاستفهام','Arabic grammar: question words','Arabische grammatica: vraagwoorden')}},
{id:'zaman',grid:[2,4],par:4,diff:1,reveal:'كتب',
  title:T3('كَتَبَ · يَكْتُبُ · اُكْتُبْ','He wrote · he writes · write!','Hij schreef · hij schrijft · schrijf!'),
  cards:[{id:'p1',scene:'a_tp_madi',at:0},{id:'p2',scene:'a_tp_mud',at:1},{id:'p3',scene:'a_tp_amr',at:2},
   {id:'amr',scene:'a_tw_amr',at:4},{id:'madi',scene:'a_tw_madi',at:5},{id:'ism',scene:'a_tw_ism',at:6},{id:'mud',scene:'a_tw_mud',at:7}],
  goal:{powered:['madi','mud','amr']},keep:['p1','p2','p3','madi','mud','amr'],
  sol:[['move','madi',4],['move','mud',5],['move','amr',6]],
  hint:T3('ضع تحت كل صورة الفعل الذي يناسب زمنها: ما انتهى أمس، وما يحدث الآن، وما يُطلب أن يُفعل. «كَاتِب» اسم لا فعل.',
   'Put the verb that fits the time of each picture under it: what finished yesterday, what is happening now, and what someone is told to do. Kātib is a noun, not a verb.',
   'Zet onder elke afbeelding het werkwoord dat bij de tijd past: wat gisteren af was, wat nu gebeurt, en wat iemand moet doen. Kātib is een zelfstandig naamwoord, geen werkwoord.'),
  learn:{h:T3('الماضي والمضارع والأمر','Past, present and command','Verleden, heden en gebiedende wijs'),ar:'كَتَبَ ← يَكْتُبُ ← اُكْتُبْ',key:'كَتَبَ · يَكْتُبُ · اُكْتُبْ',
   tr:T3('','kataba (he wrote) · yaktubu (he writes) · uktub (write!)','kataba (hij schreef) · yaktubu (hij schrijft) · uktub (schrijf!)'),
   p:T3('الفعل في العربية ثلاثة أزمنة: الماضي «كَتَبَ» لما انتهى، والمضارع «يَكْتُبُ» لما يحدث الآن أو بعدُ، ويبدأ بحرف زائد مثل الياء، والأمر «اُكْتُبْ» لطلب الفعل، وآخره ساكن. والحروف الثلاثة ك ت ب باقية في الثلاثة، وكذلك في «كَاتِب»، لكنه اسم لمن يكتب.',
    'An Arabic verb has three forms for time. The past, kataba, is for what is finished. The present, yaktubu, is for what is happening now or later, and it starts with an added letter such as yāʾ. The command, uktub, asks someone to do it, and its last letter has sukūn. The three root letters k-t-b stay in all three, and in kātib too, but kātib is a noun: a person who writes.',
    'Een Arabisch werkwoord heeft drie vormen voor tijd. Het verleden, kataba, is voor wat af is. Het heden, yaktubu, is voor wat nu of straks gebeurt, en begint met een extra letter zoals yāʾ. De gebiedende wijs, uktub, vraagt iemand het te doen, en de laatste letter heeft sukūn. De drie stamletters k-t-b blijven in alle drie, en ook in kātib, maar kātib is een zelfstandig naamwoord: iemand die schrijft.'),
   src:SRC('قواعد الصرف العربي: أزمنة الفعل','Arabic word forms: verb tenses','Arabische woordvormen: werkwoordstijden')}},
 {id:'damir',grid:[2,5],par:5,diff:1,reveal:'أنا',
  title:T3('أَنَا · أَنْتَ · هُوَ · نَحْنُ','I · you · he · we','Ik · jij · hij · wij'),
  cards:[{id:'p1',scene:'a_pp2_ana',at:0},{id:'p2',scene:'a_pp2_anta',at:1},{id:'p3',scene:'a_pp2_huwa',at:2},{id:'p4',scene:'a_pp2_nahnu',at:3},
   {id:'hiya',scene:'a_pw_hiya',at:5},{id:'nahnu',scene:'a_pw_nahnu',at:6},{id:'ana',scene:'a_pw_ana',at:7},{id:'huwa',scene:'a_pw_huwa',at:8},{id:'anta',scene:'a_pw_anta',at:9}],
  goal:{powered:['ana','anta','huwa','nahnu']},keep:['p1','p2','p3','p4','ana','anta','huwa','nahnu'],
  sol:[['move','ana',5],['move','anta',6],['move','huwa',7],['move','nahnu',8]],
  hint:T3('المتكلّم هو الولد بالأزرق، والسهم يدلّ على من يقصده. ضع تحت كل صورة الضمير المناسب. وضمير واحد يبقى بلا صورة.',
   'The speaker is the boy in blue, and the arrow shows who he means. Put the right pronoun under each picture. One pronoun is left without a picture.',
   'De spreker is de jongen in het blauw, en de pijl toont wie hij bedoelt. Zet het juiste voornaamwoord onder elke afbeelding. Eén voornaamwoord blijft zonder afbeelding.'),
  learn:{h:T3('الضمائر','Pronouns','Persoonlijke voornaamwoorden'),ar:'أَنَا · أَنْتَ · هُوَ · نَحْنُ · هِيَ',key:'أَنَا · نَحْنُ',
   tr:T3('','anā (I) · anta (you) · huwa (he) · naḥnu (we) · hiya (she)','anā (ik) · anta (jij) · huwa (hij) · naḥnu (wij) · hiya (zij)'),
   p:T3('«أَنَا» للمتكلّم وحده، و«نَحْنُ» للمتكلّم مع غيره، و«أَنْتَ» لمن تخاطبه أمامك، و«هُوَ» للغائب الذي تتحدّث عنه. وبقي «هِيَ» لأنه للمؤنّثة الغائبة، ولم تكن في الصور بنت بعيدة. ومثل التاء المربوطة، تتغيّر الضمائر للمؤنّث: «أَنْتِ» بكسر التاء للبنت.',
    'Anā is the speaker alone, naḥnu is the speaker with others, anta is the one you talk to in front of you, and huwa is someone absent you talk about. Hiya was left over: it is for a girl or woman who is absent, and no picture showed one. Like tāʾ marbūṭa, pronouns change for the feminine: anti, with kasra, is “you” for a girl.',
    'Anā is de spreker alleen, naḥnu is de spreker met anderen, anta is degene tegen wie je praat, en huwa is iemand die er niet is en over wie je praat. Hiya bleef over: het is voor een meisje of vrouw die er niet is, en geen afbeelding toonde er een. Net als tāʾ marbūṭa veranderen voornaamwoorden voor het vrouwelijke: anti, met kasra, is “jij” voor een meisje.'),
   src:SRC('قواعد النحو العربي: الضمائر','Arabic grammar: pronouns','Arabische grammatica: voornaamwoorden')}},
 {id:'alwan',grid:[2,4],par:4,diff:2,reveal:'لون',
  title:T3('أَحْمَرُ أم حَمْرَاءُ؟','Aḥmar or ḥamrāʾ?','Aḥmar of ḥamrāʾ?'),
  cards:[{id:'p1',scene:'a_cp_ahmar',at:0},{id:'p2',scene:'a_cp_hamra',at:1},{id:'p3',scene:'a_cp_akhdar',at:2},{id:'p4',scene:'a_cp_khadra',at:3},
   {id:'hamra',scene:'a_cw_hamra',at:4},{id:'akhdar',scene:'a_cw_akhdar',at:5},{id:'khadra',scene:'a_cw_khadra',at:6},{id:'ahmar',scene:'a_cw_ahmar',at:7}],
  goal:{powered:['ahmar','hamra','akhdar','khadra']},keep:['p1','p2','p3','p4','ahmar','hamra','akhdar','khadra'],
  sol:[['move','ahmar',4],['move','hamra',5],['move','akhdar',6]],
  hint:T3('ضع تحت كل صورة لونها. انظر إلى الاسم: المذكّر يأخذ «أَفْعَل» مثل «أَحْمَرُ»، والمؤنّث يأخذ «فَعْلَاء» مثل «حَمْرَاءُ».',
   'Put the colour under each picture. Look at the noun: a masculine noun takes the af ʿal form, like aḥmaru; a feminine noun takes the faʿlāʾ form, like ḥamrāʾu.',
   'Zet de kleur onder elke afbeelding. Kijk naar het zelfstandig naamwoord: een mannelijk woord krijgt de vorm afʿal, zoals aḥmaru; een vrouwelijk woord krijgt de vorm faʿlāʾ, zoals ḥamrāʾu.'),
  learn:{h:T3('ألوان تتبع الاسم','Colours that follow the noun','Kleuren die het woord volgen'),ar:'قَلَمٌ أَحْمَرُ · سَيَّارَةٌ حَمْرَاءُ · بَابٌ أَخْضَرُ · شَجَرَةٌ خَضْرَاءُ',key:'أَحْمَرُ · حَمْرَاءُ',
   tr:T3('','qalamun aḥmaru (a red pen) · sayyāratun ḥamrāʾu (a red car) · bābun akhḍaru (a green door) · shajaratun khaḍrāʾu (a green tree)','qalamun aḥmaru (een rode pen) · sayyāratun ḥamrāʾu (een rode auto) · bābun akhḍaru (een groene deur) · shajaratun khaḍrāʾu (een groene boom)'),
   p:T3('الصفة في العربية تتبع موصوفها في التذكير والتأنيث. وللألوان وزنان: «أَفْعَل» للمذكّر: أَحْمَر، أَخْضَر، أَزْرَق. و«فَعْلَاء» للمؤنّث: حَمْرَاء، خَضْرَاء، زَرْقَاء. والقلم والباب مذكّران، والسيارة والشجرة مؤنّثتان بالتاء المربوطة.',
    'In Arabic, a describing word follows its noun in masculine and feminine. Colours have two patterns: afʿal for masculine (aḥmar red, akhḍar green, azraq blue) and faʿlāʾ for feminine (ḥamrāʾ, khaḍrāʾ, zarqāʾ). Pen and door are masculine; car and tree are feminine, with tāʾ marbūṭa.',
    'In het Arabisch volgt een beschrijvend woord zijn zelfstandig naamwoord in mannelijk en vrouwelijk. Kleuren hebben twee patronen: afʿal voor mannelijk (aḥmar rood, akhḍar groen, azraq blauw) en faʿlāʾ voor vrouwelijk (ḥamrāʾ, khaḍrāʾ, zarqāʾ). Pen en deur zijn mannelijk; auto en boom zijn vrouwelijk, met tāʾ marbūṭa.'),
   src:SRC('قواعد النحو العربي: النعت','Arabic grammar: describing words','Arabische grammatica: bijvoeglijke naamwoorden')}},
 {id:'arqam',grid:[2,5],par:5,diff:1,reveal:'٥',
  title:T3('٤ ٥ ٦ ٨','4 5 6 8 in Arabic digits','4 5 6 8 in Arabische cijfers'),
  cards:[{id:'p4',scene:'a_np2_4',at:0},{id:'p5',scene:'a_np2_5',at:1},{id:'p6',scene:'a_np2_6',at:2},{id:'p8',scene:'a_np2_8',at:3},
   {id:'d6',scene:'a_dg_6',at:5},{id:'d4',scene:'a_dg_4',at:6},{id:'d8',scene:'a_dg_8',at:7},{id:'d7',scene:'a_dg_7',at:8},{id:'d5',scene:'a_dg_5',at:9}],
  goal:{powered:['d4','d5','d6','d8']},keep:['p4','p5','p6','p8','d4','d5','d6','d8'],
  sol:[['move','d4',5],['move','d5',6],['move','d6',7],['move','d8',8]],
  hint:T3('عُدّ ما في كل صورة، وضع تحتها الرقم العربي الذي يساويه. انتبه إلى ٤ و٦: يتشابهان، و٥ دائرة صغيرة. ورقم واحد يبقى بلا صورة.',
   'Count what is in each picture, and put the Arabic digit for that number under it. Careful with ٤ (4) and ٦ (6): they look alike. ٥ (5) is a little circle. One digit is left without a picture.',
   'Tel wat er in elke afbeelding staat, en zet het Arabische cijfer voor dat getal eronder. Let op ٤ (4) en ٦ (6): ze lijken op elkaar. ٥ (5) is een rondje. Eén cijfer blijft zonder afbeelding.'),
  learn:{h:T3('الأرقام العربية','Arabic digits','Arabische cijfers'),ar:'٤ أَرْبَعَة، ٥ خَمْسَة، ٦ سِتَّة، ٨ ثَمَانِيَة',key:'٤، ٥، ٦، ٨',
   tr:T3('','٤ arbaʿa (4) · ٥ khamsa (5) · ٦ sitta (6) · ٨ thamāniya (8)','٤ arbaʿa (4) · ٥ khamsa (5) · ٦ sitta (6) · ٨ thamāniya (8)'),
   p:T3('هذه الأرقام تُكتب في كثير من البلاد العربية: ٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩. وبقي ٧ لأن سبعة لم تكن في الصور. وانتبه إلى أن ٧ و٨ يشبهان حرف V مقلوبًا وغير مقلوب. ومع أن الكلمات تُكتب من اليمين، فالأعداد تُقرأ من اليسار: ١٢ اثنا عشر.',
    'These digits are used in many Arab countries: ٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩. ٧ (7) was left over, because no picture had seven things. Notice that ٧ and ٨ look like a V and an upside-down V. Words are written from the right, but numbers are read from the left: ١٢ is twelve.',
    'Deze cijfers worden in veel Arabische landen gebruikt: ٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩. ٧ (7) bleef over, omdat geen afbeelding zeven dingen had. Let op dat ٧ en ٨ op een V en een omgekeerde V lijken. Woorden worden van rechts geschreven, maar getallen lees je van links: ١٢ is twaalf.'),
   src:SRC('الأرقام العربية المشرقية','Eastern Arabic numerals','Oost-Arabische cijfers')}},
 {id:'jam',grid:[2,5],par:7,diff:2,reveal:'ون',
  title:T3('مُعَلِّمُونَ ومُعَلِّمَاتٌ','Muʿallimūna and muʿallimātun','Muʿallimūna en muʿallimātun'),
  cards:[{id:'p1',scene:'a_sp_mun',at:0},{id:'p2',scene:'a_sp_mat',at:1},{id:'p3',scene:'a_sp_slmun',at:2},{id:'p4',scene:'a_sp_slmat',at:3},{id:'tray',scene:'a_sptray',at:4},
   {id:'w2',scene:'a_sw_mua',at:5},{id:'w3',scene:'a_sw_sl',at:6},{id:'w1',scene:'a_sw_mu',at:7},{id:'w4',scene:'a_sw_sla',at:8}],
  goal:{powered:['w1','w2','w3','w4']},keep:['p1','p2','p3','p4','w1','w2','w3','w4'],
  sol:[['move','w1',5],['move','w2',6],['peel','tray','a_un','w1'],['peel','tray','a_at','w2'],['peel','tray','a_un','w3'],['peel','tray','a_at','w4']],
  hint:T3('ضع تحت كل صورة مفردها، ثم اجمعه: للرجال خذ «ـُونَ»، وللنساء خذ «ـَات». الكلمة لا تقبل إلا العلامة التي تناسبها.',
   'Put the singular word under each picture, then make it plural: for men take -ūna, for women take -āt. A word only takes the ending that fits it.',
   'Zet het enkelvoudige woord onder elke afbeelding en maak het dan meervoud: voor mannen neem -ūna, voor vrouwen neem -āt. Een woord neemt alleen de uitgang die erbij past.'),
  learn:{h:T3('الجمع السالم','The sound plural','Het regelmatige meervoud'),ar:'مُعَلِّم ← مُعَلِّمُونَ · مُعَلِّمَة ← مُعَلِّمَاتٌ',key:'مُعَلِّمُونَ · مُعَلِّمَاتٌ',
   tr:T3('','muʿallim → muʿallimūna (men teachers) · muʿallima → muʿallimātun (women teachers)','muʿallim → muʿallimūna (leraren) · muʿallima → muʿallimātun (leraressen)'),
   p:T3('هذا جمع «سالم» لأن الكلمة تبقى كما هي وتُزاد عليها علامة: «ـُونَ» لجمع المذكّر، و«ـَات» لجمع المؤنّث. ولاحظ أن التاء المربوطة تسقط قبل «ـَات»: مُعَلِّمَة ← مُعَلِّمَات. وفي القرآن: «إِنَّ الْمُسْلِمِينَ وَالْمُسْلِمَاتِ» (33:35).',
    'This plural is called “sound” because the word stays whole and an ending is added: -ūna for men, -āt for women. Notice that tāʾ marbūṭa drops before -āt: muʿallima → muʿallimāt. In the Qur’an: “inna l-muslimīna wa-l-muslimāt”, the Muslim men and the Muslim women (33:35).',
    'Dit meervoud heet “regelmatig” omdat het woord heel blijft en er een uitgang bij komt: -ūna voor mannen, -āt voor vrouwen. Let op dat tāʾ marbūṭa wegvalt voor -āt: muʿallima → muʿallimāt. In de Koran: “inna l-muslimīna wa-l-muslimāt”, de moslimmannen en de moslimvrouwen (33:35).'),
   src:SRC('قواعد النحو العربي: جمع المذكّر والمؤنّث السالم؛ القرآن 33:35','Arabic grammar: the sound plural; Qur’an 33:35','Arabische grammatica: het regelmatige meervoud; Koran 33:35')}},
{id:'addad',grid:[2,4],par:4,diff:1,reveal:'ضد',
  title:T3('الكلمة وضدّها','A word and its opposite','Een woord en zijn tegendeel'),
  cards:[{id:'saghir',scene:'a_dd_saghir',at:0},{id:'harr',scene:'a_dd_harr',at:1},{id:'maftuh',scene:'a_dd_maftuh',at:2},{id:'qasir',scene:'a_dd_qasir',at:3},
   {id:'mughlaq',scene:'a_dd_mughlaq',at:4},{id:'kabir',scene:'a_dd_kabir',at:5},{id:'tawil',scene:'a_dd_tawil',at:6},{id:'barid',scene:'a_dd_barid',at:7}],
  goal:{powered:['saghir','qasir','barid','mughlaq']},keep:['kabir','saghir','tawil','qasir','harr','barid','maftuh','mughlaq'],
  sol:[['move','kabir',3],['move','saghir',2],['move','tawil',1],['move','qasir',0]],
  hint:T3('ضع كل كلمة بجانب ضدّها في الصف نفسه: الكبير بجانب الصغير، والطويل بجانب القصير، والحارّ بجانب البارد، والمفتوح بجانب المغلق.',
   'Put each word next to its opposite in the same row: big next to small, tall next to short, hot next to cold, open next to closed.',
   'Zet elk woord naast zijn tegendeel in dezelfde rij: groot naast klein, lang naast kort, heet naast koud, open naast dicht.'),
  learn:{h:T3('الأضداد','Opposites','Tegendelen'),
   ar:'كَبِيرٌ وَصَغِيرٌ، طَوِيلٌ وَقَصِيرٌ، حَارٌّ وَبَارِدٌ، مَفْتُوحٌ وَمُغْلَقٌ',key:'كَبِيرٌ ≠ صَغِيرٌ',
   tr:T3('','“big and small, tall and short, hot and cold, open and closed”','“groot en klein, lang en kort, heet en koud, open en dicht”'),
   p:T3('جمعتَ كل كلمة مع ضدّها. حفظ الكلمات أزواجًا يجعلها أسهل: إذا عرفتَ «كبير» تذكّرتَ «صغير». وفي القرآن أضداد كثيرة: الليل والنهار، والظلمات والنور، والحياة والموت.',
    'You put every word with its opposite. Learning words in pairs makes them easier: when you know kabīr, you remember ṣaghīr. The Qur’an has many opposites too: night and day (al-layl wa n-nahār), darkness and light (aẓ-ẓulumāt wa n-nūr), life and death.',
    'Je zette elk woord bij zijn tegendeel. Woorden in paren leren maakt ze makkelijker: als je kabīr kent, onthoud je ṣaghīr. De Koran heeft ook veel tegendelen: nacht en dag (al-layl wa n-nahār), duisternis en licht (aẓ-ẓulumāt wa n-nūr), leven en dood.'),
   src:SRC('مفردات عربية: الأضداد','Arabic vocabulary: opposites','Arabische woordenschat: tegendelen')}},
 {id:'ayyam',grid:[2,4],par:5,diff:1,reveal:'يوم',
  title:T3('أيّام الأسبوع','The days of the week','De dagen van de week'),
  cards:[{id:'ithnayn',scene:'a_ay_ithnayn',at:0},{id:'jumua',scene:'a_ay_jumua',at:1},{id:'arbia',scene:'a_ay_arbia',at:2},{id:'ahad',scene:'a_ay_ahad',at:3},
   {id:'sabt',scene:'a_ay_sabt',at:4},{id:'thulatha',scene:'a_ay_thulatha',at:6},{id:'khamis',scene:'a_ay_khamis',at:7}],
  goal:{scene:{ithnayn:'a_ay_ithnaynOn',thulatha:'a_ay_thulathaOn',arbia:'a_ay_arbiaOn',khamis:'a_ay_khamisOn',jumua:'a_ay_jumuaOn',sabt:'a_ay_sabtOn'}},keep:['ahad','ithnayn','thulatha','arbia','khamis','jumua','sabt'],
  sol:[['move','ithnayn',2],['move','thulatha',1],['move','khamis',4],['move','jumua',5],['move','sabt',6]],
  hint:T3('الأحد يبدأ. كل يوم يضيء إذا كان بجانب اليوم الذي قبله. انظر إلى الأسماء: الأحد من «واحد»، والاثنين من «اثنان»، والثلاثاء من «ثلاثة»…',
   'Al-aḥad starts. Each day lights up when it is next to the day before it. Look at the names: al-aḥad comes from “one”, al-ithnayn from “two”, ath-thulāthāʾ from “three”…',
   'Al-aḥad begint. Elke dag licht op als hij naast de dag ervoor staat. Kijk naar de namen: al-aḥad komt van “één”, al-ithnayn van “twee”, ath-thulāthāʾ van “drie”…'),
  learn:{h:T3('أسماء الأيام','The names of the days','De namen van de dagen'),
   ar:'الأَحَدُ، الاِثْنَيْنِ، الثُّلَاثَاءُ، الأَرْبِعَاءُ، الخَمِيسُ، الجُمُعَةُ، السَّبْتُ',key:'الأَحَدُ · الاِثْنَيْنِ · الثُّلَاثَاءُ',
   tr:T3('','“Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday”','“zondag, maandag, dinsdag, woensdag, donderdag, vrijdag, zaterdag”'),
   p:T3('رتّبتَ الأسبوع. خمسة أيام أسماؤها أعداد: الأحد (واحد)، والاثنين (اثنان)، والثلاثاء (ثلاثة)، والأربعاء (أربعة)، والخميس (خمسة). والجمعة من الاجتماع، لأن المسلمين يجتمعون فيها للصلاة، وفي القرآن سورة باسمها.',
    'You put the week in order. Five days have numbers for names: al-aḥad (one), al-ithnayn (two), ath-thulāthāʾ (three), al-arbiʿāʾ (four) and al-khamīs (five). Al-jumuʿa comes from “gathering”, because Muslims gather on it for the prayer, and a sūra of the Qur’an carries its name.',
    'Je zette de week op volgorde. Vijf dagen hebben getallen als naam: al-aḥad (één), al-ithnayn (twee), ath-thulāthāʾ (drie), al-arbiʿāʾ (vier) en al-khamīs (vijf). Al-jumuʿa komt van “samenkomen”, omdat moslims dan samenkomen voor het gebed, en een soera van de Koran draagt die naam.'),
   src:SRC('مفردات عربية: أيام الأسبوع؛ سورة الجمعة','Arabic vocabulary: the days of the week; Sūrat al-Jumuʿa','Arabische woordenschat: de dagen van de week; Soera al-Jumuʿa')}},
 {id:'kalima',grid:[3,3],par:6,diff:1,reveal:'كلمة',
  title:T3('اسم وفعل وحرف','Noun, verb and particle','Naamwoord, werkwoord en partikel'),
  cards:[{id:'harf',scene:'a_kb_harf0',at:0},{id:'fil',scene:'a_kb_fil0',at:1},{id:'ism',scene:'a_kb_ism0',at:2},
   {id:'bayt',scene:'a_kl_bayt',at:3},{id:'kataba',scene:'a_kl_kataba',at:4},{id:'fi',scene:'a_kl_fi',at:5},{id:'qalam',scene:'a_kl_qalam',at:6},{id:'min',scene:'a_kl_min',at:7},{id:'jalasa',scene:'a_kl_jalasa',at:8}],
  goal:{scene:{ism:'a_kb_ism2',fil:'a_kb_fil2',harf:'a_kb_harf2'}},keep:['ism','fil','harf'],
  sol:[['drop','bayt','ism'],['drop','qalam','ism'],['drop','kataba','fil'],['drop','jalasa','fil'],['drop','fi','harf'],['drop','min','harf']],
  hint:T3('كل كلمة في العربية واحدة من ثلاث: اسم لشيء أو شخص أو مكان، أو فعل لعمل في زمن، أو حرف يربط الكلمات. اسحب كل كلمة إلى صندوقها.',
   'Every Arabic word is one of three: a noun for a thing, person or place; a verb for an action in time; or a particle that links words. Drag each word into its box.',
   'Elk Arabisch woord is een van drie: een naamwoord voor een ding, persoon of plaats; een werkwoord voor een handeling in de tijd; of een partikel dat woorden verbindt. Sleep elk woord naar zijn doos.'),
  learn:{h:T3('أقسام الكلمة','The three kinds of word','De drie soorten woorden'),
   ar:'الكَلِمَةُ ثَلَاثَةُ أَقْسَامٍ: اِسْمٌ، وَفِعْلٌ، وَحَرْفٌ',key:'اِسْمٌ · فِعْلٌ · حَرْفٌ',
   tr:T3('','“The word has three kinds: noun, verb and particle.”','“Het woord heeft drie soorten: naamwoord, werkwoord en partikel.”'),
   p:T3('بيت وقلم أسماء، لأنها أشياء. كتب وجلس أفعال، لأنها أعمال حدثت في زمن مضى. في ومن حروف، لا يُفهم معناها وحدها، بل تربط بين الكلمات: الكتاب في البيت. وهذا أوّل درس في النحو العربي منذ مئات السنين.',
    'Bayt and qalam are nouns, because they are things. Kataba and jalasa are verbs, because they are actions that happened in the past. Fī and min are particles: their meaning is not complete alone, they link words, as in al-kitābu fī l-bayt, the book is in the house. This has been the first lesson of Arabic grammar for hundreds of years.',
    'Bayt en qalam zijn naamwoorden, want het zijn dingen. Kataba en jalasa zijn werkwoorden, want het zijn handelingen die in het verleden gebeurden. Fī en min zijn partikels: hun betekenis is niet compleet op zichzelf, ze verbinden woorden, zoals in al-kitābu fī l-bayt, het boek is in het huis. Dit is al honderden jaren de eerste les van de Arabische grammatica.'),
   src:SRC('قواعد النحو العربي: أقسام الكلمة','Arabic grammar: the parts of speech','Arabische grammatica: de woordsoorten')}},
 {id:'mudari',grid:[2,4],par:3,diff:2,reveal:'أنيت',
  title:T3('أَكْتُبُ نَكْتُبُ تَكْتُبُ يَكْتُبُ','I write, we write, you write, he writes','Ik schrijf, wij schrijven, jij schrijft, hij schrijft'),
  cards:[{id:'pnahnu',scene:'a_pp2_nahnu',at:0},{id:'phuwa',scene:'a_pp2_huwa',at:1},{id:'panta',scene:'a_pp2_anta',at:2},{id:'pana',scene:'a_pp2_ana',at:3},
   {id:'vt',scene:'a_mu_t',at:4},{id:'vn',scene:'a_mu_n',at:5},{id:'va',scene:'a_mu_a',at:6},{id:'vy',scene:'a_mu_y',at:7}],
  goal:{powered:['va','vn','vt','vy']},keep:['pana','panta','phuwa','pnahnu','va','vn','vt','vy'],
  sol:[['move','va',7],['move','vy',5],['move','vn',4]],
  hint:T3('الفعل المضارع يبدأ بحرف يدلّ على الفاعل: أ لأنا، ن لنحن، ت لأنتَ، ي لهو. ضع تحت كل صورة الفعل الذي يبدأ بحرفها، أو انقر على الفعل لتغيّر حرفه الأوّل.',
   'A present-tense verb starts with a letter that tells you who does it: a- for I, n- for we, t- for you, y- for he. Put under each picture the verb that starts with its letter, or tap a verb to change its first letter.',
   'Een werkwoord in de tegenwoordige tijd begint met een letter die zegt wie het doet: a- voor ik, n- voor wij, t- voor jij, y- voor hij. Zet onder elk plaatje het werkwoord dat met de juiste letter begint, of tik op een werkwoord om de eerste letter te veranderen.'),
  learn:{h:T3('حروف المضارعة: أنيت','The present-tense letters: a n y t','De letters van de tegenwoordige tijd: a n y t'),
   ar:'أَنَا أَكْتُبُ، نَحْنُ نَكْتُبُ، أَنْتَ تَكْتُبُ، هُوَ يَكْتُبُ',key:'أَكْتُبُ · نَكْتُبُ · تَكْتُبُ · يَكْتُبُ',
   tr:T3('','“I write, we write, you write, he writes”','“ik schrijf, wij schrijven, jij schrijft, hij schrijft”'),
   p:T3('الأصل «كتب» واحد، والحرف الأوّل يتغيّر بحسب من يكتب: أ للمتكلّم، ن للمتكلّمين، ت للمخاطَب، ي للغائب. يحفظها الطلاب في كلمة واحدة: «أَنَيْتُ». وتسمع ذلك في الفاتحة: «إيّاك نَعبد وإيّاك نَستعين»، بحرف النون لأننا نقولها معًا.',
    'The root k-t-b stays the same, and the first letter changes with who is writing: a- for the speaker, n- for “we”, t- for “you”, y- for “he”. Students remember them in one word: anaytu. You hear it in al-Fātiḥa: iyyāka naʿbudu wa iyyāka nastaʿīn, with n-, because we say it together.',
    'De wortel k-t-b blijft hetzelfde, en de eerste letter verandert met wie er schrijft: a- voor de spreker, n- voor “wij”, t- voor “jij”, y- voor “hij”. Leerlingen onthouden ze in één woord: anaytu. Je hoort het in al-Fātiḥa: iyyāka naʿbudu wa iyyāka nastaʿīn, met n-, omdat we het samen zeggen.'),
   src:SRC('قواعد الصرف العربي: الفعل المضارع؛ القرآن 1:5','Arabic word forms: the present tense; Qur’an 1:5','Arabische woordvormen: de tegenwoordige tijd; Koran 1:5')}},
 {id:'idafa',grid:[3,3],par:7,diff:2,reveal:'لـِ',
  title:T3('كتابُ الولدِ','The boy’s book','Het boek van de jongen'),
  cards:[{id:'p1',scene:'a_id_p1',at:0},{id:'i1',scene:'a_id_i1_0',at:1},{id:'m1',scene:'a_id_m1_0',at:2},
   {id:'p2',scene:'a_id_p2',at:3},{id:'i2',scene:'a_id_i2_0',at:4},{id:'m2',scene:'a_id_m2_1',at:5},
   {id:'p3',scene:'a_id_p3',at:6},{id:'i3',scene:'a_id_i3_1',at:7},{id:'m3',scene:'a_id_m3_0',at:8}],
  goal:{scene:{p1:'a_id_p1On',p2:'a_id_p2On',p3:'a_id_p3On'}},keep:['p1','p2','p3','i1','i2','i3','m1','m2','m3'],
  sol:[['tap','m1'],['tap','m1'],['tap','i1'],['tap','m2'],['tap','i2'],['tap','m3'],['tap','m3']],
  hint:T3('في كل سطر شيء وصاحبه. الكلمة الأولى (المملوك) بلا «ال» وبلا تنوين، والثانية (المالك) فيها «ال» وتنتهي بكسرة. انقر على الكلمات حتى تصحّ.',
   'Each row is a thing and its owner. The first word (the thing owned) has no al- and no tanwīn; the second (the owner) has al- and ends in a kasra. Tap the words until they are right.',
   'Elke rij is een ding en zijn eigenaar. Het eerste woord (het ding) heeft geen al- en geen tanwīn; het tweede (de eigenaar) heeft al- en eindigt op een kasra. Tik op de woorden tot ze goed zijn.'),
  learn:{h:T3('الإضافة','Possession (al-iḍāfa)','Bezit (al-iḍāfa)'),
   ar:'كِتَابُ الوَلَدِ، بَابُ البَيْتِ، قَلَمُ المُعَلِّمِ',key:'كِتَابُ الوَلَدِ',
   tr:T3('','“the boy’s book, the door of the house, the teacher’s pen”','“het boek van de jongen, de deur van het huis, de pen van de leraar”'),
   p:T3('في العربية لا نقول «كتاب لِ الولد»، بل نضع الكلمتين متجاورتين: كتابُ الولدِ. الأولى تسقط منها «ال» والتنوين لأنها صارت معروفة بصاحبها، والثانية مجرورة بالكسرة. وفي القرآن: «ناقةُ اللهِ» و«رسولُ اللهِ» و«بيتي».',
    'Arabic does not say “book of the boy” with a separate word: it puts the two words side by side, kitābu l-waladi. The first loses al- and its tanwīn, because its owner already makes it definite, and the second takes a kasra. In the Qur’an: nāqatu llāh (Allah’s she-camel), rasūlu llāh (Allah’s messenger).',
    'Arabisch zegt niet “boek van de jongen” met een apart woord: het zet de twee woorden naast elkaar, kitābu l-waladi. Het eerste verliest al- en zijn tanwīn, omdat de eigenaar het al bepaald maakt, en het tweede krijgt een kasra. In de Koran: nāqatu llāh (de kamelin van Allah), rasūlu llāh (de boodschapper van Allah).'),
   src:SRC('قواعد النحو العربي: الإضافة','Arabic grammar: the iḍāfa','Arabische grammatica: de iḍāfa')}}
 ]});
})();
