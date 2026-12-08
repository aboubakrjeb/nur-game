/* Nūr puzzle content: Quran, levels 6 and up (pz-quran2.js)
   The player does what the verse describes, so the verse at the end names what they did.
   Verse texts: Uthmani script (King Fahd Complex, as on quran.com). Explanations name their tafsir.
   Uses NurPZ.kit from pz-chapters.js and pz-kit2.js. */
(function(){
'use strict';
if(!window.NurPZ||!NurPZ.kit||!NurPZ.kit.person)return;
const {T3,AR,f1,SRC,stars,hills,person,stream,trail,glow,date,coin}=NurPZ.kit;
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

/* =====================================================================
   11 · Dhū l-Qarnayn's barrier: iron between the two cliffs, blow, then molten copper (18:95–96)
   Dhū l-Qarnayn is not drawn: only the work the people did at his word.
   ===================================================================== */
NurPZ.kinds({jabal:'#b8a088',nafkh:'#ff9a5a'});
const cliff=side=>`<rect width="300" height="300" fill="url(#pzdusk)"/><path d="M${side?300:0},300V20L${side?240:60},40L${side?200:100},120L${side?170:130},200L${side?150:150},300Z" fill="#6a5a4a" stroke="#4a3a2a" stroke-width="3"/><path d="M${side?260:40},80l${side?-20:20},30M${side?230:70},170l${side?-16:16},24" stroke="#4a3a2a" stroke-width="3"/>`;
S.q_dq_L={label:T3('الجبل الأيسر','The left cliff','De linkerrots'),art:cliff(1),src:['jabal'],ports:[{e:'r',at:200,k:'jabal',hide:1}]};
S.q_dq_R={label:T3('الجبل الأيمن','The right cliff','De rechterrots'),art:cliff(0),src:['jabal'],ports:[{e:'l',at:200,k:'jabal',hide:1}]};
const gapArt=k=>`<rect width="300" height="300" fill="url(#pzdusk)"/><rect y="250" width="300" height="50" fill="#4a3a2a"/>
 ${k==='open'||k==='level'?`${[60,130,200,250].map((x,i)=>`<g opacity=".7"><circle cx="${x}" cy="${222-(i%2)*10}" r="12" fill="#2a1a2a"/><path d="M${x-12},250V232H${x+12}V250" fill="#2a1a2a"/></g>`).join('')}${AR(150,90,22,k==='level'?'بَيْنَ الصَّدَفَيْنِ':'مَمَرّ بَيْنَ جَبَلَيْن','#fff1c4','text-anchor="middle"')}`:''}
 ${k==='iron'||k==='hot'||k==='wall'?[...Array(15)].map((_,i)=>{const r=Math.floor(i/5),c=i%5;return `<rect x="${12+c*56+(r%2)*10}" y="${70+r*60}" width="54" height="56" rx="3" fill="${k==='hot'?['#ff7a2a','#ffb04a','#e0502a'][i%3]:k==='wall'?'#a0603a':'#6a7078'}" stroke="${k==='wall'?'#d08a4a':'#3a4048'}" stroke-width="3"/>`}).join(''):''}
 ${k==='hot'?glow(150,160,150,.7)+AR(150,46,24,'جَعَلَهُ نَارًا','#fff1c4','text-anchor="middle"'):''}
 ${k==='wall'?`<path d="M0,64H300" stroke="#e0a060" stroke-width="6"/>${[40,110,190,260].map(x=>`<path d="M${x},64c4,20 -4,40 0,60" stroke="#e0a060" stroke-width="4" fill="none" opacity=".8"/>`).join('')}${AR(150,40,26,'رَدْمًا','#ffe3a0','text-anchor="middle"')}`:''}
 ${k==='iron'?AR(150,46,22,'زُبَرُ الحَدِيد','#fff1c4','text-anchor="middle"'):''}`;
const GP=[{e:'l',at:200,k:'jabal',hide:1},{e:'r',at:200,k:'jabal',hide:1},{e:'b',at:150,k:'nafkh'}];
S.q_dq_gap={label:T3('ممرّ بين جبلين يدخل منه المفسدون','A pass between two cliffs where the raiders come through','Een pas tussen twee rotsen waar de plunderaars door komen'),art:gapArt('open'),ports:GP,power:[{all:[{k:'jabal',e:'l'},{k:'jabal',e:'r'}],to:'q_dq_gapL'}]};
S.q_dq_gapL={label:T3('الممرّ بين الصدفين: ائتوني زبر الحديد','The gap between the cliffs: bring me blocks of iron','De opening tussen de rotsen: breng mij blokken ijzer'),art:gapArt('level'),ports:GP,accept:{q_dq_iron:'q_dq_gapI'}};
S.q_dq_gapI={label:T3('ساوى الحديد بين الصدفين','The iron is level between the two cliffs','Het ijzer staat gelijk tussen de twee rotsen'),art:gapArt('iron'),ports:GP,power:[{all:[{k:'jabal',e:'l'},{k:'jabal',e:'r'},{k:'nafkh',e:'b'}],to:'q_dq_gapH'}]};
S.q_dq_gapH={label:T3('جعله نارًا: ائتوني أُفرغ عليه قطرًا','He made it fire: bring me molten copper to pour on it','Hij maakte het tot vuur: breng mij gesmolten koper om erover te gieten'),art:gapArt('hot'),ports:GP,accept:{q_dq_qitr:'q_dq_wall'}};
S.q_dq_wall={label:T3('ردم من حديد ونحاس','A barrier of iron and copper','Een dam van ijzer en koper'),art:gapArt('wall'),ports:GP};
const bellowsArt=on=>`<rect width="300" height="300" fill="url(#pzwall)"/><rect y="240" width="300" height="60" fill="#8a7a6a"/>${on?glow(150,60,120,.7):''}
 <path d="M70,200L150,${on?150:120}L230,200L150,250Z" fill="#7a4a2a" stroke="#3a2414" stroke-width="3"/><path d="M150,150V40" stroke="#5a5048" stroke-width="16"/>${on?`${[0,1,2].map(i=>`<path d="M${130+i*20},30c-10,-10 10,-20 0,-30" stroke="#ff9a5a" stroke-width="5" fill="none"/>`).join('')}<path d="M150,0V30" stroke="#ff9a5a" stroke-width="6"/>`:''}
 ${person(60,262,.8,'#5a4a7a')}${person(240,262,.8,'#7a4a3a')}${AR(150,286,20,on?'انْفُخُوا':'مِنْفَاخ','#fff1c4','text-anchor="middle"')}`;
S.q_dq_bel={label:T3('منفاخ الحدّادين','The smiths’ bellows','De blaasbalg van de smeden'),art:bellowsArt(0),tap:[{x:150,y:190,r:90,set:'q_dq_belOn'}]};
S.q_dq_belOn={label:T3('انفخوا: نفخوا في النار','Blow: they blew on the fire','Blaas: ze bliezen in het vuur'),art:bellowsArt(1),src:['nafkh'],ports:[{e:'t',at:150,k:'nafkh'}],tap:[{x:150,y:190,r:90,set:'q_dq_bel'}]};
const blk=(x,y,c)=>`<rect x="${x-26}" y="${y-22}" width="52" height="44" rx="3" fill="${c}" stroke="#3a4048" stroke-width="3"/>`;
const potIcon=(x,y)=>`<path d="M${x-30},${y-20}H${x+30}L${x+22},${y+24}H${x-22}Z" fill="#5a4a3a"/><ellipse cx="${x}" cy="${y-20}" rx="30" ry="8" fill="#e0702a"/>${glow(x,y-20,30,.7)}`;
const trayArt=(p)=>`<rect width="300" height="300" fill="url(#pzwood)"/>${!p.q_dq_iron?blk(70,90,'#6a7078')+blk(70,130,'#7a8088')+AR(70,190,18,'حَدِيد','#fff1c4','text-anchor="middle"'):''}${!p.q_dq_qitr?potIcon(230,110)+AR(230,190,18,'قِطْر','#fff1c4','text-anchor="middle"'):''}
 ${`<path d="M120,230h60v40h-60z" fill="#a07a50"/><path d="M130,230l10,-20M150,230l0,-24M170,230l-10,-20" stroke="#6a4a2a" stroke-width="5"/>`}${AR(150,290,16,'خَشَب','#fff1c4','text-anchor="middle"')}`;
S.q_dq_tray={label:T3('ما أتى به الناس: حديد ونحاس وخشب','What the people brought: iron, copper and wood','Wat de mensen brachten: ijzer, koper en hout'),art:(c,x)=>trayArt(x.peeled),peels:[{x:20,y:50,w:110,h:150,make:'q_dq_iron'},{x:170,y:60,w:110,h:140,make:'q_dq_qitr'},{x:110,y:196,w:80,h:84,make:'q_dq_wood',keep:1}]};
S.q_dq_iron={label:T3('زبر الحديد','Blocks of iron','Blokken ijzer'),art:`<rect width="300" height="300" fill="url(#pzwood)"/>${blk(110,130,'#6a7078')}${blk(190,130,'#7a8088')}${blk(150,180,'#6a7078')}`};
S.q_dq_qitr={label:T3('قطر: نحاس مذاب','Qiṭr: molten copper','Qiṭr: gesmolten koper'),art:`<rect width="300" height="300" fill="url(#pzwood)"/>${potIcon(150,160)}`};
S.q_dq_wood={label:T3('خشب: يحترق في النار','Wood: it burns in fire','Hout: het verbrandt in het vuur'),art:`<rect width="300" height="300" fill="url(#pzwood)"/><path d="M90,200h120v40h-120z" fill="#a07a50"/>`};

/* =====================================================================
   12 · The sun turns away from their cave to the right, and passes them on the left (18:17)
   The mouth of the cave turns with a tap; only facing north does the sun pass by at rising, at noon and at setting.
   ===================================================================== */
NurPZ.kinds({sharq:'#ffd98a',zuhr:'#fff1c4',gharb:'#ff9a5a'});
const sunCard=k=>{const sky={sharq:'url(#pzdawn)',zuhr:'url(#pzday)',gharb:'url(#pzdusk)'}[k],sx={sharq:80,zuhr:150,gharb:220}[k],sy={sharq:200,zuhr:110,gharb:200}[k];
 const out={sharq:`<path d="M0,150H40" stroke="#ffd98a" stroke-width="6"/>`,zuhr:`<path d="M150,0V40" stroke="#fff1c4" stroke-width="6"/>`,gharb:`<path d="M260,150H300" stroke="#ff9a5a" stroke-width="6"/>`}[k];
 return `<rect width="300" height="300" fill="${sky}"/>${glow(sx,sy,90,.8)}<circle cx="${sx}" cy="${sy}" r="34" fill="#ffd060"/>${hills('#8a6a4a','#6a5038')}${out}
 ${AR(150,282,20,{sharq:'طُلُوع الشَّمْس · الشَّرْق',zuhr:'الظَّهِيرَة · الجَنُوب',gharb:'غُرُوب الشَّمْس · الغَرْب'}[k],'#fff6dc','text-anchor="middle"')}`};
S.q_kf_sharq={label:T3('الشمس تطلع من الشرق','The sun rises in the east','De zon komt op in het oosten'),art:sunCard('sharq'),src:['sharq'],ports:[{e:'l',at:150,k:'sharq'}]};
S.q_kf_zuhr={label:T3('شمس الظهيرة في جهة الجنوب','The noon sun, in the south','De middagzon, in het zuiden'),art:sunCard('zuhr'),src:['zuhr'],ports:[{e:'t',at:150,k:'zuhr'}]};
S.q_kf_gharb={label:T3('الشمس تغرب في الغرب','The sun sets in the west','De zon gaat onder in het westen'),art:sunCard('gharb'),src:['gharb'],ports:[{e:'r',at:150,k:'gharb'}]};
const DIRS=['n','e','s','w'],DN={n:'الشَّمَال',e:'الشَّرْق',s:'الجَنُوب',w:'الغَرْب'};
const caveArt=(d,on)=>{const ang={n:0,e:90,s:180,w:270}[d],lit=on&&d!=='n';
 return `<rect width="300" height="300" fill="#8a7a62"/>${[...Array(12)].map((_,i)=>`<circle cx="${(i*83)%300}" cy="${(i*57)%300}" r="${8+(i%4)*4}" fill="#7a6a52"/>`).join('')}
 <g transform="rotate(${ang} 150 150)"><path d="M150,150m-80,0a80,70 0 1 0 160,0a80,70 0 1 0 -160,0" fill="${lit?'#e8b860':'#2a2018'}"/><path d="M110,90L150,0L190,90Z" fill="${lit?'#f0c870':'#2a2018'}"/>
 ${[120,150,180].map(x=>`<path d="M${x-14},${170}h28" stroke="${lit?'#8a5a2a':'#5a4a3a'}" stroke-width="10" stroke-linecap="round"/>`).join('')}<ellipse cx="150" cy="100" rx="14" ry="8" fill="#a08060"/></g>
 <g transform="translate(270 30)"><circle r="20" fill="#fff6dc" stroke="#5a4a3a" stroke-width="2"/><path d="M0,-16L5,0H-5Z" fill="#b8542e"/><text y="-22" text-anchor="middle" font-size="12" font-family="sans-serif" fill="#fff6dc">N</text></g>
 ${on?(d==='n'?`${AR(150,282,20,'فِي فَجْوَةٍ مِّنْهُ','#fff1c4','text-anchor="middle"')}<path d="M40,150C40,40 260,40 260,150" stroke="#ffd98a" stroke-width="3" fill="none" stroke-dasharray="4 8"/>`:AR(150,282,20,'دَخَلَتِ الشَّمْسُ الكَهْف','#ffe3a0','text-anchor="middle"')):AR(150,282,18,'بَابُ الكَهْف: '+DN[d],'#fff1c4','text-anchor="middle"')}`};
const KP=[{e:'r',at:150,k:'sharq'},{e:'b',at:150,k:'zuhr'},{e:'l',at:150,k:'gharb'}];
DIRS.forEach((d,i)=>{const nx=DIRS[(i+1)%4];
 S['q_kf_c'+d]={label:T3('كهف بابه إلى '+DN[d].replace(/[ًٌٍَُِّْ]/g,''),'A cave, its mouth facing '+{n:'north',e:'east',s:'south',w:'west'}[d],'Een grot, de opening naar het '+{n:'noorden',e:'oosten',s:'zuiden',w:'westen'}[d]),art:caveArt(d,0),ports:KP,tap:[{x:150,y:150,r:110,set:'q_kf_c'+nx}],
  power:[{all:[{k:'sharq',e:'r'},{k:'zuhr',e:'b'},{k:'gharb',e:'l'}],to:'q_kf_c'+d+'On'}]};
 S['q_kf_c'+d+'On']={label:d==='n'?T3('تزاور الشمس عن كهفهم وهم في فجوة منه','The sun turns away from their cave, and they are in an open space within it','De zon buigt af van hun grot, en zij liggen in een open ruimte erin'):T3('الشمس تدخل الكهف على النائمين','The sun shines into the cave onto the sleepers','De zon schijnt de grot in op de slapers'),art:caveArt(d,1),ports:KP,tap:[{x:150,y:150,r:110,set:'q_kf_c'+nx}]}});

/* =====================================================================
   13 · Ṭālūt's river: only those who did not drink, or took one handful, cross (2:249)
   ===================================================================== */
NurPZ.kinds({jund:'#e9c98a'});
const soldier=(x,y,s,k)=>person(x,y,s,'#5a6a3a',{cap:'#8a8a7a',mood:k==='ok'?'glad':''})+(k==='spear'?'':`<path d="M${x+22*s},${y-10*s}V${y-110*s}" stroke="#6a4a2a" stroke-width="${4*s}"/><path d="M${x+22*s},${y-110*s}l-${6*s},${14*s}h${12*s}Z" fill="#a0a0a8"/>`);
const riverBand=(y=200)=>`<rect y="${y}" width="300" height="${300-y}" fill="url(#pzwater)"/>${[0,1,2].map(i=>`<path d="M${20+i*90},${y+30}q20,-10 40,0" stroke="#e6f6ff" stroke-width="2" fill="none"/>`).join('')}`;
const SOL={
 deep:{lab:T3('جنديّ شرب من النهر حتى ارتوى','A soldier who drank from the river until he was full','Een soldaat die uit de rivier dronk tot hij vol was'),d:`${riverBand(180)}<g transform="translate(150 200)"><path d="M-60,-10C-40,-60 30,-60 50,-20L60,-4" fill="#5a6a3a"/><circle cx="62" cy="-6" r="16" fill="#c98f62"/><path d="M70,0q10,10 0,18" stroke="#2f7fa8" stroke-width="4" fill="none"/></g>${AR(150,60,22,'شَرِبَ مِنْهُ','#8a3a1a','text-anchor="middle"')}`},
 hand:{lab:T3('جنديّ اغترف غرفة بيده','A soldier who scooped one handful','Een soldaat die één handvol schepte'),d:`${riverBand(230)}${soldier(140,240,1.3,'ok')}<ellipse cx="172" cy="150" rx="16" ry="9" fill="url(#pzwater)" stroke="#2f7fa8" stroke-width="2"/>${AR(150,56,22,'غُرْفَةً بِيَدِهِ','#147a72','text-anchor="middle"')}`},
 none:{lab:T3('جنديّ لم يطعمه','A soldier who did not taste it','Een soldaat die er niet van proefde'),d:`${riverBand(230)}${soldier(150,240,1.3,'ok')}${AR(150,56,22,'لَمْ يَطْعَمْهُ','#147a72','text-anchor="middle"')}`},
 lie:{lab:T3('جنديّ شرب وقعد على الشاطئ','A soldier who drank and sat down on the bank','Een soldaat die dronk en op de oever ging zitten'),d:`${riverBand(230)}<g transform="translate(150 230)"><ellipse cx="0" cy="-20" rx="44" ry="20" fill="#5a6a3a"/><circle cx="-44" cy="-30" r="15" fill="#c98f62"/><path d="M-52,-24c4,-3 8,-3 12,0" stroke="#2a1d14" stroke-width="2" fill="none"/></g>${AR(150,56,22,'لَا طَاقَةَ لَنَا','#8a3a1a','text-anchor="middle"')}`}};
const J4=[{e:'l',at:150,k:'jund'},{e:'r',at:150,k:'jund'},{e:'t',at:150,k:'jund'},{e:'b',at:150,k:'jund'}];
for(const k in SOL){const ok=k==='hand'||k==='none';S['q_tl_'+k]={label:SOL[k].lab,art:`<rect width="300" height="300" fill="url(#pzday)"/>${SOL[k].d}`,ports:J4,...(ok?{}:{sink:1})}}
S.q_tl_camp={label:T3('خرج طالوت بالجنود','Ṭālūt set out with the soldiers','Ṭālūt trok uit met de soldaten'),art:`<rect width="300" height="300" fill="url(#pzday)"/><rect y="200" width="300" height="100" fill="url(#pzsand)"/>${[60,120,180,240].map(x=>soldier(x,250,.8,'')).join('')}<path d="M240,90V190" stroke="#6a4a2a" stroke-width="4"/><path d="M240,90h40l-8,14l8,14h-40Z" fill="#b8542e"/>${AR(150,60,22,'إِنَّ اللهَ مُبْتَلِيكُم بِنَهَرٍ','#0b1430','text-anchor="middle"')}<path d="M276,150H300" stroke="#e9c98a" stroke-width="5"/>`,src:['jund'],ports:[{e:'r',at:150,k:'jund'}]};
S.q_tl_river={label:T3('النهر: الابتلاء','The river: the test','De rivier: de beproeving'),art:`<rect width="300" height="300" fill="url(#pzday)"/>${riverBand(80)}<path d="M0,150H300" stroke="#e9c98a" stroke-width="4" stroke-dasharray="6 8"/>${AR(150,60,24,'نَهَر','#0b1430','text-anchor="middle"')}`,ports:J4};
const winArt=on=>`<rect width="300" height="300" fill="${on?'#f2d79a':'url(#pzday)'}"/>${on?glow(150,150,150,.6):''}<rect y="200" width="300" height="100" fill="url(#pzsand)"/>
 ${on?[100,150,200].map(x=>soldier(x,250,.9,'ok')).join('')+AR(150,70,20,'كَم مِّن فِئَةٍ قَلِيلَةٍ غَلَبَتْ فِئَةً كَثِيرَةً','#5a3a10','text-anchor="middle"'):AR(150,80,22,'الضِّفَّة الأُخْرَى','#5a3a10','text-anchor="middle"')}<path d="M150,0V24" stroke="#e9c98a" stroke-width="5"/>`;
S.q_tl_far={label:T3('الضفة الأخرى من النهر','The far bank of the river','De overkant van de rivier'),art:winArt(0),ports:[{e:'t',at:150,k:'jund'}],sink:1,power:[{k:'jund',to:'q_tl_farOn'}]};
S.q_tl_farOn={label:T3('عبر القليل الصابرون','The patient few crossed','De geduldige weinigen staken over'),art:winArt(1),ports:S.q_tl_far.ports,sink:1};

/* =====================================================================
   14 · Shake the trunk of the palm: fresh ripe dates, and a stream beneath (19:24–26)
   Maryam is not drawn: the palm, the stream and the place where she rests.
   ===================================================================== */
NurPZ.kinds({rutab:'#c0703a',sari:'#9fd3ff'});
const palmArt=shaken=>`<rect width="300" height="300" fill="url(#pzday)"/><rect y="250" width="300" height="50" fill="url(#pzsand)"/><path d="M150,250C146,190 154,130 150,70" stroke="#8a6a3a" stroke-width="22" fill="none"/>${[...Array(9)].map((_,i)=>`<path d="M150,${250-i*20}h-11m22,0h-11" stroke="#6a4a2a" stroke-width="3"/>`).join('')}
 ${[-70,-35,0,35,70,110,-110].map(a=>`<path d="M150,70q${f1(Math.sin(a*Math.PI/180)*60)},-40 ${f1(Math.sin(a*Math.PI/180)*120)},${f1(-Math.cos(a*Math.PI/180)*40+20)}" stroke="#3f7a3a" stroke-width="12" fill="none" stroke-linecap="round"/>`).join('')}
 ${shaken?[...Array(9)].map((_,i)=>date(110+i*10,140+(i*37)%120,1.2)).join('')+`<path d="M150,276V300" stroke="#c0703a" stroke-width="5"/>`:[0,1,2,3,4].map(i=>date(130+i*10,92,1.1)).join('')}
 ${shaken?`<path d="M120,180l-14,-6M180,180l14,-6M118,210l-14,0M182,210l14,0" stroke="#5a4a3a" stroke-width="3"/>`:''}${AR(150,30,20,shaken?'رُطَبًا جَنِيًّا':'جِذْعُ النَّخْلَة','#0b1430','text-anchor="middle"')}`;
S.q_nk_palm={label:T3('جذع النخلة','The trunk of the palm tree','De stam van de dadelpalm'),art:palmArt(0),tap:[{x:150,y:180,r:90,set:'q_nk_palmS'}]};
S.q_nk_palmS={label:T3('هُزّ الجذع: تساقط الرطب','The trunk is shaken: ripe dates fall','De stam is geschud: rijpe dadels vallen'),art:palmArt(1),src:['rutab'],ports:[{e:'b',at:150,k:'rutab'}]};
S.q_nk_stream={label:T3('جدول ماء صغير','A little stream of water','Een klein beekje'),art:`<rect width="300" height="300" fill="url(#pzday)"/><rect y="150" width="300" height="150" fill="url(#pzsand)"/>${stream('M0,240C80,200 160,180 300,150',1,14)}${AR(150,90,26,'سَرِيًّا','#0b1430','text-anchor="middle"')}`,src:['sari'],ports:[{e:'r',at:150,k:'sari'}]};
S.q_nk_dry={label:T3('وادٍ جافّ','A dry riverbed','Een droge rivierbedding'),art:`<rect width="300" height="300" fill="url(#pzday)"/><rect y="150" width="300" height="150" fill="url(#pzsand)"/>${stream('M0,240C80,200 160,180 300,150',0,14)}${AR(150,90,24,'لَا مَاء','#8a3a1a','text-anchor="middle"')}`};
const restArt=k=>`<rect width="300" height="300" fill="${k===2?'#f2d79a':'url(#pzday)'}"/>${k===2?glow(150,170,150,.6):''}<rect y="200" width="300" height="100" fill="url(#pzsand)"/><path d="M60,250C80,220 220,220 240,250Z" fill="#b8a070"/>
 ${k===2?`${[0,1,2,3,4].map(i=>date(110+i*20,236,1.3)).join('')}<ellipse cx="200" cy="230" rx="18" ry="8" fill="url(#pzwater)"/>${AR(150,80,22,'فَكُلِي وَٱشْرَبِي وَقَرِّي عَيْنًا','#5a3a10','text-anchor="middle"')}`:AR(150,80,22,'مَكَانٌ قَصِيّ','#5a3a10','text-anchor="middle"')}`;
const RP=[{e:'t',at:150,k:'rutab'},{e:'l',at:150,k:'sari'}];
S.q_nk_rest={label:T3('مكان بعيد للراحة','A far-off resting place','Een afgelegen rustplaats'),art:restArt(0),ports:RP,sink:1,power:[{all:[{k:'rutab',e:'t'},{k:'sari',e:'l'}],to:'q_nk_restOn'}]};
S.q_nk_restOn={label:T3('طعام وماء: كلي واشربي','Food and water: eat and drink','Eten en water: eet en drink'),art:restArt(2),ports:RP,sink:1};

/* =====================================================================
   15 · Winds raise clouds, driven to a dead land, and it lives again (35:9)
   The wind blows one way; tap it to turn. The raised cloud rains straight down.
   ===================================================================== */
NurPZ.kinds({rih:'#cfe0ff',ghaith:'#9fd3ff'});
const WD=['r','b','l','t'],WA={r:0,b:90,l:180,t:270};
const windArt=d=>`<rect width="300" height="300" fill="#a8c0d8"/><g transform="rotate(${WA[d]} 150 150)">${[100,150,200].map((y,i)=>`<path d="M40,${y}C100,${y-30} 160,${y+30} 230,${y}" stroke="#fff" stroke-width="${6-i}" fill="none" stroke-linecap="round"/>`).join('')}<path d="M226,130l40,20l-40,20Z" fill="#fff"/><path d="M270,150H300" stroke="#cfe0ff" stroke-width="6"/></g>${AR(150,40,22,'الرِّيَاح','#0b1430','text-anchor="middle"')}`;
WD.forEach((d,i)=>{S['q_rh_w'+d]={label:T3('الرياح تهبّ','The winds blow','De winden waaien'),art:windArt(d),src:['rih'],ports:[{e:d,at:150,k:'rih'}],tap:[{x:150,y:150,r:120,set:'q_rh_w'+WD[(i+1)%4]}]}});
const R4=[{e:'l',at:150,k:'rih'},{e:'r',at:150,k:'rih'},{e:'t',at:150,k:'rih'}];
const cloudArt2=up=>`<rect width="300" height="300" fill="${up?'#7a8ea8':'#a8c0d8'}"/>${up?[[90,100],[180,90],[140,130],[220,130]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="70" ry="34" fill="#dfe6ee"/>`).join('')+[...Array(12)].map((_,i)=>`<path d="M${70+i*14},${180+(i%3)*18}l-6,18" stroke="#2f7fa8" stroke-width="3"/>`).join('')+`<path d="M150,270V300" stroke="#9fd3ff" stroke-width="6"/>`
 :`<rect y="230" width="300" height="70" fill="url(#pzwater)"/>${[[80,200],[200,206]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="40" ry="10" fill="#e8eef4" opacity=".7"/>`).join('')}`}${AR(150,40,22,up?'فَتُثِيرُ سَحَابًا':'بُخَار فَوْقَ البَحْر','#0b1430','text-anchor="middle"')}`;
