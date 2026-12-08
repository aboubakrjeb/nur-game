/* Nūr puzzle content: Islamic studies, levels 6 and up (pz-islamic2.js)
   Same rule as every level: the player does what the verse or hadith says, and the result card names it.
   Qur'an text: Uthmani script (King Fahd Complex, as on quran.com). Hadith numbers as on sunnah.com.
   Uses NurPZ.kit from pz-chapters.js and pz-kit2.js. */
(function(){
'use strict';
if(!window.NurPZ||!NurPZ.kit||!NurPZ.kit.person)return;
const {T3,AR,arch,star8,TE,f1,SRC,stars,person,stream,trail,label,date,glow}=NurPZ.kit;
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
   src:SRC('القرآن 62:9 و62:10','Qur’an 62:9–10','Koran 62:9–10')}}
 ]});
})();
