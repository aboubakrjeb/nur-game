/* Nūr puzzle content: Quran, levels 6 and up (pz-quran2.js)
   The player does what the verse describes, so the verse at the end names what they did.
   Verse texts: Uthmani script (King Fahd Complex, as on quran.com). Explanations name their tafsir.
   Uses NurPZ.kit from pz-chapters.js and pz-kit2.js. */
(function(){
'use strict';
if(!window.NurPZ||!NurPZ.kit||!NurPZ.kit.person)return;
const {T3,AR,f1,SRC,stars,hills,person,stream,glow}=NurPZ.kit;
const S={};

/* =====================================================================
   6 · Carry in it two of every kind (11:40)
   ===================================================================== */
const camel=(x,y,s=1,c='#c9a467')=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-30" rx="30" ry="16" fill="${c}"/><ellipse cx="-4" cy="-44" rx="13" ry="10" fill="${c}"/><path d="M24,-36C36,-50 36,-62 44,-66" stroke="${c}" stroke-width="9" stroke-linecap="round" fill="none"/><ellipse cx="48" cy="-66" rx="8" ry="5" fill="${c}"/><path d="M-20,-18V0M-8,-18V0M10,-18V0M20,-18V0" stroke="${c}" stroke-width="5"/></g>`;
const sheep=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-20" rx="22" ry="15" fill="#f4f1ea"/><circle cx="22" cy="-26" r="8" fill="#3a2a20"/><path d="M-12,-8V2M10,-8V2" stroke="#3a2a20" stroke-width="4"/></g>`;
const dove=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-10" rx="14" ry="8" fill="#e6ecf2"/><circle cx="12" cy="-16" r="6" fill="#e6ecf2"/><path d="M17,-16l6,2l-6,2" fill="#e2ac46"/><path d="M-4,-14C-10,-28 -20,-30 -24,-26C-18,-22 -12,-16 -4,-10Z" fill="#cfd8e2"/></g>`;
const PAIR={camels:{lab:T3('زوجان من الإبل','A pair of camels','Een paar kamelen'),d:(x,y,s)=>camel(x-24*s,y,s*.8)+camel(x+30*s,y,s*.7,'#b8925a')},
 sheep:{lab:T3('زوجان من الغنم','A pair of sheep','Een paar schapen'),d:(x,y,s)=>sheep(x-24*s,y,s)+sheep(x+22*s,y,s*.85)},
 doves:{lab:T3('زوجان من الحمام','A pair of doves','Een paar duiven'),d:(x,y,s)=>dove(x-16*s,y,s)+dove(x+18*s,y-6*s,s*.9)}};
const land=`<rect width="300" height="300" fill="#5a6f8f"/><rect width="300" height="300" fill="url(#pzday)" opacity=".4"/><rect y="220" width="300" height="80" fill="#9a8a5a"/>`;
for(const [k,p] of Object.entries(PAIR))S['q_p_'+k]={label:p.lab,art:`${land}${p.d(150,226,1.8)}`};
S.q_p_folk={label:T3('أهل نوح والقليل الذين آمنوا معه','Nūḥ’s family and the few who believed with him','De familie van Nūḥ en de weinigen die met hem geloofden'),art:`${land}${[[90,1,'#147a72'],[140,1.15,'#1d3f86'],[190,.95,'#7a2a4a'],[232,.7,'#b8542e']].map(([x,s,c])=>person(x,232,s,c)).join('')}`};
const arkArt=(n,flood)=>{const sea=flood?`<rect width="300" height="300" fill="#2b3550"/>${[...Array(26)].map((_,i)=>`<line x1="${(i*37)%300}" y1="${(i*53)%200}" x2="${(i*37)%300-8}" y2="${(i*53)%200+22}" stroke="#9fb4d8" stroke-width="2" opacity=".6"/>`).join('')}`:`<rect width="300" height="300" fill="#8fa6c8"/><rect width="300" height="300" fill="url(#pzday)" opacity=".5"/><rect y="236" width="300" height="64" fill="#9a8a5a"/>`;
 const y=flood?200:220,inside=[PAIR.camels,PAIR.sheep,PAIR.doves];let cargo='';
 for(let i=0;i<Math.min(n,3);i++)cargo+=inside[i].d(78+i*72,y-28,.6);if(n>3)cargo+=[0,1,2].map(i=>person(206+i*16,y-46,.4,['#147a72','#1d3f86','#7a2a4a'][i])).join('');
 return `${sea}<rect x="70" y="${y-96}" width="160" height="50" fill="#6f4228"/><path d="M80,${y-96}L150,${y-130}L220,${y-96}Z" fill="#55301c"/>${cargo}
 <path d="M20,${y-30}H280L250,${y+20}H50Z" fill="url(#pzwood)" stroke="#2a160c" stroke-width="3"/>${[0,1,2,3,4].map(i=>`<path d="M${40+i*52},${y-24}V${y+12}" stroke="#2a160c" stroke-width="2" opacity=".5"/>`).join('')}
 ${flood?`<path d="M0,${y+6}C40,${y-6} 80,${y+14} 120,${y+4}C160,${y-6} 220,${y+14} 300,${y}V300H0Z" fill="url(#pzwater)" opacity=".9"/>`:''}${stream('M0,200C20,200 30,210 40,214',flood,8)}`};
const AP=[{e:'l',at:200,k:'water'}];
for(let n=0;n<=4;n++){const nx='q_ark'+(n+1),acc={};if(n<4){for(const k of Object.keys(PAIR))acc['q_p_'+k]=nx;acc.q_p_folk=nx}
 S['q_ark'+n]={label:n<4?T3(`السفينة: حُمل فيها ${n} من أربعة`,`The ark: ${n} of 4 aboard`,`De ark: ${n} van de 4 aan boord`):T3('السفينة محمّلة: من كل زوجين اثنين، والأهل والمؤمنون','The ark is loaded: two of every kind, the family and the believers','De ark is geladen: twee van elke soort, de familie en de gelovigen'),
  art:arkArt(n,0),accept:acc,...(n===4?{ports:AP,power:[{k:'water',to:'q_arkF'}]}:{})}}
S.q_arkF={label:T3('السفينة تجري في الموج','The ark sails on the waves','De ark vaart over de golven'),art:arkArt(4,1),ports:AP};
const ovenArt=on=>`<rect width="300" height="300" fill="#3b2418"/><rect y="240" width="300" height="60" fill="#2a160c"/><path d="M70,240C70,150 100,110 150,110C200,110 230,150 230,240Z" fill="#a0603a" stroke="#6a3a20" stroke-width="4"/><ellipse cx="150" cy="114" rx="36" ry="10" fill="#2a160c"/>
 ${on?`${[0,1,2,3,4].map(i=>`<path d="M${130+i*10},112C${120+i*14},60 ${110+i*20},40 ${100+i*24},30" stroke="#8fd3ec" stroke-width="6" fill="none" stroke-linecap="round" opacity=".85"/>`).join('')}<path d="M210,170C250,180 270,200 300,200" stroke="url(#pzwater)" stroke-width="12" fill="none" stroke-linecap="round"/>`:`<path d="M140,104c-6,-10 6,-16 0,-26M160,104c-6,-10 6,-16 0,-26" stroke="#8a6a4a" stroke-width="3" fill="none" opacity=".6"/>`}
 ${AR(150,206,26,'التَّنُّور','#2a160c','text-anchor="middle"')}`;
S.q_oven={label:T3('تنّور','An oven','Een oven'),art:ovenArt(0),tap:[{x:150,y:160,r:100,set:'q_ovenF'}]};
S.q_ovenF={label:T3('فار التنّور بالماء','The oven gushed with water','De oven spoot water'),art:ovenArt(1),src:['water'],ports:[{e:'r',at:200,k:'water'}]};

/* =====================================================================
   7 · Strike the stone with your staff: twelve springs (2:60)
   ===================================================================== */
const desert=`<rect width="300" height="300" fill="url(#pzday)"/><path d="M0,190C80,170 200,186 300,176V300H0Z" fill="url(#pzsand)"/>`;
/* as in common Islamic practice, the prophet himself is not drawn: only his staff and his people */
S.q_musa={label:T3('عصا موسى، وقومه عطاش','The staff of Mūsā, and his thirsty people','De staf van Mūsā, en zijn volk met dorst'),
 art:`${desert}<circle cx="96" cy="150" r="70" fill="url(#pzglowS)" opacity=".55"/><path d="M80,250L110,80" stroke="#6a4a2a" stroke-width="8" stroke-linecap="round"/><path d="M110,80c6,-14 24,-14 20,2" stroke="#6a4a2a" stroke-width="7" fill="none" stroke-linecap="round"/>
 ${[170,206,242,274].map((x,i)=>person(x,252,.72,['#147a72','#7a2a4a','#b8542e','#1d3f86'][i],{mood:'sad'})).join('')}`,
 peels:[{x:60,y:60,w:90,h:200,make:'q_staff',keep:1}]};
S.q_staff={label:T3('عصا موسى','The staff of Mūsā','De staf van Mūsā'),art:`<rect width="300" height="300" fill="#3b2418"/><path d="M90,270L200,50" stroke="#6a4a2a" stroke-width="14" stroke-linecap="round"/><path d="M200,50c10,-22 40,-20 34,4" stroke="#6a4a2a" stroke-width="12" fill="none" stroke-linecap="round"/>`};
const SP=[{e:'l',at:120},{e:'r',at:220},{e:'b',at:150}];
const rockArt=on=>`${desert}<path d="M70,230C60,170 90,120 150,110C210,120 240,170 230,230Z" fill="#8a7a6a" stroke="#5a4a3a" stroke-width="3"/><path d="M100,150l20,10M180,140l-14,14M140,200l20,-6" stroke="#5a4a3a" stroke-width="2"/>
 ${on?`${[...Array(12)].map((_,i)=>{const a=Math.PI*(1.05+i*.075),x=150+Math.cos(a)*70,y=170+Math.sin(a)*56;return `<circle cx="${f1(x)}" cy="${f1(y)}" r="6" fill="#bfe6f6" stroke="#2f7fa8"/>`}).join('')}
  ${stream('M80,170C40,150 20,120 0,120',1,9)}${stream('M220,200C250,210 270,220 300,220',1,9)}${stream('M150,232V300',1,9)}${AR(150,60,24,'اثْنَتَا عَشْرَةَ عَيْنًا','#0b1430','text-anchor="middle"')}`
  :`${stream('M80,170C40,150 20,120 0,120',0,9)}${stream('M220,200C250,210 270,220 300,220',0,9)}${stream('M150,232V300',0,9)}`}`;
S.q_rock={label:T3('حجر في الصحراء','A stone in the desert','Een steen in de woestijn'),art:rockArt(0),accept:{q_staff:'q_rockW'}};
S.q_rockW={label:T3('انفجرت منه اثنتا عشرة عينًا','Twelve springs gushed from it','Er sprongen twaalf bronnen uit'),art:rockArt(1),src:['water'],ports:SP.map(p=>({...p,k:'water'}))};
const tents=(on)=>[0,1,2,3].map(i=>{const x=46+i*70,y=170+(i%2)*26;return `<path d="M${x-28},${y}L${x},${y-40}L${x+28},${y}Z" fill="${['#b8542e','#147a72','#e2ac46','#7a2a4a'][i]}"/><path d="M${x},${y-40}V${y}" stroke="#2a160c" stroke-width="2"/>${on?`<circle cx="${x}" cy="${y+30}" r="9" fill="#7cc8e8" stroke="#2f7fa8"/>`:''}`}).join('');
const CAMP={W:{lab:T3('قبائل ينتظرون الماء','Tribes waiting for water','Stammen die op water wachten'),p:{e:'r',at:120},d:'M300,120C240,120 200,150 150,200C110,230 60,220 40,210'},
 E:{lab:T3('قبائل أخرى ينتظرون الماء','More tribes waiting for water','Nog meer stammen die op water wachten'),p:{e:'l',at:220},d:'M0,220C60,220 100,200 150,200C200,200 240,220 270,226'},
 S:{lab:T3('قبائل تنتظر عند السفح','Tribes waiting at the foot of the hill','Stammen die aan de voet van de heuvel wachten'),p:{e:'t',at:150},d:'M150,0C150,80 120,140 150,190C170,220 230,220 260,210'}};
for(const [k,c] of Object.entries(CAMP)){const art=on=>`${desert}${stream(c.d,on,8)}${tents(on)}${on?glow(150,200,140,.4):''}`,ps=[{...c.p,k:'water'}];
 S['q_c'+k]={label:c.lab,art:art(0),ports:ps,sink:1,power:[{k:'water',to:'q_c'+k+'On'}]};
 S['q_c'+k+'On']={label:T3('كل قبيلة عرفت عينها','Each tribe knew its own spring','Elke stam kende zijn eigen bron'),art:art(1),ports:ps,sink:1}}

NurPZ.scenes(S);
NurPZ.add({id:'quran-prophets',subject:'quran',start:5,
 title:T3('مع الأنبياء','With the prophets','Met de profeten'),
 levels:[
 {id:'safina',grid:[2,3],par:7,diff:0,reveal:'فلك',
  title:T3('من كلٍّ زوجين اثنين','Two of every kind','Twee van elke soort'),
  cards:[{id:'camels',scene:'q_p_camels',at:0},{id:'ark',scene:'q_ark0',at:1},{id:'sheep',scene:'q_p_sheep',at:2},{id:'folk',scene:'q_p_folk',at:3},{id:'oven',scene:'q_oven',at:4},{id:'doves',scene:'q_p_doves',at:5}],
  goal:{scene:{ark:'q_arkF'}},keep:['ark','oven'],
  sol:[['drop','camels','ark'],['drop','sheep','ark'],['drop','doves','ark'],['drop','folk','ark'],['tap','oven'],['move','oven',0]],
  hint:T3('احمل في السفينة كل زوجين، ثم أهل نوح ومن آمن معه: اسحب كل لوحة إلى السفينة. ثم انقر على التنّور، وضعه حيث يصل ماؤه إلى السفينة.',
   'Carry every pair into the ark, then Nūḥ’s family and those who believed: drag each panel onto the ark. Then tap the oven, and put it where its water reaches the ark.',
   'Breng elk paar in de ark, en dan de familie van Nūḥ en wie met hem geloofden: sleep elk paneel naar de ark. Tik dan op de oven en zet hem waar zijn water de ark bereikt.'),
  learn:{h:T3('سفينة نوح','The ark of Nūḥ','De ark van Nūḥ'),
   ar:'حَتَّىٰٓ إِذَا جَآءَ أَمْرُنَا وَفَارَ ٱلتَّنُّورُ قُلْنَا ٱحْمِلْ فِيهَا مِن كُلٍّ زَوْجَيْنِ ٱثْنَيْنِ وَأَهْلَكَ إِلَّا مَن سَبَقَ عَلَيْهِ ٱلْقَوْلُ وَمَنْ ءَامَنَ ۚ وَمَآ ءَامَنَ مَعَهُۥٓ إِلَّا قَلِيلٌ',key:'ٱحْمِلْ فِيهَا مِن كُلٍّ زَوْجَيْنِ ٱثْنَيْنِ',
   tr:T3('','“Until, when Our command came and the oven gushed, We said: Carry in it two of every kind, a pair, and your family, except those against whom the word has already gone forth, and those who believed. And only a few believed with him.” (Qur’an 11:40)','“Totdat, toen Ons bevel kwam en de oven opborrelde, Wij zeiden: Neem daarin twee van elke soort, een paar, en je familie, behalve wie al door het woord was veroordeeld, en wie geloofden. En maar weinigen geloofden met hem.” (Koran 11:40)'),
   p:T3('حملتَ في السفينة ما أمر الله به نوحًا: من كل نوع زوجين اثنين، ثم أهله والقليل الذين آمنوا معه. ولمّا فار التنّور بالماء، وكان ذلك علامة لنوح على مجيء الطوفان، جرت السفينة في الموج. وتقول الآية التالية: «بِسْمِ ٱللَّهِ مَجْرٜىٰهَا وَمُرْسَىٰهَآ» (11:41).',
    'You carried into the ark what Allah told Nūḥ to carry: two of every kind, a pair, then his family and the few who believed with him. When the oven gushed with water, a sign for Nūḥ that the flood had come, the ark sailed on the waves. The next verse says: “In the name of Allah is its course and its anchorage” (11:41).',
    'Je bracht in de ark wat Allah Nūḥ opdroeg mee te nemen: twee van elke soort, een paar, en dan zijn familie en de weinigen die met hem geloofden. Toen de oven opborrelde van het water, een teken voor Nūḥ dat de vloed gekomen was, voer de ark over de golven. Het volgende vers zegt: “In de naam van Allah is haar varen en haar aanleggen” (11:41).'),
   src:SRC('القرآن 11:40 و11:41','Qur’an 11:40–41','Koran 11:40–41')}},
 {id:'uyun',grid:[2,3],par:5,diff:0,reveal:'عين',
  title:T3('اثنتا عشرة عينًا','Twelve springs','Twaalf bronnen'),
  cards:[{id:'campS',scene:'q_cS',at:0},{id:'musa',scene:'q_musa',at:1},{id:'campW',scene:'q_cW',at:2},{id:'rock',scene:'q_rock',at:3},{id:'campE',scene:'q_cE',at:4}],
  goal:{powered:['campW','campE','campS']},keep:['rock','campW','campE','campS','musa'],
  sol:[['peel','musa','q_staff','rock'],['move','rock',1],['move','campW',0],['move','campE',2]],
  hint:T3('اسحب عصا موسى إلى الحجر، فتنفجر منه العيون. ثم ضع كل قبيلة حيث يصل إليها ماؤها: لكل قبيلة مكان تشرب منه.',
   'Drag Mūsā’s staff onto the stone, and the springs burst out of it. Then put each tribe where its water reaches it: every tribe has its own place to drink.',
   'Sleep de staf van Mūsā naar de steen, dan springen de bronnen eruit. Zet dan elke stam waar zijn water hem bereikt: elke stam heeft zijn eigen drinkplaats.'),
  learn:{h:T3('قد علم كل أناس مشربهم','Every people knew its drinking place','Elk volk kende zijn drinkplaats'),
   ar:'وَإِذِ ٱسْتَسْقَىٰ مُوسَىٰ لِقَوْمِهِۦ فَقُلْنَا ٱضْرِب بِّعَصَاكَ ٱلْحَجَرَ ۖ فَٱنفَجَرَتْ مِنْهُ ٱثْنَتَا عَشْرَةَ عَيْنًا ۖ قَدْ عَلِمَ كُلُّ أُنَاسٍ مَّشْرَبَهُمْ',key:'فَٱنفَجَرَتْ مِنْهُ ٱثْنَتَا عَشْرَةَ عَيْنًا',
   tr:T3('','“And when Mūsā asked for water for his people, We said: Strike the stone with your staff. And twelve springs gushed forth from it; every people knew its drinking place.” (Qur’an 2:60)','“En toen Mūsā om water vroeg voor zijn volk, zeiden Wij: Sla met je staf op de steen. Toen sprongen er twaalf bronnen uit; elk volk kende zijn drinkplaats.” (Koran 2:60)'),
   p:T3('ضربتَ الحجر بعصا موسى فانفجرت منه اثنتا عشرة عينًا، ثم أوصلتَ الماء إلى القبائل، فشربت كل قبيلة من مكانها. قال ابن كثير: كانت بنو إسرائيل اثنتي عشرة قبيلة (أسباطًا)، فجعل الله لكل سبط عينًا يعرفها، فلا يزاحم بعضهم بعضًا. وتختم الآية: «كُلُواْ وَٱشْرَبُواْ مِن رِّزْقِ ٱللَّهِ وَلَا تَعْثَوْاْ فِى ٱلْأَرْضِ مُفْسِدِينَ».',
    'You struck the stone with Mūsā’s staff and twelve springs gushed from it, then you led the water to the tribes, and each tribe drank from its own place. Ibn Kathīr explains that the Children of Israel were twelve tribes, and Allah gave each tribe a spring it knew, so they did not crowd each other. The verse ends: “Eat and drink from the provision of Allah, and do not spread corruption on the earth.”',
    'Je sloeg met de staf van Mūsā op de steen en er sprongen twaalf bronnen uit, en toen leidde je het water naar de stammen, en elke stam dronk op zijn eigen plek. Ibn Kathīr legt uit dat de Kinderen van Israël twaalf stammen waren, en Allah gaf elke stam een bron die hij kende, zodat ze elkaar niet verdrongen. Het vers eindigt: “Eet en drink van de voorziening van Allah, en richt geen verderf aan op de aarde.”'),
   src:SRC('القرآن 2:60؛ تفسير ابن كثير للآية','Qur’an 2:60; Tafsir Ibn Kathir on this verse','Koran 2:60; Tafsir Ibn Kathir bij dit vers')}}
 ]});
})();