S.q_rh_c={label:T3('بخار خفيف فوق البحر','A light mist over the sea','Een lichte nevel boven de zee'),art:cloudArt2(0),ports:R4,power:[{k:'rih',to:'q_rh_cUp'}]};
S.q_rh_cUp={label:T3('أثارت الرياح سحابًا ممطرًا','The winds raised rain clouds','De winden deden regenwolken opstijgen'),art:cloudArt2(1),src:['ghaith'],ports:[...R4,{e:'b',at:150,k:'ghaith'}]};
const landArt=k=>`<rect width="300" height="300" fill="url(#pzday)"/><rect y="140" width="300" height="160" fill="${k==='live'?'url(#pzgreen)':'#b8a07a'}"/>
 ${k==='live'?[...Array(10)].map((_,i)=>`<path d="M${20+i*28},280c0,-30 6,-50 12,-60" stroke="#a8d070" stroke-width="5" fill="none"/><circle cx="${32+i*28}" cy="218" r="6" fill="${['#f0d060','#e07a8a','#fff'][i%3]}"/>`).join('')+AR(150,70,22,'أَحْيَيْنَا بِهِ الأَرْضَ','#0b1430','text-anchor="middle"')
 :[...Array(8)].map((_,i)=>`<path d="M${20+i*36},${180+(i%3)*30}l18,10l-8,14l14,6" stroke="#8a6a4a" stroke-width="2" fill="none"/>`).join('')+`<path d="M200,260C200,230 210,214 220,206M210,230l-12,-8" stroke="#7a5a3a" stroke-width="4" fill="none"/>`+AR(150,70,22,'بَلَدٌ مَّيِّت','#5a3a10','text-anchor="middle"')}<path d="M150,0V24" stroke="${k==='live'?'#9fd3ff':'#c9b48a'}" stroke-width="5"/>`;
