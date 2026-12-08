/* Nūr puzzle content: Quran, levels 6 and up (pz-quran2.js)
   The player does what the verse describes, so the verse at the end names what they did.
   Verse texts: Uthmani script (King Fahd Complex, as on quran.com). Explanations name their tafsir.
   Uses NurPZ.kit from pz-chapters.js and pz-kit2.js. */
(function(){
'use strict';
if(!window.NurPZ||!NurPZ.kit||!NurPZ.kit.person)return;
const {T3,AR,f1,SRC,stars,hills,person,stream,trail,glow}=NurPZ.kit;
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

/* =====================================================================
   8 · The ant: enter your dwellings (27:18)
   Sulaymān is a prophet, so he is not drawn: his army is shown by its banners, its riders and its birds.
   ===================================================================== */
NurPZ.kinds({antcall:'#ffd98a',dua:'#fff1c4',mercy:'#9fe3c8',call2:'#fff1c4'});
const ant=(x,y,s=1,c='#3a2414')=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><ellipse cx="-12" cy="0" rx="8" ry="6"/><ellipse cx="0" cy="0" rx="5" ry="4"/><ellipse cx="10" cy="-2" rx="6" ry="5"/><path d="M-6,2l-6,8M0,3l0,9M4,2l6,8M-6,-2l-6,-8M0,-3l0,-9M4,-2l6,-8M14,-6l6,-8M15,-5l9,-4" stroke="${c}" stroke-width="1.6" fill="none"/></g>`;
const valleyBg=`<rect width="300" height="300" fill="url(#pzday)"/><path d="M0,150C80,130 220,140 300,128V300H0Z" fill="#c9a467"/><path d="M0,200C90,186 210,196 300,186V300H0Z" fill="#b8925a"/>`;
const army=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${[0,1,2,3,4].map(i=>`<path d="M${i*26},0V-60" stroke="#5a3a20" stroke-width="3"/><path d="M${i*26},-60l22,6l-22,8Z" fill="${['#b8542e','#147a72','#e2ac46','#1d3f86','#7a2a4a'][i]}"/><rect x="${i*26-8}" y="-26" width="16" height="26" rx="5" fill="#4a3a2a"/>`).join('')}</g>`;
S.q_a_valley={label:T3('وادي النمل، وجيش سليمان يقترب','The valley of the ants, and Sulaymān’s army coming near','Het dal van de mieren, en het leger van Sulaymān komt dichterbij'),zoom:[{x:150,y:230,r:60,to:'q_a_ant'}],
 art:`${valleyBg}${army(170,150,.9)}${[...Array(14)].map((_,i)=>ant(30+(i*41)%240,210+(i*17)%60,.6)).join('')}<circle cx="150" cy="232" r="22" fill="none" stroke="#fff6dc" stroke-width="2" stroke-dasharray="3 4" opacity=".7"/>`};
S.q_a_ant={label:T3('نملة تنادي: يا أيها النمل ادخلوا مساكنكم','An ant calls: O ants, enter your dwellings','Een mier roept: o mieren, ga jullie woningen binnen'),up:'q_a_valley',src:['antcall'],ports:[{e:'r',at:150,k:'antcall'},{e:'b',at:150,k:'antcall'}],
 art:`<rect width="300" height="300" fill="#c9a467"/><circle cx="150" cy="150" r="110" fill="url(#pzglowS)" opacity=".6"/>${ant(150,170,6)}${[0,1,2].map(i=>`<path d="M${200+i*20},${100-i*10}a${20+i*14},${20+i*14} 0 0 1 0,${40+i*28}" stroke="#ffd98a" stroke-width="3" fill="none"/>`).join('')}`};
const antsArt=(on,d)=>`${valleyBg}${trail(d,on,'#ffd98a')}${[...Array(10)].map((_,i)=>{const x=on?140+(i%5)*14:30+(i*53)%240,y=on?200+Math.floor(i/5)*16:180+(i*29)%90;return ant(x,y,.7)}).join('')}`;
const GROUP={g1:{p:[{e:'l',at:150},{e:'b',at:200}],d:'M0,150C80,150 160,170 200,200V300'},g2:{p:[{e:'t',at:200},{e:'l',at:220}],d:'M200,0V150C200,200 120,220 0,220'}};
for(const [k,g] of Object.entries(GROUP)){const ps=g.p.map(p=>({...p,k:'antcall'}));
 S['q_a_'+k]={label:T3('نمل يجمع الحَبّ في الوادي','Ants gathering grain in the valley','Mieren die graan verzamelen in het dal'),art:antsArt(0,g.d),ports:ps,power:[{k:'antcall',to:'q_a_'+k+'On'}]};
 S['q_a_'+k+'On']={label:T3('النمل يسرع إلى مساكنه','The ants hurry to their dwellings','De mieren haasten zich naar hun woningen'),art:antsArt(1,g.d),ports:ps}}
const nestArt=on=>`<rect width="300" height="300" fill="#6a4a2a"/><path d="M0,90H300" stroke="#8a6a3a" stroke-width="6"/>${[[80,160],[200,140],[140,230],[240,240]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="40" ry="22" fill="#3a2414"/>${on?[0,1,2].map(i=>ant(x-14+i*14,y+2,.5,'#1a0e06')).join(''):''}`).join('')}
 <path d="M300,220C250,220 250,160 200,140M80,160L140,230L240,240M150,90L80,160" stroke="#3a2414" stroke-width="8" fill="none"/>${on?glow(150,180,140,.35):''}${AR(150,60,24,'مَسَاكِن','#f6e7b8','text-anchor="middle"')}`;
S.q_a_nest={label:T3('مساكن النمل تحت الأرض','The ants’ dwellings under the ground','De woningen van de mieren onder de grond'),art:nestArt(0),ports:[{e:'r',at:220,k:'antcall'}],sink:1,power:[{k:'antcall',to:'q_a_nestOn'}]};
S.q_a_nestOn={label:T3('دخل النمل مساكنه آمنًا','The ants are safe in their dwellings','De mieren zijn veilig in hun woningen'),art:nestArt(1),ports:[{e:'r',at:220,k:'antcall'}],sink:1};
S.q_a_army={label:T3('جيش سليمان: فرسان وطير ورايات','Sulaymān’s army: riders, birds and banners','Het leger van Sulaymān: ruiters, vogels en vaandels'),art:`${valleyBg}${army(40,200,1.6)}${[0,1,2,3].map(i=>`<path d="M${60+i*50},${60+i%2*20}q10,-10 20,0q10,-10 20,0" stroke="#2a1d14" stroke-width="3" fill="none"/>`).join('')}`};

/* =====================================================================
   9 · Dhun-Nūn in the darknesses (21:87–88)
   Yūnus is a prophet, so he is not drawn: inside the whale there is only darkness and his call.
   ===================================================================== */
const seaArt=(on)=>`<rect width="300" height="300" fill="#0a2a48"/>${[0,1,2,3].map(i=>`<path d="M0,${60+i*60}C60,${50+i*60} 120,${70+i*60} 180,${60+i*60}S270,${50+i*60} 300,${60+i*60}" stroke="#1d4a70" stroke-width="3" fill="none"/>`).join('')}
 ${on?`<path d="M150,300V250C150,200 100,150 100,0" stroke="#fff1c4" stroke-width="4" stroke-dasharray="3 7" fill="none"/><circle cx="125" cy="150" r="80" fill="url(#pzglowS)" opacity=".3"/>`:''}${AR(150,286,20,'ظُلْمَةُ البَحْر','#6a8ab0','text-anchor="middle"')}`;
S.q_y_sea={label:T3('أعماق البحر المظلمة','The dark depths of the sea','De donkere diepten van de zee'),art:(c,x)=>seaArt(x.on),ports:[{e:'b',at:150,k:'dua'},{e:'t',at:100,k:'dua'}]};
const nightArt=k=>`<rect width="300" height="300" fill="url(#pznight)"/>${k?stars(60,300,2):''}${k?`<circle cx="150" cy="120" r="130" fill="url(#pzglowS)" opacity=".55"/><path d="M100,300V180" stroke="#fff1c4" stroke-width="4" stroke-dasharray="3 7"/><path d="M200,150H300" stroke="#9fe3c8" stroke-width="4" stroke-dasharray="4 6"/>`:''}${AR(150,286,20,'ظُلْمَةُ اللَّيْل','#6a7ab0','text-anchor="middle"')}
 ${k?AR(150,90,26,'فَٱسْتَجَبْنَا لَهُۥ','#ffe3a0','text-anchor="middle"'):''}`;
S.q_y_night={label:T3('ليل حالك فوق البحر','A pitch-dark night over the sea','Een pikdonkere nacht boven de zee'),art:nightArt(0),ports:[{e:'b',at:100,k:'dua'}],power:[{k:'dua',to:'q_y_nightA'}]};
S.q_y_nightA={label:T3('فاستجبنا له ونجّيناه من الغمّ','We answered him and saved him from distress','Wij verhoorden hem en redden hem uit de nood'),art:nightArt(1),ports:[{e:'b',at:100,k:'dua'},{e:'r',at:150,k:'mercy'}],src:['mercy']};
const whale=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-110,0C-110,-60 60,-70 100,-20L150,-50L140,0L150,50L100,20C60,70 -110,60 -110,0Z" fill="#2a4a6a"/><circle cx="-70" cy="-14" r="6" fill="#0a1a2a"/><path d="M-100,16C-60,30 0,30 40,20" stroke="#6a8ab0" stroke-width="3" fill="none"/></g>`;
S.q_y_whale={label:T3('حوت عظيم في البحر','A great whale in the sea','Een grote walvis in de zee'),zoom:[{x:130,y:160,r:90,to:'q_y_belly'}],art:`<rect width="300" height="300" fill="#0a2a48"/>${whale(130,160,1)}${AR(150,286,20,'ظُلْمَةُ بَطْنِ الحُوت','#6a8ab0','text-anchor="middle"')}`};
const bellyArt=call=>`<rect width="300" height="300" fill="#05070c"/>${call?`<circle cx="150" cy="150" r="120" fill="url(#pzglowS)" opacity=".45"/><path d="M150,200V0" stroke="#fff1c4" stroke-width="4" stroke-dasharray="3 7"/>
 ${AR(150,120,26,'لَّآ إِلَٰهَ إِلَّآ أَنتَ','#ffe3a0','text-anchor="middle"')}${AR(150,170,26,'سُبْحَٰنَكَ','#ffe3a0','text-anchor="middle"')}${AR(150,220,22,'إِنِّي كُنتُ مِنَ ٱلظَّٰلِمِينَ','#ffe3a0','text-anchor="middle"')}`
 :`${[0,1,2].map(i=>`<path d="M${40+i*20},${300-i*20}C${100},${200-i*30} ${200},${200-i*30} ${260-i*20},${300-i*20}" stroke="#1a2030" stroke-width="10" fill="none"/>`).join('')}${AR(150,150,22,'ظُلُمَات','#2a3448','text-anchor="middle"')}`}`;
