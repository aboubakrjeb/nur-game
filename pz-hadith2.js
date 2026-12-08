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
   src:SRC('صحيح البخاري 2320، عن أنس بن مالك','Sahih al-Bukhari 2320, narrated by Anas ibn Mālik','Sahih al-Bukhari 2320, overgeleverd door Anas ibn Mālik')}}
 ]});
})();