S.q_rh_dead={label:T3('أرض ميتة لا نبات فيها','A dead land with no plants','Een dood land zonder planten'),art:landArt('dead'),ports:[{e:'t',at:150,k:'ghaith'}],sink:1,power:[{k:'ghaith',to:'q_rh_live'}]};
S.q_rh_live={label:T3('أحيا الله الأرض بعد موتها','Allah gave the land life after its death','Allah gaf het land leven na zijn dood'),art:landArt('live'),ports:S.q_rh_dead.ports,sink:1};
S.q_rh_rock={label:T3('صخرة','A rock','Een rots'),art:`<rect width="300" height="300" fill="url(#pzday)"/><path d="M40,280L80,140L160,100L240,150L270,280Z" fill="#7a6a5a" stroke="#4a3a2a" stroke-width="3"/>`};

/* =====================================================================
   16 · Luqmān's advice: do not turn your cheek away, be moderate in your walk, lower your voice (31:18–19)
   Luqmān is not drawn: his words come on a scroll.
   ===================================================================== */
NurPZ.kinds({adab:'#9fe3c8'});
const Q4=k=>[{e:'l',at:150,k},{e:'r',at:150,k},{e:'t',at:150,k},{e:'b',at:150,k}];
const lqBg=good=>`<rect width="300" height="300" fill="${good?'#f2e2bc':'url(#pzday)'}"/>${good?glow(150,150,140,.4):''}<rect y="240" width="300" height="60" fill="url(#pzsand)"/>`;
const LQ={
 khadd:{bad:T3('يصعّر خدّه للناس','Turning his cheek away from people','Zijn wang afwenden van mensen'),good:T3('يقبل على الناس بوجهه','Facing people kindly','Mensen vriendelijk aankijken'),w:['لَا تُصَعِّرْ خَدَّكَ','وَجْهٌ طَلْق'],
  a:g=>`${person(200,250,1,'#7a2a4a',{mood:g?'glad':'sad'})}<g transform="translate(100 250) scale(${g?1:-1} 1)">${person(0,0,1.3,'#1d3f86',{mood:g?'glad':''})}</g>${g?'':`<path d="M70,120l-20,-14" stroke="#8a3a1a" stroke-width="3"/>`}`},
 mashy:{bad:T3('يمشي مرحًا مختالًا','Strutting proudly','Trots rondparaderen'),good:T3('يقصد في مشيه','Walking at a modest pace','Bescheiden lopen'),w:['وَلَا تَمْشِ مَرَحًا','وَٱقْصِدْ فِي مَشْيِكَ'],
  a:g=>`${g?person(150,250,1.3,'#1d3f86',{mood:'glad'})+`<path d="M110,262h80" stroke="#8a6a3a" stroke-width="3" stroke-dasharray="6 8"/>`:`<g transform="rotate(-10 150 250)">${person(150,250,1.5,'#b8542e')}</g><path d="M90,120l-20,-20M210,120l20,-20" stroke="#e2ac46" stroke-width="4"/>`}`},
 sawt:{bad:T3('يرفع صوته','Raising his voice','Zijn stem verheffen'),good:T3('يغضّ من صوته','Lowering his voice','Zijn stem dempen'),w:['أَنكَرَ ٱلْأَصْوَٰتِ','وَٱغْضُضْ مِن صَوْتِكَ'],
  a:g=>`${person(110,250,1.3,'#1d3f86',{mood:g?'glad':''})}${g?[0,1].map(i=>`<path d="M${150+i*10},${170-i*4}a${10+i*8},${10+i*8} 0 0 1 0,${20+i*16}" stroke="#147a72" stroke-width="3" fill="none"/>`).join(''):[0,1,2,3].map(i=>`<path d="M${150+i*22},${150-i*12}a${20+i*22},${20+i*22} 0 0 1 0,${40+i*44}" stroke="#b8542e" stroke-width="${6-i}" fill="none"/>`).join('')}${person(240,256,.8,'#7a2a4a',{mood:g?'glad':'sad'})}`}};
for(const k in LQ){const o=LQ[k];
 S['q_lq_'+k]={label:o.bad,art:`${lqBg(0)}${o.a(0)}${AR(150,50,22,o.w[0],'#8a3a1a','text-anchor="middle"')}`,ports:Q4('adab'),sink:1,tap:[{x:150,y:170,r:120,set:'q_lq_'+k+'G'}]};
 S['q_lq_'+k+'G']={label:o.good,art:(c,x)=>`${lqBg(x.on)}${o.a(1)}${AR(150,50,22,o.w[1],'#147a72','text-anchor="middle"')}`,ports:Q4('adab'),tap:[{x:150,y:170,r:120,set:'q_lq_'+k}]}}
