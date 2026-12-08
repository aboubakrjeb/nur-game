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
   src:SRC('قواعد الإملاء العربي وأحكام التجويد','The rules of Arabic spelling and of tajwīd','De regels van Arabische spelling en van tajwīd')}}
 ]});
})();