S.q_y_belly={label:T3('ظلمة في بطن الحوت','Darkness inside the whale','Duisternis in de buik van de walvis'),up:'q_y_whale',tap:[{x:150,y:150,r:120,set:'q_y_call'}],art:bellyArt(0)};
S.q_y_call={label:T3('نداء في الظلمات','A call in the darknesses','Een roep in de duisternissen'),up:'q_y_whale',art:bellyArt(1),src:['dua'],ports:[{e:'t',at:150,k:'dua'}]};
const shoreArt=on=>`<rect width="300" height="300" fill="${on?'url(#pzday)':'#3a4a6a'}"/><rect y="200" width="300" height="100" fill="${on?'url(#pzsand)':'#6a6a6a'}"/><path d="M0,210C60,200 120,216 180,206S280,200 300,206V230C240,222 120,236 0,226Z" fill="${on?'#7cc8e8':'#2a3a5a'}"/>
 ${on?`<path d="M120,200C110,150 160,120 200,130" stroke="#4f7a3a" stroke-width="6" fill="none"/>${[[130,150],[170,126],[196,136],[150,132],[110,172]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="30" ry="18" fill="#5f9a4a"/>`).join('')}<ellipse cx="160" cy="190" rx="18" ry="12" fill="#e8c25a"/>${glow(150,150,140,.4)}${AR(150,60,24,'شَجَرَةً مِّن يَقْطِينٍ','#0b1430','text-anchor="middle"')}`:`${AR(150,120,22,'شاطئ خالٍ','#9aa4b4','text-anchor="middle"')}`}`;
S.q_y_shore={label:T3('شاطئ خالٍ','An empty shore','Een leeg strand'),art:shoreArt(0),ports:[{e:'l',at:150,k:'mercy'}],sink:1,power:[{k:'mercy',to:'q_y_shoreG'}]};
S.q_y_shoreG={label:T3('أنبتنا عليه شجرة من يقطين','We made a gourd plant grow over him','Wij lieten een pompoenplant over hem groeien'),art:shoreArt(1),ports:[{e:'l',at:150,k:'mercy'}],sink:1};

/* =====================================================================
   10 · Ibrāhīm's four birds (2:260)
   Ibrāhīm is a prophet, so he is not drawn. A part of the birds is shown as feathers.
   ===================================================================== */
const BC=['#d8443a','#2f7fa8','#e2ac46','#4f8a40'];
const feather=(x,y,c,s=1)=>`<g transform="translate(${x} ${y}) scale(${s}) rotate(-30)"><path d="M0,-40C18,-24 18,20 0,40C-18,20 -18,-24 0,-40Z" fill="${c}"/><path d="M0,-40V46" stroke="#2a1d14" stroke-width="2"/></g>`;
const fbird=(x,y,c,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="22" ry="12" fill="${c}"/><circle cx="20" cy="-6" r="9" fill="${c}"/><path d="M28,-6l10,3l-10,3" fill="#e2ac46"/><path d="M-4,-6C-12,-34 -30,-38 -36,-30C-24,-24 -16,-12 -8,4Z" fill="${c}" opacity=".8"/></g>`;
S.q_i_birds={label:T3('أربعة من الطير','Four birds','Vier vogels'),art:(c,x)=>`<rect width="300" height="300" fill="url(#pzday)"/><rect y="230" width="300" height="70" fill="#9a8a5a"/>${BC.map((col,i)=>(x.peeled||{})['q_i_part'+i]?'':feather(52+i*66,170,col,1.1)).join('')}${AR(150,60,24,'أَرْبَعَةً مِّنَ ٱلطَّيْرِ','#0b1430','text-anchor="middle"')}`,
 peels:BC.map((col,i)=>({x:22+i*66,y:110,w:62,h:120,make:'q_i_part'+i}))};
BC.forEach((col,i)=>{S['q_i_part'+i]={label:T3('جزء من الطير','A part of the birds','Een deel van de vogels'),art:`<rect width="300" height="300" fill="#e7d5ad"/>${feather(150,150,col,2.4)}`}});
const HP=['l','r','t','b'].map(e=>({e,at:150,k:'call2'}));
const hillB=(k,col)=>`<rect width="300" height="300" fill="url(#pzday)"/><path d="M0,300L150,90L300,300Z" fill="#8a7a6a"/><path d="M60,300L150,170L240,300Z" fill="#6a5a4a"/>${k==='part'?feather(150,140,col,1):''}${k==='bird'?fbird(150,110,col,1.6)+glow(150,110,90,.5):''}`;
const ALL={};BC.forEach((col,i)=>{ALL['q_i_part'+i]='q_i_hillP'+i});
S.q_i_hill={label:T3('جبل','A hill','Een heuvel'),art:hillB(''),accept:ALL};
BC.forEach((col,i)=>{S['q_i_hillP'+i]={label:T3('على الجبل جزء من الطير','A part of the birds on the hill','Een deel van de vogels op de heuvel'),art:hillB('part',col),ports:HP,sink:1,power:[{k:'call2',to:'q_i_hillB'+i}]};
 S['q_i_hillB'+i]={label:T3('أتى الطائر يسعى','The bird came flying in haste','De vogel kwam haastig aangevlogen'),art:hillB('bird',col),ports:HP,sink:1}});
const callArt=on=>`<rect width="300" height="300" fill="${on?'#f6e0a0':'#e7d5ad'}"/>${on?glow(150,150,150,.8):''}${[0,1,2].map(i=>`<circle cx="150" cy="150" r="${40+i*36}" fill="none" stroke="${on?'#e2ac46':'#c9b48a'}" stroke-width="3"${on?'':' stroke-dasharray="4 8"'}/>`).join('')}${AR(150,164,40,'ٱدْعُهُنَّ','#5a3a10','text-anchor="middle"')}`;
S.q_i_call={label:T3('ادعهنّ','Call them','Roep ze'),art:callArt(0),tap:[{x:150,y:150,r:120,set:'q_i_callOn'}]};
S.q_i_callOn={label:T3('النداء','The call','De roep'),art:callArt(1),src:['call2'],ports:HP};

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
   p:T3('ضربتَ الحجر بعصا موسى فانفجرت منه اثنتا عشرة عينًا، ثم أوصلتَ الماء إلى القبائل، فشربت كل قبيلة من مكانها. قال ابن كثير: كانت بنو إسرائيل اثنتي عشرة قبيلة (أسباطًا)، فجعل الله لكل سبط عينًا يعرفها، فلا يزاحم بعضهم بعضًا. وتختم الآية: «كُلُواْ وَٱشْرَبُواْ مِن رِّزْقِ ٱللَّهِ وَلَا تَعْثَوْاْ فِي ٱلْأَرْضِ مُفْسِدِينَ».',
    'You struck the stone with Mūsā’s staff and twelve springs gushed from it, then you led the water to the tribes, and each tribe drank from its own place. Ibn Kathīr explains that the Children of Israel were twelve tribes, and Allah gave each tribe a spring it knew, so they did not crowd each other. The verse ends: “Eat and drink from the provision of Allah, and do not spread corruption on the earth.”',
    'Je sloeg met de staf van Mūsā op de steen en er sprongen twaalf bronnen uit, en toen leidde je het water naar de stammen, en elke stam dronk op zijn eigen plek. Ibn Kathīr legt uit dat de Kinderen van Israël twaalf stammen waren, en Allah gaf elke stam een bron die hij kende, zodat ze elkaar niet verdrongen. Het vers eindigt: “Eet en drink van de voorziening van Allah, en richt geen verderf aan op de aarde.”'),
   src:SRC('القرآن 2:60؛ تفسير ابن كثير للآية','Qur’an 2:60; Tafsir Ibn Kathir on this verse','Koran 2:60; Tafsir Ibn Kathir bij dit vers')}},
{id:'naml',grid:[2,3],par:6,diff:0,reveal:'نمل',
  title:T3('ادخلوا مساكنكم','Enter your dwellings','Ga jullie woningen binnen'),
  cards:[{id:'nest',scene:'q_a_nest',at:0},{id:'army',scene:'q_a_army',at:1},{id:'valley',scene:'q_a_valley',at:2},{id:'g2',scene:'q_a_g2',at:3},{id:'g1',scene:'q_a_g1',at:4}],
  goal:{scene:{nest:'q_a_nestOn'}},keep:['valley','g1','g2','nest'],
  sol:[['move','valley',0],['move','g1',1],['move','g2',4],['move','nest',3],['zoom','valley']],
  hint:T3('اقترب من الوادي لترى النملة التي تنادي. ثم رتّب جماعات النمل حتى يصل نداؤها إليها كلها، وتصل الأخيرة إلى المساكن تحت الأرض.',
   'Look closer at the valley to find the ant who calls out. Then arrange the groups of ants so her call reaches all of them, and the last group reaches the dwellings under the ground.',
   'Kijk beter naar het dal om de mier te vinden die roept. Leg dan de groepen mieren zo dat haar roep ze allemaal bereikt, en de laatste groep de woningen onder de grond bereikt.'),
  learn:{h:T3('النملة الناصحة','The ant who warned her people','De mier die haar volk waarschuwde'),
   ar:'حَتَّىٰٓ إِذَآ أَتَوْاْ عَلَىٰ وَادِ ٱلنَّمْلِ قَالَتْ نَمْلَةٌ يَٰٓأَيُّهَا ٱلنَّمْلُ ٱدْخُلُواْ مَسَٰكِنَكُمْ لَا يَحْطِمَنَّكُمْ سُلَيْمَٰنُ وَجُنُودُهُۥ وَهُمْ لَا يَشْعُرُونَ',key:'يَٰٓأَيُّهَا ٱلنَّمْلُ ٱدْخُلُواْ مَسَٰكِنَكُمْ',
   tr:T3('','“Until, when they came to the valley of the ants, an ant said: O ants, enter your dwellings, so that Sulaymān and his armies do not crush you without noticing.” (Qur’an 27:18)','“Totdat, toen zij bij het dal van de mieren kwamen, een mier zei: o mieren, ga jullie woningen binnen, zodat Sulaymān en zijn legers jullie niet vertrappen zonder het te merken.” (Koran 27:18)'),
   p:T3('أوصلتَ نداء النملة إلى قومها، فدخلوا مساكنهم قبل أن يمرّ الجيش. وفي كلامها أدب ولطف: قالت «وَهُمْ لَا يَشْعُرُونَ»، فلم تتّهم سليمان وجنوده بالظلم، بل عذرتهم بأنهم لا يرون النمل. وفي الآية التالية تبسّم سليمان ضاحكًا من قولها، وشكر نعمة الله عليه (27:19).',
    'You carried the ant’s call to her people, and they went into their dwellings before the army passed. Her words are kind and fair: she said “without noticing”, so she did not accuse Sulaymān and his army of injustice; she excused them, because they cannot see the ants. In the next verse Sulaymān smiled, laughing at her words, and thanked Allah for His favour (27:19).',
    'Je bracht de roep van de mier naar haar volk, en ze gingen hun woningen binnen voordat het leger voorbijkwam. Haar woorden zijn vriendelijk en eerlijk: ze zei “zonder het te merken”, dus ze beschuldigde Sulaymān en zijn leger niet van onrecht; ze verontschuldigde hen, omdat ze de mieren niet kunnen zien. In het volgende vers glimlachte Sulaymān, lachend om haar woorden, en dankte Allah voor Zijn gunst (27:19).'),
   src:SRC('القرآن 27:18 و27:19','Qur’an 27:18–19','Koran 27:18–19')}},
 {id:'yunus',grid:[3,2],par:7,diff:1,reveal:'نون',
  title:T3('فنادى في الظلمات','He called out in the darknesses','Hij riep in de duisternissen'),
  cards:[{id:'whale',scene:'q_y_whale',at:0},{id:'sea',scene:'q_y_sea',at:1},{id:'shore',scene:'q_y_shore',at:2},{id:'night',scene:'q_y_night',at:3}],
  goal:{scene:{shore:'q_y_shoreG'}},
  sol:[['move','whale',4],['move','sea',2],['move','night',0],['zoom','whale'],['tap','whale']],
  hint:T3('ثلاث ظلمات بعضها فوق بعض: بطن الحوت في الأسفل، ثم البحر، ثم الليل. ادخل بطن الحوت وانقر لينادي، فيصعد النداء عبر الظلمات الثلاث. والشاطئ بجانب السماء.',
   'Three darknesses, one above the other: the whale at the bottom, then the sea, then the night. Go inside the whale and tap so the call is made, and it rises through all three darknesses. The shore goes next to the sky.',
   'Drie duisternissen boven elkaar: de walvis onderaan, dan de zee, dan de nacht. Ga de walvis in en tik zodat de roep klinkt, en die stijgt op door de drie duisternissen. Het strand hoort naast de lucht.'),
  learn:{h:T3('دعاء ذي النون','The call of Dhun-Nūn','De roep van Dhun-Nūn'),
   ar:'فَنَادَىٰ فِي ٱلظُّلُمَٰتِ أَن لَّآ إِلَٰهَ إِلَّآ أَنتَ سُبْحَٰنَكَ إِنِّي كُنتُ مِنَ ٱلظَّٰلِمِينَ ۝ فَٱسْتَجَبْنَا لَهُۥ وَنَجَّيْنَٰهُ مِنَ ٱلْغَمِّ',key:'لَّآ إِلَٰهَ إِلَّآ أَنتَ سُبْحَٰنَكَ إِنِّي كُنتُ مِنَ ٱلظَّٰلِمِينَ',
   tr:T3('','“And he called out in the darknesses: There is no god but You, glory be to You; I have been one of the wrongdoers. So We answered him and saved him from distress.” (Qur’an 21:87–88)','“En hij riep in de duisternissen: Er is geen god dan Jij, glorie zij Jou; ik behoorde tot de onrechtplegers. Toen verhoorden Wij hem en redden hem uit de nood.” (Koran 21:87–88)'),
   p:T3('رتّبتَ الظلمات الثلاث كما فسّرها ابن مسعود وابن عباس: ظلمة بطن الحوت، وظلمة البحر، وظلمة الليل. ثم نادى يونس من أعمقها، فصعد نداؤه عبرها كلها، فاستجاب الله له ونجّاه، وألقاه على الشاطئ وأنبت عليه شجرة من يقطين (37:145–146). وتكمل الآية: «وَكَذَٰلِكَ نُـۨجِي ٱلْمُؤْمِنِينَ».',
    'You stacked the three darknesses as Ibn Masʿūd and Ibn ʿAbbās explained them: the darkness of the whale, the darkness of the sea and the darkness of the night. Yūnus called from the deepest of them, his call rose through all of them, and Allah answered him and saved him. He was cast onto the shore, and a gourd plant grew over him (37:145–146). The verse ends: “And so We save the believers.”',
    'Je stapelde de drie duisternissen zoals Ibn Masʿūd en Ibn ʿAbbās ze uitlegden: de duisternis van de walvis, de duisternis van de zee en de duisternis van de nacht. Yūnus riep vanuit de diepste, zijn roep steeg op door alle drie, en Allah verhoorde hem en redde hem. Hij werd op het strand geworpen, en er groeide een pompoenplant over hem (37:145–146). Het vers eindigt: “En zo redden Wij de gelovigen.”'),
   src:SRC('القرآن 21:87–88 و37:145–146؛ تفسير ابن كثير','Qur’an 21:87–88 and 37:145–146; Tafsir Ibn Kathir','Koran 21:87–88 en 37:145–146; Tafsir Ibn Kathir')}},
 {id:'tayr',grid:[3,3],par:8,diff:1,reveal:'طير',
  title:T3('أربعة من الطير','Four birds','Vier vogels'),
  cards:[{id:'birds',scene:'q_i_birds',at:0},{id:'h1',scene:'q_i_hill',at:1},{id:'call',scene:'q_i_call',at:2},{id:'h2',scene:'q_i_hill',at:3},{id:'h3',scene:'q_i_hill',at:5},{id:'h4',scene:'q_i_hill',at:6}],
  goal:{powered:['h1','h2','h3','h4']},keep:['h1','h2','h3','h4','call'],
  sol:[['peel','birds','q_i_part0','h1'],['peel','birds','q_i_part1','h2'],['peel','birds','q_i_part2','h3'],['peel','birds','q_i_part3','h4'],['move','call',4],['move','h4',7],['tap','call']],
  hint:T3('ضع على كل جبل جزءًا من الطير. ثم اجعل الجبال الأربعة حول النداء من كل جهة، وانقر على النداء.',
   'Put a part of the birds on each hill. Then set the four hills around the call, one on each side, and tap the call.',
   'Leg een deel van de vogels op elke heuvel. Zet dan de vier heuvels rond de roep, aan elke kant één, en tik op de roep.'),
  learn:{h:T3('ليطمئن قلبي','So that my heart may be at rest','Zodat mijn hart gerust is'),
   ar:'قَالَ فَخُذْ أَرْبَعَةً مِّنَ ٱلطَّيْرِ فَصُرْهُنَّ إِلَيْكَ ثُمَّ ٱجْعَلْ عَلَىٰ كُلِّ جَبَلٍ مِّنْهُنَّ جُزْءًا ثُمَّ ٱدْعُهُنَّ يَأْتِينَكَ سَعْيًا ۚ وَٱعْلَمْ أَنَّ ٱللَّهَ عَزِيزٌ حَكِيمٌ',key:'ثُمَّ ٱدْعُهُنَّ يَأْتِينَكَ سَعْيًا',
   tr:T3('','“He said: Take four birds and draw them to you, then put a part of them on every hill, then call them; they will come to you in haste. And know that Allah is Almighty, Wise.” (Qur’an 2:260)','“Hij zei: Neem vier vogels en trek ze naar je toe, leg dan op elke heuvel een deel van hen, roep ze dan; ze zullen haastig naar je toe komen. En weet dat Allah Almachtig en Wijs is.” (Koran 2:260)'),
   p:T3('سأل إبراهيم ربّه: «رَبِّ أَرِنِي كَيْفَ تُحْيِ ٱلْمَوْتَىٰ»، لا شكًّا، بل «لِّيَطْمَئِنَّ قَلْبِي». ففعلتَ ما أُمر به: جعلتَ على كل جبل جزءًا من الطير، ثم ناديتَ، فجاءت الطيور الأربعة تسعى حيّة. قال ابن كثير: فجعل كل جزء يطير إلى صاحبه حتى عاد كل طائر كما كان. وهكذا يحيي الله الموتى.',
    'Ibrāhīm asked his Lord: “My Lord, show me how You give life to the dead”, not out of doubt but “so that my heart may be at rest”. You did what he was told: you put a part of the birds on each hill, then you called, and the four birds came in haste, alive. Ibn Kathīr explains that each part flew to the rest of its own bird until every bird was whole again. That is how Allah gives life to the dead.',
    'Ibrāhīm vroeg zijn Heer: “Mijn Heer, laat mij zien hoe U de doden tot leven brengt”, niet uit twijfel maar “zodat mijn hart gerust is”. Je deed wat hem werd opgedragen: je legde op elke heuvel een deel van de vogels, je riep, en de vier vogels kwamen haastig aan, levend. Ibn Kathīr legt uit dat elk deel naar de rest van zijn eigen vogel vloog tot elke vogel weer heel was. Zo brengt Allah de doden tot leven.'),
   src:SRC('القرآن 2:260؛ تفسير ابن كثير للآية','Qur’an 2:260; Tafsir Ibn Kathir on this verse','Koran 2:260; Tafsir Ibn Kathir bij dit vers')}}
 ]});
})();