S.q_lq_scroll={label:T3('وصية لقمان لابنه','Luqmān’s advice to his son','Het advies van Luqmān aan zijn zoon'),art:`<rect width="300" height="300" fill="url(#pzwood)"/><rect x="50" y="50" width="200" height="200" rx="10" fill="#f6ecd2" stroke="#b39660" stroke-width="3"/><rect x="40" y="40" width="220" height="20" rx="10" fill="#c9a467"/><rect x="40" y="240" width="220" height="20" rx="10" fill="#c9a467"/>${AR(150,130,30,'يَا بُنَيَّ','#5a3a10','text-anchor="middle"')}${AR(150,180,18,'وَصِيَّةُ لُقْمَان','#7a5a1c','text-anchor="middle"')}`,src:['adab'],ports:Q4('adab')};
const crowdArt=on=>`<rect width="300" height="300" fill="${on?'#f2d79a':'url(#pzday)'}"/>${on?glow(150,160,150,.6):''}<rect y="240" width="300" height="60" fill="url(#pzsand)"/>${[60,120,180,240].map((x,i)=>person(x,250,.85,['#147a72','#7a2a4a','#5a4a7a','#3f7a3a'][i],{mood:on?'glad':'sad'})).join('')}${AR(150,60,20,on?'أَحَبَّهُ النَّاسُ':'النَّاس','#5a3a10','text-anchor="middle"')}`;
S.q_lq_people={label:T3('الناس','People','Mensen'),art:crowdArt(0),ports:Q4('adab'),sink:1,power:[{k:'adab',to:'q_lq_peopleOn'}]};
S.q_lq_peopleOn={label:T3('أحبّه الناس','People loved him','Mensen hielden van hem'),art:crowdArt(1),ports:Q4('adab'),sink:1};

/* =====================================================================
   17 · The wall about to fall, set up again; beneath it the orphans’ treasure (18:77, 18:82)
   Neither Mūsā nor al-Khaḍir is drawn: only the wall, the bricks and the two orphans.
   ===================================================================== */
NurPZ.kinds({yatim:'#ffd98a'});
const wallArt=(st)=>{const tilt=st==='lean'?14:st==='mid'?7:0;
 return `<rect width="300" height="300" fill="url(#pzday)"/><rect y="250" width="300" height="50" fill="#a08a62"/>${st==='open'?`<path d="M90,260h120v-30h-120Z" fill="#5a3a20"/>${[0,1,2,3].map(i=>`<circle cx="${110+i*26}" cy="244" r="10" fill="#e2ac46" stroke="#8a6a2a" stroke-width="2"/>`).join('')}${glow(150,240,90,.8)}`:''}
 <g transform="rotate(${tilt} 70 250)">${[...Array(6)].map((_,r)=>[...Array(4)].map((_,c)=>{const miss=(st==='lean'&&(r===2&&c===1||r===4&&c===2))||(st==='mid'&&r===4&&c===2);return miss?'':`<rect x="${70+c*40+(r%2)*20-(r%2&&c===3?20:0)}" y="${250-(r+1)*30}" width="${r%2&&c===3?20:38}" height="28" fill="#b8784a" stroke="#7a4a2a" stroke-width="2"/>`}).join('')).join('')}</g>
 ${st==='lean'?AR(150,40,20,'جِدَارٌ يُرِيدُ أَن يَنقَضَّ','#8a3a1a','text-anchor="middle"'):st==='up'||st==='open'?AR(150,40,20,st==='open'?'يَسْتَخْرِجَا كَنزَهُمَا':'فَأَقَامَهُ','#147a72','text-anchor="middle"'):''}${st==='up'||st==='open'?`<path d="M276,200H300" stroke="#ffd98a" stroke-width="5"/>`:''}`};
S.q_kh_wall={label:T3('جدار يريد أن ينقضّ','A wall about to fall down','Een muur die op instorten staat'),art:wallArt('lean'),accept:{q_kh_brick:'q_kh_wallM'}};
S.q_kh_wallM={label:T3('الجدار يُرمَّم','The wall being repaired','De muur wordt hersteld'),art:wallArt('mid'),accept:{q_kh_brick:'q_kh_wallU'}};
S.q_kh_wallU={label:T3('أقام الجدار','He set the wall straight','Hij zette de muur recht'),art:wallArt('up'),ports:[{e:'r',at:200,k:'yatim'}],power:[{k:'yatim',e:'r',to:'q_kh_wallO'}]};
S.q_kh_wallO={label:T3('استخرج اليتيمان كنزهما','The two orphans took out their treasure','De twee wezen haalden hun schat tevoorschijn'),art:wallArt('open'),ports:[{e:'r',at:200,k:'yatim'}]};
const brickT=n=>`<rect width="300" height="300" fill="url(#pzwood)"/>${AR(150,46,22,'طُوب','#f6e7b8','text-anchor="middle"')}${[...Array(n)].map((_,i)=>`<rect x="${60+i*100}" y="120" width="80" height="50" fill="#b8784a" stroke="#7a4a2a" stroke-width="3"/>`).join('')}`;
S.q_kh_tray={label:T3('طوب','Bricks','Bakstenen'),art:brickT(2),peels:[{x:50,y:100,w:200,h:90,make:'q_kh_brick',keep:1}]};
S.q_kh_brick={label:T3('طوبة','A brick','Een baksteen'),art:`<rect width="300" height="300" fill="url(#pzwood)"/><rect x="90" y="120" width="120" height="70" fill="#b8784a" stroke="#7a4a2a" stroke-width="4"/>`};
S.q_kh_wage={label:T3('لو شئت لاتخذت عليه أجرًا','You could have taken a wage for it','Je had er loon voor kunnen nemen'),art:`<rect width="300" height="300" fill="url(#pzwall)"/>${[100,150,200].map(x=>coin(x,170,24)).join('')}${AR(150,80,20,'أَجْرًا؟','#5a3a10','text-anchor="middle"')}`};
const orphArt=g=>`<rect width="300" height="300" fill="url(#pzday)"/><rect y="250" width="300" height="50" fill="#a08a62"/>${g?person(110,250,1.3,'#1d3f86',{mood:'glad'})+person(200,250,1.3,'#3f7a3a',{mood:'glad'})+`<path d="M0,200H24" stroke="#ffd98a" stroke-width="5"/>${AR(150,50,20,'بَلَغَا أَشُدَّهُمَا','#147a72','text-anchor="middle"')}`:person(120,250,.7,'#1d3f86')+person(180,250,.7,'#3f7a3a')+AR(150,50,20,'غُلَامَانِ يَتِيمَانِ','#5a3a10','text-anchor="middle"')}`;
S.q_kh_orph={label:T3('غلامان يتيمان صغيران','Two young orphan boys','Twee jonge weesjongens'),art:orphArt(0),tap:[{x:150,y:200,r:110,set:'q_kh_orphG'}]};
S.q_kh_orphG={label:T3('كبر اليتيمان','The orphans have grown up','De wezen zijn opgegroeid'),art:orphArt(1),src:['yatim'],ports:[{e:'l',at:200,k:'yatim'}]};

/* =====================================================================
   18 · The elephant army and the birds in flocks (105)
   ===================================================================== */
NurPZ.kinds({tayr:'#cfe0ff',sijjil:'#c0703a'});
const birdS=(x,y,s,stone)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-20,0C-10,-14 0,-14 0,0C0,-14 10,-14 20,0" stroke="#2a2a3a" stroke-width="4" fill="none"/>${stone?`<circle cx="0" cy="8" r="4" fill="#c0703a"/>`:''}</g>`;
const flockArt=(st,on)=>`<rect width="300" height="300" fill="${on?'#cfe0ff':'#a8c0d8'}"/>${[...Array(9)].map((_,i)=>birdS(50+(i%3)*90+(i>2?20:0),70+Math.floor(i/3)*50,1,st)).join('')}${AR(150,280,20,st?'تَرْمِيهِم بِحِجَارَةٍ':'طَيْرًا أَبَابِيلَ','#0b1430','text-anchor="middle"')}`;
S.q_fl_flock={label:T3('طير أبابيل: جماعات من الطير','Birds in flocks','Vogels in zwermen'),art:(c,x)=>flockArt(0,x.on),ports:Q4('tayr'),sink:1,tap:[{x:150,y:150,r:130,set:'q_fl_flockS'}]};
S.q_fl_flockS={label:T3('الطير تحمل حجارة من سجّيل','The birds carry stones of baked clay','De vogels dragen stenen van gebakken klei'),art:(c,x)=>flockArt(1,x.on),ports:[...Q4('tayr'),{e:'b',at:150,k:'sijjil'}],power:[{k:'tayr',to:'q_fl_flockR'}]};
S.q_fl_flockR={label:T3('ترميهم بحجارة من سجّيل','Pelting them with stones of baked clay','Bekogelen hen met stenen van gebakken klei'),art:flockArt(1,1)+[60,150,240].map(x=>`<path d="M${x},230V300" stroke="#c0703a" stroke-width="3" stroke-dasharray="4 6"/>`).join(''),ports:[...Q4('tayr'),{e:'b',at:150,k:'sijjil'}],src:['sijjil']};
S.q_fl_sea={label:T3('من جهة البحر','From the direction of the sea','Vanuit de richting van de zee'),art:`<rect width="300" height="300" fill="#a8c0d8"/><rect y="200" width="300" height="100" fill="url(#pzwater)"/>${[...Array(5)].map((_,i)=>birdS(60+i*44,120-(i%2)*20,.8,0)).join('')}<path d="M276,150H300" stroke="#cfe0ff" stroke-width="5"/>`,src:['tayr'],ports:[{e:'r',at:150,k:'tayr'}]};
const elephant=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-40" rx="46" ry="30" fill="#8a8a92"/><circle cx="40" cy="-52" r="22" fill="#8a8a92"/><path d="M58,-46C70,-30 66,-10 60,0" stroke="#8a8a92" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-30,-16V0M-10,-14V0M14,-14V0M30,-16V0" stroke="#7a7a82" stroke-width="12"/><circle cx="46" cy="-56" r="3" fill="#2a2a2a"/></g>`;
const armyArt=k=>`<rect width="300" height="300" fill="url(#pzday)"/><rect y="230" width="300" height="70" fill="url(#pzsand)"/>${k?[...Array(14)].map((_,i)=>`<path d="M${20+i*20},${270-(i%3)*8}l12,-6" stroke="#b8a070" stroke-width="4"/>`).join('')+AR(150,70,24,'كَعَصْفٍ مَّأْكُولٍ','#5a3a10','text-anchor="middle"'):elephant(110,240,1.1)+[200,240,270].map(x=>person(x,250,.6,'#5a3a3a')).join('')+AR(150,70,20,'أَصْحَابُ الفِيلِ','#5a3a10','text-anchor="middle"')}`;
S.q_fl_army={label:T3('جيش أصحاب الفيل','The army of the elephant','Het leger van de olifant'),art:armyArt(0),ports:[{e:'t',at:150,k:'sijjil'}],sink:1,power:[{k:'sijjil',to:'q_fl_armyD'}]};
S.q_fl_armyD={label:T3('جعلهم كعصف مأكول','He made them like eaten straw','Hij maakte hen als afgegraasd stro'),art:armyArt(1),ports:S.q_fl_army.ports,sink:1};
S.q_fl_kaaba={label:T3('الكعبة: البيت المحفوظ','The Kaaba, the protected House','De Kaaba, het beschermde Huis'),art:`<rect width="300" height="300" fill="url(#pzday)"/><rect y="230" width="300" height="70" fill="url(#pzsand)"/><rect x="100" y="110" width="100" height="120" fill="#14110f"/><rect x="100" y="134" width="100" height="12" fill="#c9a040"/>${AR(150,70,20,'مَكَّة','#0b1430','text-anchor="middle"')}`};

