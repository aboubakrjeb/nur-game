/* Nūr puzzle content, part 2 (pz-extra.js)
   Islamic studies levels 4 and 5 (the fast: from the white thread to the sunset) and
   Arabic levels 4 and 5 (sun and moon letters, one root and its family).
   Uses the drawing kit that pz-chapters.js exposes as NurPZ.kit. */
(function(){
'use strict';
if(!window.NurPZ||!NurPZ.kit)return;
const {G,TE,TL,INK,star8,arch,T3,AR}=NurPZ.kit;
const SC={};
const stars=(n,h=200,seed=1)=>{let o='';for(let i=0;i<n;i++){const x=(i*137.5*seed+31)%300,y=(i*71.3+17)%h;o+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(i%3)*.45+.5}" fill="#f6e7b8" opacity="${(.25+(i%5)*.13).toFixed(2)}"/>`}return o};
const roofs=(c='#0b1022')=>`<g fill="${c}"><path d="M0,300V262H34V252H64V266H96V250H124V300Z"/><path d="M150,300V258C150,240 168,232 178,228C188,232 206,240 206,258V300Z"/><rect x="214" y="206" width="20" height="94"/><path d="M211,206L224,192L237,206Z"/><path d="M240,300V256H272V248H300V300Z"/></g>`;

/* =====================================================================
   ISLAMIC STUDIES · levels 4 and 5: the day of a fast
   ===================================================================== */
/* a room before dawn, a pillow with two threads under it */
SC.bed={label:T3('غرفة قبل الفجر، ووسادة على الفراش','A room before dawn, a pillow on the mattress','Een kamer voor de dageraad, een kussen op de matras'),zoom:[{x:150,y:206,r:56,to:'pillow'}],
 art:`<rect width="300" height="300" fill="#1a1630"/><rect y="0" width="300" height="190" fill="#221d3c"/>
 <path d="${arch(196,64,70,160)}" fill="url(#pzdawn)" stroke="#8a6a2a" stroke-width="4"/>${[0,1,2].map(i=>`<line x1="${208+i*22}" y1="60" x2="${208+i*22}" y2="160" stroke="#8a6a2a" stroke-width="2"/>`).join('')}
 <rect y="188" width="300" height="112" fill="#2b2246"/><rect x="18" y="214" width="250" height="56" rx="10" fill="#6d1f22"/><rect x="18" y="214" width="250" height="12" rx="6" fill="#8a2a2e"/>
 ${[50,110,170,230].map(x=>`<polygon points="${star8(x,246,8)}" fill="${G}" opacity=".6"/>`).join('')}
 <path d="M104,196C104,182 196,182 196,196V222C196,232 104,232 104,222Z" fill="#efe2c2"/><path d="M110,200C130,192 170,192 190,200" stroke="#cdb98f" stroke-width="2" fill="none"/>
 <rect x="56" y="120" width="8" height="40" fill="#8a6a2a"/><path d="M48,120h24l-4,-14h-16z" fill="#b8892f"/><circle cx="60" cy="100" r="5" fill="#ffd98a"/><circle cx="60" cy="100" r="26" fill="url(#pzglowS)" opacity=".6"/>`};
const pillowArt=th=>`<rect width="300" height="300" fill="#6d1f22"/><rect width="300" height="300" fill="#4e1418" opacity=".5"/>
 ${[40,110,180,250].map(x=>[60,250].map(y=>`<polygon points="${star8(x,y,10)}" fill="${G}" opacity=".35"/>`).join('')).join('')}
 <path d="M10,40C60,20 240,20 290,40V128C240,140 60,140 10,128Z" fill="#efe2c2"/><path d="M10,128C60,140 240,140 290,128L290,140C240,152 60,152 10,140Z" fill="#cdb98f"/>
 ${th?`<path d="M36,180C90,168 150,200 264,176" stroke="#f8f4ea" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M36,208C100,198 160,226 264,204" stroke="#141414" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M36,180C90,168 150,200 264,176" stroke="#fff" stroke-width="1.5" fill="none" opacity=".6"/>`:`<path d="M60,190C120,186 180,198 240,192" stroke="#4e1418" stroke-width="3" fill="none" opacity=".6" stroke-dasharray="4 8"/>`}`;
SC.pillow={label:T3('تحت الوسادة خيطان: أبيض وأسود','Under the pillow: a white thread and a black one','Onder het kussen: een witte draad en een zwarte'),up:'bed',
 peels:[{x:24,y:158,w:252,h:70,make:'threads',left:'pillowE'}],art:pillowArt(1)};
SC.pillowE={label:T3('تحت الوسادة','Under the pillow','Onder het kussen'),up:'bed',art:pillowArt(0)};
SC.threads={label:T3('خيط أبيض وخيط أسود','A white thread and a black thread','Een witte en een zwarte draad'),
 art:`<rect width="300" height="300" fill="#4e1418"/><path d="M30,130C90,110 170,160 270,124" stroke="#f8f4ea" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M30,176C100,160 180,200 270,170" stroke="#111" stroke-width="8" fill="none" stroke-linecap="round"/>`};
/* the sky over the city in four moments before sunrise */
const DAWN={
 n:{lab:T3('آخر الليل','The last part of the night','Het laatste deel van de nacht'),bg:'url(#pznight)',x:''},
 v:{lab:T3('ضوء يصعد في السماء طولًا، ثم يعود الظلام','A light rising up the sky like a column, and the dark returns','Een licht dat als een zuil omhoog gaat, en het wordt weer donker'),bg:'url(#pznight)',
   x:`<path d="M170,300L190,40L210,300Z" fill="#c9d4f2" opacity=".28"/><path d="M180,300L190,80L200,300Z" fill="#e6ecff" opacity=".3"/>`},
 t:{lab:T3('بياض ينتشر على الأفق كلّه عرضًا','A whiteness spreading sideways along the whole horizon','Een witheid die zich langs de hele horizon uitspreidt'),bg:'url(#pzdawn)',
   x:`<rect y="214" width="300" height="34" fill="#e8eefc" opacity=".35"/><rect y="226" width="300" height="12" fill="#fbfdff" opacity=".7"/>`},
 s:{lab:T3('الشمس تشرق','The sun is rising','De zon komt op'),bg:'url(#pzdusk)',x:`<circle cx="150" cy="236" r="70" fill="url(#pzglow)"/><circle cx="150" cy="240" r="22" fill="#ffe08a"/>`}};
const dawnArt=(k,thread)=>{const d=DAWN[k];return `<rect width="300" height="300" fill="${d.bg}"/>${k==='s'?'':stars(k==='t'?14:40,190)}${d.x}
 ${thread?`<path d="M0,224C80,214 200,236 300,222" stroke="#141022" stroke-width="7" fill="none"/><path d="M0,234C80,226 200,246 300,232" stroke="#fffdf4" stroke-width="7" fill="none"/><path d="M0,234C80,226 200,246 300,232" stroke="#fff" stroke-width="16" fill="none" opacity=".25"/>`:''}${roofs()}`};
const DORD=['n','v','t','s'];
DORD.forEach((k,i)=>{SC['dawn_'+k]={label:DAWN[k].lab,art:dawnArt(k),tap:[{x:150,y:110,r:110,set:'dawn_'+DORD[(i+1)%4]}],...(k==='t'?{accept:{threads:'dawnThread'}}:{})}});
SC.dawnThread={label:T3('الخيط الأبيض من الخيط الأسود: الفجر','The white thread from the black thread: dawn','De witte draad van de zwarte draad: de dageraad'),art:dawnArt('t',1),src:['callF'],ports:[{e:'b',at:150,k:'callF'}]};
SC.suhur={label:T3('سحور: تمر وماء ولبن','Suhur: dates, water and milk','Suhur: dadels, water en melk'),
 art:`<rect width="300" height="300" fill="#2b2246"/><rect y="200" width="300" height="100" fill="#3b2418"/><ellipse cx="150" cy="210" rx="120" ry="26" fill="#8a6a2a"/><ellipse cx="150" cy="204" rx="116" ry="22" fill="#b8892f"/>
 <ellipse cx="104" cy="196" rx="38" ry="12" fill="#efe2c2"/>${[86,100,114,96,110].map((x,i)=>`<ellipse cx="${x}" cy="${190-(i>2?6:0)}" rx="8" ry="5" fill="#5a2a14"/>`).join('')}
 <path d="M170,156h28l-4,46h-20z" fill="#cfe6f2" opacity=".8"/><path d="M174,170h20l-2,30h-16z" fill="#7cc8e8"/><path d="M208,168c0,-10 30,-10 30,0v32h-30z" fill="#f4f1ea"/>
 <circle cx="60" cy="80" r="5" fill="#ffd98a"/><circle cx="60" cy="80" r="30" fill="url(#pzglowS)" opacity=".5"/>`};

/* the sunset: night arrives from the east and the day leaves from the west */
const eastArt=k=>`<rect width="300" height="300" fill="${k?'#1d2a5a':'url(#pzday)'}"/>${k?`<rect width="300" height="300" fill="url(#pznight)" opacity=".85"/>${stars(26,170,2)}<path d="M0,150H300" stroke="#8fa6ff" stroke-width="2" opacity=".0"/>`:''}
 ${k?`<path d="M300,0V300H0" fill="none"/><rect y="0" width="300" height="300" fill="#0b1538" opacity=".25"/>`:''}
 <path d="M0,240C60,226 120,236 180,228C230,222 270,232 300,226V300H0Z" fill="${k?'#141a3a':'#c9b07a'}"/><path d="M0,262C80,252 200,268 300,256V300H0Z" fill="${k?'#0e1430':'#b39660'}"/>
 ${AR(150,52,30,'المَشرِق',k?'#cfd8ff':'#2b3d78','text-anchor="middle"')}
 ${k?`<path d="M150,72v14" stroke="#cfd8ff" stroke-width="2"/>`:''}`;
SC.east0={label:T3('جهة المشرق بعد العصر','Towards the east in the late afternoon','Naar het oosten aan het eind van de middag'),art:eastArt(0),tap:[{x:150,y:150,r:120,set:'east1'}]};
SC.east1={label:T3('الليل يُقبل من المشرق','Night is coming from the east','De nacht komt uit het oosten'),art:eastArt(1),tap:[{x:150,y:150,r:120,set:'east0'}],src:['night'],ports:[{e:'l',at:150,k:'night'},{e:'r',at:150,k:'night'}]};
const WEST=[{y:120,lab:T3('الشمس ما زالت فوق الأفق','The sun is still above the horizon','De zon staat nog boven de horizon')},{y:236,lab:T3('نصف قرص الشمس تحت الأفق','Half the sun’s disc is below the horizon','De halve zonneschijf is onder de horizon')},{y:null,lab:T3('غربت الشمس كلّها','The whole sun has set','De zon is helemaal ondergegaan')}];
const westArt=i=>{const w=WEST[i];return `<rect width="300" height="300" fill="${i===0?'url(#pzday)':'url(#pzdusk)'}"/>${i===2?`<rect width="300" height="300" fill="#1a1838" opacity=".35"/>`:''}
 ${w.y?`<circle cx="150" cy="${w.y}" r="60" fill="url(#pzglow)"/><circle cx="150" cy="${w.y}" r="24" fill="#ffe08a"/>`:`<ellipse cx="150" cy="240" rx="150" ry="30" fill="#ffb070" opacity=".35"/>`}
 <path d="M0,240H300V300H0Z" fill="${i===2?'#2a1a24':'#6b4a3a'}"/><path d="M0,240H300" stroke="#f4a25e" stroke-width="2" opacity=".6"/>${AR(150,52,30,'المَغرِب',i===0?'#2b3d78':'#fff1c4','text-anchor="middle"')}`};
WEST.forEach((w,i)=>{SC['west'+i]={label:w.lab,art:westArt(i),tap:[{x:150,y:150,r:120,set:'west'+((i+1)%3)}],...(i===2?{src:['sunset'],ports:[{e:'l',at:150,k:'sunset'},{e:'r',at:150,k:'sunset'}]}:{})}});
const tableArt=lit=>`<rect width="300" height="300" fill="${lit?'#3a2a2a':'#2a2030'}"/>${lit?`<circle cx="150" cy="120" r="140" fill="url(#pzglow)" opacity=".5"/>`:''}
 <path d="${arch(70,60,160,180)}" fill="${lit?'#f3cf7a':'#3b2418'}" opacity="${lit?.5:1}"/>
 <rect y="190" width="300" height="110" fill="#3b2418"/><ellipse cx="150" cy="206" rx="126" ry="28" fill="#8a6a2a"/><ellipse cx="150" cy="200" rx="122" ry="24" fill="#b8892f"/>
 <ellipse cx="110" cy="192" rx="40" ry="12" fill="#efe2c2"/>${[92,106,120,102,116].map((x,i)=>`<ellipse cx="${x}" cy="${186-(i>2?6:0)}" rx="8" ry="5" fill="#5a2a14"/>`).join('')}
 <path d="M176,150h28l-4,48h-20z" fill="#cfe6f2" opacity=".8"/><path d="M180,166h20l-2,30h-16z" fill="#7cc8e8"/>
 ${lit?'':`<path d="M50,196C50,140 250,140 250,196Z" fill="#e7d5ad" opacity=".92"/><path d="M50,196C50,140 250,140 250,196" stroke="#b8892f" stroke-width="3" fill="none"/>`}
 ${lit?AR(150,92,30,'أفطر الصائم',INK,'text-anchor="middle"'):''}`;
const TP=['night','sunset'].flatMap(k=>[{e:'l',at:150,k,hide:1},{e:'r',at:150,k,hide:1}]);
SC.table={label:T3('مائدة الإفطار مغطّاة، والصائم ينتظر','The iftar table is covered; the fasting person waits','De iftartafel is afgedekt; wie vast wacht'),art:tableArt(0),ports:TP,power:[{all:[{k:'night'},{k:'sunset'}],to:'tableI'}]};
SC.tableI={label:T3('أفطر الصائم','The fasting person breaks the fast','Wie vast verbreekt het vasten'),art:tableArt(1),ports:[...TP,{e:'b',at:150,k:'callM'}],src:['callM']};
NurPZ.scenes(SC);

NurPZ.add({id:'islamic-fast',subject:'islamic',start:3,
 title:T3('يوم الصائم','The day of a fast','De dag van een vastende'),
 levels:[
 {id:'fajr',grid:[2,2],par:6,reveal:'الفجر',
  title:T3('الخيط الأبيض والخيط الأسود','The white thread and the black thread','De witte en de zwarte draad'),
  cards:[{id:'min',scene:'min',at:0},{id:'bed',scene:'bed',at:1},{id:'sky',scene:'dawn_n',at:2},{id:'suhur',scene:'suhur',at:3}],
  goal:{scene:{min:'minF'}},keep:['sky','min'],
  sol:[['move','sky',0],['zoom','bed'],['tap','sky'],['tap','sky'],['peel','bed','threads','sky']],
  hint:T3('في الآية: كلوا واشربوا حتى يتبيّن الخيط الأبيض من الخيط الأسود. تحت الوسادة خيطان، لكنهما ليسا المقصود. انقر على السماء حتى ترى البياض الذي ينتشر على الأفق عرضًا، لا الضوء الذي يصعد طولًا، ثم ضع الخيطين هناك، وضع السماء فوق المئذنة.',
   'The verse says: eat and drink until the white thread becomes distinct from the black thread. There are two threads under the pillow, but they are not what is meant. Tap the sky until you see the whiteness spreading sideways along the horizon, not the light rising like a column, then lay the threads there. Put the sky above the minaret.',
   'Het vers zegt: eet en drink tot de witte draad zich onderscheidt van de zwarte draad. Onder het kussen liggen twee draden, maar die zijn niet bedoeld. Tik op de lucht tot je de witheid ziet die zich langs de horizon uitspreidt, niet het licht dat als een zuil omhoog gaat, en leg de draden daar. Zet de lucht boven de minaret.'),
  learn:{h:T3('بداية الصوم: الفجر الصادق','When the fast begins: the true dawn','Wanneer het vasten begint: de echte dageraad'),
   ar:'وَكُلُوا۟ وَٱشْرَبُوا۟ حَتَّىٰ يَتَبَيَّنَ لَكُمُ ٱلْخَيْطُ ٱلْأَبْيَضُ مِنَ ٱلْخَيْطِ ٱلْأَسْوَدِ مِنَ ٱلْفَجْرِ',key:'ٱلْخَيْطُ ٱلْأَبْيَضُ مِنَ ٱلْخَيْطِ ٱلْأَسْوَدِ',
   tr:T3('','“And eat and drink until the white thread of dawn becomes distinct to you from the black thread.” (Qur’an 2:187)','“En eet en drink tot de witte draad van de dageraad zich voor jullie onderscheidt van de zwarte draad.” (Koran 2:187)'),
   p:T3('وضع الصحابي عديّ بن حاتم خيطًا أبيض وخيطًا أسود تحت وسادته، وجعل ينظر إليهما في الليل فلا يتبيّنان له. فلمّا أخبر النبيَّ ﷺ قال: إنما ذلك سواد الليل وبياض النهار. وهذا ما فعلتَه: تركتَ خيطَي الوسادة، ووضعتَ الخيطين على الأفق. ويبدأ الصوم مع الفجر الصادق، وهو البياض الذي ينتشر على الأفق عرضًا، لا الضوء الذي يصعد في السماء طولًا.',
    'The Companion ʿAdī ibn Ḥātim put a white thread and a black thread under his pillow and kept looking at them during the night, but could not tell them apart. When he told the Prophet ﷺ, he explained that the verse means the darkness of the night and the whiteness of the day. That is what you did: you left the threads of the pillow and laid the two threads on the horizon. The fast begins with the true dawn, the whiteness that spreads sideways along the horizon, not the light that rises up the sky like a column.',
    'De metgezel ʿAdī ibn Ḥātim legde een witte en een zwarte draad onder zijn kussen en bleef er ’s nachts naar kijken, maar kon ze niet uit elkaar houden. Toen hij het aan de Profeet ﷺ vertelde, legde die uit dat het vers de duisternis van de nacht en de witheid van de dag bedoelt. Dat heb jij gedaan: je liet de draden van het kussen liggen en legde de twee draden op de horizon. Het vasten begint met de echte dageraad: de witheid die zich langs de horizon uitspreidt, niet het licht dat als een zuil omhoog gaat.'),
   src:T3('المصادر: القرآن 2:187؛ صحيح البخاري 1916 و4509؛ صحيح مسلم 1094 (الفجر المستطير)','Sources: Qur’an 2:187; Sahih al-Bukhari 1916 and 4509; Sahih Muslim 1094 (the dawn that spreads along the horizon)','Bronnen: Koran 2:187; Sahih al-Bukhari 1916 en 4509; Sahih Muslim 1094 (de dageraad die zich langs de horizon uitspreidt)')}},
 {id:'maghrib',grid:[2,3],par:7,reveal:'المغرب',
  title:T3('من هنا يُقبل الليل','Night comes from here','Hier komt de nacht vandaan'),
  cards:[{id:'table',scene:'table',at:0},{id:'west',scene:'west0',at:1},{id:'east',scene:'east0',at:2},{id:'min',scene:'min',at:3}],
  goal:{scene:{table:'tableI',min:'minM'}},
  sol:[['move','table',1],['tap','east'],['tap','west'],['tap','west'],['move','min',4]],
  hint:T3('ضع المائدة بين المشرق والمغرب. لا يُفطر الصائم حتى يتحقّق أمران معًا: أن يُقبل الليل من المشرق، وأن تغرب الشمس كلّها في المغرب، لا نصفها. ثم ضع المئذنة تحت المائدة.',
   'Put the table between the east and the west. The fasting person breaks the fast only when two things happen together: night arrives from the east, and the whole sun has set in the west, not half of it. Then put the minaret below the table.',
   'Zet de tafel tussen het oosten en het westen. Wie vast, verbreekt het vasten pas als twee dingen tegelijk gebeuren: de nacht komt uit het oosten, en de hele zon is in het westen ondergegaan, niet de helft. Zet dan de minaret onder de tafel.'),
  learn:{h:T3('متى يُفطر الصائم','When the fasting person breaks the fast','Wanneer wie vast het vasten verbreekt'),
   ar:'إِذَا أَقْبَلَ اللَّيْلُ مِنْ هَا هُنَا، وَأَدْبَرَ النَّهَارُ مِنْ هَا هُنَا، وَغَرَبَتِ الشَّمْسُ، فَقَدْ أَفْطَرَ الصَّائِمُ',key:'إِذَا أَقْبَلَ اللَّيْلُ مِنْ هَا هُنَا',
   tr:T3('','“When night comes from this side and the day goes from this side, and the sun has set, then the fasting person may break the fast.”','“Wanneer de nacht van deze kant komt en de dag aan deze kant vertrekt, en de zon is ondergegaan, dan mag wie vast het vasten verbreken.”'),
   p:T3('قال النبي ﷺ هذا وهو يشير إلى المشرق ثم إلى المغرب. وقد فعلتَ الأمرين بيدك: جعلتَ الليل يُقبل من المشرق، وأتممتَ غروب الشمس في المغرب، ولم تكفِ واحدة منهما وحدها، ولم يكفِ نصف القرص. عندها حلّ وقت المغرب وأفطر الصائم.',
    'The Prophet ﷺ said this while pointing to the east and then to the west. You did both with your own hands: you let night arrive from the east and you let the sun set completely in the west. Neither was enough on its own, and half the disc was not enough. Only then did Maghrib come, and the fasting person broke the fast.',
    'De Profeet ﷺ zei dit terwijl hij naar het oosten en daarna naar het westen wees. Jij deed allebei met je eigen handen: je liet de nacht uit het oosten komen en de zon helemaal ondergaan in het westen. Geen van beide was op zich genoeg, en de halve schijf was niet genoeg. Pas toen kwam Maghrib, en verbrak wie vast het vasten.'),
   src:T3('المصدر: صحيح البخاري 1954، صحيح مسلم 1100، من حديث عمر بن الخطاب','Source: Sahih al-Bukhari 1954 and Sahih Muslim 1100, narrated by ʿUmar ibn al-Khaṭṭāb','Bron: Sahih al-Bukhari 1954 en Sahih Muslim 1100, overgeleverd door ʿUmar ibn al-Khaṭṭāb')}}
 ]});

/* =====================================================================
   ARABIC · levels 4 and 5
   ===================================================================== */
const A={};
const SUNL='ت ث د ذ ر ز س ش ص ض ط ظ ل ن',MOONL='ا ب ج ح خ ع غ ف ق ك م ه و ي';
const bodyArt=k=>k==='shams'?`<rect width="300" height="300" fill="url(#pzday)"/><circle cx="150" cy="130" r="110" fill="url(#pzglow)"/><circle cx="150" cy="130" r="46" fill="#ffe08a" stroke="#fff6d0" stroke-width="4"/>
 ${[...Array(12)].map((_,i)=>{const a=i*Math.PI/6;return `<line x1="${(150+60*Math.cos(a)).toFixed(1)}" y1="${(130+60*Math.sin(a)).toFixed(1)}" x2="${(150+78*Math.cos(a)).toFixed(1)}" y2="${(130+78*Math.sin(a)).toFixed(1)}" stroke="#ffe08a" stroke-width="5" stroke-linecap="round"/>`}).join('')}
 <rect x="40" y="214" width="220" height="64" rx="12" fill="#fff6dccc"/>${AR(150,262,44,'الشَّمْس',INK,'text-anchor="middle"')}`
 :`<rect width="300" height="300" fill="url(#pznight)"/>${stars(30,200,3)}<circle cx="150" cy="120" r="90" fill="url(#pzglowS)" opacity=".35"/><circle cx="150" cy="120" r="56" fill="#f2e6c0"/><circle cx="178" cy="104" r="50" fill="#101d48"/>
 <rect x="40" y="214" width="220" height="64" rx="12" fill="#e8ecf8dd"/>${AR(150,262,44,'القَمَر',INK,'text-anchor="middle"')}`;
const BP=k=>['l','r','t','b'].map(e=>({e,at:150,k}));
A.shamsP={label:T3('الشمس','The sun','De zon'),art:bodyArt('shams'),src:['shams'],ports:BP('shams')};
A.qamarP={label:T3('القمر','The moon','De maan'),art:bodyArt('qamar'),src:['qamar'],ports:BP('qamar')};
const WORDS=[{n:'nur',sun:1,w:'النور',ok:'النُّور',tr:'an-nūr',bad:'al-nūr',m:T3('النور','light','licht')},{n:'rahma',sun:1,w:'الرحمة',ok:'الرَّحْمَة',tr:'ar-raḥma',bad:'al-raḥma',m:T3('الرحمة','mercy','barmhartigheid')},
 {n:'qalam',sun:0,w:'القلم',ok:'القَلَم',tr:'al-qalam',bad:'aq-qalam',m:T3('القلم','the pen','de pen')},{n:'kitab',sun:0,w:'الكتاب',ok:'الكِتَاب',tr:'al-kitāb',bad:'ak-kitāb',m:T3('الكتاب','the book','het boek')}];
const WP=[...BP('shams'),...BP('qamar')].map(p=>({...p,hide:1}));
function wordArt(w,st){const bg=st==='ok'?(w.sun?'#fbe7b0':'#dfe6f6'):st==='x'?'#e9d2c8':'url(#pzpaper)';
 const lamCol=st==='ok'?(w.sun?'#b8a27a':'#1d3f86'):INK;
 let o=`<rect width="300" height="300" fill="${bg}"/><rect x="14" y="14" width="272" height="272" rx="10" fill="none" stroke="${st==='ok'?G:'#c9b48a'}" stroke-width="2"/>`;
 if(st==='ok'){o+=AR(150,168,84,w.ok,INK,'text-anchor="middle"')+`<text x="150" y="226" text-anchor="middle" font-family="'Nur Arabic','Reem Kufi',sans-serif" font-size="26" fill="#5a3a10">${w.tr}</text>`+
  `<text x="150" y="262" text-anchor="middle" font-family="'Nur Arabic','Reem Kufi',sans-serif" font-size="16" fill="#7a5a1c">${w.sun?'لا تُنطق اللام':'تُنطق اللام'}</text>`}
 else if(st==='x'){o+=AR(150,168,84,w.w,'#7a4a3a','text-anchor="middle"')+`<text x="150" y="226" text-anchor="middle" font-family="'Nur Arabic','Reem Kufi',sans-serif" font-size="26" fill="#9a3a2a" text-decoration="line-through">${w.bad}</text>`+
  `<path d="M110,216L190,236" stroke="#9a3a2a" stroke-width="3"/>`}
 else o+=AR(150,178,84,w.w,INK,'text-anchor="middle"')+`<text x="150" y="240" text-anchor="middle" font-family="'Nur Arabic','Reem Kufi',sans-serif" font-size="24" fill="#8a7a5a">? ? ?</text>`;
 return o+`<text x="150" y="58" text-anchor="middle" font-family="'Nur Arabic','Reem Kufi',sans-serif" font-size="17" fill="#7a5a1c">${w.m.en}</text>`}
for(const w of WORDS){const right=w.sun?'shams':'qamar',wrong=w.sun?'qamar':'shams';
 A['w_'+w.n]={label:T3(`كلمة «${w.w}»: كيف تُنطق؟`,`The word ${w.w}: how is it said?`,`Het woord ${w.w}: hoe spreek je het uit?`),art:wordArt(w),ports:WP,sink:1,power:[{k:wrong,to:'w_'+w.n+'_x'},{k:right,to:'w_'+w.n+'_ok'}]};
 A['w_'+w.n+'_ok']={label:T3(`«${w.ok}» تُنطق ${w.tr}`,`${w.ok} is said ${w.tr}`,`${w.ok} spreek je uit als ${w.tr}`),art:wordArt(w,'ok'),ports:WP,sink:1};
 A['w_'+w.n+'_x']={label:T3(`ليست «${w.bad}»`,`Not ${w.bad}`,`Niet ${w.bad}`),art:wordArt(w,'x'),ports:WP,sink:1}}

/* one root, a family of words */
const ROOT='ك ت ب';
A.rootScroll={label:T3('لفافة عليها الجذر: ك ت ب','A scroll with the root k-t-b','Een rol met de wortel k-t-b'),peels:[{x:60,y:96,w:180,h:110,make:'root',keep:true}],
 art:`<rect width="300" height="300" fill="#3b2418"/><rect x="30" y="70" width="240" height="160" fill="url(#pzpaper)"/><rect x="22" y="62" width="256" height="18" rx="9" fill="#8a6a2a"/><rect x="22" y="220" width="256" height="18" rx="9" fill="#8a6a2a"/>
 <rect x="60" y="96" width="180" height="110" rx="10" fill="#f6ecd2" stroke="${G}" stroke-width="3"/>${AR(150,176,66,ROOT,INK,'text-anchor="middle"')}<text x="150" y="268" text-anchor="middle" font-family="'Nur Arabic','Reem Kufi',sans-serif" font-size="18" fill="#e7d5ad">k · t · b</text>`};
A.root={label:T3('الجذر ك ت ب: فكرة الكتابة','The root k-t-b: the idea of writing','De wortel k-t-b: het idee van schrijven'),
 art:`<rect width="300" height="300" fill="#f6ecd2"/><rect x="20" y="70" width="260" height="160" rx="14" fill="#fff6dc" stroke="${G}" stroke-width="4"/>${AR(150,182,90,ROOT,INK,'text-anchor="middle"')}`};
const PAT={fa3il:{w:'فاعِل',m:T3('مَن يفعل','the one who does it','wie het doet'),to:'katib'},maf3al:{w:'مَفْعَل',m:T3('المكان الذي يُفعل فيه','the place where it is done','de plek waar het gebeurt'),to:'maktab'},fi3al:{w:'فِعَال',m:T3('ما يُفعل به','the thing made by it','het ding dat ermee gemaakt wordt'),to:'kitab'}};
const patArt=p=>`<rect width="300" height="300" fill="url(#pzpaper)"/><rect x="16" y="16" width="268" height="268" rx="10" fill="none" stroke="#c9b48a" stroke-width="2" stroke-dasharray="6 6"/>
 ${AR(150,160,82,p.w,'#b8a27a','text-anchor="middle"')}<text x="150" y="230" text-anchor="middle" font-family="'Nur Arabic','Reem Kufi',sans-serif" font-size="20" fill="#7a5a1c">${p.m.ar}</text><text x="150" y="258" text-anchor="middle" font-family="'Nur Arabic','Reem Kufi',sans-serif" font-size="16" fill="#8a7a5a">${p.m.en}</text>`;
for(const [k,p] of Object.entries(PAT))A['pat_'+k]={label:T3(`وزن «${p.w}»: ${p.m.ar}`,`The pattern ${p.w}: ${p.m.en}`,`Het patroon ${p.w}: ${p.m.nl}`),art:patArt(p),accept:{root:p.to}};
const lbl=(w,tr)=>`<rect x="30" y="226" width="240" height="56" rx="10" fill="#fff6dcee" stroke="${G}" stroke-width="2"/>${AR(150,266,38,w,INK,'text-anchor="middle"')}<text x="262" y="246" text-anchor="end" font-family="'Nur Arabic','Reem Kufi',sans-serif" font-size="13" fill="#7a5a1c">${tr}</text>`;
const katibArt=ink=>`<rect width="300" height="300" fill="url(#pzwall)"/><path d="${arch(70,40,160,230)}" fill="#e3d1a8"/>
 <circle cx="196" cy="88" r="22" fill="#c98f62"/><path d="M172,80C172,58 220,58 220,80C214,70 178,70 172,80Z" fill="#f4f1ea"/><path d="M160,216C160,140 232,130 236,216Z" fill="#1d3f86"/>
 <path d="M178,150L120,${ink?188:180}" stroke="#c98f62" stroke-width="12" stroke-linecap="round"/><line x1="122" y1="186" x2="86" y2="206" stroke="#c9a467" stroke-width="5" stroke-linecap="round"/>
 ${ink?`<path d="M86,206C60,214 30,210 0,210" stroke="${INK}" stroke-width="3" fill="none" stroke-dasharray="2 5"/>`:''}${lbl('كاتِب','kātib · writer')}`;
A.katib={label:T3('كاتِب: مَن يكتب','kātib: the one who writes','kātib: wie schrijft'),art:katibArt(0),ports:[{e:'b',at:150,k:'ink',hide:1}],power:[{k:'ink',e:'b',to:'katibI'}]};
A.katibI={label:T3('الكاتب غمس قلمه','The writer has dipped his pen','De schrijver heeft zijn pen gedoopt'),art:katibArt(1),ports:[{e:'b',at:150,k:'ink',hide:1},{e:'l',at:210,k:'ink'}],src:['ink']};
const maktabArt=on=>`<rect width="300" height="300" fill="url(#pzwall)"/><rect x="30" y="150" width="240" height="18" fill="#8a5a30"/><rect x="40" y="168" width="14" height="60" fill="#6b4226"/><rect x="246" y="168" width="14" height="60" fill="#6b4226"/>
 <path d="M90,150L120,118H200L220,150Z" fill="${on?'#fff6dc':'#e8d8b2'}" stroke="#b8a27a"/>${on?`<path d="M130,132H196M128,140H200" stroke="${INK}" stroke-width="2"/>`:''}
 <path d="M0,210H300" stroke="${INK}" stroke-width="${on?3:0}" stroke-dasharray="2 5" fill="none"/>${lbl('مَكتَب','maktab · desk, office')}`;
A.maktab={label:T3('مَكتَب: مكان الكتابة','maktab: the place for writing','maktab: de plek om te schrijven'),art:maktabArt(0),ports:[{e:'r',at:210,k:'ink'},{e:'l',at:210,k:'ink'}],power:[{k:'ink',e:'r',to:'maktabI'}]};
A.maktabI={label:T3('على المكتب تُكتب الصفحات','On the desk the pages are written','Op het bureau worden de bladzijden geschreven'),art:maktabArt(1),ports:[{e:'r',at:210,k:'ink'},{e:'l',at:210,k:'ink'}]};
const kitabArt=on=>`<rect width="300" height="300" fill="#3b2418"/>${on?`<circle cx="150" cy="120" r="130" fill="url(#pzglow)" opacity=".55"/>`:''}
 <path d="M150,50C120,40 70,38 30,46V206C70,198 120,200 150,212Z" fill="#efe2c2"/><path d="M150,50C180,40 230,38 270,46V206C230,198 180,200 150,212Z" fill="#e6d6b0"/><path d="M150,50V212" stroke="#b9a47a" stroke-width="2"/>
 ${on?[0,1,2,3,4].map(i=>`<path d="M${170},${78+i*24}H${250}M${50},${78+i*24}H${130}" stroke="${INK}" stroke-width="2.5" opacity=".7"/>`).join(''):''}${lbl('كِتاب','kitāb · book')}`;
A.kitab={label:T3('كِتاب: ما يُكتب','kitāb: what is written','kitāb: wat geschreven wordt'),art:kitabArt(0),ports:[{e:'r',at:210,k:'ink'}],power:[{k:'ink',e:'r',to:'kitabI'}]};
A.kitabI={label:T3('الكتاب امتلأ بالكتابة','The book is filled with writing','Het boek is vol geschreven'),art:kitabArt(1),ports:[{e:'r',at:210,k:'ink'}]};
A.inkwell={label:T3('دَواة الحبر','The inkwell','De inktpot'),src:['ink'],ports:[{e:'t',at:150,k:'ink'}],
 art:`<rect width="300" height="300" fill="url(#pzwood)"/><ellipse cx="150" cy="200" rx="70" ry="20" fill="#2a160c"/><path d="M96,200V140C96,120 204,120 204,140V200Z" fill="#1d3f86"/><ellipse cx="150" cy="134" rx="40" ry="12" fill="${INK}"/><path d="M150,134V0" stroke="${INK}" stroke-width="5" opacity=".0"/>${[110,190].map(x=>`<polygon points="${star8(x,170,10)}" fill="${G}"/>`).join('')}`};
NurPZ.scenes(A);

NurPZ.add({id:'arabic-sounds',subject:'arabic',start:3,
 title:T3('أسرار الكلمات','The secrets of words','De geheimen van woorden'),
 levels:[
 {id:'shams',grid:[2,3],par:4,reveal:'ال',
  title:T3('الحروف الشمسية والقمرية','Sun letters and moon letters','Zonneletters en maanletters'),
  cards:[{id:'kitab',scene:'w_kitab',at:0},{id:'nur',scene:'w_nur',at:1},{id:'qamar',scene:'qamarP',at:2},{id:'shams',scene:'shamsP',at:3},{id:'rahma',scene:'w_rahma',at:4},{id:'qalam',scene:'w_qalam',at:5}],
  goal:{scene:{nur:'w_nur_ok',rahma:'w_rahma_ok',qalam:'w_qalam_ok',kitab:'w_kitab_ok'}},
  sol:[['move','nur',2],['move','nur',5],['move','shams',4]],
  hint:T3('كل كلمة تُقرأ صحيحة إذا جاورت الشمس أو القمر المناسب لها. انطق الكلمة: إن اختفت اللام وتشدّد الحرف بعدها كما في «الشَّمس» فهي للشمس، وإن ظهرت اللام كما في «القَمَر» فهي للقمر. لا تضع كلمة بجانب الجرم الخطأ.',
   'Each word reads correctly when it sits next to the right body: the sun or the moon. Say the word. If the lām disappears and the next letter doubles, as in ash-shams, it belongs to the sun. If the lām is heard, as in al-qamar, it belongs to the moon. Keep every word away from the wrong one.',
   'Elk woord klinkt goed als het naast het juiste hemellichaam ligt: de zon of de maan. Zeg het woord. Verdwijnt de lām en wordt de volgende letter dubbel, zoals in ash-shams, dan hoort het bij de zon. Hoor je de lām, zoals in al-qamar, dan hoort het bij de maan. Leg geen woord naast het verkeerde.'),
  learn:{h:T3('اللام الشمسية واللام القمرية','The sun lām and the moon lām','De zonne-lām en de maan-lām'),ar:'الشَّمْس · القَمَر',key:'النُّور · القَلَم',
   p:T3(`حين تدخل «ال» على كلمة أوّلها حرف شمسي، لا تُنطق اللام ويُشدَّد الحرف الذي بعدها: النُّور، الرَّحمة. وحين يكون أوّلها حرف قمري، تُنطق اللام ساكنة: القَلَم، الكِتاب. وسُمّيت الحروف باسم كلمتَي «الشمس» و«القمر» لأنّهما مثالان عليها، وهذا ما رتّبتَه على اللوح. الحروف الشمسية: ${SUNL}. والحروف القمرية: ${MOONL}.`,
    `When “al-” comes before a word that starts with a sun letter, the lām is silent and the next letter is doubled: an-nūr, ar-raḥma. Before a moon letter, the lām is heard: al-qalam, al-kitāb. The two groups are named after the words ash-shams (the sun) and al-qamar (the moon), because each is an example of its group, and that is how you sorted the board. Sun letters: ${SUNL}. Moon letters: ${MOONL}.`,
    `Als “al-” voor een woord staat dat met een zonneletter begint, hoor je de lām niet en wordt de volgende letter dubbel: an-nūr, ar-raḥma. Voor een maanletter hoor je de lām wel: al-qalam, al-kitāb. De twee groepen zijn genoemd naar ash-shams (de zon) en al-qamar (de maan), omdat elk een voorbeeld van zijn groep is, en zo heb jij het bord geordend. Zonneletters: ${SUNL}. Maanletters: ${MOONL}.`),
   src:T3('المصدر: قواعد التجويد والإملاء (اللام الشمسية والقمرية)','Source: standard Arabic grammar and tajwīd (the sun and moon lām)','Bron: standaard Arabische grammatica en tadjwied (de zonne- en maan-lām)')}},
 {id:'ktb',grid:[2,3],par:7,reveal:'كتب',
  title:T3('جذر واحد وأسرة كاملة','One root, a whole family','Eén wortel, een hele familie'),
  cards:[{id:'scroll',scene:'rootScroll',at:0},{id:'fa',scene:'pat_fa3il',at:1},{id:'ma',scene:'pat_maf3al',at:2},{id:'ink',scene:'inkwell',at:3},{id:'fi',scene:'pat_fi3al',at:4}],
  goal:{scene:{fa:'katibI',ma:'maktabI',fi:'kitabI'}},
  sol:[['peel','scroll','root','fa'],['peel','scroll','root','ma'],['peel','scroll','root','fi'],['move','fa',2],['move','fi',0],['move','ink',5]],
  hint:T3('اسحب الجذر ك ت ب من اللفافة إلى كل وزن، فيصير كلمة. ثم رتّب الكلمات من اليمين إلى اليسار كما تُقرأ: الكاتب، ثم المكتب، ثم الكتاب، وضع الدواة تحت الكاتب ليغمس قلمه.',
   'Drag the root k-t-b from the scroll onto each pattern, and it becomes a word. Then put the words in a row from right to left, the way Arabic is read: the writer, then the desk, then the book. Put the inkwell under the writer so he can dip his pen.',
   'Sleep de wortel k-t-b van de rol op elk patroon, dan wordt het een woord. Leg de woorden dan van rechts naar links, zoals Arabisch gelezen wordt: de schrijver, dan het bureau, dan het boek. Zet de inktpot onder de schrijver zodat hij zijn pen kan dopen.'),
  learn:{h:T3('الجذر والوزن','The root and the pattern','Wortel en patroon'),ar:'كَتَبَ ← كاتِب · مَكتَب · كِتاب',key:'كاتِب · مَكتَب · كِتاب',
   p:T3('معظم كلمات العربية تُبنى من جذر من ثلاثة حروف يحمل الفكرة، ووزن يحمل نوع الكلمة. الجذر ك ت ب فكرته الكتابة: على وزن «فاعِل» صار «كاتِب»، أي من يكتب، وعلى وزن «مَفْعَل» صار «مَكتَب»، أي مكان الكتابة، وعلى وزن «فِعَال» صار «كِتاب». وحين تعرف الجذر، تعرف معنى كلمات كثيرة لم ترها من قبل.',
    'Most Arabic words are built from a root of three letters, which carries the idea, and a pattern, which says what kind of word it is. The root k-t-b means writing. In the pattern fāʿil it became kātib, the one who writes. In mafʿal it became maktab, the place of writing. In fiʿāl it became kitāb, a book. Once you know a root, you can understand many words you have never seen.',
    'De meeste Arabische woorden worden gebouwd uit een wortel van drie letters, die het idee draagt, en een patroon, dat zegt wat voor woord het is. De wortel k-t-b betekent schrijven. In het patroon fāʿil werd het kātib, wie schrijft. In mafʿal werd het maktab, de plek van het schrijven. In fiʿāl werd het kitāb, een boek. Ken je een wortel, dan begrijp je veel woorden die je nog nooit zag.'),
   src:T3('المصدر: قواعد الصرف العربي (الجذر والوزن)','Source: Arabic morphology (root and pattern)','Bron: Arabische morfologie (wortel en patroon)')}}
 ]});
})();
