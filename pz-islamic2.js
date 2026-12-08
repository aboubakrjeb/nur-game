/* Nūr puzzle content: Islamic studies, levels 6 and up (pz-islamic2.js)
   Same rule as every level: the player does what the verse or hadith says, and the result card names it.
   Qur'an text: Uthmani script (King Fahd Complex, as on quran.com). Hadith numbers as on sunnah.com.
   Uses NurPZ.kit from pz-chapters.js and pz-kit2.js. */
(function(){
'use strict';
if(!window.NurPZ||!NurPZ.kit||!NurPZ.kit.person)return;
const {T3,AR,arch,star8,TE,f1,SRC,stars,person,stream,label,date,glow}=NurPZ.kit;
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
   src:SRC('صحيح البخاري 1503، عن ابن عمر','Sahih al-Bukhari 1503, narrated by Ibn ʿUmar','Sahih al-Bukhari 1503, overgeleverd door Ibn ʿUmar')}}
 ]});
})();