/* =====================================================================
   19 · Each swims in its own orbit (36:40)
   ===================================================================== */
NurPZ.kinds({shams:'#ffd060',qamar:'#cfe0ff'});
const orbBg=`<rect width="300" height="300" fill="#0b1430"/>${stars(20,300,8)}`;
const arcT=(k,on)=>`${orbBg}<path d="M0,150C80,${k==='shams'?110:190} 220,${k==='shams'?110:190} 300,150" stroke="${k==='shams'?'#ffd060':'#cfe0ff'}" stroke-width="${on?6:3}" fill="none" stroke-dasharray="${on?'':'6 8'}"/>${on?(k==='shams'?`<circle cx="150" cy="120" r="10" fill="#ffd060" opacity=".6"/>`:`<circle cx="150" cy="180" r="8" fill="#cfe0ff" opacity=".6"/>`):''}${AR(150,270,18,k==='shams'?'فَلَكُ الشَّمْسِ':'فَلَكُ القَمَرِ',k==='shams'?'#ffd060':'#cfe0ff','text-anchor="middle"')}`;
S.q_or_s={label:T3('جزء من فلك الشمس','Part of the sun’s orbit','Deel van de baan van de zon'),art:(c,x)=>arcT('shams',x.on),ports:[{e:'l',at:150,k:'shams'},{e:'r',at:150,k:'shams'}]};
S.q_or_m={label:T3('جزء من فلك القمر','Part of the moon’s orbit','Deel van de baan van de maan'),art:(c,x)=>arcT('qamar',x.on),ports:[{e:'l',at:150,k:'qamar'},{e:'r',at:150,k:'qamar'}]};
S.q_or_sun={label:T3('الشمس','The sun','De zon'),art:`${orbBg}${glow(150,150,110,.9)}<circle cx="150" cy="150" r="54" fill="#ffd060"/><path d="M204,150H300" stroke="#ffd060" stroke-width="5"/>${AR(150,270,22,'الشَّمْسُ','#ffd060','text-anchor="middle"')}`,src:['shams'],ports:[{e:'r',at:150,k:'shams'}]};
S.q_or_moon={label:T3('القمر','The moon','De maan'),art:`${orbBg}<circle cx="150" cy="150" r="46" fill="#e8eef4"/><circle cx="134" cy="136" r="9" fill="#c8d0dc"/><circle cx="166" cy="166" r="6" fill="#c8d0dc"/><path d="M196,150H300" stroke="#cfe0ff" stroke-width="5"/>${AR(150,270,22,'القَمَرُ','#cfe0ff','text-anchor="middle"')}`,src:['qamar'],ports:[{e:'r',at:150,k:'qamar'}]};
const endOrb=(k,on)=>`${orbBg}${on?glow(150,150,120,.5):''}<path d="M0,150H90" stroke="${k==='shams'?'#ffd060':'#cfe0ff'}" stroke-width="4"/><circle cx="170" cy="150" r="70" fill="none" stroke="${k==='shams'?'#ffd060':'#cfe0ff'}" stroke-width="3" stroke-dasharray="${on?'':'4 6'}"/>${AR(170,158,22,on?'يَسْبَحُونَ':'؟','#fff6dc','text-anchor="middle"')}`;
S.q_or_endS={label:T3('نهاية فلك الشمس','The end of the sun’s orbit','Het einde van de baan van de zon'),art:(c,x)=>endOrb('shams',x.on),ports:[{e:'l',at:150,k:'shams'}],sink:1};
S.q_or_endM={label:T3('نهاية فلك القمر','The end of the moon’s orbit','Het einde van de baan van de maan'),art:(c,x)=>endOrb('qamar',x.on),ports:[{e:'l',at:150,k:'qamar'}],sink:1};

/* =====================================================================
   20 · A good word is like a good tree: its root firm, its branches in the sky (14:24–26)
   ===================================================================== */
NurPZ.kinds({kalima:'#9fe3c8'});
const treeP=(k,on)=>{const B={
 far:`<rect width="300" height="300" fill="url(#pzday)"/><path d="M150,300V200" stroke="#6a4a2a" stroke-width="30"/>${[[150,120,90],[80,160,60],[220,160,60],[150,60,60]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${on?'#3f8a3a':'#5a7a4a'}"/>`).join('')}${on?[[90,140],[130,90],[180,120],[220,170],[150,170],[110,190]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10" fill="#e05a3a"/>`).join('')+AR(150,24,18,'تُؤْتِي أُكُلَهَا كُلَّ حِينٍ','#0b1430','text-anchor="middle"'):AR(150,24,18,'وَفَرْعُهَا فِي السَّمَاءِ','#0b1430','text-anchor="middle"')}`,
 trunk:`<rect width="300" height="300" fill="url(#pzday)"/><rect y="230" width="300" height="70" fill="#6a4a2a"/><path d="M150,0V300" stroke="${on?'#7a5a3a':'#6a4a2a'}" stroke-width="44"/>${[0,1,2,3].map(i=>`<path d="M136,${40+i*60}q14,10 28,0" stroke="#4a3018" stroke-width="3" fill="none"/>`).join('')}`,
 asl:`<rect width="300" height="300" fill="#6a4a2a"/>${[...Array(16)].map((_,i)=>`<circle cx="${(i*71)%300}" cy="${(i*53)%300}" r="${3+(i%3)}" fill="#5a3a1a"/>`).join('')}<path d="M150,0V80" stroke="#6a4a2a" stroke-width="44"/>${[[-120,200],[-60,260],[0,280],[60,260],[120,200],[-90,140],[90,140]].map(([dx,y])=>`<path d="M150,60Q${150+dx/2},${y-40} ${150+dx},${y}" stroke="${on?'#c9a467':'#a07a50'}" stroke-width="10" fill="none" stroke-linecap="round"/>`).join('')}${AR(150,290,18,'أَصْلُهَا ثَابِتٌ','#f6e7b8','text-anchor="middle"')}`}[k];return B};
