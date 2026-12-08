/* Nūr puzzle content: Islamic studies, levels 6 and up (pz-islamic2.js)
   Same rule as every level: the player does what the verse or hadith says, and the result card names it.
   Qur'an text: Uthmani script (King Fahd Complex, as on quran.com). Hadith numbers as on sunnah.com.
   Uses NurPZ.kit from pz-chapters.js and pz-kit2.js. */
(function(){
'use strict';
if(!window.NurPZ||!NurPZ.kit||!NurPZ.kit.person)return;
const {T3,AR,arch,star8,TE,f1,SRC,stars,person,stream,trail,label,date,glow,hills,INK,coin}=NurPZ.kit;
const S={};

/* =====================================================================
   6 · Wudu in the order of the verse (5:6)
   Water from the ewer runs through face, arms, head and feet, and reaches the prayer mat.
   Each panel's water comes in and goes out at its own height, so it only flows in the verse's order.
   ===================================================================== */
const tile=`<rect width="300" height="300" fill="#e9dcc0"/>${[0,1,2,3].map(r=>[0,1,2,3].map(c=>`<polygon points="${star8(37+c*75,37+r*75,12)}" fill="#c9b48a" opacity=".45"/>`).join('')).join('')}`;
const drops=(pts)=>pts.map(([x,y])=>`<path d="M${x},${y-7}C${x+5},${y} ${x+5},${y+5} ${x},${y+5}C${x-5},${y+5} ${x-5},${y} ${x},${y-7}Z" fill="#bfe6f6" stroke="#2f7fa8" stroke-width="1"/>`).join('');
const W={
 face:{lab:T3('الوجه','The face','Het gezicht'),ports:[{e:'l',at:150},{e:'r',at:100}],path:'M0,150C40,150 60,200 110,206C190,214 220,110 300,100',
  art:on=>`<circle cx="150" cy="140" r="70" fill="#c98f62"/><path d="M80,130C80,60 220,60 220,130C200,96 100,96 80,130Z" fill="#2a1d14"/><circle cx="126" cy="138" r="5" fill="#2a1d14"/><circle cx="174" cy="138" r="5" fill="#2a1d14"/><path d="M134,176c10,8 22,8 32,0" stroke="#5a2a14" stroke-width="3" fill="none"/><path d="M150,140v20" stroke="#9a6440" stroke-width="3"/>
   ${on?drops([[110,170],[190,166],[150,112],[96,140],[204,140]])+glow(150,140,110,.5):''}`},
 arms:{lab:T3('اليدان إلى المرفقين','The arms up to the elbows','De armen tot aan de ellebogen'),ports:[{e:'l',at:100},{e:'b',at:150}],path:'M0,100C80,100 230,110 236,170C240,220 150,240 150,300',
  art:on=>`<path d="M40,210C80,196 160,186 230,176" stroke="#c98f62" stroke-width="34" stroke-linecap="round" fill="none"/><circle cx="234" cy="176" r="20" fill="#b37a50"/><path d="M40,210l-22,-8l-4,-14l22,6" fill="#c98f62"/>
   <path d="M30,204l-18,-22M38,200l-14,-26M46,198l-8,-26" stroke="#c98f62" stroke-width="9" stroke-linecap="round"/><path d="M226,150v52" stroke="#147a72" stroke-width="4" stroke-dasharray="4 4"/>
   ${AR(226,140,18,'المِرْفَق','#5a3a10','text-anchor="middle"')}${on?drops([[80,190],[130,182],[180,174],[220,206]]):''}`},
 head:{lab:T3('مسح الرأس','Wiping over the head','Over het hoofd strijken'),ports:[{e:'t',at:150},{e:'l',at:200}],path:'M150,0C150,30 116,50 96,96C76,150 60,196 0,200',w:6,
  art:on=>`<circle cx="160" cy="170" r="66" fill="#c98f62"/><path d="M94,160C90,80 230,80 226,160C214,120 110,116 94,160Z" fill="#2a1d14"/><circle cx="140" cy="176" r="5" fill="#2a1d14"/><circle cx="184" cy="176" r="5" fill="#2a1d14"/>
   <g transform="rotate(-12 166 104)"><rect x="118" y="88" width="96" height="30" rx="15" fill="#c98f62" stroke="#9a6440" stroke-width="2"/>${[0,1,2,3].map(i=>`<rect x="${206}" y="${86+i*8}" width="26" height="8" rx="4" fill="#c98f62" stroke="#9a6440" stroke-width="1.5"/>`).join('')}</g>${on?`<path d="M112,112C150,96 186,96 216,106" stroke="#bfe6f6" stroke-width="5" fill="none" opacity=".9"/>`:''}`},
 feet:{lab:T3('القدمان إلى الكعبين','The feet up to the ankles','De voeten tot aan de enkels'),ports:[{e:'r',at:200},{e:'l',at:120}],path:'M300,200C250,200 230,240 170,246C90,252 70,130 0,120',
  art:on=>`<rect y="250" width="300" height="50" fill="#b8a27a"/>${[[90,1],[190,0]].map(([x])=>`<path d="M${x},140V220C${x},236 ${x+10},250 ${x+60},252H${x-6}C${x-16},252 ${x-16},236 ${x-14},220V140Z" fill="#c98f62"/><circle cx="${x-2}" cy="214" r="8" fill="#b37a50"/>`).join('')}
   ${AR(120,124,18,'الكَعْبان','#5a3a10','text-anchor="middle"')}${on?drops([[120,232],[220,232],[96,196],[196,196]]):''}`}};
for(const [k,w] of Object.entries(W)){const ps=w.ports.map(p=>({...p,k:'wudu'})),art=on=>`${tile}${stream(w.path,on,w.w||12)}${w.art(on)}`;
 S['i_w_'+k]={label:w.lab,art:art(0),ports:ps,power:[{k:'wudu',to:'i_w_'+k+'On'}]};S['i_w_'+k+'On']={label:w.lab,art:art(1),ports:ps}}
S.i_w_jug={label:T3('إبريق ماء للوضوء','A ewer of water for wudu','Een kan water voor de woedoe'),src:['wudu'],ports:[{e:'r',at:150,k:'wudu'}],
 art:`${tile}${stream('M196,150C240,150 260,150 300,150',1)}<path d="M80,250C60,200 70,130 110,120H150C190,130 200,200 180,250Z" fill="#b8892f" stroke="#7a5a1c" stroke-width="3"/><path d="M110,120V96H150V120" fill="#9a7020"/><path d="M174,170C190,160 196,150 200,146" stroke="#b8892f" stroke-width="12" stroke-linecap="round" fill="none"/>
 <path d="M84,160C60,150 56,200 82,210" stroke="#7a5a1c" stroke-width="7" fill="none"/>${[0,1,2].map(i=>`<polygon points="${star8(130,170+i*26,7)}" fill="#fff1c4" opacity=".55"/>`).join('')}`};
const matArt=on=>`<rect width="300" height="300" fill="${on?'#f2d79a':'#2a1a12'}"/>${on?glow(150,140,170,.8):''}<path d="${arch(90,130,120,280)}" fill="#7a2a2a" stroke="#e2ac46" stroke-width="4"/><path d="${arch(102,138,96,268)}" fill="none" stroke="#e2ac46" stroke-width="2"/>
 ${[0,1,2].map(i=>`<polygon points="${star8(150,150+i*40,10)}" fill="#e2ac46" opacity=".8"/>`).join('')}${stream('M300,120C260,120 240,110 230,110',on,8)}${on?person(150,262,1.15,'#f4f1ea',{cap:'#f4f1ea',mood:'glad'}):''}`;
S.i_w_mat={label:T3('سجادة الصلاة','The prayer mat','Het gebedskleed'),art:matArt(0),ports:[{e:'l',at:120,k:'wudu'}],sink:1,power:[{k:'wudu',to:'i_w_matOn'}]};
S.i_w_matOn={label:T3('توضّأ وقام إلى الصلاة','Wudu done, standing for prayer','De woedoe is klaar, klaar voor het gebed'),art:matArt(1),ports:[{e:'l',at:120,k:'wudu'}],sink:1};
/* the mat is the last link: water reaches it from the feet, which sit to its right */
S.i_w_mat.ports=[{e:'r',at:120,k:'wudu'}];S.i_w_matOn.ports=[{e:'r',at:120,k:'wudu'}];

/* =====================================================================
   7 · Zakat al-fitr: one saʿ, given before the ʿEid prayer (Bukhari 1503)
   ===================================================================== */
NurPZ.kinds({eidT:'#9fe3c8'});
const T=[{lab:T3('آخر أيام رمضان','The last days of Ramadan','De laatste dagen van ramadan'),sky:'url(#pzday)',moon:0,t:'رَمَضَان'},
 {lab:T3('رُئي هلال شوال: غدًا العيد','The new moon of Shawwal is seen: tomorrow is ʿEid','De nieuwe maan van sjawwal is gezien: morgen is het ʿied'),sky:'url(#pzdusk)',moon:1,t:'لَيْلَةُ العِيد',src:1},
 {lab:T3('صباح العيد، قبل خروج الناس إلى الصلاة','ʿEid morning, before the people go out to the prayer','De ochtend van het ʿied, voordat de mensen naar het gebed gaan'),sky:'url(#pzdawn)',moon:0,t:'صَبَاحُ العِيد',src:1},
 {lab:T3('الناس في صلاة العيد','The people at the ʿEid prayer','De mensen bij het ʿied-gebed'),sky:'url(#pzday)',moon:0,t:'صَلَاةُ العِيد',pray:1}];
const timeArt=(s)=>`<rect width="300" height="300" fill="${s.sky}"/>${s.moon?stars(24,150,3)+`<path transform="rotate(-20 210 70)" fill="#f7d27c" d="M210,48A22,22 0 0 0 210,92A28,28 0 0 1 210,48Z"/>`:''}
 <path d="M0,220H300V300H0Z" fill="#c9b07a"/><rect x="40" y="150" width="150" height="80" fill="#efe2c2"/><path d="M80,150C80,110 150,110 150,150Z" fill="#147a72"/><rect x="196" y="100" width="22" height="130" fill="#efe2c2"/><path d="M196,100L207,84L218,100Z" fill="#147a72"/>
 ${s.pray?[60,90,120,150,180,210,240].map(x=>person(x,262,.6,'#f4f1ea')).join(''):''}${label(s.t,44,22)}${s.src?`<path d="M240,150H300" stroke="#9fe3c8" stroke-width="3" stroke-dasharray="4 6"/>`:''}`;
T.forEach((s,i)=>{S['i_t'+i]={label:s.lab,art:timeArt(s),tap:[{x:150,y:150,r:140,set:'i_t'+((i+1)%T.length)}],...(s.src?{src:['eidT'],ports:[{e:'r',at:150,k:'eidT'}]}:{})}});
const sack=(x,c,lab)=>`<path d="M${x-40},270C${x-50},200 ${x-40},150 ${x-20},130H${x+20}C${x+40},150 ${x+50},200 ${x+40},270Z" fill="${c}" stroke="#5a3a20" stroke-width="2"/><path d="M${x-20},130l-6,-12h52l-6,12" fill="#a88a5a"/>${AR(x,226,20,lab,'#3a2410','text-anchor="middle"')}`;
S.i_store={label:T3('مخزن فيه كيس تمر وكيس شعير','A store with a sack of dates and a sack of barley','Een voorraadkamer met een zak dadels en een zak gerst'),
 art:`<rect width="300" height="300" fill="#3b2418"/><rect y="270" width="300" height="30" fill="#2a160c"/>${sack(90,'#c9a467','تَمْر')}${sack(210,'#e3d1a8','شَعِير')}${[0,1,2,3,4,5].map(i=>date(70+(i%3)*20,128-Math.floor(i/3)*10)).join('')}${[0,1,2,3,4,5,6].map(i=>`<ellipse cx="${190+(i%4)*12}" cy="${126-Math.floor(i/4)*8}" rx="4" ry="7" fill="#e8c25a"/>`).join('')}`,
 peels:[{x:40,y:100,w:100,h:170,make:'i_dates',keep:1},{x:160,y:100,w:100,h:170,make:'i_barley',keep:1}]};
const heap=(k,cx,cy,n,sp=16)=>{let o='';for(let i=0;i<n;i++){const x=cx+((i%5)-2)*sp,y=cy-Math.floor(i/5)*12;o+=k==='d'?date(x,y,1.3):`<ellipse cx="${x}" cy="${y}" rx="5" ry="9" fill="#e8c25a" stroke="#a07a2a"/>`}return o};
S.i_dates={label:T3('حفنات من التمر','Handfuls of dates','Handenvol dadels'),art:`<rect width="300" height="300" fill="#3b2418"/>${heap('d',150,200,15,26)}`};
S.i_barley={label:T3('حفنات من الشعير','Handfuls of barley','Handenvol gerst'),art:`<rect width="300" height="300" fill="#3b2418"/>${heap('b',150,200,15,26)}`};
const measure=(w,h,word,fill)=>{const x=150-w/2,y=230-h;return `<rect width="300" height="300" fill="#e7d5ad"/><rect y="230" width="300" height="70" fill="#b39660"/>
 <path d="M${x},${y}H${x+w}L${x+w-12},230H${x+12}Z" fill="#8a5a30" stroke="#5a3420" stroke-width="3"/><ellipse cx="150" cy="${y}" rx="${w/2}" ry="12" fill="#5a3420"/>${fill?`<ellipse cx="150" cy="${y}" rx="${w/2-4}" ry="10" fill="${fill==='d'?'#8a3a1a':'#e8c25a'}"/>${heap(fill,150,y-4,Math.round(w/14),w/9)}`:''}
 ${AR(150,y+h/2+12,Math.min(34,h/2),word,'#f6e7b8','text-anchor="middle"')}`};
S.i_sa={label:T3('صاع: مكيال كبير','A saʿ: a large measure','Een saʿ: een grote maat'),art:measure(170,110,'صَاع',0),accept:{i_dates:'i_saD',i_barley:'i_saB'}};
S.i_saD={label:T3('صاع من تمر','A saʿ of dates','Een saʿ dadels'),art:measure(170,110,'صَاع','d')};
S.i_saB={label:T3('صاع من شعير','A saʿ of barley','Een saʿ gerst'),art:measure(170,110,'صَاع','b')};
S.i_mudd={label:T3('مُدّ: ربع صاع','A mudd: a quarter of a saʿ','Een mudd: een kwart saʿ'),art:measure(80,56,'مُدّ',0),accept:{i_dates:'i_muddD',i_barley:'i_muddB'}};
S.i_muddD={label:T3('مُدّ من تمر','A mudd of dates','Een mudd dadels'),art:measure(80,56,'مُدّ','d')};
S.i_muddB={label:T3('مُدّ من شعير','A mudd of barley','Een mudd gerst'),art:measure(80,56,'مُدّ','b')};
const famArt=k=>`<rect width="300" height="300" fill="${k==='fed'?'#f2d79a':'url(#pzwall)'}"/>${k==='fed'?glow(150,150,160,.6):''}<rect y="240" width="300" height="60" fill="#cdb98f"/><rect x="180" y="110" width="80" height="130" fill="#6f4228"/><path d="${arch(180,130,80,240)}" fill="${k==='open'?'#2a160c':'#5a3420'}"/>
 ${person(90,240,1.1,'#7a2a4a',{cap:'#7a2a4a',mood:k==='fed'?'glad':'sad'})}${person(140,240,.65,'#1d3f86',{mood:k==='fed'?'glad':'sad'})}
 ${k==='fed'?`<ellipse cx="116" cy="236" rx="40" ry="8" fill="#b8892f"/>${heap('d',116,230,8,10)}`:''}${k==='open'?`<path d="M0,150H40" stroke="#9fe3c8" stroke-width="3" stroke-dasharray="4 6"/>`:''}`;
S.i_fam={label:T3('عائلة فقيرة','A poor family','Een arm gezin'),art:famArt(''),ports:[{e:'l',at:150,k:'eidT'}],sink:1,power:[{k:'eidT',to:'i_famOpen'}]};
S.i_famOpen={label:T3('عائلة فقيرة، وقد حان وقت زكاة الفطر','A poor family, and the time of zakat al-fitr has come','Een arm gezin, en de tijd van de zakat al-fitr is gekomen'),art:famArt('open'),ports:[{e:'l',at:150,k:'eidT'}],sink:1,accept:{i_saD:'i_famFed',i_saB:'i_famFed'}};
S.i_famFed={label:T3('للعائلة طعام يوم العيد','The family has food on the day of ʿEid','Het gezin heeft eten op de dag van het ʿied'),art:famArt('fed')};

/* =====================================================================
   8 · Say bismillah, eat with your right hand, eat from what is near you (Bukhari 5376)
   ===================================================================== */
NurPZ.kinds({bism:'#9fe3c8',sai:'#ffd98a',call:'#7fe0c9',walk:'#e9c98a',spread:'#cfe8a0'});
const rug=`<rect width="300" height="300" fill="#7a2a2a"/>${[0,1,2,3,4].map(i=>`<rect x="${10+i*60}" y="10" width="40" height="280" fill="#8a3a2a" opacity=".5"/>`).join('')}<rect x="10" y="10" width="280" height="280" fill="none" stroke="#e2ac46" stroke-width="3"/>`;
const boyArt=said=>`${rug}${person(130,262,1.9,'#147a72',{mood:said?'glad':''})}${said?`<rect x="150" y="40" width="140" height="56" rx="16" fill="#fff6dc"/><path d="M170,96l-14,24l30,-24Z" fill="#fff6dc"/>${AR(220,80,30,'بِسْمِ اللَّهِ','#2a1d14','text-anchor="middle"')}`:''}${stream('M200,150H300',said,6).replace(/#2f7fa8|url\(#pzwater\)/g,'#9fe3c8')}`;
S.i_e_boy={label:T3('غلام جلس إلى الطعام','A boy sits down to eat','Een jongen gaat zitten om te eten'),art:boyArt(0),tap:[{x:130,y:160,r:90,set:'i_e_boyB'}]};
S.i_e_boyB={label:T3('الغلام يقول: بسم الله','The boy says: bismillah','De jongen zegt: bismillah'),art:boyArt(1),src:['bism'],ports:[{e:'r',at:150,k:'bism'}]};
const handArt=(right,on)=>`<rect width="300" height="300" fill="#e7d5ad"/>${AR(150,60,30,right?'اليُمْنَى':'اليُسْرَى','#5a3a10','text-anchor="middle"')}
 <g transform="translate(150 170) scale(${right?1:-1} 1)"><path d="M-110,30C-60,20 -10,10 20,4" stroke="#c98f62" stroke-width="34" stroke-linecap="round" fill="none"/><path d="M20,-10C40,-14 64,-8 70,4C60,16 40,20 20,18Z" fill="#c98f62" stroke="#9a6440" stroke-width="2"/>${[0,1,2].map(i=>`<path d="M56,${-4+i*8}h22" stroke="#c98f62" stroke-width="7" stroke-linecap="round"/>`).join('')}</g>
 ${on?`<path d="M0,150H300" stroke="#9fe3c8" stroke-width="3" stroke-dasharray="4 8"/>`:''}`;
S.i_e_handR={label:T3('اليد اليمنى','The right hand','De rechterhand'),art:(c,x)=>handArt(1,x.on),ports:[{e:'l',at:150,k:'bism'},{e:'r',at:150,k:'bism'}]};
S.i_e_handL={label:T3('اليد اليسرى','The left hand','De linkerhand'),art:(c,x)=>handArt(0,x.on),ports:[{e:'l',at:220,k:'bism'},{e:'r',at:80,k:'bism'}]};
const dishArt=k=>`${rug}<ellipse cx="150" cy="170" rx="130" ry="80" fill="#b8892f" stroke="#7a5a1c" stroke-width="4"/><ellipse cx="150" cy="166" rx="108" ry="62" fill="#e8c88a"/>
 ${[...Array(22)].map((_,i)=>{const a=i*2.4,r=20+(i*13)%70;return `<circle cx="${f1(150+Math.cos(a)*r*1.3)}" cy="${f1(166+Math.sin(a)*r*.7)}" r="8" fill="${i%3?'#c9a040':'#8a5a2a'}"/>`}).join('')}
 ${k==='eat'?`<rect x="40" y="150" width="56" height="40" rx="10" fill="#7a2a2a" opacity=".6"/><circle cx="68" cy="170" r="40" fill="url(#pzglowS)" opacity=".8"/>`:''}${person(150,96,.9,'#1d3f86',{arms:false})}${person(250,110,.8,'#7a2a4a',{arms:false})}`;
S.i_e_dish={label:T3('قصعة يأكل منها الجميع','A shared dish everyone eats from','Een gedeelde schaal waar iedereen uit eet'),art:dishArt(''),ports:[{e:'l',at:150,k:'bism'}],sink:1,power:[{k:'bism',to:'i_e_dishOn'}]};
S.i_e_dishOn={label:T3('يأكل باليمين مما يليه','Eating with the right hand, from the side nearest','Eten met de rechterhand, van de kant die het dichtst bij is'),art:dishArt('eat'),ports:[{e:'l',at:150,k:'bism'}],sink:1};

/* =====================================================================
   9 · Seven runs between Ṣafā and Marwa, then Zamzam (Bukhari 3364; Qur'an 2:158)
   Ismāʿīl was a baby here and later a prophet, so he is not drawn: the water-skin stands for him.
   ===================================================================== */
const hillArt=(name,side)=>`<rect width="300" height="300" fill="url(#pzday)"/><path d="M${side?'300':'0'},300V120C${side?'220,90 140,140':'80,90 160,140'} ${side?'60':'240'},300Z" fill="#8a7a6a"/><path d="M${side?'300':'0'},300V170C${side?'230,150 170,190':'70,150 130,190'} ${side?'110':'190'},300Z" fill="#6a5a4a"/>${AR(side?210:90,70,36,name,'#0b1430','text-anchor="middle"')}`;
S.i_safa={label:T3('جبل الصفا','The hill of aṣ-Ṣafā','De heuvel aṣ-Ṣafā'),art:hillArt('الصَّفَا',1),src:['safa'],ports:[{e:'r',at:200,k:'safa',hide:1}]};
S.i_marwa={label:T3('جبل المروة','The hill of al-Marwa','De heuvel al-Marwa'),art:hillArt('المَرْوَة',0),src:['marwa'],ports:[{e:'l',at:200,k:'marwa',hide:1}]};
NurPZ.kinds({safa:'#e9c98a',marwa:'#e9c98a'});
const runner=(x,dir)=>`<g transform="translate(${x} 250) scale(${dir} 1)"><path d="M-22,0L-14,-46C-12,-58 12,-58 14,-46L26,0Z" fill="#3a2a4a"/><circle cx="0" cy="-64" r="12" fill="#3a2a4a"/><path d="M14,-40l22,10M-10,-6l-16,8" stroke="#3a2a4a" stroke-width="7" stroke-linecap="round"/></g>`;
const valleyArt=n=>`<rect width="300" height="300" fill="url(#pzday)"/><rect y="230" width="300" height="70" fill="url(#pzsand)"/>${trail('M0,262H300',n>0,'#e9c98a')}
 ${n>0&&n<8?runner(n%2?250:50,n%2?1:-1):''}<g>${[...Array(7)].map((_,i)=>`<circle cx="${60+i*30}" cy="40" r="10" fill="${i<n?'#e2ac46':'#0b143044'}" stroke="#0b1430" stroke-width="1.5"/>`).join('')}</g>
 ${n>=7?`<path d="M150,262V300" stroke="#ffd98a" stroke-width="5"/>`:''}${AR(150,110,22,n>=7?'سَبْعَ مَرَّاتٍ':'الوَادِي','#0b1430','text-anchor="middle"')}`;
S.i_v={label:T3('الوادي بين الجبلين','The valley between the two hills','Het dal tussen de twee heuvels'),art:valleyArt(0),ports:[{e:'l',at:200,k:'safa',hide:1},{e:'r',at:200,k:'marwa',hide:1}],power:[{all:[{k:'safa',e:'l'},{k:'marwa',e:'r'}],to:'i_vR'}]};
S.i_vR={label:T3('هاجر على الصفا تنظر في الوادي: هل ترى أحدًا؟','Hājar on aṣ-Ṣafā looks into the valley: is anyone there?','Hājar staat op aṣ-Ṣafā en kijkt in het dal: is daar iemand?'),art:valleyArt(0)+runner(40,1),ports:S.i_v.ports,tap:[{x:150,y:180,r:140,set:'i_s1'}]};
for(let n=1;n<=7;n++)S['i_s'+n]={label:T3(`السعي ${n} من 7`,`Run ${n} of 7`,`Loop ${n} van 7`),art:valleyArt(n),ports:n===7?[{e:'b',at:150,k:'sai'}]:[],...(n<7?{tap:[{x:150,y:180,r:140,set:'i_s'+(n+1)}]}:{src:['sai']})};
const skinArt=k=>`<rect width="300" height="300" fill="url(#pzday)"/><rect y="220" width="300" height="80" fill="url(#pzsand)"/><path d="M220,220V90" stroke="#6a4a2a" stroke-width="14"/><circle cx="220" cy="80" r="56" fill="#4f7a3a"/><circle cx="180" cy="100" r="34" fill="#5f8a4a"/>
 <path d="M70,220C60,180 80,160 110,160C140,160 150,190 140,220Z" fill="${k==='full'?'#8a5a30':'#a07a50'}" stroke="#5a3420" stroke-width="3"${k==='full'?'':' opacity=".75"'}/><path d="M100,160v-14h20v14" fill="#6a4a2a"/>
 ${k==='full'?`${stream('M150,0V60C150,120 190,200 190,236',1,10)}<ellipse cx="190" cy="244" rx="54" ry="14" fill="url(#pzwater)"/><circle cx="190" cy="230" r="90" fill="url(#pzglowS)" opacity=".5"/>${AR(190,284,26,'زَمْزَم','#0b1430','text-anchor="middle"')}`:`${AR(110,200,18,'فارغة','#3a2410','text-anchor="middle"')}`}`;
S.i_z={label:T3('قربة الماء فارغة تحت شجرة','The water-skin under a tree is empty','De waterzak onder een boom is leeg'),art:skinArt(''),ports:[{e:'t',at:150,k:'sai'}],sink:1,power:[{k:'sai',to:'i_zF'}]};
S.i_zF={label:T3('نبع ماء زمزم','The spring of Zamzam','De bron van Zamzam'),art:skinArt('full'),ports:[{e:'t',at:150,k:'sai'}],sink:1};

/* =====================================================================
   10 · Jumuʿa: leave trade, hasten to prayer, then spread through the land (Qur'an 62:9–10)
   ===================================================================== */
const minArtJ=on=>`<rect width="300" height="300" fill="url(#pzday)"/><rect x="128" y="60" width="44" height="220" fill="#efe2c2" stroke="#b39660" stroke-width="2"/><rect x="118" y="110" width="64" height="12" fill="#b39660"/><path d="M128,60L150,24L172,60Z" fill="#147a72"/><rect x="142" y="70" width="16" height="26" rx="8" fill="${on?'#2a1d14':'#5a3420'}"/>
 ${on?`${[0,1,2].map(i=>`<path d="M${186+i*18},${82-i*6}a${30+i*18},${30+i*18} 0 0 1 0,${30+i*24}" stroke="#7fe0c9" stroke-width="3" fill="none"/>`).join('')}<path d="M150,280V300" stroke="#7fe0c9" stroke-width="4"/>`:''}${AR(150,170,22,'الجُمُعَة','#0b1430','text-anchor="middle"')}`;
S.i_f_min={label:T3('مئذنة يوم الجمعة','A minaret on Friday','Een minaret op vrijdag'),art:minArtJ(0),tap:[{x:150,y:120,r:110,set:'i_f_minC'}]};
S.i_f_minC={label:T3('نودي للصلاة من يوم الجمعة','The call to prayer is made on Friday','De oproep tot het vrijdaggebed klinkt'),art:minArtJ(1),src:['call'],ports:[{e:'b',at:150,k:'call'}]};
const shopArt=closed=>`<rect width="300" height="300" fill="url(#pzwall)"/><rect y="250" width="300" height="50" fill="#cdb98f"/><rect x="30" y="80" width="200" height="170" fill="#6f4228"/><path d="M20,80L40,50H220L240,80Z" fill="#b8542e"/>
 ${closed?`${[0,1,2,3,4,5,6].map(i=>`<rect x="40" y="${92+i*22}" width="180" height="18" fill="#8a5a30"/>`).join('')}${person(262,250,.9,'#147a72',{mood:'glad'})}${trail('M262,214V200H300',1,'#e9c98a')}`
 :`<rect x="40" y="170" width="180" height="40" fill="#a0703a"/>${[60,100,140,180].map(x=>`<circle cx="${x}" cy="164" r="12" fill="${['#e8c25a','#a0402a','#f08a4a','#7a8a3a'][x%4]}"/>`).join('')}${person(130,250,1.1,'#147a72')}${person(250,250,.9,'#7a2a4a')}`}`;
S.i_f_shop={label:T3('دكّان يبيع فيه التاجر','A shop where the trader is selling','Een winkel waar de handelaar verkoopt'),art:shopArt(0),ports:[{e:'t',at:150,k:'call'}],power:[{k:'call',to:'i_f_shopC'}]};
S.i_f_shopC={label:T3('ترك البيع وسعى إلى ذكر الله','He left trade and hurried to the remembrance of Allah','Hij liet de handel en haastte zich naar het gedenken van Allah'),art:shopArt(1),ports:[{e:'t',at:150,k:'call'},{e:'r',at:200,k:'walk'}],src:['walk']};
S.i_f_road={label:T3('طريق إلى المسجد','A road to the mosque','Een weg naar de moskee'),art:(c,x)=>`<rect width="300" height="300" fill="url(#pzday)"/><rect y="170" width="300" height="130" fill="url(#pzsand)"/>${trail('M0,200C100,200 200,200 300,200',x.on,'#e9c98a')}${x.on?[70,150,230].map((p,i)=>person(p,196,.55,['#147a72','#1d3f86','#7a2a4a'][i],{mood:'glad'})).join(''):''}`,ports:[{e:'l',at:200,k:'walk'},{e:'r',at:200,k:'walk'}]};
const mosqueArt=k=>`<rect width="300" height="300" fill="${k==='done'?'#f2d79a':'url(#pzday)'}"/>${k==='done'?glow(150,150,160,.5):''}<rect y="240" width="300" height="60" fill="#c9b07a"/><rect x="50" y="130" width="200" height="110" fill="#efe2c2"/><path d="M90,130C90,70 210,70 210,130Z" fill="#147a72"/><rect x="230" y="70" width="20" height="170" fill="#efe2c2"/>
 <path d="${arch(130,180,40,240)}" fill="#5a3420"/>${k==='pray'?[70,100,200,230].map(x=>person(x,236,.5,'#f4f1ea')).join('')+AR(150,40,22,'الصَّلَاة','#0b1430','text-anchor="middle"'):''}${k==='done'?AR(150,40,22,'قُضِيَتِ الصَّلَاةُ','#0b1430','text-anchor="middle"')+`<path d="M150,0V30" stroke="#cfe8a0" stroke-width="4" stroke-dasharray="4 6"/>`:''}`;
S.i_f_mosque={label:T3('المسجد الجامع','The Friday mosque','De vrijdagmoskee'),art:mosqueArt(''),ports:[{e:'l',at:200,k:'walk'}],sink:1,power:[{k:'walk',to:'i_f_mosqueP'}]};
S.i_f_mosqueP={label:T3('الناس في صلاة الجمعة','The people at the Friday prayer','De mensen bij het vrijdaggebed'),art:mosqueArt('pray'),ports:[{e:'l',at:200,k:'walk'}],sink:1,tap:[{x:150,y:160,r:130,set:'i_f_mosqueD'}]};
S.i_f_mosqueD={label:T3('قُضيت الصلاة','The prayer is over','Het gebed is voorbij'),art:mosqueArt('done'),src:['spread'],ports:[{e:'t',at:150,k:'spread'}]};
const fieldArt=on=>`<rect width="300" height="300" fill="url(#pzday)"/><rect y="150" width="300" height="150" fill="${on?'url(#pzgreen)':'#c9b07a'}"/>${[...Array(9)].map((_,i)=>`<path d="M${20+i*32},290c0,-30 4,-50 10,-60" stroke="${on?'#a8d070':'#9a8a5a'}" stroke-width="4" fill="none"/>`).join('')}
 ${on?[60,150,240].map((x,i)=>person(x,250,.8,['#147a72','#1d3f86','#7a2a4a'][i],{mood:'glad'})).join('')+trail('M150,300V250',1,'#cfe8a0'):''}`;
S.i_f_field={label:T3('أرض وسوق','The land and the market','Het land en de markt'),art:fieldArt(0),ports:[{e:'b',at:150,k:'spread'}],sink:1,power:[{k:'spread',to:'i_f_fieldOn'}]};
S.i_f_fieldOn={label:T3('انتشروا في الأرض يبتغون من فضل الله','They spread through the land, seeking the bounty of Allah','Ze verspreiden zich over het land en zoeken de gunst van Allah'),art:fieldArt(1),ports:[{e:'b',at:150,k:'spread'}],sink:1};

/* =====================================================================
   11 · Ṭawāf: seven rounds with the Kaaba on your left, then two rakʿas behind the Maqām (22:29; Bukhari 395)
   Seen from above. Only the pilgrim who starts at the Black Stone corner, walking with the Kaaba on the left, starts the round.
   ===================================================================== */
NurPZ.kinds({tawaf:'#fff1c4',tawafX:'#9a8a7a',rakah:'#9fe3c8'});
const marble=`<rect width="300" height="300" fill="#e9e4d6"/>${[...Array(6)].map((_,i)=>`<path d="M0,${i*60}H300M${i*60},0V300" stroke="#d6cfbd" stroke-width="2"/>`).join('')}`;
const kaabaTop=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-40" y="-40" width="80" height="80" fill="#14110f"/><rect x="-40" y="-40" width="80" height="80" fill="none" stroke="#c9a040" stroke-width="5" stroke-dasharray="14 6"/><circle cx="-40" cy="40" r="8" fill="#5a4a3a" stroke="#c9c2b0" stroke-width="3"/></g>`;
const startArt=ok=>`${marble}<path d="M300,40A150,150 0 0 0 300,260" stroke="${ok?'#e2ac46':'#a89a8a'}" stroke-width="5" fill="none" stroke-dasharray="10 8"/>
 <path d="${ok?'M228,140l14,26l14,-26Z':'M228,160l14,-26l14,26Z'}" fill="${ok?'#e2ac46':'#a89a8a'}" stroke="#5a4a3a" stroke-width="2"/>${kaabaTop(300,150,1.1)}
 ${person(130,210,1.3,'#f4f1ea',{mood:ok?'glad':''})}${AR(120,56,22,ok?'الكعبة عن يسارك':'الكعبة عن يمينك',ok?'#147a72':'#8a4a3a','text-anchor="middle"')}${AR(120,262,18,'مِنَ الحَجَر الأَسْوَد','#5a4a3a','text-anchor="middle"')}`;
S.i_t_start={label:T3('حاجّ عند ركن الحجر الأسود، والكعبة عن يساره','A pilgrim at the Black Stone corner, the Kaaba on his left','Een pelgrim bij de hoek van de Zwarte Steen, de Kaaba aan zijn linkerkant'),art:startArt(1),src:['tawaf'],ports:[{e:'r',at:150,k:'tawaf'}]};
S.i_t_wrong={label:T3('حاجّ يمشي والكعبة عن يمينه','A pilgrim walking with the Kaaba on his right','Een pelgrim die loopt met de Kaaba aan zijn rechterkant'),art:startArt(0),src:['tawafX'],ports:[{e:'r',at:150,k:'tawafX'}]};
const kaabaArt=(n,on)=>`${marble}${n>=7?glow(150,150,170,.6):''}<circle cx="150" cy="150" r="118" fill="none" stroke="${on||n?'#e2ac46':'#cfc6b0'}" stroke-width="${on||n?4:2}" stroke-dasharray="${on||n?'12 8':'3 8'}"/>
 ${kaabaTop(150,150,1.4)}
 ${[...Array(7)].map((_,i)=>`<circle cx="${60+i*30}" cy="28" r="9" fill="${i<n?'#e2ac46':'#0b143022'}" stroke="#5a4a3a" stroke-width="1.5"/>`).join('')}
 ${n>0&&n<7?person(f1(150+112*Math.cos(Math.PI/2+n*Math.PI*2/7)),f1(170-112*Math.sin(Math.PI/2+n*Math.PI*2/7)),.55,'#f4f1ea'):''}
 ${n>=7?AR(150,284,22,'سَبْعَة أَشْوَاط','#0b1430','text-anchor="middle"')+`<path d="M150,270V300" stroke="#9fe3c8" stroke-width="5"/>`:AR(150,284,20,'البَيْت العَتِيق','#5a4a3a','text-anchor="middle"')}`;
S.i_t_k={label:T3('الكعبة: البيت العتيق','The Kaaba: the Ancient House','De Kaaba: het Oude Huis'),art:kaabaArt(0,0),ports:[{e:'l',at:150,k:'tawaf'},{e:'l',at:150,k:'tawafX'}],power:[{k:'tawaf',e:'l',to:'i_t_kOn'}]};
S.i_t_kOn={label:T3('بدأ الطواف من الحجر الأسود','The ṭawāf starts at the Black Stone','De ṭawāf begint bij de Zwarte Steen'),art:kaabaArt(0,1),ports:S.i_t_k.ports,tap:[{x:150,y:150,r:130,set:'i_t_k1'}]};
for(let n=1;n<=7;n++)S['i_t_k'+n]={label:T3(`الشوط ${n} من 7`,`Round ${n} of 7`,`Ronde ${n} van 7`),art:kaabaArt(n,1),ports:n<7?[{e:'l',at:150,k:'tawaf'}]:[{e:'b',at:150,k:'rakah'}],...(n<7?{tap:[{x:150,y:150,r:130,set:'i_t_k'+(n+1)}]}:{src:['rakah']})};
const maqamArt=on=>`${marble}${on?glow(150,170,140,.6):''}<rect x="120" y="70" width="60" height="90" rx="8" fill="#c9a040" stroke="#7a5a1c" stroke-width="3"/><path d="M120,70C120,40 180,40 180,70" fill="#d9b860" stroke="#7a5a1c" stroke-width="3"/>${AR(150,200,22,'مَقَام إِبْرَاهِيم','#5a3a10','text-anchor="middle"')}
 ${on?[90,150,210].map(x=>person(x,280,.6,'#f4f1ea',{mood:'glad'})).join('')+AR(150,240,20,'رَكْعَتَانِ','#147a72','text-anchor="middle"'):''}`;
S.i_t_m={label:T3('مقام إبراهيم','The Station of Ibrāhīm','De Plaats van Ibrāhīm'),art:maqamArt(0),ports:[{e:'t',at:150,k:'rakah'}],sink:1,power:[{k:'rakah',to:'i_t_mOn'}]};
S.i_t_mOn={label:T3('ركعتان خلف المقام','Two rakʿas behind the Maqām','Twee rakʿa achter de Maqām'),art:maqamArt(1),ports:S.i_t_m.ports,sink:1};

/* =====================================================================
   12 · Fast when you see it, break the fast when you see it; if it is hidden, complete thirty (Bukhari 1909)
   ===================================================================== */
NurPZ.kinds({ghum:'#b8c0cc',sawm:'#ffd98a',hilal:'#fff1c4'});
const moonSky=(k)=>`<rect width="300" height="300" fill="url(#pzdusk)"/>${stars(18,160,3)}${hillsDark()}
 ${k==='cloud'?`${[[60,90],[150,70],[230,96],[110,120],[200,130]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="70" ry="30" fill="#6a7080" opacity=".95"/>`).join('')}`:''}
 ${k==='seen'?`${glow(210,90,70,.7)}<path d="M220,62a32,32 0 1 0 0,56a26,26 0 1 1 0,-56Z" fill="#fff1c4"/>`:''}
 ${AR(150,276,20,k==='cloud'?'لَيْلَة الثَّلَاثِين مِن شَعْبَان؟':k==='seen'?'رَأَوُا الهِلَال':'لَيْلَة الثَّلَاثِين مِن رَمَضَان؟','#fff1c4','text-anchor="middle"')}`;
const hillsDark=()=>`<path d="M0,240C70,214 130,226 190,230C240,234 270,222 300,226V300H0Z" fill="#2a2440"/>`;
S.i_m_cloud={label:T3('الغيم يحجب الهلال آخر شعبان','Clouds hide the new moon at the end of Shaʿbān','Wolken verbergen de nieuwe maan aan het eind van Shaʿbān'),art:moonSky('cloud'),src:['ghum'],ports:[{e:'r',at:150,k:'ghum'}]};
S.i_m_clear={label:T3('سماء صافية آخر رمضان','A clear sky at the end of Ramaḍān','Een heldere hemel aan het eind van Ramaḍān'),art:moonSky('clear'),tap:[{x:200,y:100,r:90,set:'i_m_seen'}]};
S.i_m_seen={label:T3('رأوا هلال شوّال','They saw the new moon of Shawwāl','Ze zagen de nieuwe maan van Shawwāl'),art:moonSky('seen'),src:['hilal'],ports:[{e:'r',at:150,k:'hilal'}]};
const calArt=(n,ready)=>`<rect width="300" height="300" fill="url(#pzpaper)"/>${AR(150,46,26,'شَعْبَان','#5a3a10','text-anchor="middle"')}
 ${[...Array(30)].map((_,i)=>{const c=5-i%6,r=Math.floor(i/6),x=30+c*42,y=66+r*40,on=i<n;return `<rect x="${x}" y="${y}" width="36" height="34" rx="5" fill="${on?(i===29?'#e2ac46':'#efe2c2'):'none'}" stroke="${i===29?'#b8542e':'#b39660'}" stroke-width="${i===29?3:1.5}"${on?'':' stroke-dasharray="4 4"'}/><text x="${x+18}" y="${y+23}" text-anchor="middle" font-size="15" font-family="sans-serif" fill="#5a3a10">${i+1}</text>`}).join('')}
 ${ready&&n<30?`<circle cx="51" cy="243" r="28" fill="url(#pzglowS)"/>`:''}${n>=30?`<path d="M300,150H270" stroke="#ffd98a" stroke-width="5"/>`:''}`;
S.i_m_cal={label:T3('شعبان: مضى تسعة وعشرون يومًا','Shaʿbān: twenty-nine days have passed','Shaʿbān: negenentwintig dagen zijn voorbij'),art:calArt(29,0),ports:[{e:'l',at:150,k:'ghum'}],power:[{k:'ghum',e:'l',to:'i_m_calG'}]};
S.i_m_calG={label:T3('غُمّ الهلال: أكمل العدّة','The moon is hidden: complete the count','De maan is verborgen: maak de telling vol'),art:calArt(29,1),ports:S.i_m_cal.ports,tap:[{x:51,y:243,r:40,set:'i_m_cal30'}]};
S.i_m_cal30={label:T3('أكملوا شعبان ثلاثين يومًا','They completed Shaʿbān as thirty days','Ze maakten Shaʿbān vol tot dertig dagen'),art:calArt(30,0),src:['sawm'],ports:[{e:'r',at:150,k:'sawm'}]};
const fastArt=on=>`<rect width="300" height="300" fill="${on?'url(#pznight)':'url(#pzwall)'}"/>${on?stars(14,120,2)+glow(150,170,140,.5):''}<path d="M150,40V70" stroke="#8a6a2a" stroke-width="3"/><path d="M120,70h60l-8,20h-44Z" fill="#c9a040"/><rect x="124" y="90" width="52" height="70" rx="6" fill="${on?'#ffd98a':'#6a5a4a'}" stroke="#8a6a2a" stroke-width="3"/><path d="M124,160h52l-10,16h-32Z" fill="#c9a040"/>
 ${on?AR(150,240,40,'رَمَضَان','#ffe3a0','text-anchor="middle"'):AR(150,240,22,'هَلْ بَدَأَ رَمَضَان؟','#5a3a10','text-anchor="middle"')}`;
S.i_m_fast={label:T3('فانوس رمضان','The Ramaḍān lantern','De Ramaḍān-lantaarn'),art:fastArt(0),ports:[{e:'l',at:150,k:'sawm'}],sink:1,power:[{k:'sawm',to:'i_m_fastOn'}]};
S.i_m_fastOn={label:T3('بدأ صيام رمضان','The fast of Ramaḍān has begun','Het vasten van Ramaḍān is begonnen'),art:fastArt(1),ports:S.i_m_fast.ports,sink:1};
const eidArt=on=>`<rect width="300" height="300" fill="${on?'url(#pzday)':'url(#pzwall)'}"/>${on?glow(150,120,150,.5):''}<rect y="240" width="300" height="60" fill="url(#pzsand)"/>
 ${on?[60,120,180,240].map((x,i)=>person(x,250,.8,['#147a72','#7a2a4a','#1d3f86','#b8542e'][i],{mood:'glad'})).join('')+AR(150,70,40,'عِيد مُبَارَك','#7a2a4a','text-anchor="middle"')+[40,100,200,260].map((x,i)=>`<circle cx="${x}" cy="${110+(i%2)*14}" r="7" fill="${['#e2ac46','#b8542e','#147a72','#7a2a4a'][i]}"/>`).join('')
 :person(150,250,1.1,'#147a72')+AR(150,80,22,'هَلْ جَاءَ العِيد؟','#5a3a10','text-anchor="middle"')}`;
S.i_m_eid={label:T3('هل جاء العيد؟','Has ʿĪd come?','Is het ʿĪd?'),art:eidArt(0),ports:[{e:'l',at:150,k:'hilal'}],sink:1,power:[{k:'hilal',to:'i_m_eidOn'}]};
S.i_m_eidOn={label:T3('أفطروا لرؤيته: عيد الفطر','They broke the fast when they saw it: ʿĪd al-Fiṭr','Ze stopten met vasten toen ze haar zagen: ʿĪd al-Fiṭr'),art:eidArt(1),ports:S.i_m_eid.ports,sink:1};

/* =====================================================================
   13 · Tayammum: no water, so clean earth, then the face, then the hands (5:6; Bukhari 338)
   ===================================================================== */
NurPZ.kinds({dry:'#d8c39a',tay:'#e9c98a'});
const ewerArt=empty=>`<rect width="300" height="300" fill="url(#pzday)"/><rect y="230" width="300" height="70" fill="url(#pzsand)"/><path d="M110,230C90,180 100,130 130,120H170C200,130 210,180 190,230Z" fill="#b8892f" stroke="#7a5a1c" stroke-width="3"/><path d="M190,150C230,140 240,110 250,96" stroke="#b8892f" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="126" y="100" width="48" height="20" rx="6" fill="#8a6a2a"/>
 ${empty?`<path d="M246,100q8,14 0,22" stroke="#7a5a1c" stroke-width="2" fill="none" stroke-dasharray="2 4"/>${AR(150,60,26,'لَا مَاء','#8a3a1a','text-anchor="middle"')}<path d="M250,150H300" stroke="#d8c39a" stroke-width="5"/>`:AR(150,60,22,'إِبْرِيق الوُضُوء','#5a3a10','text-anchor="middle"')}`;
S.i_y_ewer={label:T3('إبريق في سفر','A water jug on a journey','Een waterkan op reis'),art:ewerArt(0),tap:[{x:150,y:170,r:90,set:'i_y_ewerE'}]};
S.i_y_ewerE={label:T3('الإبريق فارغ: لم يجدوا ماء','The jug is empty: no water is found','De kan is leeg: er is geen water'),art:ewerArt(1),src:['dry'],ports:[{e:'r',at:150,k:'dry'}]};
const earthArt=k=>`<rect width="300" height="300" fill="url(#pzday)"/><rect y="140" width="300" height="160" fill="url(#pzsand)"/>${[...Array(30)].map((_,i)=>`<circle cx="${(i*73)%300}" cy="${150+(i*41)%140}" r="${1+(i%3)}" fill="#b39660"/>`).join('')}
 ${AR(150,70,24,'صَعِيد طَيِّب','#5a3a10','text-anchor="middle"')}
 ${k?`<g transform="translate(150 ${k==='hit'?200:180})">${[-1,1].map(s=>`<path d="M${s*12},0C${s*14},-30 ${s*44},-34 ${s*48},-8C${s*50},6 ${s*30},14 ${s*10},10Z" fill="#c98f62" stroke="#9a6440" stroke-width="2"/>`).join('')}</g>`:''}
 ${k==='ready'?`<circle cx="150" cy="190" r="50" fill="url(#pzglowS)"/>`:''}${k==='hit'?`${[...Array(10)].map((_,i)=>`<circle cx="${110+i*9}" cy="${190-(i%3)*8}" r="2" fill="#a07a50"/>`).join('')}<path d="M300,200H250" stroke="#e9c98a" stroke-width="5"/>`:''}`;
S.i_y_earth={label:T3('تراب نظيف','Clean earth','Schone aarde'),art:earthArt(''),ports:[{e:'l',at:150,k:'dry'}],power:[{k:'dry',e:'l',to:'i_y_earthR'}]};
S.i_y_earthR={label:T3('لا ماء: فتيمّموا صعيدًا طيّبًا','No water: so go to clean earth','Geen water: ga dan naar schone aarde'),art:earthArt('ready'),ports:S.i_y_earth.ports,tap:[{x:150,y:190,r:70,set:'i_y_earthH'}]};
S.i_y_earthH={label:T3('ضرب بكفّيه الأرض','He struck the earth with his palms','Hij sloeg met zijn handpalmen op de aarde'),art:earthArt('hit'),src:['tay'],ports:[{e:'r',at:200,k:'tay'}]};
const bodyArt=(k,on,inY,outY,outE)=>{const head=`<circle cx="150" cy="110" r="56" fill="#c98f62"/><path d="M94,104C94,40 206,40 206,104C190,80 110,80 94,104Z" fill="#f4f1ea"/><circle cx="130" cy="112" r="5" fill="#2a1d14"/><circle cx="170" cy="112" r="5" fill="#2a1d14"/><path d="M136,140c8,6 20,6 28,0" stroke="#2a1d14" stroke-width="3" fill="none"/>`;
 const arms=`<path d="M40,200C90,190 130,190 150,196" stroke="#c98f62" stroke-width="30" stroke-linecap="round" fill="none"/><path d="M260,200C210,190 170,190 150,196" stroke="#a87a52" stroke-width="30" stroke-linecap="round" fill="none"/>${[60,240].map(x=>`<ellipse cx="${x}" cy="196" rx="24" ry="18" fill="#c98f62" stroke="#9a6440" stroke-width="2"/>`).join('')}`;
 const art={face:head,hands:arms,head:`${head}<path d="M90,80C120,40 180,40 210,80" stroke="#2f7fa8" stroke-width="8" fill="none" stroke-dasharray="6 6"/>`,feet:`<path d="M60,200C80,170 120,170 130,200C134,226 70,226 60,200ZM170,200C180,170 220,170 240,200C230,226 166,226 170,200Z" fill="#c98f62" stroke="#9a6440" stroke-width="2"/><path d="M40,240H260" stroke="#2f7fa8" stroke-width="6" stroke-dasharray="6 6"/>`}[k];
 const nm={face:'الوَجْه',hands:'اليَدَان',head:'مَسْح الرَّأْس',feet:'الرِّجْلَان'}[k];
 return `<rect width="300" height="300" fill="${on?'#f2e2bc':'url(#pzpaper)'}"/>${art}${on?`<circle cx="150" cy="${k==='face'?110:196}" r="70" fill="#e9c98a" opacity=".35"/>`:''}${AR(150,284,22,nm,'#5a3a10','text-anchor="middle"')}
 ${inY?`<path d="M0,${inY}H24" stroke="${on?'#e9c98a':'#c9b48a'}" stroke-width="5"/>`:''}${outE==='r'?`<path d="M276,${outY}H300" stroke="${on?'#e9c98a':'#c9b48a'}" stroke-width="5"/>`:outE==='b'?`<path d="M150,276V300" stroke="${on?'#e9c98a':'#c9b48a'}" stroke-width="5"/>`:''}`};
S.i_y_face={label:T3('امسح وجهك','Wipe your face','Wrijf over je gezicht'),art:(c,x)=>bodyArt('face',x.on,200,120,'r'),ports:[{e:'l',at:200,k:'tay'},{e:'r',at:120,k:'tay'}]};
S.i_y_hands={label:T3('ثم امسح يديك','Then wipe your hands','Wrijf dan over je handen'),art:(c,x)=>bodyArt('hands',x.on,120,0,'b'),ports:[{e:'l',at:120,k:'tay'},{e:'b',at:150,k:'tay'}]};
S.i_y_head={label:T3('مسح الرأس (في الوضوء بالماء)','Wiping the head (in wudu, with water)','Over het hoofd wrijven (bij wudu, met water)'),art:bodyArt('head',0,0,0,''),ports:[{e:'l',at:150,k:'wudu'},{e:'r',at:150,k:'wudu'}]};
S.i_y_feet={label:T3('غسل الرجلين (في الوضوء بالماء)','Washing the feet (in wudu, with water)','De voeten wassen (bij wudu, met water)'),art:bodyArt('feet',0,0,0,''),ports:[{e:'l',at:150,k:'wudu'},{e:'r',at:150,k:'wudu'}]};
const tmatArt=on=>`<rect width="300" height="300" fill="${on?'#f2d79a':'url(#pzday)'}"/>${on?glow(150,160,150,.6):''}<rect y="200" width="300" height="100" fill="url(#pzsand)"/><path d="M70,280L90,120H210L230,280Z" fill="#147a72" stroke="#0b4a44" stroke-width="3"/><path d="${arch(115,160,70,200)}" fill="#0b4a44"/>
 ${on?person(150,262,1,'#f4f1ea',{mood:'glad'})+AR(150,60,24,'طَهُورٌ بِلَا مَاء','#5a3a10','text-anchor="middle"'):''}<path d="M150,0V24" stroke="${on?'#e9c98a':'#c9b48a'}" stroke-width="5"/>`;
S.i_y_mat={label:T3('سجادة في الصحراء','A prayer mat in the desert','Een gebedskleed in de woestijn'),art:tmatArt(0),ports:[{e:'t',at:150,k:'tay'}],sink:1,power:[{k:'tay',to:'i_y_matOn'}]};
S.i_y_matOn={label:T3('تيمّم وصلّى','He made tayammum and prayed','Hij deed tayammum en bad'),art:tmatArt(1),ports:S.i_y_mat.ports,sink:1};

/* =====================================================================
   14 · The prayer on a journey: the four become two, Fajr and Maghrib stay (Bukhari 3935; 4:101)
   ===================================================================== */
NurPZ.kinds({safar:'#e9c98a'});
const P5={f:{n:'الفَجْر',r:2,lab:T3('الفجر','Fajr','Fajr')},d:{n:'الظُّهْر',r:4,lab:T3('الظهر','Dhuhr','Dhuhr')},a:{n:'العَصْر',r:4,lab:T3('العصر','ʿAṣr','ʿAṣr')},m:{n:'المَغْرِب',r:3,lab:T3('المغرب','Maghrib','Maghrib')},i:{n:'العِشَاء',r:4,lab:T3('العشاء','ʿIshāʾ','ʿIshāʾ')}};
const P4=[{e:'l',at:150,k:'safar'},{e:'r',at:150,k:'safar'},{e:'t',at:150,k:'safar'},{e:'b',at:150,k:'safar'}];
const prayArt=(p,n,st)=>`<rect width="300" height="300" fill="${st==='bad'?'#e8cfc0':st==='ok'?'#f2e2bc':'url(#pzpaper)'}"/>${st==='ok'?glow(150,150,140,.5):''}${AR(150,64,34,P5[p].n,'#5a3a10','text-anchor="middle"')}
 ${[...Array(P5[p].r)].map((_,i)=>{const x=150+(i-(P5[p].r-1)/2)*56,cut=i>=n;return `<g opacity="${cut?.25:1}"><path d="M${x-20},210L${x-16},150H${x+16}L${x+20},210Z" fill="#147a72"/><path d="${arch(x-10,168,20,180)}" fill="#0b4a44"/>${cut?`<path d="M${x-22},150L${x+22},212" stroke="#b8542e" stroke-width="4"/>`:''}</g>`}).join('')}
 ${AR(150,262,22,n===2?'رَكْعَتَانِ':n===3?'ثَلَاث رَكَعَات':'أَرْبَع رَكَعَات',st==='bad'?'#8a3a1a':'#5a3a10','text-anchor="middle"')}${st==='bad'?AR(150,108,18,'لَا تُقْصَر','#8a3a1a','text-anchor="middle"'):''}`;
for(const p in P5){const r=P5[p].r,four=r===4;
 S['i_q_'+p]={label:P5[p].lab,art:prayArt(p,r,''),ports:P4,power:[{k:'safar',to:'i_q_'+p+'S'}]};
 S['i_q_'+p+'S']={label:T3(`${P5[p].lab.ar} في السفر`,`${P5[p].lab.en} on the journey`,`${P5[p].lab.nl} op reis`),art:prayArt(p,r,four?'':'ok'),ports:P4,...(four?{sink:1}:{}),tap:[{x:150,y:180,r:100,set:'i_q_'+p+(four?'2':'X')}]};
 if(four)S['i_q_'+p+'2']={label:T3(`${P5[p].lab.ar}: ركعتان في السفر`,`${P5[p].lab.en}: two rakʿas on the journey`,`${P5[p].lab.nl}: twee rakʿa op reis`),art:(c,x)=>prayArt(p,2,x.on?'ok':''),ports:P4,tap:[{x:150,y:180,r:100,set:'i_q_'+p+'S'}]};
 else S['i_q_'+p+'X']={label:T3(`${P5[p].lab.ar} لا تُقصر`,`${P5[p].lab.en} is not shortened`,`${P5[p].lab.nl} wordt niet ingekort`),art:prayArt(p,r-1,'bad'),ports:P4,sink:1,tap:[{x:150,y:180,r:100,set:'i_q_'+p+'S'}]}}
const roadArt=`<rect width="300" height="300" fill="url(#pzday)"/><rect y="160" width="300" height="140" fill="url(#pzsand)"/><path d="M40,300C80,240 200,220 300,200" stroke="#cdb98f" stroke-width="40" fill="none"/>${person(90,250,1.1,'#147a72',{mood:'glad'})}<path d="M108,210l30,-50" stroke="#6a4a2a" stroke-width="5"/>${AR(150,70,28,'مُسَافِر','#5a3a10','text-anchor="middle"')}<path d="M300,150H270M150,300V276" stroke="#e9c98a" stroke-width="5"/>`;
S.i_q_road={label:T3('مسافر على الطريق','A traveller on the road','Een reiziger onderweg'),art:roadArt,src:['safar'],ports:P4};

/* =====================================================================
   15 · Zakat on the harvest: a tenth for rain-watered land, half a tenth for land watered by drawing (Bukhari 1483; 6:141)
   ===================================================================== */
NurPZ.kinds({rain:'#9fd3ff',nadh:'#7fb8d8',zak:'#ffd98a'});
const cloudArt=`<rect width="300" height="300" fill="#9ab0c8"/>${[[90,90],[180,80],[140,120],[230,120]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="70" ry="34" fill="#e8eef4"/>`).join('')}${[...Array(14)].map((_,i)=>`<path d="M${60+i*14},${160+(i%3)*16}l-6,18" stroke="#2f7fa8" stroke-width="3"/>`).join('')}${AR(150,268,24,'مَا سَقَتِ السَّمَاء','#0b1430','text-anchor="middle"')}<path d="M276,150H300" stroke="#9fd3ff" stroke-width="5"/>`;
S.i_z_cloud={label:T3('مطر من السماء','Rain from the sky','Regen uit de lucht'),art:cloudArt,src:['rain'],ports:[{e:'r',at:150,k:'rain'}]};
const wellArt=`<rect width="300" height="300" fill="url(#pzday)"/><rect y="200" width="300" height="100" fill="url(#pzsand)"/><ellipse cx="90" cy="200" rx="50" ry="16" fill="#5a4a3a"/><rect x="40" y="200" width="100" height="40" fill="#8a7a6a"/><path d="M50,200V110H130V200" stroke="#6a4a2a" stroke-width="7" fill="none"/><path d="M90,110V190" stroke="#3a2a1a" stroke-width="2"/><path d="M90,110C150,110 180,130 200,160" stroke="#3a2a1a" stroke-width="2" fill="none"/>
 <g transform="translate(220 230)"><ellipse cx="0" cy="-30" rx="30" ry="16" fill="#c9a467"/><ellipse cx="-4" cy="-44" rx="13" ry="10" fill="#c9a467"/><path d="M24,-36C36,-50 36,-62 44,-66" stroke="#c9a467" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M-20,-18V0M-8,-16V0M10,-16V0M22,-18V0" stroke="#a88447" stroke-width="6"/></g>${AR(150,60,22,'مَا سُقِيَ بِالنَّضْح','#5a3a10','text-anchor="middle"')}<path d="M276,150H300" stroke="#7fb8d8" stroke-width="5"/>`;
S.i_z_well={label:T3('بئر يُسقى منها بالبعير','A well whose water a camel draws up','Een put waaruit een kameel het water ophaalt'),art:wellArt,src:['nadh'],ports:[{e:'r',at:150,k:'nadh'}]};
const cropArt=(k,st)=>`<rect width="300" height="300" fill="url(#pzday)"/><rect y="150" width="300" height="150" fill="${st?'#d9b860':'#6a8a3a'}"/>${st==='cut'?[60,150,240].map(x=>`<path d="M${x-26},270L${x},200L${x+26},270Z" fill="#c9a040" stroke="#8a6a2a" stroke-width="2"/>`).join('')+`<path d="M276,150H300" stroke="${k==='rain'?'#9fd3ff':'#7fb8d8'}" stroke-width="5"/>`
 :[...Array(10)].map((_,i)=>`<path d="M${20+i*28},290V${st?180:210}" stroke="${st?'#b8892f':'#8ab04a'}" stroke-width="4"/>${st?`<ellipse cx="${20+i*28}" cy="174" rx="6" ry="14" fill="#d9a830"/>`:''}`).join('')}
 <path d="M0,150H24" stroke="${k==='rain'?'#9fd3ff':'#7fb8d8'}" stroke-width="5"/>${k==='rain'?`<ellipse cx="262" cy="34" rx="26" ry="13" fill="#e8eef4"/>${[0,1,2].map(i=>`<path d="M${252+i*10},50l-3,9" stroke="#2f7fa8" stroke-width="2.5"/>`).join('')}`:`<path d="M248,24h28l-4,30h-20Z" fill="#8a6a3a" stroke="#4a3a2a" stroke-width="2"/><path d="M248,24C248,10 276,10 276,24" stroke="#4a3a2a" stroke-width="2" fill="none"/>`}${AR(150,60,24,st==='cut'?'يَوْم الحَصَاد':st?'نَضِجَ الزَّرْع':'زَرْع أَخْضَر','#0b1430','text-anchor="middle"')}`;
for(const k of ['rain','nadh']){const P=[{e:'l',at:150,k}];
 S['i_z_c_'+k]={label:k==='rain'?T3('زرع يسقيه المطر','A field watered by the rain','Een veld dat de regen water geeft'):T3('زرع يُسقى من البئر','A field watered from the well','Een veld dat water krijgt uit de put'),art:cropArt(k,''),ports:P,power:[{k,e:'l',to:'i_z_c_'+k+'R'}]};
 S['i_z_c_'+k+'R']={label:T3('نضج الزرع: احصده','The crop is ripe: harvest it','Het gewas is rijp: oogst het'),art:cropArt(k,'ripe'),ports:P,tap:[{x:150,y:220,r:100,set:'i_z_c_'+k+'C'}]};
 S['i_z_c_'+k+'C']={label:T3('حُصد الزرع','The harvest is in','De oogst is binnen'),art:cropArt(k,'cut'),ports:[{e:'l',at:150,k},{e:'r',at:150,k}]}}
const shareArt=(n,on)=>`<rect width="300" height="300" fill="${on?'#f2e2bc':'url(#pzwall)'}"/>${on?glow(150,150,140,.5):''}${[...Array(n)].map((_,i)=>{const x=30+(i%10)*26,y=110+Math.floor(i/10)*60,give=i===0;return `<path d="M${x-10},${y+40}L${x-8},${y}H${x+8}L${x+10},${y+40}Z" fill="${give?'#e2ac46':'#b8a070'}" stroke="${give?'#8a3a1a':'#7a6a4a'}" stroke-width="${give?3:1.5}"/>`}).join('')}
 ${AR(150,60,30,n===10?'العُشْر':'نِصْف العُشْر','#5a3a10','text-anchor="middle"')}${AR(150,270,18,n===10?'كِيس مِن كُلِّ عَشَرَة':'كِيس مِن كُلِّ عِشْرِين','#5a3a10','text-anchor="middle"')}${on?`<path d="M276,150H300" stroke="#ffd98a" stroke-width="5"/>`:''}`;
S.i_z_ushr={label:T3('العشر: كيس من كل عشرة','A tenth: one sack in ten','Een tiende: één zak op de tien'),art:shareArt(10,0),ports:[{e:'l',at:150,k:'rain'}],power:[{k:'rain',e:'l',to:'i_z_ushrOn'}]};
S.i_z_ushrOn={label:T3('أخرج العشر','He gave out a tenth','Hij gaf een tiende'),art:shareArt(10,1),src:['zak'],ports:[{e:'l',at:150,k:'rain'},{e:'r',at:150,k:'zak'}]};
S.i_z_nisf={label:T3('نصف العشر: كيس من كل عشرين','Half a tenth: one sack in twenty','Een halve tiende: één zak op de twintig'),art:shareArt(20,0),ports:[{e:'l',at:150,k:'nadh'}],power:[{k:'nadh',e:'l',to:'i_z_nisfOn'}]};
S.i_z_nisfOn={label:T3('أخرج نصف العشر','He gave out half a tenth','Hij gaf een halve tiende'),art:shareArt(20,1),src:['zak'],ports:[{e:'l',at:150,k:'nadh'},{e:'r',at:150,k:'zak'}]};
const poorArt=on=>`<rect width="300" height="300" fill="${on?'#f2d79a':'url(#pzwall)'}"/>${on?glow(150,160,150,.6):''}<rect y="250" width="300" height="50" fill="#cdb98f"/>${person(110,256,1.2,'#6a5a7a',{mood:on?'glad':'sad'})}${person(190,256,.8,'#8a6a5a',{mood:on?'glad':'sad'})}
 ${on?`<path d="M230,256L234,210H262L266,256Z" fill="#e2ac46" stroke="#8a3a1a" stroke-width="3"/>`:''}${AR(150,60,22,on?'وَصَلَهُم حَقُّهُم':'أُسْرَة فَقِيرَة','#5a3a10','text-anchor="middle"')}`;
S.i_z_poor={label:T3('أسرة فقيرة','A poor family','Een arm gezin'),art:poorArt(0),ports:[{e:'l',at:150,k:'zak'}],sink:1,power:[{k:'zak',to:'i_z_poorOn'}]};
S.i_z_poorOn={label:T3('وصلتهم زكاة الزرع','The zakat of the harvest reached them','De zakat van de oogst bereikte hen'),art:poorArt(1),ports:S.i_z_poor.ports,sink:1};

/* =====================================================================
   16 · The adhan in pairs, the iqama single (Bukhari 605)
   A phrase said twice passes the adhan on; said once, it passes the iqama on.
   ===================================================================== */
NurPZ.kinds({adhan:'#7fe0c9',iqama:'#ffd98a'});
const PH=[{w:'أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللَّهُ',t:'I bear witness there is no god but Allah'},{w:'أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ',t:'… that Muhammad is the Messenger of Allah'},{w:'حَيَّ عَلَى الصَّلَاةِ',t:'Come to the prayer'},{w:'حَيَّ عَلَى الفَلَاحِ',t:'Come to success'}];
const phArt=(i,n,on,k)=>`<rect width="300" height="300" fill="${on?'#f2e2bc':'url(#pzpaper)'}"/>${on?glow(150,150,140,.5):''}${AR(150,110,i<2?22:28,PH[i].w,INK,'text-anchor="middle"')}<text x="150" y="146" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#7a5a1c">${PH[i].t}</text>
 <g>${[...Array(n)].map((_,j)=>`<circle cx="${150+(j-(n-1)/2)*60}" cy="214" r="24" fill="${n===2?'#7fe0c9':'#ffd98a'}" stroke="#5a3a10" stroke-width="3"/><text x="${150+(j-(n-1)/2)*60}" y="222" text-anchor="middle" font-family="sans-serif" font-size="22" font-weight="700" fill="#2a1d14">${j+1}</text>`).join('')}</g>
 ${AR(150,276,18,n===2?'مَرَّتَيْنِ':'مَرَّةً وَاحِدَةً','#5a3a10','text-anchor="middle"')}<path d="M0,150H18M282,150H300" stroke="${on?(k==='adhan'?'#7fe0c9':'#ffd98a'):'#c9b48a'}" stroke-width="5"/>`;
PH.forEach((p,i)=>{
 S['i_ad_'+i+'_2']={label:T3('تُقال مرّتين','Said twice','Twee keer gezegd'),art:(c,x)=>phArt(i,2,x.on,'adhan'),ports:[{e:'l',at:150,k:'adhan'},{e:'r',at:150,k:'adhan'}],tap:[{x:150,y:200,r:110,set:'i_ad_'+i+'_1'}]};
 S['i_ad_'+i+'_1']={label:T3('تُقال مرّة','Said once','Eén keer gezegd'),art:(c,x)=>phArt(i,1,x.on,'iqama'),ports:[{e:'l',at:150,k:'iqama'},{e:'r',at:150,k:'iqama'}],tap:[{x:150,y:200,r:110,set:'i_ad_'+i+'_2'}]}});
const headArt=k=>`<rect width="300" height="300" fill="url(#pzday)"/><rect y="250" width="300" height="50" fill="#c9b07a"/>${k==='adhan'?`<rect x="120" y="60" width="44" height="190" fill="#efe2c2" stroke="#b39660" stroke-width="2"/><path d="M120,60L142,24L164,60Z" fill="#147a72"/>${[0,1,2].map(i=>`<path d="M${180+i*16},${90-i*6}a${26+i*16},${26+i*16} 0 0 1 0,${30+i*22}" stroke="#7fe0c9" stroke-width="3" fill="none"/>`).join('')}`:`<rect x="40" y="150" width="220" height="100" fill="#efe2c2"/>${[70,110,150,190,230].map(x=>person(x,250,.7,'#f4f1ea')).join('')}`}
 ${AR(150,44,30,k==='adhan'?'الأَذَان':'الإِقَامَة','#0b1430','text-anchor="middle"')}<path d="M276,150H300" stroke="${k==='adhan'?'#7fe0c9':'#ffd98a'}" stroke-width="5"/>`;
S.i_ad_hA={label:T3('الأذان: يشفع','The adhan: in pairs','De adhan: in paren'),art:headArt('adhan'),src:['adhan'],ports:[{e:'r',at:150,k:'adhan'}]};
S.i_ad_hI={label:T3('الإقامة: توتر','The iqama: single','De iqama: enkel'),art:headArt('iqama'),src:['iqama'],ports:[{e:'r',at:150,k:'iqama'}]};

/* =====================================================================
   17 · Straighten your rows (Bukhari 723)
   A worshipper passes the row on, shoulder to shoulder, only when he stands level with the others.
   ===================================================================== */
NurPZ.kinds({saff:'#9fe3c8'});
const saffBg=on=>`<rect width="300" height="300" fill="${on?'#f2e2bc':'#e9dcc0'}"/>${[0,1,2].map(i=>`<rect x="0" y="${70+i*80}" width="300" height="70" fill="#147a72" opacity="${i===1?.35:.12}"/>`).join('')}<path d="M0,150H300" stroke="${on?'#9fe3c8':'#00000010'}" stroke-width="4" stroke-dasharray="${on?'':'4 6'}"/>`;
const wArt=(st,on,c)=>{const y={lvl:150,ahead:96,behind:204}[st];return `${saffBg(on)}<g transform="translate(150 ${y})"><ellipse cx="0" cy="0" rx="56" ry="26" fill="${c}"/><circle cx="0" cy="0" r="20" fill="#f4f1ea"/><path d="M-50,0h-10M50,0h10" stroke="${c}" stroke-width="10" stroke-linecap="round"/></g>
 ${st==='lvl'?AR(150,40,18,'كَتِفًا بِكَتِف','#147a72','text-anchor="middle"'):AR(150,40,18,st==='ahead'?'مُتَقَدِّم':'مُتَأَخِّر','#8a3a1a','text-anchor="middle"')}`};
const WS=['ahead','behind','lvl'],WC={w1:'#1d3f86',w2:'#7a4a2a',w3:'#5a4a7a',w4:'#3f7a3a'};
for(const w in WC)WS.forEach((st,i)=>{S['i_sf_'+w+st]={label:st==='lvl'?T3('مصلٍّ مستوٍ في الصفّ','A worshipper level in the row','Een biddende recht in de rij'):st==='ahead'?T3('مصلٍّ متقدّم عن الصفّ','A worshipper ahead of the row','Een biddende vóór de rij'):T3('مصلٍّ متأخّر عن الصفّ','A worshipper behind the row','Een biddende achter de rij'),
 art:(c,x)=>wArt(st,x.on,WC[w]),ports:st==='lvl'?[{e:'l',at:150,k:'saff'},{e:'r',at:150,k:'saff'},{e:'t',at:150,k:'saff'}]:[],tap:[{x:150,y:150,r:130,set:'i_sf_'+w+WS[(i+1)%3]}]}});
S.i_sf_imam={label:T3('الإمام','The imam','De imam'),art:`<rect width="300" height="300" fill="#e9dcc0"/><path d="${arch(100,150,100,250)}" fill="#147a72"/><g transform="translate(150 210)"><ellipse rx="56" ry="26" fill="#f4f1ea"/><circle r="20" fill="#e8e0cc"/></g><rect x="60" y="18" width="180" height="38" rx="19" fill="#fff6dc" opacity=".92"/>${AR(150,46,22,'سَوُّوا صُفُوفَكُمْ','#0b1430','text-anchor="middle"')}<path d="M150,276V300" stroke="#9fe3c8" stroke-width="5"/>`,src:['saff'],ports:[{e:'b',at:150,k:'saff'}]};

/* =====================================================================
   18 · Prostrate on seven bones (Bukhari 812); do not spread the forearms on the ground (Bukhari 822)
   ===================================================================== */
NurPZ.kinds({sujud:'#9fe3c8'});
const U4=k=>[{e:'l',at:150,k},{e:'r',at:150,k},{e:'t',at:150,k},{e:'b',at:150,k}];
const mat=on=>`<rect width="300" height="300" fill="${on?'#f2e2bc':'#e9dcc0'}"/><rect x="20" y="180" width="260" height="100" rx="6" fill="#147a72"/><rect x="30" y="190" width="240" height="80" rx="4" fill="none" stroke="#e2ac46" stroke-width="2"/>`;
const BP={
 jabha:{n:'الجَبْهَةُ وَالأَنْفُ',t:T3('الجبهة والأنف','Forehead and nose','Voorhoofd en neus'),d:d=>`<g transform="translate(150 ${d?150:90})"><circle r="44" fill="#c98f62"/><path d="M-44,-6C-44,-60 44,-60 44,-6C30,-26 -30,-26 -44,-6Z" fill="#f4f1ea"/><path d="M0,10l10,26h-14Z" fill="#a87a52"/></g>`},
 yadan:{n:'اليَدَانِ',t:T3('اليدان','The two hands','De twee handen'),d:d=>[100,200].map(x=>`<ellipse cx="${x}" cy="${d?196:130}" rx="34" ry="18" fill="#c98f62" stroke="#9a6440" stroke-width="2"/>${[0,1,2,3].map(i=>`<path d="M${x-18+i*12},${d?180:114}v-16" stroke="#c98f62" stroke-width="8" stroke-linecap="round"/>`).join('')}`).join('')},
 rukba:{n:'الرُّكْبَتَانِ',t:T3('الركبتان','The two knees','De twee knieën'),d:d=>[100,200].map(x=>`<path d="M${x},${d?100:40}V${d?184:124}" stroke="#e8e0cc" stroke-width="40" stroke-linecap="round"/><circle cx="${x}" cy="${d?190:130}" r="24" fill="#e8e0cc" stroke="#b8a888" stroke-width="2"/>`).join('')},
 qadam:{n:'أَطْرَافُ القَدَمَيْنِ',t:T3('أطراف القدمين','The tips of the feet','De tenen'),d:d=>[110,190].map(x=>`<path d="M${x-20},${d?120:60}C${x-24},${d?170:110} ${x+24},${d?170:110} ${x+20},${d?120:60}Z" fill="#c98f62" stroke="#9a6440" stroke-width="2"/><path d="M${x-14},${d?176:116}h28" stroke="#9a6440" stroke-width="${d?8:0}" stroke-linecap="round"/>`).join('')}};
for(const p in BP){const o=BP[p];
 S['i_sj_'+p]={label:T3(o.t.ar+': لم يمسّ الأرض',o.t.en+': not on the ground',o.t.nl+': niet op de grond'),art:`${mat(0)}${o.d(0)}${AR(150,292,18,o.n,'#5a3a10','text-anchor="middle"')}`,ports:U4('sujud'),sink:1,tap:[{x:150,y:150,r:130,set:'i_sj_'+p+'D'}]};
 S['i_sj_'+p+'D']={label:T3(o.t.ar+' على الأرض',o.t.en+' on the ground',o.t.nl+' op de grond'),art:(c,x)=>`${mat(x.on)}${o.d(1)}${AR(150,292,18,o.n,'#5a3a10','text-anchor="middle"')}`,ports:U4('sujud'),tap:[{x:150,y:150,r:130,set:'i_sj_'+p}]}}
const elbowArt=(flat,on)=>`${mat(on)}${[90,210].map(x=>flat?`<path d="M${x-60},226H${x+40}" stroke="#c98f62" stroke-width="26" stroke-linecap="round"/>`:`<path d="M${x-40},120L${x},226" stroke="#c98f62" stroke-width="26" stroke-linecap="round"/><ellipse cx="${x+6}" cy="230" rx="24" ry="12" fill="#c98f62"/>`).join('')}
 ${AR(150,50,20,flat?'الذِّرَاعَانِ مَبْسُوطَتَانِ':'الذِّرَاعَانِ مَرْفُوعَتَانِ',flat?'#8a3a1a':'#147a72','text-anchor="middle"')}${AR(150,292,18,'المِرْفَقَانِ','#5a3a10','text-anchor="middle"')}`;
S.i_sj_elbowF={label:T3('الذراعان مبسوطتان على الأرض','Forearms spread flat on the ground','Onderarmen plat op de grond'),art:elbowArt(1,0),ports:U4('sujud'),sink:1,tap:[{x:150,y:180,r:130,set:'i_sj_elbowU'}]};
S.i_sj_elbowU={label:T3('الذراعان مرفوعتان عن الأرض','Forearms raised off the ground','Onderarmen van de grond'),art:(c,x)=>elbowArt(0,x.on),ports:U4('sujud'),tap:[{x:150,y:180,r:130,set:'i_sj_elbowF'}]};
S.i_sj_start={label:T3('الله أكبر: إلى السجود','Allāhu akbar: down into prostration','Allāhu akbar: naar de neerknieling'),art:`<rect width="300" height="300" fill="#e9dcc0"/><path d="${arch(100,160,100,270)}" fill="#147a72"/><rect x="60" y="20" width="180" height="48" rx="24" fill="#fff6dc" opacity=".92"/>${AR(150,56,30,'اللَّهُ أَكْبَرُ','#0b1430','text-anchor="middle"')}`,src:['sujud'],ports:U4('sujud')};
const sajdaArt=on=>`<rect width="300" height="300" fill="${on?'#f2d79a':'#e9dcc0'}"/>${on?glow(150,180,150,.6):''}<rect x="10" y="220" width="280" height="50" rx="6" fill="#147a72"/>
 <g transform="translate(150 220)"><path d="M-90,0C-90,-40 -60,-70 -10,-70C30,-70 60,-40 70,0" fill="#f4f1ea" stroke="#c9c2b0" stroke-width="2"/><circle cx="-100" cy="-14" r="18" fill="#c98f62"/><path d="M-118,-20C-118,-42 -82,-42 -82,-20Z" fill="#f4f1ea"/></g>
 ${on?[[48,218],[60,212],[110,220],[160,220],[220,220],[250,220],[272,220]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="7" fill="#e2ac46" stroke="#8a6a2a" stroke-width="2"/>`).join('')+AR(150,60,22,'سَبْعَةُ أَعْظُمٍ','#5a3a10','text-anchor="middle"'):AR(150,60,20,'السُّجُود','#5a3a10','text-anchor="middle"')}`;
S.i_sj_end={label:T3('ساجد','In prostration','In neerknieling'),art:sajdaArt(0),ports:U4('sujud'),sink:1,power:[{k:'sujud',to:'i_sj_endOn'}]};
S.i_sj_endOn={label:T3('سجد على سبعة أعظم','He prostrated on seven bones','Hij knielde neer op zeven botten'),art:sajdaArt(1),ports:U4('sujud'),sink:1};

/* =====================================================================
   19 · The night prayer two by two, then one rakʿa as witr before dawn (Bukhari 990)
   ===================================================================== */
NurPZ.kinds({layl:'#cfe0ff',witr:'#ffd98a'});
const nightBg=on=>`<rect width="300" height="300" fill="url(#pznight)"/>${stars(18,200,5)}${on?glow(150,160,130,.35):''}`;
const rk=(n,on)=>`${nightBg(on)}${[...Array(n)].map((_,j)=>{const x=150+(j-(n-1)/2)*70;return `<path d="M${x-26},230L${x-20},150H${x+20}L${x+26},230Z" fill="${on?'#147a72':'#3a5a6a'}"/><path d="${arch(x-12,172,24,186)}" fill="#0b2a2a"/>`}).join('')}${AR(150,80,26,n===2?'رَكْعَتَانِ':'الوِتْرُ: رَكْعَةٌ','#fff1c4','text-anchor="middle"')}`;
S.i_n_pair={label:T3('ركعتان من صلاة الليل','Two rakʿas of the night prayer','Twee rakʿa van het nachtgebed'),art:(c,x)=>rk(2,x.on),ports:U4('layl')};
S.i_n_witr={label:T3('ركعة واحدة: الوتر','One rakʿa: the witr','Eén rakʿa: de witr'),art:rk(1,0),ports:U4('layl'),sink:1,power:[{k:'layl',to:'i_n_witrOn'}]};
S.i_n_witrOn={label:T3('أوترتْ له ما صلّى','It made what he prayed odd','Het maakte wat hij bad oneven'),art:rk(1,1),ports:[...U4('layl'),...U4('witr')],sink:1,src:['witr']};
S.i_n_isha={label:T3('بعد العشاء: صلاة الليل','After ʿIshāʾ: the night prayer','Na ʿIshāʾ: het nachtgebed'),art:`${nightBg(0)}<path d="M200,70a40,40 0 1 0 0,80a32,32 0 1 1 0,-80Z" fill="#fff1c4"/>${person(110,250,1.2,'#f4f1ea')}${AR(120,60,24,'صَلَاةُ اللَّيْلِ','#fff1c4','text-anchor="middle"')}${AR(150,290,18,'مَثْنَى مَثْنَى','#cfe0ff','text-anchor="middle"')}`,src:['layl'],ports:U4('layl')};
const dawnArt=on=>`<rect width="300" height="300" fill="${on?'url(#pzdawn)':'url(#pznight)'}"/>${on?glow(150,250,150,.9):stars(14,200,6)}${hills('#3a3050','#2a2440')}${on?AR(150,70,24,'جَاءَ الصُّبْحُ','#fff1c4','text-anchor="middle"')+AR(150,110,18,'آخِرُ صَلَاتِهِ وِتْرٌ','#ffe3a0','text-anchor="middle"'):AR(150,70,22,'قَبْلَ الفَجْر','#cfe0ff','text-anchor="middle"')}`;
S.i_n_dawn={label:T3('قبيل الفجر','Just before dawn','Vlak voor de dageraad'),art:dawnArt(0),ports:U4('witr'),sink:1,power:[{k:'witr',to:'i_n_dawnOn'}]};
S.i_n_dawnOn={label:T3('جاء الصبح وآخر صلاته وتر','Dawn came, and his last prayer was the witr','De dageraad kwam, en zijn laatste gebed was de witr'),art:dawnArt(1),ports:U4('witr'),sink:1};

/* =====================================================================
   20 · Ḥajj: Minā, ʿArafāt until sunset, al-Mashʿar al-Ḥarām at Muzdalifa, then Minā (2:198–199)
   Each place takes the pilgrims in and sends them on at its own height, so only the right order joins.
   ===================================================================== */
NurPZ.kinds({hajj:'#fff1c4'});
const pil=(y)=>[60,110,160,210,250].map((x,i)=>person(x,y,.5,'#f4f1ea',{mood:'glad'})).join('');
const placeArt=(k,on)=>{const B={
 mina1:`<rect width="300" height="300" fill="url(#pzday)"/>${hills('#b8a07a','#a08a62')}${[40,100,160,220].map(x=>`<path d="M${x},230l30,-46l30,46Z" fill="#f4f1ea" stroke="#c9c2b0" stroke-width="2"/>`).join('')}${AR(150,60,22,'مِنًى · يَوْمُ الثَّامِنِ','#0b1430','text-anchor="middle"')}`,
 arafat:`<rect width="300" height="300" fill="${on?'url(#pzdusk)':'url(#pzday)'}"/>${on?`<circle cx="230" cy="214" r="30" fill="#ffb060"/>`:`<circle cx="150" cy="60" r="28" fill="#ffd060"/>`}<path d="M60,250C90,170 210,170 240,250Z" fill="#9a8a6a"/><rect x="146" y="150" width="8" height="40" fill="#efe2c2"/>${pil(270)}${AR(150,110,22,on?'غَرَبَتِ الشَّمْسُ: أَفِيضُوا':'عَرَفَات · يَوْمُ التَّاسِعِ','#0b1430','text-anchor="middle"')}`,
 muzd:`<rect width="300" height="300" fill="url(#pznight)"/>${stars(16,180,7)}<rect y="230" width="300" height="70" fill="#5a4a3a"/>${pil(256)}${[...Array(7)].map((_,i)=>`<circle cx="${110+i*12}" cy="276" r="4" fill="#9a8a7a"/>`).join('')}${AR(150,70,20,'مُزْدَلِفَة · المَشْعَرُ الحَرَامُ','#fff1c4','text-anchor="middle"')}`,
 mina2:`<rect width="300" height="300" fill="url(#pzdawn)"/>${hills('#b8a07a','#a08a62')}<rect x="130" y="120" width="40" height="110" fill="#b8a888" stroke="#7a6a5a" stroke-width="3"/>${pil(276)}${AR(150,60,20,'مِنًى · جَمْرَةُ العَقَبَةِ · يَوْمُ النَّحْرِ','#fff1c4','text-anchor="middle"')}`}[k];
 return `${B}${on&&k!=='arafat'?glow(150,150,150,.4):''}`};
S.i_hj_mina1={label:T3('منى يوم التروية','Minā on the eighth day','Minā op de achtste dag'),art:placeArt('mina1',0),src:['hajj'],ports:[{e:'r',at:90,k:'hajj'}]};
S.i_hj_arafat={label:T3('عرفات: الوقوف حتى الغروب','ʿArafāt: standing until sunset','ʿArafāt: staan tot zonsondergang'),art:placeArt('arafat',0),ports:[{e:'l',at:90,k:'hajj'}],power:[{k:'hajj',e:'l',to:'i_hj_arafatW'}]};
S.i_hj_arafatW={label:T3('يقفون بعرفات ويدعون حتى تغرب الشمس','They stand at ʿArafāt and pray until the sun sets','Ze staan op ʿArafāt en bidden tot de zon ondergaat'),art:(c,x)=>placeArt('arafat',0)+glow(150,60,60,.8),ports:[{e:'l',at:90,k:'hajj'}],tap:[{x:150,y:120,r:130,set:'i_hj_arafatS'}]};
S.i_hj_arafatS={label:T3('غربت الشمس: أفاضوا من عرفات','The sun has set: they move on from ʿArafāt','De zon is onder: ze trekken verder vanaf ʿArafāt'),art:placeArt('arafat',1),ports:[{e:'l',at:90,k:'hajj'},{e:'r',at:210,k:'hajj'}]};
S.i_hj_muzd={label:T3('مزدلفة ليلًا','Muzdalifa at night','Muzdalifa in de nacht'),art:(c,x)=>placeArt('muzd',x.on),ports:[{e:'l',at:210,k:'hajj'},{e:'b',at:150,k:'hajj'}]};
S.i_hj_mina2={label:T3('منى يوم النحر','Minā on the day of sacrifice','Minā op de dag van het offer'),art:(c,x)=>placeArt('mina2',x.on),ports:[{e:'t',at:150,k:'hajj'}],sink:1};
S.i_hj_kaaba={label:T3('المسجد الحرام','The Sacred Mosque','De Heilige Moskee'),art:`<rect width="300" height="300" fill="url(#pzday)"/><rect y="200" width="300" height="100" fill="#e9e4d6"/><rect x="110" y="110" width="80" height="90" fill="#14110f"/><rect x="110" y="130" width="80" height="10" fill="#c9a040"/>${AR(150,60,20,'طَوَافُ الإِفَاضَةِ بَعْدَ مِنًى','#0b1430','text-anchor="middle"')}`,ports:[{e:'l',at:150,k:'hajj'},{e:'t',at:150,k:'hajj'}],sink:1};

/* =====================================================================
   21 · The rider greets the walker, the walker greets the sitter, the few greet the many (Bukhari 6232)
   ===================================================================== */
NurPZ.kinds({slR:'#7fe0c9',slW:'#7fe0c9',slQ:'#7fe0c9'});
const SLbub=(x,y,w,t,col)=>`<rect x="${x-w/2}" y="${y-26}" width="${w}" height="38" rx="14" fill="${col}"/>${AR(x,y,15,t,'#2a1d14','text-anchor="middle"')}`;
const slBg=on=>`<rect width="300" height="300" fill="url(#pzday)"/>${on?glow(150,160,140,.5):''}<rect y="240" width="300" height="60" fill="url(#pzsand)"/>`;
const camel=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-60,0V-40M-30,0V-40M30,0V-40M55,0V-40" stroke="#9a6a3a" stroke-width="8"/><path d="M-70,-40C-70,-70 -40,-90 -20,-70C-5,-95 30,-95 40,-60L60,-60C70,-90 80,-110 95,-108C105,-106 100,-92 90,-90L72,-40Z" fill="#c08a4a"/></g>`;
S.i_sl_rider={label:T3('راكب','A rider','Een ruiter'),art:`${slBg(1)}${camel(130,250)}${person(140,180,.9,'#1d3f86',{mood:'glad'})}${SLbub(90,60,150,'السَّلَامُ عَلَيْكُمْ','#fff6dc')}${AR(150,286,16,'الرَّاكِبُ','#5a3a10','text-anchor="middle"')}`,src:['slR'],ports:[{e:'l',at:150,k:'slR'}]};
const walkerArt=(on,g)=>`${slBg(on)}${person(150,250,1.3,'#3f7a3a',{mood:on?'glad':''})}<path d="M186,250L196,150" stroke="#6a4a2a" stroke-width="5"/>${[0,1,2].map(i=>`<path d="M${200+i*12},${200+i*14}h22" stroke="#fff" stroke-width="3" opacity=".7"/>`).join('')}${on?SLbub(90,70,150,'وَعَلَيْكُمُ السَّلَامُ','#dff4ea'):''}${g?SLbub(80,118,150,'السَّلَامُ عَلَيْكُمْ','#fff6dc'):''}${AR(150,286,16,'المَاشِي','#5a3a10','text-anchor="middle"')}`;
S.i_sl_walker={label:T3('ماشٍ','Someone walking','Iemand die loopt'),art:walkerArt(0,0),ports:[{e:'r',at:150,k:'slR'}],power:[{k:'slR',to:'i_sl_walkerOn'}]};
S.i_sl_walkerOn={label:T3('ردّ السلام ثم سلّم على القاعد','He returned the greeting, then greets the one sitting','Hij beantwoordde de groet en groet nu wie zit'),art:walkerArt(1,1),ports:[{e:'r',at:150,k:'slR'},{e:'l',at:150,k:'slW'}],src:['slW']};
const sitterArt=on=>`${slBg(on)}<rect x="70" y="230" width="160" height="16" rx="4" fill="#a0503a"/><g transform="translate(150 240) scale(1.3)"><path d="M-30,0C-30,-20 -22,-38 0,-40C22,-38 30,-20 30,0Z" fill="#7a2a4a"/><circle cx="0" cy="-54" r="13" fill="#c98f62"/><path d="M-14,-56C-14,-74 14,-74 14,-56C9,-63 -9,-63 -14,-56Z" fill="#f4f1ea"/><circle cx="-4.5" cy="-53" r="1.4" fill="#2a1d14"/><circle cx="4.5" cy="-53" r="1.4" fill="#2a1d14"/><path d="M-5,-47c2,${on?4:0} 8,${on?4:0} 10,0" stroke="#2a1d14" stroke-width="1.6" fill="none"/></g>${on?SLbub(150,90,150,'وَعَلَيْكُمُ السَّلَامُ','#dff4ea'):''}${AR(150,286,16,'القَاعِدُ','#5a3a10','text-anchor="middle"')}`;
S.i_sl_sitter={label:T3('قاعد','Someone sitting','Iemand die zit'),art:sitterArt(0),ports:[{e:'r',at:150,k:'slW'}],sink:1,power:[{k:'slW',to:'i_sl_sitterOn'}]};
S.i_sl_sitterOn={label:T3('ردّ القاعد السلام','The one sitting returned the greeting','Wie zit beantwoordde de groet'),art:sitterArt(1),ports:[{e:'r',at:150,k:'slW'}],sink:1};
S.i_sl_few={label:T3('اثنان','Two people','Twee mensen'),art:`${slBg(1)}${person(120,250,1.1,'#b8542e',{mood:'glad'})}${person(185,250,1.1,'#147a72',{mood:'glad'})}${SLbub(150,70,150,'السَّلَامُ عَلَيْكُمْ','#fff6dc')}${AR(150,286,16,'القَلِيلُ','#5a3a10','text-anchor="middle"')}`,src:['slQ'],ports:[{e:'l',at:150,k:'slQ'}]};
const manyArt=on=>`${slBg(on)}${[50,100,150,200,250].map((x,i)=>person(x,250,.8,['#3f7a3a','#7a2a4a','#1d3f86','#8a6a3a','#5a4a7a'][i],{mood:on?'glad':''})).join('')}${on?SLbub(150,70,170,'وَعَلَيْكُمُ السَّلَامُ','#dff4ea'):''}${AR(150,286,16,'الكَثِيرُ','#5a3a10','text-anchor="middle"')}`;
S.i_sl_many={label:T3('جماعة كبيرة','A big group','Een grote groep'),art:manyArt(0),ports:[{e:'r',at:150,k:'slQ'}],sink:1,power:[{k:'slQ',to:'i_sl_manyOn'}]};
S.i_sl_manyOn={label:T3('ردّوا السلام','They returned the greeting','Ze beantwoordden de groet'),art:manyArt(1),ports:[{e:'r',at:150,k:'slQ'}],sink:1};

/* =====================================================================
   22 · When one of you sneezes: al-ḥamdu lillāh, yarḥamuka llāh, yahdīkumu llāh (Bukhari 6224)
   The words pass from one to the next: each answer only comes after the one before it.
   ===================================================================== */
NurPZ.kinds({at0:'#fff1c4',at1:'#fff1c4',at2:'#fff1c4',at3:'#fff1c4'});
const AT4=k=>[{e:'l',at:150,k},{e:'r',at:150,k},{e:'t',at:150,k},{e:'b',at:150,k}];
const atBg=on=>`<rect width="300" height="300" fill="${on?'#f2e2bc':'url(#pzwall)'}"/>${on?glow(150,150,140,.45):''}<rect y="250" width="300" height="50" fill="#cdb98f"/>`;
const atSay=(who,t,on)=>`${atBg(on)}${person(who?200:100,250,1.3,who?'#3f7a3a':'#1d3f86',{mood:on?'glad':''})}<rect x="${who?30:110}" y="70" width="170" height="54" rx="18" fill="${on?'#fff6dc':'#f4ead2'}"/><path d="M${who?170:140},124l${who?14:-14},22l${who?-2:18},-22Z" fill="${on?'#fff6dc':'#f4ead2'}"/>${AR(who?115:195,106,19,t,on?'#147a72':'#5a3a10','text-anchor="middle"')}${AR(150,288,14,who?'أَخُوهُ':'العَاطِسُ','#5a3a10','text-anchor="middle"')}`;
S.i_at_sneeze={label:T3('عطس الولد','The boy sneezed','De jongen niesde'),art:`${atBg(1)}${person(150,250,1.6,'#1d3f86')}<path d="M175,140l40,-14M178,150l44,0M175,160l40,14" stroke="#9fd3ff" stroke-width="4" stroke-linecap="round"/>${AR(150,60,24,'هَاتْشِي!','#1d3f86','text-anchor="middle"')}`,src:['at0'],ports:AT4('at0')};
const ATP=[['h','الحَمْدُ لِلَّهِ',0,T3('العاطس: الحمد لله','The sneezer: al-ḥamdu lillāh','De niezer: al-ḥamdu lillāh')],['r','يَرْحَمُكَ اللَّهُ',1,T3('أخوه: يرحمك الله','His brother: yarḥamuka llāh','Zijn broer: yarḥamuka llāh')],['y','يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ',0,T3('العاطس: يهديكم الله ويصلح بالكم','The sneezer: yahdīkumu llāh wa yuṣliḥu bālakum','De niezer: yahdīkumu llāh wa yuṣliḥu bālakum')]];
ATP.forEach(([k,t,who,lab],i)=>{const a='at'+i,b='at'+(i+1);
 S['i_at_'+k]={label:lab,art:atSay(who,t,0),ports:AT4(a),sink:1,power:[{k:a,to:'i_at_'+k+'On'}]};
 S['i_at_'+k+'On']={label:lab,art:atSay(who,t,1),ports:[...AT4(a),...AT4(b)],src:[b]}});
S.i_at_x={label:T3('كلمة ليست في الحديث','A word that is not in the hadith','Een woord dat niet in de hadith staat'),art:atSay(1,'لَا شَيْءَ… يَسْكُتُ',0),ports:[]};
const atEnd=on=>`${atBg(on)}${person(100,250,1.2,'#1d3f86',{mood:on?'glad':''})}${person(200,250,1.2,'#3f7a3a',{mood:on?'glad':''})}${on?`<path d="M150,120c-14,-12 -26,-22 -26,-32c0,-12 18,-14 26,-2c8,-12 26,-10 26,2c0,10 -12,20 -26,32Z" fill="#d0546a"/>`:''}${AR(150,60,20,on?'أُخُوَّةٌ وَدُعَاءٌ':'…','#5a3a10','text-anchor="middle"')}`;
S.i_at_end={label:T3('الأخوان','The two brothers','De twee broers'),art:atEnd(0),ports:AT4('at3'),sink:1,power:[{k:'at3',to:'i_at_endOn'}]};
S.i_at_endOn={label:T3('دعا كلّ منهما للآخر','Each prayed for the other','Elk bad voor de ander'),art:atEnd(1),ports:AT4('at3'),sink:1};

/* =====================================================================
   23 · On the day of ʿĪd he went by one road and came back by another (Bukhari 986)
   ===================================================================== */
NurPZ.kinds({edG:'#ffd98a',edR:'#9fd3ff'});
const edBg=`<rect width="300" height="300" fill="#d8c08a"/>${[[40,40],[250,60],[60,250],[240,240]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="16" fill="#7a9a4a"/>`).join('')}`;
const edSeg={l:'M0,150H150',r:'M150,150H300',t:'M150,0V150',b:'M150,150V300'};
const edRoad=(es,go)=>`${edBg}${es.map(e=>`<path d="${edSeg[e]}" stroke="${go?'#efd9a0':'#b9d8ea'}" stroke-width="70" stroke-linecap="round"/>`).join('')}${es.map(e=>`<path d="${edSeg[e]}" stroke="${go?'#c9a050':'#5a8ab0'}" stroke-width="4" stroke-dasharray="10 12"/>`).join('')}${AR(150,156,16,go?'ذَهَابًا':'رُجُوعًا',go?'#7a5a1a':'#1d4a7a','text-anchor="middle"')}`;
const EDT={gV:[['t','b'],1],gC:[['b','r'],1],gH:[['l','r'],1],rV:[['t','b'],0],rC:[['t','l'],0],rH:[['l','r'],0]};
for(const k in EDT){const [es,go]=EDT[k];S['i_ed_'+k]={label:go?T3('طريق الذهاب','The road there','De weg erheen'):T3('طريق الرجوع','The road back','De weg terug'),art:edRoad(es,go),ports:es.map(e=>({e,at:150,k:go?'edG':'edR'}))}}
const edHome=on=>`${edBg}<path d="M150,0V110" stroke="#efd9a0" stroke-width="70"/><path d="M190,150H300" stroke="#b9d8ea" stroke-width="70"/><rect x="70" y="140" width="140" height="110" fill="#efe2c2"/><path d="M60,140L140,80L220,140Z" fill="#b8542e"/><path d="${arch(120,180,40,250)}" fill="#6f4228"/>${on?[90,150,210].map((x,i)=>person(x,290,.55,['#1d3f86','#7a2a4a','#3f7a3a'][i],{mood:'glad'})).join('')+glow(150,180,120,.5):''}${AR(150,74,16,on?'عِيدٌ مُبَارَكٌ':'البَيْتُ','#5a3a10','text-anchor="middle"')}`;
S.i_ed_home={label:T3('البيت صباح العيد','Home on the morning of ʿĪd','Thuis op de ochtend van ʿĪd'),art:edHome(0),src:['edG'],ports:[{e:'t',at:150,k:'edG'},{e:'r',at:150,k:'edR'}],power:[{k:'edR',to:'i_ed_homeOn'}]};
S.i_ed_homeOn={label:T3('رجعوا من طريق آخر','They came back by another road','Ze kwamen terug via een andere weg'),art:edHome(1),src:['edG'],ports:[{e:'t',at:150,k:'edG'},{e:'r',at:150,k:'edR'}]};
const edMus=on=>`${edBg}<path d="M0,150H110" stroke="#efd9a0" stroke-width="70"/><path d="M150,190V300" stroke="#b9d8ea" stroke-width="70"/><rect x="90" y="60" width="180" height="110" fill="${on?'#f6eccc':'#e8dcc0'}" stroke="#b8a070" stroke-width="3"/><rect x="230" y="20" width="20" height="60" fill="#e8dcc0" stroke="#b8a070" stroke-width="3"/>${on?[120,160,200,240].map(x=>person(x,166,.5,'#f4f1ea')).join('')+glow(180,110,100,.5):''}${AR(180,200,16,'المُصَلَّى','#5a3a10','text-anchor="middle"')}`;
S.i_ed_msl={label:T3('مصلّى العيد','The ʿĪd prayer ground','Het ʿĪd-gebedsveld'),art:edMus(0),ports:[{e:'l',at:150,k:'edG'},{e:'b',at:150,k:'edR'}],sink:1,power:[{k:'edG',to:'i_ed_mslOn'}]};
S.i_ed_mslOn={label:T3('صلّوا العيد','They prayed the ʿĪd prayer','Ze baden het ʿĪd-gebed'),art:edMus(1),ports:[{e:'l',at:150,k:'edG'},{e:'b',at:150,k:'edR'}],src:['edR']};

/* =====================================================================
   24 · Whoever forgets and eats or drinks, let him complete his fast (Bukhari 1933)
   ===================================================================== */
NurPZ.kinds({sawm:'#ffd98a'});
const nsT=(sky,sun,lab,extra,on)=>`<rect width="300" height="300" fill="url(#${sky})"/>${sun}${on?glow(150,160,140,.35):''}<rect y="250" width="300" height="50" fill="url(#pzsand)"/>${extra}${AR(150,40,18,lab,'#fff6dc','text-anchor="middle" stroke="#0b1430" stroke-width="3" paint-order="stroke"')}`;
const nsBoy=(m)=>person(150,250,1.3,'#1d3f86',{mood:m});
S.i_ns_fajr={label:T3('الفجر: نوى الصيام','Dawn: he intends to fast','Dageraad: hij neemt zich voor te vasten'),art:nsT('pzdawn','',' الفَجْرُ: بَدَأَ الصَّوْمُ',nsBoy('glad')+`<path d="M0,250Q150,220 300,250" fill="#ffb070" opacity=".5"/>`,1),src:['sawm'],ports:[{e:'l',at:150,k:'sawm'}]};
const NSD=[[T3('نسي فشرب… ثم تذكّر!','He forgot and drank… then remembered!','Hij vergat het en dronk… toen herinnerde hij het zich!'),'نَسِيَ فَشَرِبَ… ثُمَّ تَذَكَّرَ!',`<rect x="186" y="170" width="24" height="34" rx="4" fill="#9fd3ff" stroke="#3a6a8a" stroke-width="2"/><circle cx="110" cy="90" r="26" fill="#fff6dc"/>${AR(110,100,30,'!','#b8542e','text-anchor="middle"')}`,''],
 [T3('أتمّ صومه','He completed his fast','Hij maakte zijn vasten af'),'فَلْيُتِمَّ صَوْمَهُ',`<rect x="216" y="230" width="24" height="20" rx="4" fill="#9fd3ff" stroke="#3a6a8a" stroke-width="2"/>`,'glad'],
 [T3('ظنّ أن صومه بطل فأكل','He thought his fast was broken and ate','Hij dacht dat zijn vasten verbroken was en at'),'ظَنَّ أَنَّ صَوْمَهُ بَطَلَ فَأَكَلَ',`<ellipse cx="200" cy="230" rx="40" ry="12" fill="#b8892f"/>${[184,200,216].map(x=>date(x,222,1.2)).join('')}`,'sad']];
NSD.forEach(([lab,w,ex,m],i)=>{S['i_ns_d'+i]={label:lab,art:(c,x)=>nsT('pzday',`<circle cx="230" cy="80" r="26" fill="#ffe38a"/>`,w,nsBoy(m)+ex,i===1&&x.on),ports:[{e:'l',at:150,k:'sawm'},{e:'r',at:150,k:'sawm'}],...(i===1?{}:{sink:1}),tap:[{x:150,y:160,r:130,set:'i_ns_d'+((i+1)%3)}]}});
S.i_ns_asr={label:T3('العصر: ما زال صائمًا','Afternoon: still fasting','Middag: nog steeds aan het vasten'),art:(c,x)=>nsT('pzdusk',`<circle cx="70" cy="150" r="24" fill="#ffd08a"/>`,'العَصْرُ: مَا زَالَ صَائِمًا',nsBoy(x.on?'glad':''),x.on),ports:[{e:'l',at:150,k:'sawm'},{e:'r',at:150,k:'sawm'}]};
const nsMag=on=>nsT('pzdusk',`<circle cx="60" cy="250" r="28" fill="#ff9a5a"/>`,on?'المَغْرِبُ: أَفْطَرَ صَائِمًا':'المَغْرِبُ',nsBoy(on?'glad':'')+(on?`<ellipse cx="220" cy="240" rx="40" ry="10" fill="#b8892f"/>${[204,220,236].map(x=>date(x,232,1.2)).join('')}`:''),on);
S.i_ns_mag={label:T3('المغرب','Sunset','Zonsondergang'),art:nsMag(0),ports:[{e:'r',at:150,k:'sawm'}],sink:1,power:[{k:'sawm',to:'i_ns_magOn'}]};
S.i_ns_magOn={label:T3('أفطر وقد تمّ صومه','He breaks his fast, and his fast is complete','Hij breekt zijn vasten, en zijn vasten is compleet'),art:nsMag(1),ports:[{e:'r',at:150,k:'sawm'}],sink:1};

/* =====================================================================
   25 · Zakat is only for eight kinds of people (9:60)
   ===================================================================== */
const ZK={
 fuqara:['لِلْفُقَرَاءِ',T3('الفقراء','The poor','De armen'),1,`${person(150,240,1.2,'#8a7a6a',{mood:'sad'})}<path d="M126,220h20v10h-20Z" fill="#a08a6a"/>`],
 masakin:['وَالْمَسَاكِينِ',T3('المساكين','The needy','De behoeftigen'),1,`${person(120,240,1.1,'#6a5a4a',{mood:'sad'})}${person(185,240,.7,'#7a6a5a',{mood:'sad'})}<ellipse cx="150" cy="242" rx="26" ry="6" fill="#8a6a4a"/>`],
 amilin:['وَالْعَامِلِينَ عَلَيْهَا',T3('العاملون عليها','Those who collect it','Wie haar inzamelen'),1,`${person(130,240,1.1,'#147a72')}<rect x="160" y="190" width="60" height="44" rx="6" fill="#f6ecd2" stroke="#7a5a2a" stroke-width="2"/><path d="M168,202h44M168,214h44M168,226h30" stroke="#7a5a2a" stroke-width="2"/>`],
 muallafa:['وَالْمُؤَلَّفَةِ قُلُوبُهُمْ',T3('من تُؤلَّف قلوبهم','Those whose hearts are being brought together','Wier harten worden samengebracht'),1,`${person(110,240,1,'#1d3f86',{mood:'glad'})}${person(190,240,1,'#b8542e',{mood:'glad'})}<path d="M150,150c-10,-9 -20,-16 -20,-24c0,-9 14,-11 20,-2c6,-9 20,-7 20,2c0,8 -10,15 -20,24Z" fill="#d0546a"/>`],
 riqab:['وَفِي الرِّقَابِ',T3('تحرير الرقاب','Freeing captives','Gevangenen bevrijden'),1,`${person(150,240,1.1,'#6a5a4a',{mood:'glad'})}<path d="M100,200a16,10 0 1 0 1,0M200,200a16,10 0 1 0 1,0" stroke="#7a7a7a" stroke-width="5" fill="none"/><path d="M118,200l-10,-10M182,200l10,-10" stroke="#7a7a7a" stroke-width="5"/>`],
 gharimin:['وَالْغَارِمِينَ',T3('المدينون','Those in debt','Wie schulden heeft'),1,`${person(130,240,1.1,'#7a4a2a',{mood:'sad'})}<rect x="170" y="150" width="70" height="80" fill="#f6ecd2" stroke="#7a5a2a" stroke-width="2"/>${AR(205,200,16,'دَيْنٌ','#8a3a1a','text-anchor="middle"')}`],
 sabil:['وَفِي سَبِيلِ اللَّهِ',T3('في سبيل الله','In the cause of Allah','Op de weg van Allah'),1,`<path d="M60,240L150,120L240,240Z" fill="#e8dcc0"/><path d="M150,120V90" stroke="#6a4a2a" stroke-width="3"/><path d="M150,90h30l-8,8l8,8h-30Z" fill="#147a72"/>`],
 ibn:['وَابْنِ السَّبِيلِ',T3('ابن السبيل: مسافر انقطع به الطريق','The stranded traveller','De gestrande reiziger'),1,`${person(150,240,1.1,'#8a6a3a',{mood:'sad'})}<path d="M186,240L196,150" stroke="#6a4a2a" stroke-width="5"/><ellipse cx="100" cy="232" rx="22" ry="14" fill="#a08a6a"/><path d="M0,250H300" stroke="#cdb98f" stroke-width="8" stroke-dasharray="20 14"/>`],
 ghani:['غَنِيٌّ',T3('رجل غنيّ','A rich man','Een rijke man'),0,`${person(150,240,1.2,'#5a2a7a',{mood:'glad'})}${[100,200,120,180].map((x,i)=>coin(x,i<2?220:180,14)).join('')}`],
 qasr:['قَصْرٌ لِصَاحِبِ المَالِ',T3('قصر لصاحب المال نفسه','A palace for the owner of the wealth himself','Een paleis voor de eigenaar van het geld zelf'),0,`<rect x="70" y="130" width="160" height="110" fill="#efe2c2"/>${[70,110,150,190,230].map(x=>`<rect x="${x-10}" y="118" width="20" height="14" fill="#efe2c2"/>`).join('')}<path d="${arch(130,180,40,240)}" fill="#6f4228"/><circle cx="150" cy="110" r="10" fill="#e2ac46"/>`]};
const zkArt=(w,a,given,ok)=>`<rect width="300" height="300" fill="${given?(ok?'#f2e2bc':'#e8cfc0'):'url(#pzwall)'}"/>${given&&ok?glow(150,170,140,.5):''}<rect y="240" width="300" height="60" fill="#cdb98f"/>${a}${AR(150,54,20,w,'#2a1d14','text-anchor="middle"')}${given?coin(250,60,22):''}`;
for(const k in ZK){const [w,lab,ok,a]=ZK[k];
 S['i_zk_'+k]={label:lab,art:zkArt(w,a,0,ok),tap:[{x:150,y:160,r:130,set:'i_zk_'+k+'G'}]};
 S['i_zk_'+k+'G']={label:lab,art:zkArt(w,a,1,ok),tap:[{x:150,y:160,r:130,set:'i_zk_'+k}]}}

NurPZ.scenes(S);
NurPZ.add({id:'islamic-worship',subject:'islamic',start:5,
 title:T3('عبادة بين يديك','Worship in your hands','Aanbidding in je handen'),
 levels:[
 {id:'wudu',grid:[2,3],par:6,diff:0,reveal:'وضوء',
  title:T3('الوضوء بترتيب الآية','Wudu in the order of the verse','De woedoe in de volgorde van het vers'),
  cards:[{id:'head',scene:'i_w_head',at:0},{id:'jug',scene:'i_w_jug',at:1},{id:'face',scene:'i_w_face',at:2},{id:'arms',scene:'i_w_arms',at:3},{id:'mat',scene:'i_w_mat',at:4},{id:'feet',scene:'i_w_feet',at:5}],
  goal:{powered:['face','arms','head','feet','mat']},
  sol:[['move','jug',0],['move','face',1],['move','arms',2],['move','head',5],['move','mat',3]],
  hint:T3('الماء يخرج من الإبريق، ويدخل كل لوحة ويخرج منها في مكان مختلف. رتّب اللوحات كما في الآية: الوجه، ثم اليدان إلى المرفقين، ثم مسح الرأس، ثم القدمان إلى الكعبين، ثم إلى الصلاة.',
   'The water leaves the ewer, and it enters and leaves each panel at a different place. Put the panels in the order of the verse: the face, then the arms to the elbows, then wiping the head, then the feet to the ankles, and then to prayer.',
   'Het water komt uit de kan, en het komt elk paneel op een andere plek binnen en weer uit. Leg de panelen in de volgorde van het vers: het gezicht, dan de armen tot de ellebogen, dan over het hoofd strijken, dan de voeten tot de enkels, en dan naar het gebed.'),
  learn:{h:T3('آية الوضوء','The verse of wudu','Het vers van de woedoe'),
   ar:'يَٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓاْ إِذَا قُمْتُمْ إِلَى ٱلصَّلَوٰةِ فَٱغْسِلُواْ وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى ٱلْمَرَافِقِ وَٱمْسَحُواْ بِرُءُوسِكُمْ وَأَرْجُلَكُمْ إِلَى ٱلْكَعْبَيْنِ',key:'فَٱغْسِلُواْ وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى ٱلْمَرَافِقِ',
   tr:T3('','“O you who believe, when you rise for prayer, wash your faces and your arms up to the elbows, wipe over your heads, and wash your feet up to the ankles.” (Qur’an 5:6)','“O jullie die geloven, wanneer jullie opstaan voor het gebed, wast dan jullie gezicht en jullie armen tot aan de ellebogen, strijkt over jullie hoofd, en wast jullie voeten tot aan de enkels.” (Koran 5:6)'),
   p:T3('أجريتَ الماء على الأعضاء الأربعة بالترتيب الذي ذكرته الآية: غسل الوجه، ثم اليدين إلى المرفقين، ثم مسح الرأس، ثم غسل القدمين إلى الكعبين. ولاحظ أن الرأس يُمسح ولا يُغسل، لذلك مرّ عليه قليل من الماء فقط. وبعد أن تمّ الوضوء وصل الماء إلى سجادة الصلاة: «إذا قمتم إلى الصلاة». وفي السنّة أعمال أخرى في الوضوء، مثل المضمضة والاستنشاق.',
    'You ran the water over the four parts in the order the verse names them: washing the face, then the arms up to the elbows, then wiping over the head, then washing the feet up to the ankles. Notice that the head is wiped, not washed, so only a little water passed over it. When the wudu was complete, the water reached the prayer mat: “when you rise for prayer”. The Sunnah adds more to wudu, such as rinsing the mouth and the nose.',
    'Je liet het water over de vier delen lopen in de volgorde die het vers noemt: het gezicht wassen, dan de armen tot aan de ellebogen, dan over het hoofd strijken, dan de voeten wassen tot aan de enkels. Let op: over het hoofd wordt gestreken, het wordt niet gewassen, daarom ging er maar een beetje water overheen. Toen de woedoe klaar was, bereikte het water het gebedskleed: “wanneer jullie opstaan voor het gebed”. De soenna voegt meer toe aan de woedoe, zoals de mond en de neus spoelen.'),
   src:SRC('القرآن 5:6','Qur’an 5:6','Koran 5:6')}},
 {id:'fitr',grid:[2,3],par:5,diff:0,reveal:'فطر',
  title:T3('صاع قبل صلاة العيد','A saʿ before the ʿEid prayer','Een saʿ voor het ʿied-gebed'),
  cards:[{id:'store',scene:'i_store',at:0},{id:'time',scene:'i_t0',at:1},{id:'mudd',scene:'i_mudd',at:2},{id:'sa',scene:'i_sa',at:3},{id:'fam',scene:'i_fam',at:5}],
  goal:{scene:{fam:'i_famFed'}},keep:['fam','time','store'],
  sol:[['tap','time'],['peel','store','i_dates','sa'],['move','fam',2],['drop','sa','fam']],
  hint:T3('املأ الصاع من التمر أو من الشعير، لا المُدّ الصغير. ثم انقر على السماء حتى يحين وقت زكاة الفطر: ليلة العيد أو صباحه قبل الصلاة. ضع العائلة بجانب السماء، وأعطها الصاع.',
   'Fill the saʿ with dates or with barley, not the small mudd. Then tap the sky until it is time for zakat al-fitr: the night of ʿEid, or the morning before the prayer. Put the family next to the sky and give them the saʿ.',
   'Vul de saʿ met dadels of met gerst, niet de kleine mudd. Tik dan op de lucht tot het tijd is voor de zakat al-fitr: de nacht van het ʿied, of de ochtend voor het gebed. Zet het gezin naast de lucht en geef ze de saʿ.'),
  learn:{h:T3('زكاة الفطر','Zakat al-fitr','Zakat al-fitr'),
   ar:'فَرَضَ رَسُولُ اللَّهِ ﷺ زَكَاةَ الْفِطْرِ صَاعًا مِنْ تَمْرٍ، أَوْ صَاعًا مِنْ شَعِيرٍ عَلَى الْعَبْدِ وَالْحُرِّ، وَالذَّكَرِ وَالأُنْثَى، وَالصَّغِيرِ وَالْكَبِيرِ مِنَ الْمُسْلِمِينَ، وَأَمَرَ بِهَا أَنْ تُؤَدَّى قَبْلَ خُرُوجِ النَّاسِ إِلَى الصَّلاَةِ',key:'صَاعًا مِنْ تَمْرٍ، أَوْ صَاعًا مِنْ شَعِيرٍ',
   tr:T3('','“The Messenger of Allah ﷺ made zakat al-fitr obligatory: one saʿ of dates or one saʿ of barley, on the slave and the free, male and female, young and old among the Muslims, and he ordered that it be given before the people go out to the prayer.”','“De Boodschapper van Allah ﷺ maakte de zakat al-fitr verplicht: één saʿ dadels of één saʿ gerst, voor de slaaf en de vrije, man en vrouw, jong en oud onder de moslims, en hij gebood haar te geven voordat de mensen naar het gebed gaan.”'),
   p:T3('فعلتَ ما في الحديث: ملأتَ صاعًا كاملًا، لا مُدًّا (والمدّ ربع الصاع)، من التمر أو الشعير، ثم أعطيتَه للعائلة قبل أن يخرج الناس إلى صلاة العيد. لهذا لم تقبل العائلة شيئًا قبل ليلة العيد ولا بعد الصلاة. وفي زمن ابن عمر كانوا يعطونها قبل العيد بيوم أو يومين (البخاري 1511). والصاع نحو ثلاثة كيلوغرامات من الطعام، تُخرج عن كل فرد في البيت، صغيرًا كان أو كبيرًا.',
    'You did what the hadith says: you filled a whole saʿ, not a mudd (a mudd is a quarter of a saʿ), with dates or barley, and you gave it to the family before the people went out to the ʿEid prayer. That is why the family took nothing before the night of ʿEid or after the prayer. In the time of Ibn ʿUmar, people gave it a day or two before ʿEid (Bukhari 1511). A saʿ is about three kilograms of food, given for every person in the home, young or old.',
    'Je deed wat de hadith zegt: je vulde een hele saʿ, geen mudd (een mudd is een kwart saʿ), met dadels of gerst, en gaf die aan het gezin voordat de mensen naar het ʿied-gebed gingen. Daarom nam het gezin niets aan vóór de nacht van het ʿied of na het gebed. In de tijd van Ibn ʿUmar gaven de mensen haar een of twee dagen voor het ʿied (Bukhari 1511). Een saʿ is ongeveer drie kilo voedsel, voor iedere persoon in huis, jong of oud.'),
   src:SRC('صحيح البخاري 1503، عن ابن عمر','Sahih al-Bukhari 1503, narrated by Ibn ʿUmar','Sahih al-Bukhari 1503, overgeleverd door Ibn ʿUmar')}},
{id:'adab',grid:[2,3],par:4,diff:0,reveal:'يمين',
  title:T3('سمِّ الله وكُل بيمينك','Say bismillah and eat with your right hand','Zeg bismillah en eet met je rechterhand'),
  cards:[{id:'dish',scene:'i_e_dish',at:0},{id:'handR',scene:'i_e_handR',at:2},{id:'boy',scene:'i_e_boy',at:3},{id:'handL',scene:'i_e_handL',at:4}],
  goal:{scene:{dish:'i_e_dishOn'}},keep:['boy','handR','dish'],
  sol:[['tap','boy'],['move','handR',4],['move','dish',5]],
  hint:T3('في الحديث ثلاثة آداب: انقر على الغلام ليقول «بسم الله»، ثم ضع بعده يده اليمنى لا اليسرى، ثم ضع القصعة قريبة من يده، ليأكل مما يليه.',
   'The hadith teaches three manners. Tap the boy so he says “bismillah”, then put his right hand next to him, not his left, then put the dish close to his hand so he eats from what is near him.',
   'De hadith leert drie manieren. Tik op de jongen zodat hij “bismillah” zegt, zet dan zijn rechterhand naast hem, niet zijn linker, en zet de schaal dicht bij zijn hand zodat hij eet van wat dichtbij is.'),
  learn:{h:T3('آداب الطعام','The manners of eating','De manieren van eten'),
   ar:'يَا غُلاَمُ سَمِّ اللَّهَ، وَكُلْ بِيَمِينِكَ، وَكُلْ مِمَّا يَلِيكَ',key:'سَمِّ اللَّهَ، وَكُلْ بِيَمِينِكَ، وَكُلْ مِمَّا يَلِيكَ',
   tr:T3('','“Young boy, say the name of Allah, eat with your right hand, and eat from what is near you.”','“Jongen, noem de naam van Allah, eet met je rechterhand, en eet van wat dicht bij je is.”'),
   p:T3('فعلتَ الآداب الثلاثة بالترتيب: قال الغلام «بسم الله»، ثم أكل بيده اليمنى، ثم أكل من الجهة التي تليه من القصعة. قال عمر بن أبي سلمة: كنت غلامًا في حِجر رسول الله ﷺ، وكانت يدي تطيش في الصحفة، فقال لي هذا. ثم قال: «فما زالت تلك طِعمتي بعد»، أي بقي يأكل هكذا طول حياته.',
    'You did the three manners in order: the boy said “bismillah”, then he ate with his right hand, then he ate from the side of the dish nearest him. ʿUmar ibn Abī Salama said: I was a boy in the care of the Messenger of Allah ﷺ, and my hand used to wander all over the dish, so he said this to me. He added: “That remained my way of eating ever after.”',
    'Je deed de drie manieren op volgorde: de jongen zei “bismillah”, at met zijn rechterhand, en at van de kant van de schaal die het dichtst bij hem was. ʿUmar ibn Abī Salama vertelde: ik was een jongen onder de zorg van de Boodschapper van Allah ﷺ, en mijn hand ging overal in de schaal, toen zei hij dit tegen mij. Hij voegde toe: “Zo ben ik daarna altijd blijven eten.”'),
   src:SRC('صحيح البخاري 5376، عن عمر بن أبي سلمة','Sahih al-Bukhari 5376, narrated by ʿUmar ibn Abī Salama','Sahih al-Bukhari 5376, overgeleverd door ʿUmar ibn Abī Salama')}},
 {id:'sai',grid:[2,3],par:10,diff:0,reveal:'سعي',
  title:T3('سبع مرات بين الصفا والمروة','Seven times between Ṣafā and Marwa','Zeven keer tussen Ṣafā en Marwa'),
  cards:[{id:'marwa',scene:'i_marwa',at:0},{id:'valley',scene:'i_v',at:1},{id:'safa',scene:'i_safa',at:2},{id:'skin',scene:'i_z',at:3}],
  goal:{scene:{skin:'i_zF'}},keep:['safa','valley','marwa','skin'],
  sol:[['move','safa',0],['move','skin',4],['tap','valley'],['tap','valley'],['tap','valley'],['tap','valley'],['tap','valley'],['tap','valley'],['tap','valley']],
  hint:T3('ضع الصفا على يسار الوادي، والمروة على يمينه. ثم انقر على الوادي لتسعى هاجر بين الجبلين، سبع مرات، والقربة الفارغة تحت الوادي.',
   'Put aṣ-Ṣafā on the left of the valley and al-Marwa on its right. Then tap the valley so Hājar runs between the two hills, seven times, with the empty water-skin below the valley.',
   'Zet aṣ-Ṣafā links van het dal en al-Marwa rechts ervan. Tik dan op het dal zodat Hājar tussen de twee heuvels rent, zeven keer, met de lege waterzak onder het dal.'),
  learn:{h:T3('أصل السعي','Where the saʿy comes from','Waar de saʿy vandaan komt'),
   ar:'ثُمَّ أَتَتِ الْمَرْوَةَ، فَقَامَتْ عَلَيْهَا وَنَظَرَتْ هَلْ تَرَى أَحَدًا، فَلَمْ تَرَ أَحَدًا، فَفَعَلَتْ ذَلِكَ سَبْعَ مَرَّاتٍ. قَالَ النَّبِيُّ ﷺ: «فَذَلِكَ سَعْيُ النَّاسِ بَيْنَهُمَا»',key:'فَذَلِكَ سَعْيُ النَّاسِ بَيْنَهُمَا',
   tr:T3('','“Then she came to al-Marwa, stood on it and looked to see whether she could see anyone, and she saw no one. She did that seven times.” The Prophet ﷺ said: “That is the running of the people between them.”','“Toen kwam ze bij al-Marwa, ging erop staan en keek of ze iemand zag, maar ze zag niemand. Dat deed ze zeven keer.” De Profeet ﷺ zei: “Dat is het lopen van de mensen tussen die twee.”'),
   p:T3('سعيتَ مع هاجر سبع مرات بين الصفا والمروة، تبحث عمّن يعينها وقد نفد الماء. فلمّا بلغت المروة في المرة السابعة سمعت صوتًا، فإذا الملَك عند موضع زمزم، فنبع الماء. ولهذا يسعى الحجّاج والمعتمرون اليوم سبعة أشواط بين الجبلين. قال الله تعالى: «إِنَّ ٱلصَّفَا وَٱلْمَرْوَةَ مِن شَعَآئِرِ ٱللَّهِ» (2:158).',
    'You ran with Hājar seven times between aṣ-Ṣafā and al-Marwa, looking for help after the water had run out. When she reached al-Marwa the seventh time she heard a voice, and there was the angel at the place of Zamzam, and the water sprang up. That is why pilgrims today walk seven rounds between the two hills. Allah says: “Indeed aṣ-Ṣafā and al-Marwa are among the symbols of Allah” (2:158).',
    'Je rende met Hājar zeven keer tussen aṣ-Ṣafā en al-Marwa, op zoek naar hulp toen het water op was. Toen ze voor de zevende keer al-Marwa bereikte, hoorde ze een stem, en daar was de engel bij de plek van Zamzam, en het water sprong op. Daarom lopen pelgrims vandaag zeven rondes tussen de twee heuvels. Allah zegt: “Voorwaar, aṣ-Ṣafā en al-Marwa behoren tot de tekenen van Allah” (2:158).'),
   src:SRC('صحيح البخاري 3364، عن ابن عباس؛ القرآن 2:158','Sahih al-Bukhari 3364, narrated by Ibn ʿAbbās; Qur’an 2:158','Sahih al-Bukhari 3364, overgeleverd door Ibn ʿAbbās; Koran 2:158')}},
 {id:'jumua',grid:[2,3],par:8,diff:1,reveal:'جمعة',
  title:T3('فاسعوا إلى ذكر الله','Hasten to the remembrance of Allah','Haast je naar het gedenken van Allah'),
  cards:[{id:'mosque',scene:'i_f_mosque',at:0},{id:'shop',scene:'i_f_shop',at:1},{id:'min',scene:'i_f_min',at:2},{id:'field',scene:'i_f_field',at:3},{id:'road',scene:'i_f_road',at:4}],
  goal:{scene:{field:'i_f_fieldOn'}},
  sol:[['move','min',0],['move','mosque',5],['move','field',2],['move','shop',3],['tap','min'],['tap','mosque']],
  hint:T3('ضع الدكّان تحت المئذنة، والطريق بعده، ثم المسجد. انقر على المئذنة ليُنادى للصلاة، فيترك التاجر البيع ويمشي إلى المسجد. وبعد الصلاة انقر على المسجد، ليخرج الناس إلى الأرض فوقه.',
   'Put the shop under the minaret, then the road, then the mosque. Tap the minaret for the call to prayer, and the trader leaves his selling and walks to the mosque. After the prayer, tap the mosque so the people go out into the land above it.',
   'Zet de winkel onder de minaret, dan de weg, dan de moskee. Tik op de minaret voor de oproep tot het gebed, dan laat de handelaar zijn verkoop liggen en loopt naar de moskee. Tik na het gebed op de moskee, zodat de mensen het land erboven in gaan.'),
  learn:{h:T3('يوم الجمعة','The day of Jumuʿa','De dag van Jumuʿa'),
   ar:'إِذَا نُودِيَ لِلصَّلَوٰةِ مِن يَوْمِ ٱلْجُمُعَةِ فَٱسْعَوْاْ إِلَىٰ ذِكْرِ ٱللَّهِ وَذَرُواْ ٱلْبَيْعَ ۚ ... فَإِذَا قُضِيَتِ ٱلصَّلَوٰةُ فَٱنتَشِرُواْ فِي ٱلْأَرْضِ وَٱبْتَغُواْ مِن فَضْلِ ٱللَّهِ',key:'فَٱسْعَوْاْ إِلَىٰ ذِكْرِ ٱللَّهِ وَذَرُواْ ٱلْبَيْعَ',
   tr:T3('','“When the call is made for the prayer on the day of Jumuʿa, hasten to the remembrance of Allah and leave trade … And when the prayer is over, spread through the land and seek the bounty of Allah.” (Qur’an 62:9–10)','“Wanneer er op de dag van Jumuʿa tot het gebed wordt opgeroepen, haast je dan naar het gedenken van Allah en laat de handel … En wanneer het gebed voorbij is, verspreid je dan over het land en zoek de gunst van Allah.” (Koran 62:9–10)'),
   p:T3('فعلتَ ما في الآيتين بالترتيب: نودي للصلاة، فترك التاجر البيع وأغلق دكّانه وسعى إلى المسجد. ولمّا قُضيت الصلاة انتشر الناس في الأرض يطلبون رزقهم. فالآية لا تمنع التجارة، بل تجعل لها وقتًا: تُترك عند النداء، وتعود بعد الصلاة.',
    'You did what the two verses say, in order: the call was made, so the trader left his selling, closed his shop and hurried to the mosque. When the prayer was over, the people spread through the land to seek their living. The verse does not forbid trade; it gives it a time: it stops at the call and starts again after the prayer.',
    'Je deed wat de twee verzen zeggen, op volgorde: de oproep klonk, dus de handelaar liet zijn verkoop liggen, sloot zijn winkel en haastte zich naar de moskee. Toen het gebed voorbij was, verspreidden de mensen zich over het land om hun brood te verdienen. Het vers verbiedt handel niet, het geeft er een tijd aan: ze stopt bij de oproep en begint weer na het gebed.'),
   src:SRC('القرآن 62:9 و62:10','Qur’an 62:9–10','Koran 62:9–10')}},
{id:'tawaf',grid:[2,3],par:10,diff:1,reveal:'طواف',
  title:T3('وليطّوّفوا بالبيت العتيق','Let them go around the Ancient House','Laat hen rondgaan om het Oude Huis'),
  cards:[{id:'maqam',scene:'i_t_m',at:0},{id:'kaaba',scene:'i_t_k',at:1},{id:'wrong',scene:'i_t_wrong',at:3},{id:'start',scene:'i_t_start',at:5}],
  goal:{scene:{maqam:'i_t_mOn'}},keep:['start','kaaba','maqam'],
  sol:[['move','start',0],['move','maqam',4],['tap','kaaba'],['tap','kaaba'],['tap','kaaba'],['tap','kaaba'],['tap','kaaba'],['tap','kaaba'],['tap','kaaba']],
  hint:T3('الطواف يبدأ من ركن الحجر الأسود، والكعبة عن يسارك. اختر الحاجّ الذي يمشي كذلك وضعه على يسار الكعبة، ثم انقر على الكعبة لكل شوط حتى السابع. وضع مقام إبراهيم تحت الكعبة، ليصلّي الحاجّ خلفه ركعتين.',
   'Ṭawāf starts at the Black Stone corner, with the Kaaba on your left. Pick the pilgrim who walks that way and put him on the left of the Kaaba, then tap the Kaaba once for each round up to the seventh. Put the Station of Ibrāhīm below the Kaaba, so the pilgrim prays two rakʿas behind it.',
   'De ṭawāf begint bij de hoek van de Zwarte Steen, met de Kaaba aan je linkerkant. Kies de pelgrim die zo loopt en zet hem links van de Kaaba, tik dan op de Kaaba voor elke ronde tot de zevende. Zet de Plaats van Ibrāhīm onder de Kaaba, zodat de pelgrim erachter twee rakʿa bidt.'),
  learn:{h:T3('الطواف بالبيت','Going around the House','Rondgaan om het Huis'),
   ar:'قَدِمَ النَّبِيُّ ﷺ فَطَافَ بِالْبَيْتِ سَبْعًا، وَصَلَّى خَلْفَ الْمَقَامِ رَكْعَتَيْنِ',key:'فَطَافَ بِالْبَيْتِ سَبْعًا',
   tr:T3('','“The Prophet ﷺ arrived, went around the House seven times, and prayed two rakʿas behind the Maqām.”','“De Profeet ﷺ kwam aan, ging zeven keer rond het Huis, en bad twee rakʿa achter de Maqām.”'),
   p:T3('طفتَ سبعة أشواط تبدأ كلّها من ركن الحجر الأسود، والكعبة عن يسارك، ثم صلّيت ركعتين خلف مقام إبراهيم، كما فعل النبي ﷺ. والحاجّ الآخر كان يمشي والكعبة عن يمينه، فلم يبدأ طوافه. قال الله تعالى: «وَلْيَطَّوَّفُوا بِالْبَيْتِ الْعَتِيقِ».',
    'You went around seven times, each round starting at the Black Stone corner with the Kaaba on your left, then prayed two rakʿas behind the Station of Ibrāhīm, as the Prophet ﷺ did. The other pilgrim was walking with the Kaaba on his right, so his ṭawāf never began. Allah says: “And let them go around the Ancient House” (Qur’an 22:29).',
    'Je ging zeven keer rond, elke ronde vanaf de hoek van de Zwarte Steen met de Kaaba aan je linkerkant, en bad daarna twee rakʿa achter de Plaats van Ibrāhīm, zoals de Profeet ﷺ deed. De andere pelgrim liep met de Kaaba aan zijn rechterkant, dus zijn ṭawāf begon nooit. Allah zegt: “En laat hen rondgaan om het Oude Huis” (Koran 22:29).'),
   src:SRC('صحيح البخاري 395، عن ابن عمر؛ القرآن 22:29','Sahih al-Bukhari 395, narrated by Ibn ʿUmar; Qur’an 22:29','Sahih al-Bukhari 395, overgeleverd door Ibn ʿUmar; Koran 22:29')}},
 {id:'hilal',grid:[2,3],par:6,diff:1,reveal:'هلال',
  title:T3('صوموا لرؤيته وأفطروا لرؤيته','Fast when you see it, end the fast when you see it','Vast als je haar ziet, stop als je haar ziet'),
  cards:[{id:'clear',scene:'i_m_clear',at:0},{id:'cal',scene:'i_m_cal',at:1},{id:'eid',scene:'i_m_eid',at:2},{id:'fast',scene:'i_m_fast',at:3},{id:'cloud',scene:'i_m_cloud',at:4}],
  goal:{scene:{fast:'i_m_fastOn',eid:'i_m_eidOn'}},keep:['cloud','cal','fast','clear','eid'],
  sol:[['move','cloud',0],['move','fast',2],['move','eid',5],['tap','cal'],['tap','clear']],
  hint:T3('في الصف الأعلى: آخر شعبان والغيم يحجب الهلال، فضع الغيم بجانب التقويم وأكمل شعبان ثلاثين يومًا، ثم يبدأ رمضان. وفي الصف الأسفل: آخر رمضان والسماء صافية، فانقر لترى الهلال، فيأتي العيد بجانبه.',
   'Top row: the end of Shaʿbān, and clouds hide the new moon. Put the clouds next to the calendar and complete Shaʿbān as thirty days, then Ramaḍān begins. Bottom row: the end of Ramaḍān under a clear sky. Tap it to see the new moon, and ʿĪd comes next to it.',
   'Bovenste rij: het eind van Shaʿbān, en wolken verbergen de nieuwe maan. Zet de wolken naast de kalender en maak Shaʿbān vol tot dertig dagen, dan begint Ramaḍān. Onderste rij: het eind van Ramaḍān onder een heldere hemel. Tik erop om de nieuwe maan te zien, en ʿĪd komt ernaast.'),
  learn:{h:T3('رؤية الهلال','Seeing the new moon','De nieuwe maan zien'),
   ar:'صُومُوا لِرُؤْيَتِهِ، وَأَفْطِرُوا لِرُؤْيَتِهِ، فَإِنْ غُبِّيَ عَلَيْكُمْ فَأَكْمِلُوا عِدَّةَ شَعْبَانَ ثَلاَثِينَ',key:'فَأَكْمِلُوا عِدَّةَ شَعْبَانَ ثَلاَثِينَ',
   tr:T3('','“Fast when you see it, and stop fasting when you see it. If it is hidden from you, complete the count of Shaʿbān as thirty.”','“Vast wanneer je haar ziet, en stop met vasten wanneer je haar ziet. Als ze voor jullie verborgen is, maak dan de telling van Shaʿbān vol tot dertig.”'),
   p:T3('الشهر الهجري تسعة وعشرون يومًا أو ثلاثون. في المرة الأولى حجب الغيم الهلال، فلم تبدأ الصيام بالتخمين، بل أكملتَ شعبان ثلاثين يومًا، فبدأ رمضان بعده يقينًا. وفي المرة الثانية رأيتَ هلال شوّال بعينك، فأفطرتَ وجاء العيد.',
    'An Islamic month has twenty-nine or thirty days. The first time, clouds hid the new moon, so you did not start fasting on a guess: you completed Shaʿbān as thirty days, and then Ramaḍān began for certain. The second time you saw the new moon of Shawwāl with your own eyes, so the fast ended and ʿĪd came.',
    'Een islamitische maand heeft negenentwintig of dertig dagen. De eerste keer verborgen wolken de nieuwe maan, dus je begon niet te vasten op een gok: je maakte Shaʿbān vol tot dertig dagen, en toen begon Ramaḍān zeker. De tweede keer zag je de nieuwe maan van Shawwāl met je eigen ogen, dus het vasten stopte en ʿĪd kwam.'),
   src:SRC('صحيح البخاري 1909، عن أبي هريرة','Sahih al-Bukhari 1909, narrated by Abū Hurayra','Sahih al-Bukhari 1909, overgeleverd door Abū Hurayra')}},
 {id:'tayammum',grid:[2,4],par:8,diff:1,reveal:'تيمم',
  title:T3('فلم تجدوا ماء فتيمّموا','If you find no water, use clean earth','Vind je geen water, gebruik dan schone aarde'),
  cards:[{id:'face',scene:'i_y_face',at:0},{id:'ewer',scene:'i_y_ewer',at:1},{id:'head',scene:'i_y_head',at:2},{id:'earth',scene:'i_y_earth',at:3},{id:'hands',scene:'i_y_hands',at:4},{id:'mat',scene:'i_y_mat',at:5},{id:'feet',scene:'i_y_feet',at:6}],
  goal:{scene:{mat:'i_y_matOn'}},keep:['ewer','earth','face','hands','mat'],
  sol:[['move','ewer',0],['move','earth',1],['move','face',2],['move','hands',3],['move','mat',7],['tap','ewer'],['tap','earth']],
  hint:T3('انقر على الإبريق: لا ماء فيه. ضع بجانبه التراب النظيف وانقر عليه لتضرب الأرض بكفّيك، ثم الوجه، ثم اليدين، والسجادة تحت اليدين. مسح الرأس وغسل الرجلين للوضوء بالماء، لا للتيمّم.',
   'Tap the jug: there is no water in it. Put the clean earth next to it and tap it to strike the ground with your palms, then the face, then the hands, with the prayer mat under the hands. Wiping the head and washing the feet are for wudu with water, not for tayammum.',
   'Tik op de kan: er zit geen water in. Zet de schone aarde ernaast en tik erop om met je handpalmen op de grond te slaan, dan het gezicht, dan de handen, met het gebedskleed onder de handen. Over het hoofd wrijven en de voeten wassen horen bij wudu met water, niet bij tayammum.'),
  learn:{h:T3('التيمّم','Tayammum','Tayammum'),
   ar:'فَلَمْ تَجِدُواْ مَآءً فَتَيَمَّمُواْ صَعِيدًا طَيِّبًا فَٱمْسَحُواْ بِوُجُوهِكُمْ وَأَيْدِيكُم مِّنْهُ ۚ مَا يُرِيدُ ٱللَّهُ لِيَجْعَلَ عَلَيْكُم مِّنْ حَرَجٍ',key:'فَتَيَمَّمُواْ صَعِيدًا طَيِّبًا',
   tr:T3('','“… and you find no water, then turn to clean earth and wipe your faces and hands with it. Allah does not want to make things hard for you.” (Qur’an 5:6)','“… en je vindt geen water, wend je dan tot schone aarde en wrijf ermee over je gezicht en handen. Allah wil het jullie niet moeilijk maken.” (Koran 5:6)'),
   p:T3('لم يكن في الإبريق ماء، فضربتَ الأرض الطيّبة بكفّيك، ثم مسحتَ وجهك، ثم يديك، فصلّيت. وهكذا علّم النبي ﷺ عمّار بن ياسر: ضرب بكفّيه الأرض، ونفخ فيهما، ثم مسح بهما وجهه وكفّيه. والتيمّم عضوان فقط، فمسح الرأس وغسل الرجلين يبقيان للوضوء بالماء.',
    'There was no water in the jug, so you struck the clean earth with your palms, wiped your face, then your hands, and prayed. That is how the Prophet ﷺ taught ʿAmmār ibn Yāsir: he struck the earth with his palms, blew on them, then wiped his face and hands with them. Tayammum is only two parts, so wiping the head and washing the feet stay for wudu with water.',
    'Er zat geen water in de kan, dus je sloeg met je handpalmen op de schone aarde, wreef over je gezicht en dan je handen, en bad. Zo leerde de Profeet ﷺ het aan ʿAmmār ibn Yāsir: hij sloeg met zijn handpalmen op de aarde, blies erop, en wreef er toen over zijn gezicht en handen. Tayammum is maar twee delen, dus over het hoofd wrijven en de voeten wassen blijven voor wudu met water.'),
   src:SRC('القرآن 5:6؛ صحيح البخاري 338، عن عمّار بن ياسر','Qur’an 5:6; Sahih al-Bukhari 338, narrated by ʿAmmār ibn Yāsir','Koran 5:6; Sahih al-Bukhari 338, overgeleverd door ʿAmmār ibn Yāsir')}},
 {id:'qasr',grid:[2,3],par:4,diff:1,reveal:'قصر',
  title:T3('صلاة المسافر','The traveller’s prayer','Het gebed van de reiziger'),
  cards:[{id:'road',scene:'i_q_road',at:0},{id:'f',scene:'i_q_f',at:1},{id:'d',scene:'i_q_d',at:2},{id:'a',scene:'i_q_a',at:3},{id:'m',scene:'i_q_m',at:4},{id:'i',scene:'i_q_i',at:5}],
  goal:{scene:{f:'i_q_fS',d:'i_q_d2',a:'i_q_a2',m:'i_q_mS',i:'i_q_i2'},powered:['f','d','a','m','i']},keep:['road','f','d','a','m','i'],
  sol:[['tap','d'],['tap','a'],['tap','i']],
  hint:T3('المسافر يقصر الصلاة: انقر على كل صلاة تُقصر في السفر لتصير ركعتين. لكن انتبه: ليست كل الصلوات تُقصر. الصلاة التي لا تُقصر تحجب الطريق إذا قصرتَها.',
   'A traveller shortens the prayer: tap each prayer that is shortened on a journey to make it two rakʿas. But careful: not every prayer is shortened. A prayer that is not shortened blocks the road if you shorten it.',
   'Een reiziger kort het gebed in: tik op elk gebed dat op reis wordt ingekort om er twee rakʿa van te maken. Maar let op: niet elk gebed wordt ingekort. Een gebed dat niet wordt ingekort blokkeert de weg als je het toch inkort.'),
  learn:{h:T3('قصر الصلاة','Shortening the prayer','Het gebed inkorten'),
   ar:'فُرِضَتِ الصَّلاَةُ رَكْعَتَيْنِ، ثُمَّ هَاجَرَ النَّبِيُّ ﷺ فَفُرِضَتْ أَرْبَعًا، وَتُرِكَتْ صَلاَةُ السَّفَرِ عَلَى الأُولَى',key:'وَتُرِكَتْ صَلاَةُ السَّفَرِ عَلَى الأُولَى',
   tr:T3('','“The prayer was first made two rakʿas. Then the Prophet ﷺ migrated, and it was made four, and the prayer of the journey was left as it first was.”','“Het gebed werd eerst opgelegd als twee rakʿa. Toen trok de Profeet ﷺ weg naar Medina, en het werd vier, en het gebed op reis bleef zoals het eerst was.”'),
   p:T3('قصرتَ الظهر والعصر والعشاء من أربع إلى ركعتين، وتركتَ الفجر ركعتين والمغرب ثلاثًا كما هما. فالقصر للرباعية وحدها. قالت عائشة رضي الله عنها: كانت الصلاة ركعتين، ثم زيد في صلاة المقيم وبقيت صلاة المسافر على أصلها. وقال الله تعالى: «وَإِذَا ضَرَبْتُمْ فِي الْأَرْضِ فَلَيْسَ عَلَيْكُمْ جُنَاحٌ أَن تَقْصُرُوا مِنَ الصَّلَاةِ».',
    'You shortened Dhuhr, ʿAṣr and ʿIshāʾ from four to two rakʿas, and left Fajr at two and Maghrib at three, as they are. Only the four-rakʿa prayers are shortened. ʿĀʾisha said: the prayer was two rakʿas, then it was increased for those at home, and the traveller’s prayer stayed as it first was. Allah says: “When you travel in the land, there is no blame on you for shortening the prayer” (Qur’an 4:101).',
    'Je kortte Dhuhr, ʿAṣr en ʿIshāʾ in van vier naar twee rakʿa, en liet Fajr op twee en Maghrib op drie, zoals ze zijn. Alleen de gebeden van vier rakʿa worden ingekort. ʿĀʾisha zei: het gebed was twee rakʿa, toen werd het verlengd voor wie thuis is, en het gebed van de reiziger bleef zoals het eerst was. Allah zegt: “Wanneer jullie door het land reizen, is het geen zonde om het gebed in te korten” (Koran 4:101).'),
   src:SRC('صحيح البخاري 3935، عن عائشة؛ القرآن 4:101','Sahih al-Bukhari 3935, narrated by ʿĀʾisha; Qur’an 4:101','Sahih al-Bukhari 3935, overgeleverd door ʿĀʾisha; Koran 4:101')}},
 {id:'ushr',grid:[2,4],par:9,diff:2,reveal:'عشر',
  title:T3('وآتوا حقّه يوم حصاده','Give its due on the day of harvest','Geef wat het toekomt op de dag van de oogst'),
  cards:[{id:'nisf',scene:'i_z_nisf',at:0},{id:'cloud',scene:'i_z_cloud',at:1},{id:'p1',scene:'i_z_poor',at:2},{id:'cr',scene:'i_z_c_rain',at:3},
   {id:'ushr',scene:'i_z_ushr',at:4},{id:'cn',scene:'i_z_c_nadh',at:5},{id:'well',scene:'i_z_well',at:6},{id:'p2',scene:'i_z_poor',at:7}],
  goal:{scene:{p1:'i_z_poorOn',p2:'i_z_poorOn'}},keep:['cloud','cr','ushr','p1','well','cn','nisf','p2'],
  sol:[['move','cloud',0],['move','cr',1],['move','ushr',2],['move','p1',3],['move','well',4],['tap','cr'],['tap','cn']],
  hint:T3('في كل صفّ: الماء، ثم الزرع، ثم نصيب الزكاة، ثم الأسرة الفقيرة. الزرع الذي يسقيه المطر زكاته العشر، والذي يُسقى من البئر بالبعير زكاته نصف العشر. وانقر على الزرع حين ينضج لتحصده.',
   'In each row: the water, then the field, then the zakat share, then the poor family. A field watered by the rain gives a tenth; a field watered from the well by a camel gives half a tenth. Tap each field when it is ripe to harvest it.',
   'In elke rij: het water, dan het veld, dan het zakat-deel, dan het arme gezin. Een veld dat de regen water geeft, geeft een tiende; een veld dat water krijgt uit de put met een kameel, geeft een halve tiende. Tik op elk veld als het rijp is om het te oogsten.'),
  learn:{h:T3('زكاة الزروع','The zakat of crops','De zakat van gewassen'),
   ar:'فِيمَا سَقَتِ السَّمَاءُ وَالْعُيُونُ أَوْ كَانَ عَثَرِيًّا الْعُشْرُ، وَمَا سُقِيَ بِالنَّضْحِ نِصْفُ الْعُشْرِ',key:'الْعُشْرُ · نِصْفُ الْعُشْرِ',
   tr:T3('','“On what is watered by the sky, by springs, or by its own roots: a tenth. On what is watered by drawing water: half a tenth.”','“Op wat water krijgt van de hemel, van bronnen, of door zijn eigen wortels: een tiende. Op wat water krijgt doordat het wordt opgehaald: een halve tiende.”'),
   p:T3('حصدتَ الزرعين في يوم الحصاد، وأخرجتَ من زرع المطر العشر، ومن زرع البئر نصف العشر. فالذي سقاه الله بالمطر بلا تعب زكاته أكثر، والذي تعب صاحبه في سقيه بالبعير والدلو زكاته أقلّ. وهذا من عدل الشريعة. وقال الله تعالى: «كُلُوا مِن ثَمَرِهِ إِذَا أَثْمَرَ وَآتُوا حَقَّهُ يَوْمَ حَصَادِهِ».',
    'You harvested both fields on harvest day, gave a tenth from the rain-watered field and half a tenth from the well-watered field. The field Allah watered with rain at no cost gives more; the field its owner worked hard to water with a camel and bucket gives less. That is the fairness of the law. Allah says: “Eat of its fruit when it bears fruit, and give its due on the day of its harvest” (Qur’an 6:141).',
    'Je oogstte beide velden op de oogstdag, en gaf een tiende van het regenveld en een halve tiende van het putveld. Het veld dat Allah zonder moeite met regen water gaf, geeft meer; het veld dat de eigenaar met kameel en emmer moeizaam water gaf, geeft minder. Dat is de rechtvaardigheid van de wet. Allah zegt: “Eet van de vruchten als ze vrucht dragen, en geef wat het toekomt op de dag van de oogst” (Koran 6:141).'),
   src:SRC('صحيح البخاري 1483، عن ابن عمر؛ القرآن 6:141','Sahih al-Bukhari 1483, narrated by Ibn ʿUmar; Qur’an 6:141','Sahih al-Bukhari 1483, overgeleverd door Ibn ʿUmar; Koran 6:141')}},
{id:'adhan',grid:[2,5],par:5,diff:1,reveal:'أذان',
  title:T3('يشفع الأذان ويوتر الإقامة','The adhan in pairs, the iqama single','De adhan in paren, de iqama enkel'),
  cards:[{id:'hA',scene:'i_ad_hA',at:0},{id:'a0',scene:'i_ad_0_1',at:1},{id:'a1',scene:'i_ad_1_2',at:2},{id:'a2',scene:'i_ad_2_1',at:3},{id:'a3',scene:'i_ad_3_2',at:4},
   {id:'hI',scene:'i_ad_hI',at:5},{id:'q0',scene:'i_ad_0_2',at:6},{id:'q1',scene:'i_ad_1_1',at:7},{id:'q2',scene:'i_ad_2_1',at:8},{id:'q3',scene:'i_ad_3_2',at:9}],
  goal:{powered:['a0','a1','a2','a3','q0','q1','q2','q3']},
  sol:[['tap','a0'],['tap','a2'],['tap','q0'],['tap','q3']],
  hint:T3('في الصف الأعلى الأذان، وفي الأسفل الإقامة. انقر على كل جملة لتغيّر عدد مرّاتها: في الأذان تُقال كل جملة مرّتين، وفي الإقامة مرّة واحدة.',
   'The top row is the adhan, the bottom row the iqama. Tap each phrase to change how many times it is said: in the adhan each phrase is said twice, in the iqama once.',
   'De bovenste rij is de adhan, de onderste de iqama. Tik op elke zin om te veranderen hoe vaak hij gezegd wordt: in de adhan wordt elke zin twee keer gezegd, in de iqama één keer.'),
  learn:{h:T3('الأذان والإقامة','The adhan and the iqama','De adhan en de iqama'),
   ar:'فَأُمِرَ بِلاَلٌ أَنْ يَشْفَعَ الأَذَانَ وَأَنْ يُوتِرَ الإِقَامَةَ',key:'يَشْفَعَ الأَذَانَ وَيُوتِرَ الإِقَامَةَ',
   tr:T3('','“Bilāl was told to say the adhan in pairs and the iqama singly.”','“Bilāl kreeg opdracht de adhan in paren te zeggen en de iqama enkel.”'),
   p:T3('جعلتَ جُمل الأذان مثنى مثنى، وجمل الإقامة واحدة واحدة. الأذان نداء للناس البعيدين ليأتوا إلى المسجد، فيكرّر المؤذّن ليسمعوا، والإقامة إعلام للحاضرين بأن الصلاة تبدأ الآن، فتكون أقصر. قال أنس: لمّا كثر الناس أرادوا علامة يعرفون بها وقت الصلاة، فأُمر بلال بذلك.',
    'You made the adhan phrases come in pairs and the iqama phrases one by one. The adhan calls people who are far away to come to the mosque, so the muʾadhdhin repeats so they hear. The iqama tells those already there that the prayer starts now, so it is shorter. Anas said: when the people grew many, they wanted a sign to know the prayer time, and Bilāl was told to do this. (In the iqama, “qad qāmati ṣ-ṣalāh”, the prayer has begun, is said twice.)',
    'Je zette de zinnen van de adhan in paren en die van de iqama één voor één. De adhan roept mensen die ver weg zijn naar de moskee, dus de muʾadhdhin herhaalt zodat ze het horen. De iqama zegt tegen wie er al is dat het gebed nu begint, dus is hij korter. Anas zei: toen de mensen talrijk werden, wilden ze een teken om de gebedstijd te kennen, en Bilāl kreeg deze opdracht. (In de iqama wordt “qad qāmati ṣ-ṣalāh”, het gebed is begonnen, twee keer gezegd.)'),
   src:SRC('صحيح البخاري 605، عن أنس بن مالك','Sahih al-Bukhari 605, narrated by Anas ibn Mālik','Sahih al-Bukhari 605, overgeleverd door Anas ibn Mālik')}},
 {id:'saff',grid:[2,4],par:5,diff:1,reveal:'صف',
  title:T3('سوّوا صفوفكم','Straighten your rows','Maak jullie rijen recht'),
  cards:[{id:'w4',scene:'i_sf_w4lvl',at:0},{id:'imam',scene:'i_sf_imam',at:1},{id:'w1',scene:'i_sf_w1behind',at:4},{id:'w2',scene:'i_sf_w2lvl',at:5},{id:'w3',scene:'i_sf_w3ahead',at:7}],
  goal:{powered:['w1','w2','w3','w4']},keep:['imam','w1','w2','w3','w4'],
  sol:[['move','w4',6],['tap','w1'],['tap','w3'],['tap','w3']],
  hint:T3('الصفّ خلف الإمام. سُدّ الفُرجة في الصف، وانقر على كل مصلٍّ متقدّم أو متأخّر حتى يقف كتفًا بكتف مع إخوانه.',
   'The row is behind the imam. Fill the gap in the row, and tap each worshipper who stands ahead or behind until he stands shoulder to shoulder with the others.',
   'De rij staat achter de imam. Vul het gat in de rij, en tik op elke biddende die vóór of achter staat tot hij schouder aan schouder staat met de anderen.'),
  learn:{h:T3('تسوية الصفوف','Straight rows','Rechte rijen'),
   ar:'سَوُّوا صُفُوفَكُمْ فَإِنَّ تَسْوِيَةَ الصُّفُوفِ مِنْ إِقَامَةِ الصَّلاَةِ',key:'سَوُّوا صُفُوفَكُمْ',
   tr:T3('','“Straighten your rows, for straightening the rows is part of establishing the prayer.”','“Maak jullie rijen recht, want het rechtmaken van de rijen hoort bij het goed verrichten van het gebed.”'),
   p:T3('سددتَ الفرجة، وأرجعتَ المتقدّم وقدّمتَ المتأخّر، حتى صار الصفّ خطًّا واحدًا كتفًا بكتف. فالصلاة في جماعة ليست أن يقف الناس قرب بعضهم فقط، بل أن يقفوا صفًّا مستويًا متراصًّا، فهذا من إقامة الصلاة.',
    'You filled the gap, brought the one ahead back and the one behind forward, until the row was one straight line, shoulder to shoulder. Praying together is not only standing near each other: it is standing in one straight, close row, and that is part of establishing the prayer.',
    'Je vulde het gat, haalde wie vóór stond terug en wie achter stond naar voren, tot de rij één rechte lijn was, schouder aan schouder. Samen bidden is niet alleen dicht bij elkaar staan: het is in één rechte, gesloten rij staan, en dat hoort bij het goed verrichten van het gebed.'),
   src:SRC('صحيح البخاري 723، عن أنس بن مالك','Sahih al-Bukhari 723, narrated by Anas ibn Mālik','Sahih al-Bukhari 723, overgeleverd door Anas ibn Mālik')}},
 {id:'sujud',grid:[2,4],par:6,diff:1,reveal:'سجود',
  title:T3('على سبعة أعظم','On seven bones','Op zeven botten'),
  cards:[{id:'start',scene:'i_sj_start',at:0},{id:'jabha',scene:'i_sj_jabha',at:1},{id:'elbow',scene:'i_sj_elbowF',at:2},{id:'yadan',scene:'i_sj_yadan',at:3},
   {id:'rukba',scene:'i_sj_rukba',at:4},{id:'qadam',scene:'i_sj_qadam',at:5},{id:'end',scene:'i_sj_end',at:7}],
  goal:{scene:{jabha:'i_sj_jabhaD',yadan:'i_sj_yadanD',rukba:'i_sj_rukbaD',qadam:'i_sj_qadamD',elbow:'i_sj_elbowU',end:'i_sj_endOn'},powered:['jabha','yadan','rukba','qadam','elbow']},keep:['start','jabha','yadan','rukba','qadam','elbow','end'],
  sol:[['tap','jabha'],['tap','yadan'],['tap','rukba'],['tap','qadam'],['tap','elbow']],
  hint:T3('انقر على كل عضو من أعضاء السجود حتى يمسّ الأرض: الجبهة مع الأنف، واليدان، والركبتان، وأطراف القدمين. أمّا الذراعان فارفعهما عن الأرض ولا تبسطهما.',
   'Tap each part of the prostration until it touches the ground: the forehead with the nose, the two hands, the two knees and the tips of the feet. But lift the forearms off the ground: do not spread them flat.',
   'Tik op elk deel van de neerknieling tot het de grond raakt: het voorhoofd met de neus, de twee handen, de twee knieën en de tenen. Maar til de onderarmen van de grond: leg ze niet plat.'),
  learn:{h:T3('أعضاء السجود','The parts of prostration','De delen van de neerknieling'),
   ar:'أُمِرْتُ أَنْ أَسْجُدَ عَلَى سَبْعَةِ أَعْظُمٍ: عَلَى الْجَبْهَةِ ـ وَأَشَارَ بِيَدِهِ عَلَى أَنْفِهِ ـ وَالْيَدَيْنِ، وَالرُّكْبَتَيْنِ، وَأَطْرَافِ الْقَدَمَيْنِ',key:'عَلَى سَبْعَةِ أَعْظُمٍ',
   tr:T3('','“I was commanded to prostrate on seven bones: the forehead (and he pointed with his hand to his nose), the two hands, the two knees and the tips of the two feet.”','“Mij werd opgedragen neer te knielen op zeven botten: het voorhoofd (en hij wees met zijn hand naar zijn neus), de twee handen, de twee knieën en de tenen van beide voeten.”'),
   p:T3('عددتَ السبعة: الجبهة مع الأنف واحد، ثم يدان، ثم ركبتان، ثم قدمان: سبعة. ورفعتَ الذراعين عن الأرض، لأن النبي ﷺ قال: «اعْتَدِلُوا فِي السُّجُودِ، وَلاَ يَبْسُطْ أَحَدُكُمْ ذِرَاعَيْهِ انْبِسَاطَ الْكَلْبِ».',
    'You counted the seven: the forehead with the nose is one, then two hands, two knees and two feet: seven. And you lifted the forearms off the ground, because the Prophet ﷺ said: “Be balanced in prostration, and let none of you spread his forearms flat like a dog” (Bukhari 822).',
    'Je telde de zeven: het voorhoofd met de neus is één, dan twee handen, twee knieën en twee voeten: zeven. En je tilde de onderarmen van de grond, omdat de Profeet ﷺ zei: “Wees evenwichtig in de neerknieling, en laat niemand zijn onderarmen plat uitspreiden zoals een hond” (Bukhari 822).'),
   src:SRC('صحيح البخاري 812 و822','Sahih al-Bukhari 812 and 822','Sahih al-Bukhari 812 en 822')}},
 {id:'witr',grid:[2,3],par:3,diff:1,reveal:'وتر',
  title:T3('مثنى مثنى، ثم الوتر','Two by two, then the witr','Twee aan twee, dan de witr'),
  cards:[{id:'isha',scene:'i_n_isha',at:0},{id:'witr',scene:'i_n_witr',at:1},{id:'p1',scene:'i_n_pair',at:2},{id:'dawn',scene:'i_n_dawn',at:3},{id:'p2',scene:'i_n_pair',at:4},{id:'p3',scene:'i_n_pair',at:5}],
  goal:{scene:{dawn:'i_n_dawnOn'},powered:['p1','p2','p3']},keep:['isha','p1','p2','p3','witr','dawn'],
  sol:[['move','p1',1],['move','p2',2]],
  hint:T3('صلاة الليل ركعتان ركعتان. صِل الركعات الست بعضها ببعض من صلاة العشاء، ثم اجعل الوتر بعدها، وقبيل الفجر بعد الوتر. ما يأتي بعد الوتر لا يصله نور صلاة الليل.',
   'The night prayer is two rakʿas at a time. Link all three pairs together, starting from ʿIshāʾ, then put the witr after them, and the time before dawn after the witr. Nothing after the witr gets the night prayer’s light.',
   'Het nachtgebed is twee rakʿa per keer. Verbind alle drie de paren met elkaar, vanaf ʿIshāʾ, zet de witr erachter, en de tijd vóór de dageraad na de witr. Wat na de witr komt, krijgt het licht van het nachtgebed niet.'),
  learn:{h:T3('صلاة الليل والوتر','The night prayer and the witr','Het nachtgebed en de witr'),
   ar:'صَلاَةُ اللَّيْلِ مَثْنَى مَثْنَى، فَإِذَا خَشِيَ أَحَدُكُمُ الصُّبْحَ صَلَّى رَكْعَةً وَاحِدَةً تُوتِرُ لَهُ مَا قَدْ صَلَّى',key:'مَثْنَى مَثْنَى',
   tr:T3('','“The night prayer is two by two. When one of you fears the dawn is near, he prays one rakʿa, which makes what he has prayed odd.”','“Het nachtgebed is twee aan twee. Wanneer iemand van jullie vreest dat de dageraad nadert, bidt hij één rakʿa, die wat hij gebeden heeft oneven maakt.”'),
   p:T3('صلّيتَ ستّ ركعات ركعتين ركعتين، ثم ركعة الوتر فصارت سبعًا، وجاء الصبح والوتر آخر صلاتك. وكان ابن عمر يقول: «اجْعَلُوا آخِرَ صَلاَتِكُمْ بِاللَّيْلِ وِتْرًا، فَإِنَّ النَّبِيَّ ﷺ أَمَرَ بِهِ».',
    'You prayed six rakʿas, two by two, then the one rakʿa of witr, which made seven, and dawn came with the witr as your last prayer. Ibn ʿUmar used to say: “Make the last of your night prayer witr, for the Prophet ﷺ commanded it” (Bukhari 472).',
    'Je bad zes rakʿa, twee aan twee, dan de ene rakʿa witr, wat zeven maakte, en de dageraad kwam met de witr als je laatste gebed. Ibn ʿUmar zei altijd: “Maak het laatste van je nachtgebed witr, want de Profeet ﷺ heeft het geboden” (Bukhari 472).'),
   src:SRC('صحيح البخاري 990 و472، عن ابن عمر','Sahih al-Bukhari 990 and 472, narrated by Ibn ʿUmar','Sahih al-Bukhari 990 en 472, overgeleverd door Ibn ʿUmar')}},
 {id:'hajj',grid:[2,3],par:6,diff:1,reveal:'حج',
  title:T3('فإذا أفضتم من عرفات','When you move on from ʿArafāt','Wanneer jullie van ʿArafāt verder trekken'),
  cards:[{id:'arafat',scene:'i_hj_arafat',at:0},{id:'muzd',scene:'i_hj_muzd',at:1},{id:'kaaba',scene:'i_hj_kaaba',at:2},{id:'mina2',scene:'i_hj_mina2',at:3},{id:'mina1',scene:'i_hj_mina1',at:4}],
  goal:{powered:['mina2']},keep:['mina1','arafat','muzd','mina2'],
  sol:[['move','mina1',0],['move','arafat',1],['move','muzd',2],['move','mina2',5],['tap','arafat']],
  hint:T3('رتّب أيام الحج: منى يوم الثامن، ثم عرفات يوم التاسع، ثم مزدلفة في الليل، ثم منى يوم النحر تحت مزدلفة. وفي عرفات انتظر حتى تغرب الشمس، وانقر عليها لتفيض.',
   'Put the days of Ḥajj in order: Minā on the eighth, then ʿArafāt on the ninth, then Muzdalifa at night, then Minā on the day of sacrifice under Muzdalifa. At ʿArafāt wait until sunset, then tap it to move on.',
   'Zet de dagen van de Ḥajj op volgorde: Minā op de achtste, dan ʿArafāt op de negende, dan Muzdalifa in de nacht, dan Minā op de dag van het offer onder Muzdalifa. Wacht op ʿArafāt tot zonsondergang, en tik er dan op om verder te trekken.'),
  learn:{h:T3('أيام الحج','The days of Ḥajj','De dagen van de Ḥajj'),
   ar:'فَإِذَآ أَفَضْتُم مِّنْ عَرَفَٰتٍ فَٱذْكُرُواْ ٱللَّهَ عِندَ ٱلْمَشْعَرِ ٱلْحَرَامِ ۖ وَٱذْكُرُوهُ كَمَا هَدَىٰكُمْ',key:'عِندَ ٱلْمَشْعَرِ ٱلْحَرَامِ',
   tr:T3('','“When you move on from ʿArafāt, remember Allah at al-Mashʿar al-Ḥarām, and remember Him as He has guided you.” (Qur’an 2:198)','“Wanneer jullie van ʿArafāt verder trekken, gedenk Allah dan bij al-Mashʿar al-Ḥarām, en gedenk Hem zoals Hij jullie geleid heeft.” (Koran 2:198)'),
   p:T3('سرتَ مع الحجّاج: من منى يوم الثامن إلى عرفات يوم التاسع، ووقفوا يدعون حتى غربت الشمس، ثم أفاضوا إلى مزدلفة وهي المشعر الحرام فباتوا بها، ثم رجعوا إلى منى يوم النحر لرمي جمرة العقبة. وطواف الإفاضة بالبيت يأتي بعد ذلك، لا قبل عرفات.',
    'You travelled with the pilgrims: from Minā on the eighth day to ʿArafāt on the ninth, where they stood in prayer until sunset, then moved on to Muzdalifa, al-Mashʿar al-Ḥarām, to spend the night, then back to Minā on the day of sacrifice to throw at Jamrat al-ʿAqaba. The ṭawāf al-ifāḍa at the Kaaba comes after that, not before ʿArafāt.',
    'Je reisde met de pelgrims: van Minā op de achtste dag naar ʿArafāt op de negende, waar ze in gebed stonden tot zonsondergang, dan verder naar Muzdalifa, al-Mashʿar al-Ḥarām, om er de nacht door te brengen, en terug naar Minā op de dag van het offer om te werpen bij Jamrat al-ʿAqaba. De ṭawāf al-ifāḍa bij de Kaaba komt daarna, niet vóór ʿArafāt.'),
   src:SRC('القرآن 2:198–199','Qur’an 2:198–199','Koran 2:198–199')}},
{id:'salam',grid:[2,3],par:3,diff:1,reveal:'سلام',
  title:T3('يسلّم الراكب على الماشي','The rider greets the walker','De ruiter groet wie loopt'),
  cards:[{id:'rider',scene:'i_sl_rider',at:0},{id:'many',scene:'i_sl_many',at:1},{id:'sitter',scene:'i_sl_sitter',at:2},{id:'walker',scene:'i_sl_walker',at:3},{id:'few',scene:'i_sl_few',at:5}],
  goal:{scene:{walker:'i_sl_walkerOn',sitter:'i_sl_sitterOn',many:'i_sl_manyOn'}},keep:['rider','walker','sitter','few','many'],
  sol:[['move','rider',2],['move','walker',1],['move','many',4]],
  hint:T3('السلام يبدأ من اليمين ويمضي إلى اليسار. من يبدأ بالسلام؟ الراكب يسلّم على الماشي، والماشي على القاعد، والقليل على الكثير. رتّبهم حتى يُردّ كل سلام.',
   'The greeting starts on the right and goes to the left. Who greets first? The rider greets the one walking, the walker greets the one sitting, and the few greet the many. Arrange them so every greeting is returned.',
   'De groet begint rechts en gaat naar links. Wie groet eerst? De ruiter groet wie loopt, wie loopt groet wie zit, en de kleine groep groet de grote. Zet ze zo dat elke groet beantwoord wordt.'),
  learn:{h:T3('من يبدأ بالسلام؟','Who greets first?','Wie groet eerst?'),
   ar:'يُسَلِّمُ الرَّاكِبُ عَلَى الْمَاشِي، وَالْمَاشِي عَلَى الْقَاعِدِ، وَالْقَلِيلُ عَلَى الْكَثِيرِ',key:'يُسَلِّمُ الرَّاكِبُ عَلَى الْمَاشِي',
   tr:T3('','“The rider greets the one walking, the one walking greets the one sitting, and the few greet the many.”','“De ruiter groet wie loopt, wie loopt groet wie zit, en de kleine groep groet de grote.”'),
   p:T3('رتّبتَ السلام كما علّمنا النبي ﷺ: الراكب أعلى وأسرع فيبدأ هو، والماشي يأتي إلى القاعد فيسلّم عليه، والقليل يسلّمون على الكثير. فإذا سُلِّم عليك فردّ السلام. وهكذا ينتشر السلام بين الناس بلا تكبّر.',
    'You arranged the greeting the way the Prophet ﷺ taught: the rider is higher and faster, so he starts; the walker comes to the one sitting, so he greets him; and the few greet the many. When someone greets you, return the greeting. That is how peace spreads between people, without pride.',
    'Je zette de groet in de volgorde die de Profeet ﷺ leerde: de ruiter zit hoger en gaat sneller, dus hij begint; wie loopt komt bij wie zit, dus hij groet hem; en de kleine groep groet de grote. Als iemand jou groet, groet dan terug. Zo verspreidt vrede zich tussen mensen, zonder hoogmoed.'),
   src:SRC('صحيح البخاري 6232، عن أبي هريرة','Sahih al-Bukhari 6232, narrated by Abū Hurayra','Sahih al-Bukhari 6232, overgeleverd door Abū Hurayra')}},
 {id:'atas',grid:[2,3],par:2,diff:1,reveal:'حمد',
  title:T3('إذا عطس أحدكم','When one of you sneezes','Als een van jullie niest'),
  cards:[{id:'sneeze',scene:'i_at_sneeze',at:2},{id:'h',scene:'i_at_h',at:4},{id:'r',scene:'i_at_r',at:3},{id:'y',scene:'i_at_y',at:1},{id:'x',scene:'i_at_x',at:5},{id:'end',scene:'i_at_end',at:0}],
  goal:{scene:{h:'i_at_hOn',r:'i_at_rOn',y:'i_at_yOn',end:'i_at_endOn'}},keep:['sneeze','h','r','y','end'],
  sol:[['move','h',5],['move','r',4]],
  hint:T3('كل كلمة تأتي بعد التي قبلها: العاطس يحمد الله أوّلًا، ثم يدعو له أخوه، ثم يردّ العاطس بالدعاء. اجعل كل كلمة بجانب التي قبلها حتى تصل إلى الأخوين.',
   'Each phrase comes after the one before it: the sneezer praises Allah first, then his brother prays for him, then the sneezer answers with a prayer. Put each phrase next to the one before it until the words reach the two brothers.',
   'Elke zin komt na de vorige: de niezer prijst eerst Allah, dan bidt zijn broer voor hem, dan antwoordt de niezer met een gebed. Zet elke zin naast de vorige tot de woorden de twee broers bereiken.'),
  learn:{h:T3('آداب العطاس','What to say when you sneeze','Wat je zegt als je niest'),
   ar:'إِذَا عَطَسَ أَحَدُكُمْ فَلْيَقُلِ الْحَمْدُ لِلَّهِ، وَلْيَقُلْ لَهُ أَخُوهُ أَوْ صَاحِبُهُ يَرْحَمُكَ اللَّهُ، فَإِذَا قَالَ لَهُ يَرْحَمُكَ اللَّهُ فَلْيَقُلْ يَهْدِيكُمُ اللَّهُ وَيُصْلِحُ بَالَكُمْ',key:'الْحَمْدُ لِلَّهِ · يَرْحَمُكَ اللَّهُ',
   tr:T3('','“When one of you sneezes, let him say: al-ḥamdu lillāh (praise be to Allah). And let his brother or companion say to him: yarḥamuka llāh (may Allah have mercy on you). When he says yarḥamuka llāh, let him answer: yahdīkumu llāh wa yuṣliḥu bālakum (may Allah guide you and set your affairs right).”','“Als een van jullie niest, laat hij zeggen: al-ḥamdu lillāh (alle lof is voor Allah). En laat zijn broer of metgezel tegen hem zeggen: yarḥamuka llāh (moge Allah je genadig zijn). Als hij yarḥamuka llāh zegt, laat hij antwoorden: yahdīkumu llāh wa yuṣliḥu bālakum (moge Allah je leiden en je zaken goed maken).”'),
   p:T3('صارت العطسة الصغيرة ثلاث كلمات طيّبة: حمدٌ لله، ثم دعاء بالرحمة، ثم دعاء بالهداية وصلاح الحال. فلا يمرّ شيء في يوم المسلم بلا ذكر، حتى العطاس، ويخرج الأخوان وكلٌّ منهما قد دعا للآخر.',
    'A small sneeze became three good words: praise for Allah, then a prayer for mercy, then a prayer for guidance and a good life. Nothing in a Muslim’s day passes without remembering Allah, not even a sneeze, and the two brothers part with each having prayed for the other.',
    'Een kleine nies werd drie goede woorden: lof voor Allah, dan een gebed om genade, dan een gebed om leiding en een goed leven. Niets in de dag van een moslim gaat voorbij zonder Allah te gedenken, zelfs een nies niet, en de twee broers gaan uiteen terwijl elk voor de ander gebeden heeft.'),
   src:SRC('صحيح البخاري 6224، عن أبي هريرة','Sahih al-Bukhari 6224, narrated by Abū Hurayra','Sahih al-Bukhari 6224, overgeleverd door Abū Hurayra')}},
 {id:'eid',grid:[3,3],par:6,diff:2,reveal:'عيد',
  title:T3('خالف الطريق يوم العيد','Another road back on ʿĪd','Een andere weg terug op ʿĪd'),
  cards:[{id:'home',scene:'i_ed_home',at:6},{id:'msl',scene:'i_ed_msl',at:2},
   {id:'rH',scene:'i_ed_rH',at:0},{id:'gV',scene:'i_ed_gV',at:1},{id:'rC',scene:'i_ed_rC',at:3},{id:'gC',scene:'i_ed_gC',at:4},{id:'gH',scene:'i_ed_gH',at:5},{id:'rV',scene:'i_ed_rV',at:7}],
  goal:{scene:{msl:'i_ed_mslOn',home:'i_ed_homeOn'}},keep:['home','msl','rH','gV','rC','gC','gH','rV'],
  sol:[['move','gC',0],['move','gH',1],['move','gV',3],['move','rC',8],['move','rV',5],['move','rH',7]],
  hint:T3('من البيت اخرج من فوق بالطريق الذهبي إلى المصلّى، ثم ارجع من أسفل المصلّى بالطريق الأزرق إلى باب البيت الآخر. طريقان مختلفان: واحد للذهاب وواحد للرجوع.',
   'From the house, leave from the top on the golden road to the prayer ground, then come back from the bottom of the prayer ground on the blue road to the house’s other side. Two different roads: one there, one back.',
   'Vertrek vanaf het huis bovenaan over de gouden weg naar het gebedsveld, en kom dan vanaf de onderkant van het gebedsveld over de blauwe weg terug naar de andere kant van het huis. Twee verschillende wegen: één erheen, één terug.'),
  learn:{h:T3('طريقان يوم العيد','Two roads on ʿĪd','Twee wegen op ʿĪd'),
   ar:'كَانَ النَّبِيُّ صلى الله عليه وسلم إِذَا كَانَ يَوْمُ عِيدٍ خَالَفَ الطَّرِيقَ',key:'خَالَفَ الطَّرِيقَ',
   tr:T3('','“On the day of ʿĪd, the Prophet ﷺ would take a different road (back from the one he went by).”','“Op de dag van ʿĪd nam de Profeet ﷺ een andere weg (terug dan de weg waarlangs hij ging).”'),
   p:T3('ذهبتَ إلى المصلّى من طريق ورجعتَ من طريق آخر، كما كان النبي ﷺ يفعل يوم العيد. قال العلماء: ليسلّم على أهل الطريقين، ويُظهر فرحة العيد في أماكن أكثر، وتشهد له الطريقان بالخير.',
    'You went to the prayer ground by one road and came back by another, as the Prophet ﷺ did on the day of ʿĪd. Scholars said: so he could greet the people of both roads, show the joy of ʿĪd in more places, and so that both roads bear witness to the good.',
    'Je ging over de ene weg naar het gebedsveld en kwam over een andere terug, zoals de Profeet ﷺ deed op de dag van ʿĪd. Geleerden zeiden: zo kon hij de mensen van beide wegen groeten, de vreugde van ʿĪd op meer plekken laten zien, en zodat beide wegen getuigen van het goede.'),
   src:SRC('صحيح البخاري 986، عن جابر بن عبد الله','Sahih al-Bukhari 986, narrated by Jābir ibn ʿAbdullāh','Sahih al-Bukhari 986, overgeleverd door Jābir ibn ʿAbdullāh')}},
 {id:'nasiya',grid:[2,4],par:5,diff:1,reveal:'صوم',
  title:T3('من نسي وهو صائم','Whoever forgets while fasting','Wie vergeet terwijl hij vast'),
  cards:[{id:'fajr',scene:'i_ns_fajr',at:0},{id:'mag',scene:'i_ns_mag',at:1},{id:'asr',scene:'i_ns_asr',at:2},{id:'d',scene:'i_ns_d0',at:5}],
  goal:{seq:['fajr','d','asr','mag'],scene:{d:'i_ns_d1',mag:'i_ns_magOn'}},keep:['fajr','d','asr','mag'],
  sol:[['move','fajr',3],['move','mag',0],['move','asr',1],['move','d',2],['tap','d']],
  hint:T3('رتّب يوم الصائم من اليمين إلى اليسار: الفجر، ثم الضحى، ثم العصر، ثم المغرب. وفي الضحى نسي فشرب ثم تذكّر: انقر لتختار ما يفعل كما في الحديث.',
   'Order the fasting day from right to left: dawn, then morning, then afternoon, then sunset. In the morning he forgot and drank, then remembered: tap to choose what he does, as in the hadith.',
   'Zet de vastendag van rechts naar links: dageraad, dan ochtend, dan middag, dan zonsondergang. In de ochtend vergat hij het en dronk, toen herinnerde hij het zich: tik om te kiezen wat hij doet, zoals in de hadith.'),
  learn:{h:T3('النسيان في الصيام','Forgetting while fasting','Vergeten tijdens het vasten'),
   ar:'إِذَا نَسِيَ فَأَكَلَ وَشَرِبَ فَلْيُتِمَّ صَوْمَهُ، فَإِنَّمَا أَطْعَمَهُ اللَّهُ وَسَقَاهُ',key:'فَلْيُتِمَّ صَوْمَهُ',
   tr:T3('','“If he forgets and eats or drinks, let him complete his fast, for it was Allah who fed him and gave him drink.”','“Als hij het vergeet en eet of drinkt, laat hij zijn vasten afmaken, want het was Allah die hem te eten en te drinken gaf.”'),
   p:T3('شرب الولد ناسيًا، فلمّا تذكّر توقّف وأتمّ صومه حتى المغرب، وصومه صحيح كامل. النسيان ليس ذنبًا، فالله هو الذي أطعمه وسقاه. أمّا من ظنّ أن صومه بطل فأكل بقية اليوم فقد أضاع يومه بلا سبب.',
    'The boy drank because he forgot. When he remembered, he stopped and completed his fast until sunset, and his fast is valid and complete. Forgetting is not a sin: it was Allah who fed him and gave him drink. But whoever thinks his fast is broken and eats for the rest of the day has lost his day for no reason.',
    'De jongen dronk omdat hij het vergat. Toen hij het zich herinnerde, stopte hij en maakte zijn vasten af tot zonsondergang, en zijn vasten is geldig en compleet. Vergeten is geen zonde: Allah gaf hem te eten en te drinken. Maar wie denkt dat zijn vasten verbroken is en de rest van de dag eet, verliest zijn dag zonder reden.'),
   src:SRC('صحيح البخاري 1933، عن أبي هريرة','Sahih al-Bukhari 1933, narrated by Abū Hurayra','Sahih al-Bukhari 1933, overgeleverd door Abū Hurayra')}},
 {id:'masarif',grid:[2,5],par:8,diff:2,reveal:'زكاة',
  title:T3('إنما الصدقات للفقراء','Zakat is only for…','Zakat is alleen voor…'),
  cards:[{id:'ghani',scene:'i_zk_ghani',at:0},{id:'fuqara',scene:'i_zk_fuqara',at:1},{id:'amilin',scene:'i_zk_amilin',at:2},{id:'riqab',scene:'i_zk_riqab',at:3},{id:'ibn',scene:'i_zk_ibn',at:4},
   {id:'masakin',scene:'i_zk_masakin',at:5},{id:'qasr',scene:'i_zk_qasr',at:6},{id:'muallafa',scene:'i_zk_muallafa',at:7},{id:'gharimin',scene:'i_zk_gharimin',at:8},{id:'sabil',scene:'i_zk_sabil',at:9}],
  goal:{scene:{fuqara:'i_zk_fuqaraG',masakin:'i_zk_masakinG',amilin:'i_zk_amilinG',muallafa:'i_zk_muallafaG',riqab:'i_zk_riqabG',gharimin:'i_zk_ghariminG',sabil:'i_zk_sabilG',ibn:'i_zk_ibnG',ghani:'i_zk_ghani',qasr:'i_zk_qasr'}},
  keep:['fuqara','masakin','amilin','muallafa','riqab','gharimin','sabil','ibn'],
  sol:[['tap','fuqara'],['tap','masakin'],['tap','amilin'],['tap','muallafa'],['tap','riqab'],['tap','gharimin'],['tap','sabil'],['tap','ibn']],
  hint:T3('سمّى الله في آية واحدة ثمانية أصناف تُعطى لهم الزكاة. انقر على كل من يستحقّها لتعطيه، واترك من ليس منهم. إن أخطأت فانقر مرة أخرى لتسترجعها.',
   'In one verse Allah names eight kinds of people who receive zakat. Tap each one who should receive it to give, and leave out whoever is not one of them. If you make a mistake, tap again to take it back.',
   'In één vers noemt Allah acht soorten mensen die zakat krijgen. Tik op ieder die het moet krijgen om te geven, en sla over wie er niet bij hoort. Vergis je je, tik dan nog eens om het terug te nemen.'),
  learn:{h:T3('مصارف الزكاة الثمانية','The eight who receive zakat','De acht die zakat ontvangen'),
   ar:'إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ وَالْعَامِلِينَ عَلَيْهَا وَالْمُؤَلَّفَةِ قُلُوبُهُمْ وَفِي الرِّقَابِ وَالْغَارِمِينَ وَفِي سَبِيلِ اللَّهِ وَابْنِ السَّبِيلِ فَرِيضَةً مِنَ اللَّهِ',key:'إِنَّمَا الصَّدَقَاتُ لِلْفُقَرَاءِ وَالْمَسَاكِينِ',
   tr:T3('','“Zakat is only for the poor and the needy, for those who work to collect it, for those whose hearts are being brought together, for freeing captives, for those in debt, in the cause of Allah, and for the stranded traveller: a duty from Allah.”','“Zakat is alleen voor de armen en de behoeftigen, voor wie werkt om haar in te zamelen, voor wie hun harten worden samengebracht, voor het bevrijden van gevangenen, voor wie schulden heeft, op de weg van Allah, en voor de gestrande reiziger: een plicht van Allah.”'),
   p:T3('أعطيتَ الأصناف الثمانية التي سمّاها الله، وتركتَ الغنيّ، ولم تجعل الزكاة قصرًا لصاحب المال. فالزكاة ليست لمن شاء صاحب المال، بل قسمها الله بنفسه في القرآن على من يحتاجها، ولهذا قال: فريضة من الله.',
    'You gave to the eight kinds Allah named, left out the rich man, and did not turn the zakat into a palace for its owner. Zakat does not go to whoever the owner likes: Allah Himself divided it in the Qur’an among those who need it, which is why He says: a duty from Allah.',
    'Je gaf aan de acht soorten die Allah noemde, sloeg de rijke man over, en maakte van de zakat geen paleis voor de eigenaar. Zakat gaat niet naar wie de eigenaar wil: Allah Zelf verdeelde haar in de Koran onder wie haar nodig hebben, daarom zegt Hij: een plicht van Allah.'),
   src:SRC('القرآن 9:60','Qur’an 9:60','Koran 9:60')}}
 ]});
})();