const TP2={far:[{e:'b',at:150,k:'kalima'}],trunk:[{e:'b',at:150,k:'kalima'},{e:'t',at:150,k:'kalima'}],asl:[{e:'t',at:150,k:'kalima'},{e:'r',at:150,k:'kalima'}]};
for(const k in TP2)S['q_tr_'+k]={label:{far:T3('أغصان في السماء','Branches in the sky','Takken in de hemel'),trunk:T3('جذع شجرة','A tree trunk','Een boomstam'),asl:T3('جذور في الأرض','Roots in the earth','Wortels in de aarde')}[k],art:(c,x)=>treeP(k,x.on),ports:TP2[k]};
S.q_tr_bad={label:T3('شجرة خبيثة اجتُثّت من فوق الأرض','A bad tree uprooted from the earth','Een slechte boom, uit de aarde gerukt'),art:`<rect width="300" height="300" fill="url(#pzday)"/><rect y="220" width="300" height="80" fill="#a08a62"/><g transform="rotate(70 150 220)"><path d="M150,220V100" stroke="#5a4a3a" stroke-width="18"/><path d="M150,100l-30,-40M150,120l30,-40" stroke="#5a4a3a" stroke-width="8"/>${[-30,-10,10,30].map(d=>`<path d="M150,220l${d},30" stroke="#5a4a3a" stroke-width="5"/>`).join('')}</g>${AR(150,60,20,'مَا لَهَا مِن قَرَارٍ','#8a3a1a','text-anchor="middle"')}`,ports:[{e:'l',at:150,k:'kalima'},{e:'t',at:150,k:'kalima'},{e:'b',at:150,k:'kalima'}],sink:1};
S.q_tr_word={label:T3('كلمة طيبة','A good word','Een goed woord'),art:`<rect width="300" height="300" fill="url(#pzpaper)"/>${AR(150,140,24,'لَا إِلٰهَ إِلَّا اللَّهُ','#147a72','text-anchor="middle"')}${AR(150,200,20,'كَلِمَةٌ طَيِّبَةٌ','#5a3a10','text-anchor="middle"')}<path d="M0,150H24" stroke="#9fe3c8" stroke-width="5"/>`,src:['kalima'],ports:[{e:'l',at:150,k:'kalima'}]};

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
   src:SRC('القرآن 2:260؛ تفسير ابن كثير للآية','Qur’an 2:260; Tafsir Ibn Kathir on this verse','Koran 2:260; Tafsir Ibn Kathir bij dit vers')}},
{id:'radm',grid:[2,3],par:8,diff:1,reveal:'ردم',
  title:T3('آتوني زبر الحديد','Bring me blocks of iron','Breng mij blokken ijzer'),
  cards:[{id:'gap',scene:'q_dq_gap',at:0},{id:'R',scene:'q_dq_R',at:1},{id:'L',scene:'q_dq_L',at:2},{id:'bel',scene:'q_dq_bel',at:3},{id:'tray',scene:'q_dq_tray',at:4}],
  goal:{scene:{gap:'q_dq_wall'}},keep:['L','gap','R','bel'],
  sol:[['move','L',0],['move','gap',1],['move','bel',4],['peel','tray','q_dq_iron','gap'],['tap','bel'],['peel','tray','q_dq_qitr','gap']],
  hint:T3('ضع الممرّ بين الجبلين. اسحب الحديد من الصينية إلى الممرّ حتى يساوي بين الصدفين. ضع المنفاخ تحته وانقر عليه لينفخوا حتى يصير الحديد نارًا، ثم اسحب القطر إليه. والخشب لا يصلح: يحترق في النار.',
   'Put the pass between the two cliffs. Drag the iron from the tray into the pass until it is level between the cliffs. Put the bellows under it and tap them so they blow until the iron is like fire, then drag the molten copper onto it. Wood is no good: it burns in fire.',
   'Zet de pas tussen de twee rotsen. Sleep het ijzer van het blad in de pas tot het gelijk staat tussen de rotsen. Zet de blaasbalg eronder en tik erop zodat ze blazen tot het ijzer als vuur is, en sleep dan het gesmolten koper erop. Hout is niet goed: het verbrandt in het vuur.'),
  learn:{h:T3('ردم ذي القرنين','The barrier of Dhū l-Qarnayn','De dam van Dhū l-Qarnayn'),
   ar:'ءَاتُونِي زُبَرَ ٱلْحَدِيدِ ۖ حَتَّىٰٓ إِذَا سَاوَىٰ بَيْنَ ٱلصَّدَفَيْنِ قَالَ ٱنفُخُواْ ۖ حَتَّىٰٓ إِذَا جَعَلَهُۥ نَارًا قَالَ ءَاتُونِيٓ أُفْرِغْ عَلَيْهِ قِطْرًا',key:'أُفْرِغْ عَلَيْهِ قِطْرًا',
   tr:T3('','“Bring me blocks of iron.” Then, when he had levelled them between the two cliffs, he said, “Blow,” until, when he had made it like fire, he said, “Bring me molten copper to pour over it.” (Qur’an 18:96)','“Breng mij blokken ijzer.” Toen hij ze gelijk had gemaakt tussen de twee rotsen, zei hij: “Blaas,” tot hij het als vuur had gemaakt, en zei: “Breng mij gesmolten koper om erover te gieten.” (Koran 18:96)'),
   p:T3('بنيتَ الردم بترتيب الآية: الحديد بين الجبلين حتى ساوى بينهما، ثم النفخ حتى صار الحديد كالنار، ثم صبّ النحاس المذاب عليه، فتماسك الحديد والنحاس جدارًا واحدًا لم يستطع المفسدون أن يعلوه ولا أن ينقبوه. وقبل ذلك قال ذو القرنين: «فَأَعِينُونِي بِقُوَّةٍ»، فالناس عملوا بأيديهم، وهو دبّر العمل.',
    'You built the barrier in the order of the verse: iron between the cliffs until it was level, then blowing until the iron glowed like fire, then molten copper poured over it, so iron and copper held together as one wall that the raiders could neither climb nor dig through. Before that, Dhū l-Qarnayn said: “Help me with strength” (18:95). The people did the work with their hands, and he planned it.',
    'Je bouwde de dam in de volgorde van het vers: ijzer tussen de rotsen tot het gelijk stond, dan blazen tot het ijzer gloeide als vuur, dan gesmolten koper erover, zodat ijzer en koper samen één muur werden die de plunderaars niet konden beklimmen of doorgraven. Daarvoor zei Dhū l-Qarnayn: “Help mij met kracht” (18:95). De mensen deden het werk met hun handen, en hij plande het.'),
   src:SRC('القرآن 18:95–96','Qur’an 18:95–96','Koran 18:95–96')}},
 {id:'kahf',grid:[2,3],par:7,diff:1,reveal:'كهف',
  title:T3('تزاور عن كهفهم','It turns away from their cave','Ze buigt af van hun grot'),
  cards:[{id:'sharq',scene:'q_kf_sharq',at:0},{id:'cave',scene:'q_kf_ce',at:1},{id:'zuhr',scene:'q_kf_zuhr',at:2},{id:'gharb',scene:'q_kf_gharb',at:3}],
  goal:{scene:{cave:'q_kf_cnOn'}},keep:['sharq','cave','zuhr','gharb'],
  sol:[['move','sharq',2],['move','gharb',0],['move','zuhr',4],['tap','cave'],['tap','cave'],['tap','cave']],
  hint:T3('ضع كل شمس في جهتها حول الكهف: الشروق في الشرق على اليمين، والغروب في الغرب على اليسار، وشمس الظهيرة في الجنوب تحته. ثم انقر على الكهف لتدير بابه، حتى تمرّ الشمس به ولا تدخل على النائمين.',
   'Put each sun on its side of the cave: sunrise in the east on the right, sunset in the west on the left, and the noon sun in the south below it. Then tap the cave to turn its mouth, until the sun passes it by and does not shine in on the sleepers.',
   'Zet elke zon aan haar kant van de grot: zonsopgang in het oosten rechts, zonsondergang in het westen links, en de middagzon in het zuiden eronder. Tik dan op de grot om de opening te draaien, tot de zon erlangs gaat en niet naar binnen schijnt op de slapers.'),
  learn:{h:T3('أصحاب الكهف','The people of the cave','De mensen van de grot'),
   ar:'وَتَرَى ٱلشَّمْسَ إِذَا طَلَعَت تَّزَٰوَرُ عَن كَهْفِهِمْ ذَاتَ ٱلْيَمِينِ وَإِذَا غَرَبَت تَّقْرِضُهُمْ ذَاتَ ٱلشِّمَالِ وَهُمْ فِي فَجْوَةٍ مِّنْهُ ۚ ذَٰلِكَ مِنْ ءَايَٰتِ ٱللَّهِ',key:'تَّزَٰوَرُ عَن كَهْفِهِمْ',
   tr:T3('','“You would see the sun, when it rose, turning away from their cave to the right, and when it set, passing them on the left, while they lay in an open space within it. That is one of the signs of Allah.” (Qur’an 18:17)','“Je zou de zon zien, als ze opkwam, afbuigen van hun grot naar rechts, en als ze onderging, hen links voorbijgaan, terwijl zij in een open ruimte erin lagen. Dat is een van de tekenen van Allah.” (Koran 18:17)'),
   p:T3('أدرتَ باب الكهف حتى صار إلى الشمال، فصارت الشمس تمرّ بهم عند الطلوع وفي الظهيرة وعند الغروب ولا تدخل عليهم، فلا تؤذيهم حرارتها، ويصلهم الهواء والضوء. قال ابن كثير: هذا دليل على أن باب الكهف كان من نحو الشمال. ونام الفتية فيه سنين طويلة، وكلبهم باسط ذراعيه بالباب.',
    'You turned the mouth of the cave until it faced north, so the sun passed them by at rising, at noon and at setting without shining in on them: its heat did not hurt them, and air and light still reached them. Ibn Kathīr says this shows the cave’s mouth faced north. The young men slept there for many years, with their dog stretching its forelegs at the entrance.',
    'Je draaide de opening van de grot tot die naar het noorden wees, zodat de zon hen voorbijging bij het opkomen, op het middaguur en bij het ondergaan zonder naar binnen te schijnen: haar hitte deed hen geen pijn, en lucht en licht bereikten hen nog. Ibn Kathīr zegt dat dit laat zien dat de opening naar het noorden wees. De jongemannen sliepen daar vele jaren, met hun hond die zijn voorpoten uitstrekte bij de ingang.'),
   src:SRC('القرآن 18:17؛ تفسير ابن كثير','Qur’an 18:17; Tafsir Ibn Kathīr','Koran 18:17; Tafsir Ibn Kathīr')}},
 {id:'nahar',grid:[2,4],par:4,diff:1,reveal:'نهر',
  title:T3('إلا من اغترف غرفة بيده','Except one who scoops a single handful','Behalve wie één handvol schept'),
  cards:[{id:'river',scene:'q_tl_river',at:0},{id:'camp',scene:'q_tl_camp',at:1},{id:'deep',scene:'q_tl_deep',at:2},{id:'lie',scene:'q_tl_lie',at:3},{id:'hand',scene:'q_tl_hand',at:4},{id:'none',scene:'q_tl_none',at:5},{id:'far',scene:'q_tl_far',at:7}],
  goal:{scene:{far:'q_tl_farOn'}},keep:['camp','river','hand','none','far'],
  sol:[['move','camp',0],['move','hand',2],['move','none',3]],
  hint:T3('الجيش يخرج من المعسكر، ويمرّ بالنهر، ثم يعبر إلى الضفة الأخرى. ضع في الطريق الجنديين اللذين نجحا في الابتلاء فقط. من شرب حتى ارتوى لم يقدر على العبور.',
   'The army leaves the camp, passes the river, then crosses to the far bank. Put only the two soldiers who passed the test on the way. Whoever drank his fill could not go on.',
   'Het leger vertrekt uit het kamp, gaat langs de rivier en steekt over naar de overkant. Zet alleen de twee soldaten die voor de beproeving slaagden op de weg. Wie dronk tot hij vol was, kon niet verder.'),
  learn:{h:T3('طالوت والنهر','Ṭālūt and the river','Ṭālūt en de rivier'),
   ar:'إِنَّ ٱللَّهَ مُبْتَلِيكُم بِنَهَرٍ فَمَن شَرِبَ مِنْهُ فَلَيْسَ مِنِّي وَمَن لَّمْ يَطْعَمْهُ فَإِنَّهُۥ مِنِّيٓ إِلَّا مَنِ ٱغْتَرَفَ غُرْفَةَۢ بِيَدِهِۦ',key:'إِلَّا مَنِ ٱغْتَرَفَ غُرْفَةَۢ بِيَدِهِۦ',
   tr:T3('','“Allah will test you with a river. Whoever drinks from it is not of me, and whoever does not taste it is of me, except one who scoops a single handful.” (Qur’an 2:249)','“Allah zal jullie beproeven met een rivier. Wie ervan drinkt hoort niet bij mij, en wie er niet van proeft hoort bij mij, behalve wie één handvol schept.” (Koran 2:249)'),
   p:T3('عبر معك الجندي الذي لم يطعم الماء، والجندي الذي اغترف غرفة بيده، أمّا الذين شربوا حتى ارتووا فقعدوا وقالوا: «لا طاقة لنا اليوم بجالوت وجنوده». فالقليل الصابرون هم الذين عبروا، وقالوا: «كَم مِّن فِئَةٍ قَلِيلَةٍ غَلَبَتْ فِئَةً كَثِيرَةً بِإِذْنِ اللَّهِ وَاللَّهُ مَعَ الصَّابِرِينَ».',
    'The soldier who did not taste the water and the soldier who scooped one handful crossed with you. Those who drank their fill sat down and said: “We have no strength today against Jālūt and his soldiers.” The patient few were the ones who crossed, and they said: “How many a small group has overcome a large group by the permission of Allah, and Allah is with the patient.”',
    'De soldaat die niet van het water proefde en de soldaat die één handvol schepte, staken met je over. Wie dronk tot hij vol was, ging zitten en zei: “Wij hebben vandaag geen kracht tegen Jālūt en zijn soldaten.” De geduldige weinigen staken over, en zeiden: “Hoe vaak heeft een kleine groep een grote groep overwonnen met de toestemming van Allah, en Allah is met de geduldigen.”'),
   src:SRC('القرآن 2:249','Qur’an 2:249','Koran 2:249')}},
 {id:'nakhla',grid:[2,3],par:4,diff:0,reveal:'نخلة',
  title:T3('وهزّي إليك بجذع النخلة','Shake the trunk of the palm towards you','Schud de stam van de palm naar je toe'),
  cards:[{id:'dry',scene:'q_nk_dry',at:0},{id:'rest',scene:'q_nk_rest',at:1},{id:'palm',scene:'q_nk_palm',at:2},{id:'stream',scene:'q_nk_stream',at:3}],
  goal:{scene:{rest:'q_nk_restOn'}},keep:['palm','stream','rest'],
  sol:[['move','rest',4],['move','palm',1],['tap','palm']],
  hint:T3('ضع النخلة فوق مكان الراحة، والجدول الجاري بجانبه، ثم انقر على جذع النخلة لتهزّه فيتساقط الرطب. الوادي الجافّ لا ماء فيه.',
   'Put the palm above the resting place and the running stream next to it, then tap the palm’s trunk to shake it so the ripe dates fall. The dry riverbed has no water.',
   'Zet de palm boven de rustplaats en het stromende beekje ernaast, en tik dan op de stam om hem te schudden zodat de rijpe dadels vallen. De droge bedding heeft geen water.'),
  learn:{h:T3('النخلة والجدول','The palm and the stream','De palm en het beekje'),
   ar:'قَدْ جَعَلَ رَبُّكِ تَحْتَكِ سَرِيًّا ۝ وَهُزِّيٓ إِلَيْكِ بِجِذْعِ ٱلنَّخْلَةِ تُسَٰقِطْ عَلَيْكِ رُطَبًا جَنِيًّا ۝ فَكُلِي وَٱشْرَبِي وَقَرِّي عَيْنًا',key:'وَهُزِّيٓ إِلَيْكِ بِجِذْعِ ٱلنَّخْلَةِ',
   tr:T3('','“Your Lord has placed a stream beneath you. And shake the trunk of the palm towards you: fresh ripe dates will fall on you. So eat and drink and be glad.” (Qur’an 19:24–26)','“Je Heer heeft een beekje onder je laten stromen. En schud de stam van de palm naar je toe: er zullen verse rijpe dadels op je vallen. Eet dan en drink en wees blij.” (Koran 19:24–26)'),
   p:T3('هززتَ الجذع فتساقط الرطب، وجرى الجدول بجانب مكان الراحة، فاجتمع الطعام والماء. كان هذا لمريم عليها السلام حين وضعت عيسى عليه السلام وحدها في مكان بعيد. وفي الآية درس: أمرها الله أن تهزّ الجذع، مع أن جذع النخلة لا تهزّه يد واحدة، فعلى الإنسان أن يأخذ بالسبب، والرزق من الله.',
    'You shook the trunk and the ripe dates fell, and the stream ran beside the resting place, so food and water came together. This was for Maryam, peace be upon her, when she gave birth to ʿĪsā, peace be upon him, alone in a far-off place. There is a lesson in the verse: Allah told her to shake the trunk, though one hand cannot really shake a palm trunk. A person takes the step, and the provision comes from Allah.',
    'Je schudde de stam en de rijpe dadels vielen, en het beekje stroomde naast de rustplaats, zodat eten en water samenkwamen. Dit was voor Maryam, vrede zij met haar, toen ze alleen op een afgelegen plek ʿĪsā, vrede zij met hem, ter wereld bracht. Er zit een les in het vers: Allah zei haar de stam te schudden, al kan één hand een palmstam niet echt schudden. Een mens zet de stap, en de voorziening komt van Allah.'),
   src:SRC('القرآن 19:24–26','Qur’an 19:24–26','Koran 19:24–26')}},
 {id:'riyah',grid:[2,3],par:5,diff:1,reveal:'رياح',
  title:T3('فأحيينا به الأرض بعد موتها','We gave the land life after its death','Wij gaven het land leven na zijn dood'),
  cards:[{id:'dead',scene:'q_rh_dead',at:0},{id:'wind',scene:'q_rh_wb',at:1},{id:'cloud',scene:'q_rh_c',at:2},{id:'rock',scene:'q_rh_rock',at:3}],
  goal:{scene:{dead:'q_rh_live'}},keep:['wind','cloud','dead'],
  sol:[['move','dead',5],['tap','wind'],['tap','wind'],['tap','wind']],
  hint:T3('انقر على الرياح لتدير جهتها حتى تهبّ نحو البخار فوق البحر، فتثير منه سحابًا. السحاب يمطر إلى أسفل، فضع الأرض الميتة تحته.',
   'Tap the winds to turn them until they blow towards the mist over the sea, so they raise clouds from it. The clouds rain straight down, so put the dead land under them.',
   'Tik op de winden om ze te draaien tot ze naar de nevel boven de zee waaien, zodat ze er wolken uit laten opstijgen. De wolken regenen recht naar beneden, dus zet het dode land eronder.'),
  learn:{h:T3('الرياح والسحاب','The winds and the clouds','De winden en de wolken'),
   ar:'وَٱللَّهُ ٱلَّذِيٓ أَرْسَلَ ٱلرِّيَٰحَ فَتُثِيرُ سَحَابًا فَسُقْنَٰهُ إِلَىٰ بَلَدٍ مَّيِّتٍ فَأَحْيَيْنَا بِهِ ٱلْأَرْضَ بَعْدَ مَوْتِهَا ۚ كَذَٰلِكَ ٱلنُّشُورُ',key:'كَذَٰلِكَ ٱلنُّشُورُ',
   tr:T3('','“It is Allah who sends the winds, and they raise clouds, and We drive them to a dead land and give the earth life by it after its death. So will be the resurrection.” (Qur’an 35:9)','“Allah is het die de winden zendt, en ze doen wolken opstijgen, en Wij drijven ze naar een dood land en geven de aarde daarmee leven na haar dood. Zo zal de opstanding zijn.” (Koran 35:9)'),
   p:T3('أدرتَ الرياح نحو البحر فأثارت سحابًا، ثم جعلتَ الأرض الميتة تحته فنزل عليها المطر فاخضرّت. هذه سلسلة الآية بترتيبها: رياح، ثم سحاب، ثم سوق إلى بلد ميت، ثم حياة. وختمت الآية بقوله: «كذلك النشور»: كما تحيا الأرض بعد موتها، يُحيي الله الناس بعد موتهم.',
    'You turned the winds towards the sea so they raised clouds, then put the dead land beneath them, and the rain fell and it turned green. That is the chain of the verse, in order: winds, then clouds, then being driven to a dead land, then life. The verse ends: “So will be the resurrection”: as the earth lives again after its death, Allah will bring people back to life after they die.',
    'Je draaide de winden naar de zee zodat ze wolken lieten opstijgen, en zette het dode land eronder, en de regen viel en het werd groen. Dat is de keten van het vers, op volgorde: winden, dan wolken, dan gedreven naar een dood land, dan leven. Het vers eindigt: “Zo zal de opstanding zijn”: zoals de aarde weer leeft na haar dood, zal Allah de mensen weer tot leven wekken na hun dood.'),
   src:SRC('القرآن 35:9','Qur’an 35:9','Koran 35:9')}},
{id:'luqman',grid:[2,3],par:5,diff:1,reveal:'لقمان',
  title:T3('واقصد في مشيك واغضض من صوتك','Be moderate in your walk, lower your voice','Loop bescheiden, demp je stem'),
  cards:[{id:'people',scene:'q_lq_people',at:0},{id:'khadd',scene:'q_lq_khadd',at:1},{id:'scroll',scene:'q_lq_scroll',at:2},{id:'mashy',scene:'q_lq_mashy',at:3},{id:'sawt',scene:'q_lq_sawt',at:5}],
  goal:{scene:{khadd:'q_lq_khaddG',mashy:'q_lq_mashyG',sawt:'q_lq_sawtG',people:'q_lq_peopleOn'},powered:['khadd','mashy','sawt']},keep:['scroll','khadd','mashy','sawt','people'],
  sol:[['tap','khadd'],['tap','mashy'],['tap','sawt'],['move','mashy',4]],
  hint:T3('في وصية لقمان لابنه ثلاثة آداب. انقر على كل مشهد ليصير كما أوصى: يقبل على الناس بوجهه، ويمشي بتواضع، ويخفض صوته. ثم صِل الوصية بالآداب الثلاثة كلّها حتى تصل إلى الناس.',
   'Luqmān’s advice to his son has three manners. Tap each scene so it becomes what he advised: facing people kindly, walking humbly, speaking softly. Then link the advice through all three manners until it reaches the people.',
   'Het advies van Luqmān aan zijn zoon heeft drie manieren. Tik op elke scène zodat ze wordt wat hij aanraadde: mensen vriendelijk aankijken, nederig lopen, zacht spreken. Verbind dan het advies via alle drie de manieren tot het de mensen bereikt.'),
  learn:{h:T3('وصية لقمان','Luqmān’s advice','Het advies van Luqmān'),
   ar:'وَلَا تُصَعِّرْ خَدَّكَ لِلنَّاسِ وَلَا تَمْشِ فِي ٱلْأَرْضِ مَرَحًا ۖ ... وَٱقْصِدْ فِي مَشْيِكَ وَٱغْضُضْ مِن صَوْتِكَ ۚ إِنَّ أَنكَرَ ٱلْأَصْوَٰتِ لَصَوْتُ ٱلْحَمِيرِ',key:'وَٱقْصِدْ فِي مَشْيِكَ وَٱغْضُضْ مِن صَوْتِكَ',
   tr:T3('','“Do not turn your cheek away from people, and do not walk proudly on the earth … Be moderate in your walk and lower your voice: the harshest of voices is the braying of donkeys.” (Qur’an 31:18–19)','“Wend je wang niet af van de mensen, en loop niet trots over de aarde … Wees bescheiden in je gang en demp je stem: de lelijkste stem is het balken van ezels.” (Koran 31:18–19)'),
   p:T3('غيّرتَ كل مشهد إلى ما أوصى به لقمان: وجه مقبل على الناس، ومشي متواضع لا تكبّر فيه، وصوت منخفض لا صراخ. فأحبّه الناس. وهذه آداب يراها الناس كل يوم في وجهك ومشيك وصوتك.',
    'You changed each scene into what Luqmān advised: a face turned towards people, a humble walk without pride, a lowered voice without shouting, and people came to love him. These are manners people see every day in your face, your walk and your voice.',
    'Je veranderde elke scène in wat Luqmān aanraadde: een gezicht naar de mensen toe, een nederige gang zonder trots, een gedempte stem zonder schreeuwen, en de mensen gingen van hem houden. Dit zijn manieren die mensen elke dag zien in je gezicht, je gang en je stem.'),
   src:SRC('القرآن 31:18–19','Qur’an 31:18–19','Koran 31:18–19')}},
 {id:'jidar',grid:[2,3],par:5,diff:1,reveal:'كنز',
  title:T3('جدارًا يريد أن ينقضّ فأقامه','A wall about to fall, and he set it up','Een muur die op instorten stond, en hij zette hem recht'),
  cards:[{id:'wall',scene:'q_kh_wall',at:0},{id:'wage',scene:'q_kh_wage',at:1},{id:'tray',scene:'q_kh_tray',at:3},{id:'orph',scene:'q_kh_orph',at:4}],
  goal:{scene:{wall:'q_kh_wallO'}},keep:['wall','orph'],
  sol:[['peel','tray','q_kh_brick','wall'],['peel','tray','q_kh_brick','wall'],['move','orph',1],['tap','orph']],
  hint:T3('اسحب الطوب إلى الجدار حتى يستقيم. ثم ضع اليتيمين بجانبه، وانقر عليهما ليكبرا ويستخرجا كنزهما من تحته. أمّا الأجر فلم يأخذه.',
   'Drag bricks onto the wall until it stands straight. Then put the two orphans beside it and tap them so they grow up and take out their treasure from under it. As for a wage: none was taken.',
   'Sleep bakstenen naar de muur tot hij recht staat. Zet dan de twee wezen ernaast en tik op hen zodat ze opgroeien en hun schat eronder vandaan halen. Loon werd er niet voor genomen.'),
  learn:{h:T3('الجدار والكنز','The wall and the treasure','De muur en de schat'),
   ar:'وَأَمَّا ٱلْجِدَارُ فَكَانَ لِغُلَٰمَيْنِ يَتِيمَيْنِ فِي ٱلْمَدِينَةِ وَكَانَ تَحْتَهُۥ كَنزٌ لَّهُمَا وَكَانَ أَبُوهُمَا صَٰلِحًا فَأَرَادَ رَبُّكَ أَن يَبْلُغَآ أَشُدَّهُمَا وَيَسْتَخْرِجَا كَنزَهُمَا',key:'وَكَانَ أَبُوهُمَا صَٰلِحًا',
   tr:T3('','“As for the wall, it belonged to two orphan boys in the town, and beneath it was a treasure for them, and their father had been righteous. So your Lord wanted them to reach their full strength and take out their treasure.” (Qur’an 18:82)','“Wat de muur betreft, die was van twee weesjongens in de stad, en eronder lag een schat voor hen, en hun vader was rechtschapen. Dus wilde je Heer dat ze hun volle kracht bereikten en hun schat tevoorschijn haalden.” (Koran 18:82)'),
   p:T3('رمّمتَ الجدار في قرية بخل أهلها فلم يُطعموا الضيفين، ولم يُؤخذ على ذلك أجر. وكان السرّ تحته: كنز ليتيمين، لو سقط الجدار لظهر الكنز وضاع منهما. فبقي مستورًا حتى كبرا واستخرجاه، رحمةً من الله، ولأن أباهما كان صالحًا.',
    'You repaired the wall in a town whose people had refused to feed the two guests, and no wage was taken for it. The secret was underneath: a treasure for two orphans. Had the wall fallen, the treasure would have been found and lost to them. So it stayed hidden until they grew up and took it out: a mercy from Allah, because their father had been righteous.',
    'Je herstelde de muur in een stad waarvan de mensen weigerden de twee gasten te eten te geven, en er werd geen loon voor genomen. Het geheim lag eronder: een schat voor twee wezen. Was de muur gevallen, dan was de schat gevonden en voor hen verloren. Dus bleef hij verborgen tot ze opgroeiden en hem tevoorschijn haalden: een barmhartigheid van Allah, omdat hun vader rechtschapen was.'),
   src:SRC('القرآن 18:77 و18:82','Qur’an 18:77 and 18:82','Koran 18:77 en 18:82')}},
 {id:'fil',grid:[2,4],par:5,diff:1,reveal:'فيل',
  title:T3('طيرًا أبابيل','Birds in flocks','Vogels in zwermen'),
  cards:[{id:'sea',scene:'q_fl_sea',at:0},{id:'fa',scene:'q_fl_flock',at:1},{id:'army',scene:'q_fl_army',at:2},{id:'fb',scene:'q_fl_flock',at:3},{id:'kaaba',scene:'q_fl_kaaba',at:4},{id:'fc',scene:'q_fl_flock',at:5}],
  goal:{scene:{army:'q_fl_armyD'},powered:['fa','fb','fc']},keep:['sea','fa','fb','fc','army'],
  sol:[['move','fc',2],['tap','fa'],['tap','fb'],['tap','fc']],
  hint:T3('جاءت الطير جماعات من جهة البحر. اجعل الجماعات الثلاث متّصلة في السماء، وانقر على كل جماعة لتحمل حجارتها، وضع جيش الفيل تحت الطير.',
   'The birds came in flocks from the direction of the sea. Link the three flocks together across the sky, tap each flock so it carries its stones, and put the army of the elephant under the birds.',
   'De vogels kwamen in zwermen vanuit de richting van de zee. Verbind de drie zwermen aan elkaar door de lucht, tik op elke zwerm zodat ze haar stenen draagt, en zet het leger van de olifant onder de vogels.'),
  learn:{h:T3('أصحاب الفيل','The people of the elephant','De mensen van de olifant'),
   ar:'وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ ۝ تَرْمِيهِم بِحِجَارَةٍ مِّن سِجِّيلٍ ۝ فَجَعَلَهُمْ كَعَصْفٍ مَّأْكُولٍ',key:'طَيْرًا أَبَابِيلَ',
   tr:T3('','“And He sent against them birds in flocks, pelting them with stones of baked clay, and He made them like eaten straw.” (Qur’an 105:3–5)','“En Hij zond vogels in zwermen op hen af, die hen bekogelden met stenen van gebakken klei, en Hij maakte hen als afgegraasd stro.” (Koran 105:3–5)'),
   p:T3('جاء جيش أبرهة بفيله ليهدم الكعبة، فأرسل الله عليه طيرًا جماعات بعد جماعات، كل طائر يحمل حجارة من طين متحجّر، فصار الجيش كورق الزرع الذي أُكل. وكان ذلك في العام الذي وُلد فيه النبي ﷺ، ويُسمّى عام الفيل. والبيت لم يحمه سلاح، بل حماه الله.',
    'Abraha’s army came with its elephant to destroy the Kaaba, and Allah sent birds against it, flock after flock, each bird carrying stones of hardened clay, until the army was like straw that had been eaten. It happened in the year the Prophet ﷺ was born, called the Year of the Elephant. No weapon protected the House: Allah protected it.',
    'Het leger van Abraha kwam met zijn olifant om de Kaaba te vernietigen, en Allah zond vogels erop af, zwerm na zwerm, elke vogel met stenen van verharde klei, tot het leger was als stro dat was opgegeten. Het gebeurde in het jaar waarin de Profeet ﷺ geboren werd, het Jaar van de Olifant. Geen wapen beschermde het Huis: Allah beschermde het.'),
   src:SRC('القرآن 105؛ تفسير ابن كثير','Qur’an 105; Tafsir Ibn Kathīr','Koran 105; Tafsir Ibn Kathīr')}},
 {id:'falak',grid:[2,4],par:5,diff:1,reveal:'فلك',
  title:T3('وكلٌّ في فلك يسبحون','Each swims in an orbit','Elk zweeft in een baan'),
  cards:[{id:'sun',scene:'q_or_sun',at:0},{id:'m1',scene:'q_or_m',at:1},{id:'endM',scene:'q_or_endM',at:2},{id:'s1',scene:'q_or_s',at:3},{id:'moon',scene:'q_or_moon',at:4},{id:'endS',scene:'q_or_endS',at:5},{id:'s2',scene:'q_or_s',at:6},{id:'m2',scene:'q_or_m',at:7}],
  goal:{powered:['s1','s2','m1','m2','endS','endM']},keep:['sun','moon','s1','s2','m1','m2','endS','endM'],
  sol:[['move','s1',1],['move','s2',2],['move','endS',3],['move','m2',6]],
  hint:T3('لكل من الشمس والقمر فلكه. اجعل أجزاء فلك الشمس في صفّها، وأجزاء فلك القمر في صفّه، ولا يدخل أحدهما فلك الآخر.',
   'The sun and the moon each have their own orbit. Put the pieces of the sun’s orbit in its row and the pieces of the moon’s orbit in its row, so neither goes into the other’s orbit.',
   'De zon en de maan hebben elk hun eigen baan. Zet de stukken van de baan van de zon in haar rij en die van de maan in de hare, zodat geen van beide in de baan van de ander komt.'),
  learn:{h:T3('كلٌّ في فلك','Each in an orbit','Elk in een baan'),
   ar:'لَا ٱلشَّمْسُ يَنۢبَغِي لَهَآ أَن تُدْرِكَ ٱلْقَمَرَ وَلَا ٱلَّيْلُ سَابِقُ ٱلنَّهَارِ ۚ وَكُلٌّ فِي فَلَكٍ يَسْبَحُونَ',key:'وَكُلٌّ فِي فَلَكٍ يَسْبَحُونَ',
   tr:T3('','“It is not for the sun to overtake the moon, nor does the night outrun the day: each swims in an orbit.” (Qur’an 36:40)','“Het is de zon niet gegeven de maan in te halen, en de nacht loopt de dag niet voorbij: elk zweeft in een baan.” (Koran 36:40)'),
   p:T3('جعلتَ للشمس فلكها وللقمر فلكه، فلا يصطدمان ولا يدرك أحدهما الآخر. والفعل «يَسْبَحُونَ» يصف حركتهما كأنهما يسبحان في الفضاء، وهذا من تقدير الله العزيز العليم.',
    'You gave the sun its orbit and the moon its own, so they never collide and neither catches the other. The word yasbaḥūn, “they swim”, describes how they move, as if swimming through space. This is the measuring of Allah, the Mighty, the Knowing.',
    'Je gaf de zon haar baan en de maan de hare, zodat ze nooit botsen en geen van beide de ander inhaalt. Het woord yasbaḥūn, “ze zwemmen”, beschrijft hoe ze bewegen, alsof ze door de ruimte zwemmen. Dit is het bepalen van Allah, de Machtige, de Wetende.'),
   src:SRC('القرآن 36:38–40','Qur’an 36:38–40','Koran 36:38–40')}},
 {id:'shajara',grid:[3,2],par:5,diff:1,reveal:'شجرة',
  title:T3('كشجرة طيبة','Like a good tree','Als een goede boom'),
  cards:[{id:'trunk',scene:'q_tr_trunk',at:0},{id:'far',scene:'q_tr_far',at:1},{id:'word',scene:'q_tr_word',at:2},{id:'asl',scene:'q_tr_asl',at:3},{id:'bad',scene:'q_tr_bad',at:4}],
  goal:{powered:['far']},keep:['word','asl','trunk','far'],
  sol:[['move','far',0],['move','trunk',2],['move','asl',4],['move','word',5]],
  hint:T3('ابنِ الشجرة الطيبة في العمود الأيسر: الأغصان في الأعلى، ثم الجذع، ثم الجذور في الأسفل. وضع الكلمة الطيبة بجانب الجذور لتسقيها. والشجرة المقلوعة لا قرار لها.',
   'Build the good tree in the left column: the branches at the top, then the trunk, then the roots at the bottom. Put the good word next to the roots to feed them. The uprooted tree has no firm place.',
   'Bouw de goede boom in de linkerkolom: de takken bovenaan, dan de stam, dan de wortels onderaan. Zet het goede woord naast de wortels om ze te voeden. De ontwortelde boom heeft geen vaste plek.'),
  learn:{h:T3('الكلمة الطيبة','The good word','Het goede woord'),
   ar:'أَلَمْ تَرَ كَيْفَ ضَرَبَ ٱللَّهُ مَثَلًا كَلِمَةً طَيِّبَةً كَشَجَرَةٍ طَيِّبَةٍ أَصْلُهَا ثَابِتٌ وَفَرْعُهَا فِي ٱلسَّمَآءِ ۝ تُؤْتِيٓ أُكُلَهَا كُلَّ حِينٍۭ بِإِذْنِ رَبِّهَا',key:'أَصْلُهَا ثَابِتٌ وَفَرْعُهَا فِي ٱلسَّمَآءِ',
   tr:T3('','“Have you not seen how Allah gives the example of a good word: like a good tree, its root firm and its branches in the sky, giving its fruit at every season by its Lord’s permission?” (Qur’an 14:24–25)','“Heb je niet gezien hoe Allah het voorbeeld geeft van een goed woord: als een goede boom, met vaste wortel en takken in de hemel, die elk seizoen vrucht geeft met toestemming van haar Heer?” (Koran 14:24–25)'),
   p:T3('أوصلتَ الكلمة الطيبة إلى الجذور، فصعدت في الجذع حتى أثمرت الأغصان. قال ابن عباس: الكلمة الطيبة شهادة أن لا إله إلا الله. جذرها في القلب ثابت، وأعمالها الصالحة تصعد كالأغصان، وثمرها لا ينقطع. أمّا الكلمة الخبيثة فكشجرة اجتُثّت من فوق الأرض، ما لها من قرار.',
    'You brought the good word to the roots, and it rose through the trunk until the branches bore fruit. Ibn ʿAbbās said the good word is the testimony that there is no god but Allah. Its root is firm in the heart, its good deeds rise like branches, and its fruit never stops. The bad word is like a tree torn out of the earth, with no firm place (14:26).',
    'Je bracht het goede woord naar de wortels, en het steeg op door de stam tot de takken vrucht droegen. Ibn ʿAbbās zei dat het goede woord de getuigenis is dat er geen god is dan Allah. De wortel staat vast in het hart, de goede daden stijgen op als takken, en de vrucht houdt nooit op. Het slechte woord is als een boom die uit de aarde is gerukt, zonder vaste plek (14:26).'),
   src:SRC('القرآن 14:24–26؛ تفسير ابن كثير','Qur’an 14:24–26; Tafsir Ibn Kathīr','Koran 14:24–26; Tafsir Ibn Kathīr')}}
 ]});
})();
