/* Nūr story mode · "Yusuf: the best of stories" (pz-yusuf.js)
   Ten chapters that follow Sūrat Yūsuf (Qur'an 12) from the dream to its fulfilment.
   Every chapter is a panel puzzle for pz-engine.js, and the result card quotes the verse the player just acted out.
   Verse text: the Uthmani text of the King Fahd Complex mushaf (as published on quranenc.com), checked against quran.com.
   English verse translations follow Saheeh International; explanations name Tafsir Ibn Kathir where they use it.
   As in common Islamic practice, no prophet is drawn: Yusuf and Yaʿqub (peace be upon them) never appear as figures.
   The story is told through their world instead: the stars, the well, the shirt, the grain, the cup and the light. */
(function(){
'use strict';
if(!window.NurPZ||!NurPZ.kit)return;
const {G,TE,TL,INK,star8,arch,T3,AR}=NurPZ.kit;
const S={},f1=n=>n.toFixed(1);
NurPZ.kinds({star:'#fff1c4',moon:'#dfe8ff',road:'#e9c98a',light:'#ffe08a',year:'#cfe8a0',water:'#7cc8e8',grain:'#f2c14e',call:'#7fe0c9',scent:'#ffd0e0'});

/* ---------- drawing kit for this story ---------- */
const grad=(id,a,b)=>`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`;
const bg=(id,a,b)=>grad(id,a,b)+`<rect width="300" height="300" fill="url(#${id})"/>`;
const field=(n,h=200,seed=1,op=1)=>{let o='';for(let i=0;i<n;i++){const x=(i*137.5*seed+31)%300,y=(i*71.3+17)%h;o+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${(i%3)*.45+.5}" fill="#f6e7b8" opacity="${f1((.2+(i%5)*.12)*op)}"/>`}return o};
const star=(x,y,r,c='#fff1c4',glow=1)=>`${glow?`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r*2.6)}" fill="url(#pzglowS)" opacity=".8"/>`:''}<polygon points="${star8(x,y,r,.45)}" fill="${c}"/>`;
const sun=(x,y,r=22)=>`<circle cx="${x}" cy="${y}" r="${r*3}" fill="url(#pzglow)"/><circle cx="${x}" cy="${y}" r="${r}" fill="#ffe08a" stroke="#fff6d0" stroke-width="3"/>`;
const moon=(x,y,r=20,rot=-25)=>`<circle cx="${x}" cy="${y}" r="${r*2.6}" fill="url(#pzglowS)" opacity=".55"/><path transform="rotate(${rot} ${x} ${y})" d="M${x},${y-r}A${r},${r} 0 1 0 ${x},${y+r}A${r*.78},${r} 0 1 1 ${x},${y-r}Z" fill="#eef2ff"/>`;
const beam=(x1,y1,x2,y2,c='#fff1c4',w=10)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-opacity=".25" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="2.5" stroke-opacity=".85" stroke-linecap="round"/>`;
const dunes=(a='#d9b77a',b='#c39a5a',c='#a87e44')=>`<path d="M0,214C60,190 120,196 170,210C220,224 260,206 300,200V300H0Z" fill="${a}"/><path d="M0,246C70,232 140,250 200,242C240,236 270,240 300,236V300H0Z" fill="${b}"/><path d="M0,276C90,266 200,284 300,270V300H0Z" fill="${c}"/>`;
const nightDunes=()=>dunes('#3c3a5a','#2e2c48','#22203a');
const camel=(x,y,s=1,c='#3a2414',load='')=>`<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" stroke="${c}"><path d="M-18,6v28M-9,8v26M11,8v26M20,6v28" stroke-width="4.5" stroke-linecap="round" fill="none"/><ellipse cx="0" cy="0" rx="27" ry="13"/><ellipse cx="-3" cy="-12" rx="14" ry="11"/><path d="M22,-3C30,-10 32,-20 34,-27" stroke-width="8" stroke-linecap="round" fill="none"/><ellipse cx="40" cy="-29" rx="9" ry="5.5"/><path d="M-26,-2C-32,4 -33,12 -30,18" stroke-width="2.5" fill="none"/>${load}</g>`;
const bags=c=>`<rect x="-16" y="-6" width="12" height="18" rx="3" fill="${c}" stroke="#2a1a0e" stroke-width="1.5"/><rect x="4" y="-6" width="12" height="18" rx="3" fill="${c}" stroke="#2a1a0e" stroke-width="1.5"/>`;
const palm=(x,y,s=1,c='#2f5a32')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0,0C-3,-30 2,-60 6,-86" stroke="#6a4a2a" stroke-width="7" fill="none"/>${[[-40,8],[-26,-14],[0,-24],[26,-14],[40,8]].map(([dx,dy])=>`<path d="M6,-86Q${6+dx/2},${-96+dy/2} ${6+dx},${-80+dy}" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
const stoneHouse=(win,lit)=>`<rect x="66" y="150" width="168" height="104" fill="#b39672"/><rect x="66" y="150" width="168" height="104" fill="url(#z2)" opacity=".12"/><rect x="58" y="140" width="184" height="13" rx="2" fill="#8e7250"/>
 ${[[92,172],[182,172]].map(([x,y])=>`<rect x="${x}" y="${y}" width="28" height="32" rx="5" fill="${win}" stroke="#6a5236" stroke-width="3"/>${lit?`<circle cx="${x+14}" cy="${y+16}" r="34" fill="url(#pzglowS)" opacity=".8"/>`:''}`).join('')}<path d="${arch(136,208,28,254)}" fill="#3a2414"/>`;
const shirtD=(stain=1,torn=0)=>`<path d="M-40,-50L-18,-58Q0,-48 18,-58L40,-50L62,-22L44,-10L36,-24V58H-36V-24L-44,-10L-62,-22Z" fill="#efe6d2" stroke="#9a8a6a" stroke-width="2"/><path d="M-18,-58Q0,-40 18,-58" fill="none" stroke="#9a8a6a" stroke-width="2"/><path d="M-36,40H36" stroke="#d8ccb0" stroke-width="2"/>
 ${stain?`<path d="M-22,2q10,-9 23,0q13,8 7,19q-12,11 -27,2q-11,-8 -3,-21z" fill="#8a1c1c" opacity=".78"/><circle cx="17" cy="36" r="5" fill="#8a1c1c" opacity=".7"/><circle cx="-24" cy="30" r="3" fill="#8a1c1c" opacity=".6"/>`:''}${torn?`<path d="M10,-30l8,14 -6,8 8,12" stroke="#5a4a2a" stroke-width="2" fill="none"/>`:''}`;
const shirt=(x,y,s=1,stain=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${shirtD(stain)}</g>`;
const lampG=(x,y,s,lit)=>`<g transform="translate(${x} ${y}) scale(${s})">${lit?`<circle cx="34" cy="-30" r="70" fill="url(#pzglow)"/>`:''}<path d="M-40,0C-40,-16 40,-16 40,0C40,14 -40,14 -40,0Z" fill="#a0603a"/><path d="M36,-6C52,-10 60,-16 64,-24" stroke="#a0603a" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M-44,0C-54,0 -58,-10 -50,-14" stroke="#a0603a" stroke-width="6" fill="none" stroke-linecap="round"/>
 ${lit?`<path d="M64,-28C56,-48 66,-62 68,-72C74,-62 82,-48 72,-28Z" fill="#ffe08a"/>`:`<path d="M66,-28V-34" stroke="#2a1d14" stroke-width="3"/>`}</g>`;
const coin=(x,y,r=9)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#d9b44a" stroke="#8a6a1a" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r*.55}" fill="none" stroke="#f6e3a0" stroke-width="1.2"/>`;
const cow=(x,y,s,fat,c)=>{const w=fat?30:24,h=fat?17:9;return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-${w-6},${h-2}v${fat?18:22}M-${w-14},${h}v${fat?16:20}M${w-14},${h}v${fat?16:20}M${w-6},${h-2}v${fat?18:22}" stroke="${c}" stroke-width="${fat?5:3.5}" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="${w}" ry="${h}" fill="${c}"/>${fat?'':`<path d="M-14,-4v8M-6,-5v9M2,-5v9M10,-4v8" stroke="#00000055" stroke-width="1.5"/>`}<ellipse cx="${w+8}" cy="${-h+2}" rx="9" ry="7" fill="${c}"/><path d="M${w+4},${-h-3}l-4,-7M${w+12},${-h-3}l4,-7" stroke="#e8dcc0" stroke-width="2.5" stroke-linecap="round"/></g>`};
const ear=(x,y,s,green)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0,40C0,10 2,-10 4,-34" stroke="${green?'#4f8a3a':'#a88a4a'}" stroke-width="3" fill="none"/>${[...Array(6)].map((_,i)=>`<ellipse cx="${i%2?7:0}" cy="${-30+i*7}" rx="4" ry="7" transform="rotate(${i%2?25:-25} ${i%2?7:0} ${-30+i*7})" fill="${green?'#7cb84a':'#c9a85a'}"/>`).join('')}${green?'':'<path d="M-4,-36l-6,-10M8,-30l8,-8" stroke="#a88a4a" stroke-width="1.5"/>'}</g>`;
const silo=(x,y,full)=>`<path d="M${x-26},${y}V${y-70}C${x-26},${y-104} ${x+26},${y-104} ${x+26},${y-70}V${y}Z" fill="#d8c29a" stroke="#8a6a3a" stroke-width="3"/><rect x="${x-8}" y="${y-36}" width="16" height="20" rx="3" fill="${full?'#e8b84a':'#3a2414'}"/>${full?`<circle cx="${x}" cy="${y-26}" r="22" fill="url(#pzglowS)" opacity=".7"/>`:''}`;
const cup=(x,y,s,full,glow)=>`<g transform="translate(${x} ${y}) scale(${s})">${glow?`<circle cx="0" cy="-10" r="60" fill="url(#pzglow)"/>`:''}<path d="M-30,-40H30C30,-6 14,8 0,10C-14,8 -30,-6 -30,-40Z" fill="#e2ac46" stroke="#fff1c4" stroke-width="2.5"/>${full?`<ellipse cx="0" cy="-38" rx="27" ry="5" fill="#7a1e3a"/>`:''}<rect x="-4" y="10" width="8" height="18" fill="#c8922e"/><ellipse cx="0" cy="30" rx="20" ry="6" fill="#e2ac46" stroke="#fff1c4" stroke-width="2"/>${[-16,0,16].map(dx=>`<polygon points="${star8(dx,-20,5)}" fill="#fff6d0" opacity=".85"/>`).join('')}</g>`;
/* a road or flow drawn across a panel: from every port to the middle */
function trail(ps,on,kind){const c={road:'#e9c98a',scent:'#ffd0e0',grain:'#f2c14e',water:'#7cc8e8',year:'#cfe8a0',call:'#7fe0c9'}[kind]||'#e9c98a';
 const pt=p=>p.e==='l'?[0,p.at]:p.e==='r'?[300,p.at]:p.e==='t'?[p.at,0]:[p.at,300];
 return ps.map(p=>{const [x,y]=pt(p),d=`M${x},${y}Q${p.e==='l'||p.e==='r'?150:x},${p.e==='l'||p.e==='r'?y:150} 150,150`;
  return kind==='road'?`<path d="${d}" stroke="#a88050" stroke-width="30" fill="none" stroke-linecap="round" opacity=".55"/><path d="${d}" stroke="#ead2a0" stroke-width="20" fill="none" stroke-linecap="round"/>${on?`<path d="${d}" stroke="#fff6dc" stroke-width="3" stroke-dasharray="2 12" fill="none" stroke-linecap="round"/>`:''}`
  :`<path d="${d}" stroke="${c}" stroke-width="${on?7:4}" fill="none" stroke-linecap="round" opacity="${on?.95:.35}" ${on?'':'stroke-dasharray="3 9"'}/>${on?`<path d="${d}" stroke="${c}" stroke-width="18" fill="none" stroke-linecap="round" opacity=".18"/>`:''}`}).join('')}
const tag=(txt,y=34,fill='#ffe3a0')=>`<rect x="40" y="${y-26}" width="220" height="36" rx="18" fill="#0b1430b0"/>`+AR(150,y,22,txt,fill,'text-anchor="middle"');

/* =====================================================================
   1 · The dream (12:4–5)
   ===================================================================== */
const nightBg=id=>bg(id,'#050a20','#1b2a5e')+field(46,230,1);
S.y_starsS={label:T3('سماء الليل: نجوم متفرّقة، أحد عشر منها أسطع من غيرها','The night sky: scattered stars, eleven brighter than the rest','De nachthemel: verspreide sterren, elf feller dan de rest'),
 tap:[{x:150,y:130,r:110,set:'y_stars'}],
 art:nightBg('ys1')+[[40,60],[230,40],[90,190],[260,150],[150,90],[30,240],[200,230],[120,40],[270,260],[70,120],[180,170]].map(([x,y])=>star(x,y,6,'#f6e7b8',0)).join('')+nightDunes()};
const arc11=[...Array(11)].map((_,i)=>{const a=Math.PI*(.12+.76*i/10);return [150-Math.cos(a)*112,150-Math.sin(a)*98]});
S.y_stars={label:T3('أحد عشر كوكبًا اجتمعت في قوس واحد','Eleven stars gathered in one arc','Elf sterren verzameld in één boog'),src:['star'],ports:[{e:'b',at:150,k:'star'}],
 art:nightBg('ys2')+beam(150,150,150,300,'#fff1c4',14)+arc11.map(([x,y])=>star(x,y,8)).join('')+`<circle cx="150" cy="170" r="40" fill="url(#pzglowS)" opacity=".6"/>`};
S.y_sun={label:T3('الشمس عند الأفق','The sun on the horizon','De zon aan de horizon'),src:['sun'],ports:[{e:'r',at:150,k:'sun'}],
 art:bg('ysun','#2b2a5e','#f4a25e')+beam(90,150,300,150,'#fff1c4',14)+sun(90,150,26)+dunes('#b07a52','#8a5a3a','#6a4028')};
S.y_moonC={label:T3('قمر تحجبه سحابة','A moon hidden behind a cloud','Een maan achter een wolk'),tap:[{x:150,y:130,r:90,set:'y_moon'}],
 art:nightBg('ymc')+moon(150,130,30)+`<g fill="#3a4470">${[[110,140,40],[160,124,48],[205,146,36],[80,156,28]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}<rect x="60" y="140" width="180" height="40" rx="20"/></g><path d="M70,176H232" stroke="#5a6494" stroke-width="3"/>`+nightDunes()};
S.y_moon={label:T3('القمر ظاهرًا في السماء','The moon, clear in the sky','De maan, helder aan de hemel'),src:['moon'],ports:[{e:'l',at:150,k:'moon'}],
 art:nightBg('ym')+beam(0,150,170,140,'#dfe8ff',12)+moon(190,130,30)+nightDunes()};
S.y_lamp={label:T3('سراج زيت في خيمة','An oil lamp in a tent','Een olielamp in een tent'),src:['lamp'],ports:[{e:'t',at:150,k:'lamp'}],
 art:`<rect width="300" height="300" fill="#3a2418"/><path d="M0,60L150,10L300,60V300H0Z" fill="#5a3a24"/><path d="M150,10V300" stroke="#3a2418" stroke-width="4"/>${[40,90,210,260].map(x=>`<path d="M${x},${x<150?60-(150-x)*.33+40:60-(x-150)*.33+40}V300" stroke="#4a2e1c" stroke-width="2"/>`).join('')}<rect y="230" width="300" height="70" fill="#6a2a22"/><rect y="230" width="300" height="70" fill="url(#z2)" opacity=".18"/>${lampG(140,222,1,1)}`};
const houseArt=(got,dream)=>{const g=new Set(got||[]);return bg(dream?'yhd':'yh','#060c24','#16285e')+field(30,120,2)+
 (g.has('star')||dream?arc11.map(([x,y])=>star(x,(y-60)*.55+10,4,'#fff1c4',0)).join(''):'')+
 (g.has('sun')||dream?`<circle cx="40" cy="96" r="14" fill="#ffe08a"/><circle cx="40" cy="96" r="44" fill="url(#pzglowS)" opacity=".7"/>`:'')+
 (g.has('moon')||dream?`<path d="M262,82A15,15 0 1 0 262,112A12,15 0 1 1 262,82Z" fill="#eef2ff"/>`:'')+
 nightDunes()+stoneHouse(dream?'#ffe08a':g.size?'#c8a050':'#1a1430',dream)+
 (dream?`<circle cx="150" cy="186" r="120" fill="url(#pzglow)" opacity=".35"/>`:'')};
S.y_house={label:T3('بيت في أرض كنعان، ونافذة صبيّ نائم','A house in the land of Canaan, the window of a sleeping boy','Een huis in het land Kanaän, het raam van een slapende jongen'),
 ports:[{e:'l',at:150,k:'sun'},{e:'r',at:150,k:'moon'},{e:'t',at:150,k:'star'}],sink:1,
 art:(c,x)=>houseArt(x.got),power:[{all:[{k:'sun',e:'l'},{k:'moon',e:'r'},{k:'star',e:'t'}],to:'y_dream'}]};
S.y_dream={label:T3('الرؤيا: الشمس والقمر وأحد عشر كوكبًا','The dream: the sun, the moon and eleven stars','De droom: de zon, de maan en elf sterren'),ports:S.y_house.ports,sink:1,art:houseArt(null,1)};

/* =====================================================================
   2 · The well (12:15, 12:19)
   ===================================================================== */
const dayDesert=id=>bg(id,'#4a86c0','#f2dcae')+`<circle cx="250" cy="50" r="18" fill="#fff6d0"/><circle cx="250" cy="50" r="50" fill="url(#pzglowS)" opacity=".5"/>`+dunes();
S.y_car={label:T3('قافلة قادمة في الصحراء','A caravan coming through the desert','Een karavaan die door de woestijn komt'),src:['road'],ports:[{e:'r',at:210,k:'road'}],
 art:dayDesert('yc1')+trail([{e:'r',at:210}],1,'road')+camel(70,196,1.1,'#4a2c18',bags('#a8452a'))+camel(150,206,.9,'#5a3a20',bags('#1d3f86'))};
const roadPiece=(ps,lab,id,deco='')=>({label:lab,ports:ps.map(p=>({...p,k:'road'})),art:(c,x)=>dayDesert(id)+trail(ps,x.on,'road')+deco});
S.y_rdH=roadPiece([{e:'l',at:210},{e:'r',at:210}],T3('طريق مستقيم بين الكثبان','A straight road between the dunes','Een rechte weg tussen de duinen'),'yr1',palm(240,150,.6));
S.y_rdLB=roadPiece([{e:'l',at:210},{e:'b',at:150}],T3('طريق ينعطف نحو الأسفل','A road that turns downward','Een weg die naar beneden afbuigt'),'yr2',palm(60,150,.6));
S.y_rdHill={label:T3('درب بين التلال، أعلى من طريق القوافل','A path in the hills, higher than the caravan road','Een pad in de heuvels, hoger dan de karavaanweg'),ports:[{e:'l',at:100,k:'road'},{e:'r',at:100,k:'road'}],
 art:(c,x)=>bg('yhl','#4a86c0','#f2dcae')+`<path d="M0,170L60,80L130,150L200,70L300,160V300H0Z" fill="#a8845a"/><path d="M0,220L80,160L170,210L260,150L300,180V300H0Z" fill="#8a6a44"/>`+trail([{e:'l',at:100},{e:'r',at:100}],x.on,'road')};
const wellD=(x,y,s,rope)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="56" ry="16" fill="#1a120a"/><path d="M-56,0V48C-56,60 56,60 56,48V0" fill="#9a8466"/>${[0,1,2].map(r=>[...Array(6)].map((_,i)=>`<rect x="${-54+i*18+(r%2)*9}" y="${6+r*14}" width="16" height="12" rx="2" fill="#b39a7a" stroke="#7a6446" stroke-width="1"/>`).join('')).join('')}<ellipse cx="0" cy="0" rx="56" ry="16" fill="none" stroke="#c8b08a" stroke-width="5"/><path d="M-46,-4V-70M46,-4V-70M-52,-70H52" stroke="#6a4a2a" stroke-width="6" stroke-linecap="round"/><circle cx="0" cy="-70" r="7" fill="#4a2e1a"/>${rope?`<path d="M0,-70V-14" stroke="#c9a46a" stroke-width="2.5"/><path d="M-9,-16h18l-3,14h-12z" fill="#6a4a2a"/>`:''}</g>`;
S.y_well={label:T3('بئر وحيدة في الصحراء','A lonely well in the desert','Een eenzame put in de woestijn'),ports:[{e:'t',at:150,k:'road'}],sink:1,power:[{k:'road',to:'y_wellC'}],
 art:dayDesert('yw1')+wellD(150,200,1,0)};
S.y_wellC={label:T3('وصلت القافلة إلى البئر، وأرسلوا من يستقي لهم الماء','The caravan reached the well and sent their water-drawer','De karavaan bereikte de put en stuurde hun waterhaler'),ports:[{e:'t',at:150,k:'road'}],sink:1,zoom:[{x:150,y:190,r:60,to:'y_wellIn'}],
 art:dayDesert('yw2')+trail([{e:'t',at:150}],1,'road')+wellD(150,206,1,1)+camel(250,170,.7,'#4a2c18',bags('#a8452a'))};
const shaft=(low)=>`<rect width="300" height="300" fill="#0a0604"/>${[...Array(9)].map((_,r)=>`<ellipse cx="150" cy="${20+r*30}" rx="${140-r*9}" ry="${30-r*1.5}" fill="none" stroke="#3a2a1a" stroke-width="${10-r*.7}"/>`).join('')}
 <ellipse cx="150" cy="270" rx="56" ry="12" fill="${low?'#ffe9a8':'#1a2a3a'}"/>${low?`<circle cx="150" cy="262" r="90" fill="url(#pzglow)"/>`:''}
 <path d="M150,0V${low?246:70}" stroke="#c9a46a" stroke-width="3"/><path d="M138,${low?244:68}h24l-4,20h-16z" fill="#6a4a2a" stroke="#3a2414" stroke-width="2"/>`;
S.y_wellIn={label:T3('داخل البئر: الحبل والدلو في الأعلى، وشيء يلمع في القاع','Inside the well: the rope and bucket at the top, and something shining at the bottom','In de put: touw en emmer bovenaan, en iets dat glanst op de bodem'),up:'y_well',tap:[{x:150,y:80,r:50,set:'y_wellLow'}],art:shaft(0)+`<circle cx="150" cy="270" r="5" fill="#ffe9a8"/><circle cx="150" cy="270" r="22" fill="url(#pzglowS)"/>`};
S.y_wellLow={label:T3('أدلى الدلو، فوجد في القاع نورًا: يا بشرى!','He let down the bucket and found a light at the bottom: good news!','Hij liet de emmer zakken en vond een licht op de bodem: goed nieuws!'),art:shaft(1)};

/* =====================================================================
   3 · The shirt with false blood (12:16–18)
   ===================================================================== */
S.y_tent={label:T3('خيمة يعقوب في الليل','Yaʿqub’s tent at night','De tent van Yaʿqub in de nacht'),zoom:[{x:150,y:210,r:50,to:'y_tentIn'}],
 art:nightBg('yt1')+nightDunes()+`<path d="M40,250L150,120L260,250Z" fill="#6a4a30"/><path d="M150,120L120,250H180Z" fill="#3a2414"/><path d="M150,120L132,250" stroke="#8a6a44" stroke-width="2"/><path d="M128,250L150,180L172,250Z" fill="#e8b84a" opacity=".55"/><circle cx="150" cy="226" r="40" fill="url(#pzglowS)" opacity=".5"/>`};
const tentIn=sh=>`<rect width="300" height="300" fill="#2a1a10"/><path d="M0,40L150,0L300,40V230H0Z" fill="#4a3020"/><rect y="226" width="300" height="74" fill="#5a2a22"/><rect y="226" width="300" height="74" fill="url(#z2)" opacity=".15"/>
 <rect x="80" y="196" width="140" height="36" rx="4" fill="#6a4428" stroke="#3a2414" stroke-width="3"/>${sh?shirt(150,150,.85):''}`;
S.y_tentIn={label:T3('في الخيمة قميص جاء به الإخوة، عليه دم','In the tent, a shirt the brothers brought, with blood on it','In de tent een hemd dat de broers brachten, met bloed erop'),up:'y_tent',
 peels:[{x:90,y:90,w:120,h:120,make:'y_shirtR',left:'y_tentIn2'}],art:tentIn(1)};
S.y_tentIn2={label:T3('الخيمة من الداخل','Inside the tent','De tent van binnen'),up:'y_tent',art:tentIn(0)};
S.y_shirtR={label:T3('القميص وعليه دم','The shirt with blood on it','Het hemd met bloed erop'),art:`<rect width="300" height="300" fill="#2a1a10"/>${shirt(150,150,1.2)}`};
const tableArt=(sh,lit)=>`<rect width="300" height="300" fill="${lit?'#3a2818':'#140c06'}"/>${lit?`<circle cx="150" cy="140" r="150" fill="url(#pzglow)" opacity=".45"/>`:''}<rect x="40" y="206" width="220" height="16" rx="4" fill="#5a3a22"/><path d="M60,222V280M240,222V280" stroke="#4a2e1a" stroke-width="8"/>${sh?shirt(150,140,1,1):''}
 ${lit&&sh?`<path d="M60,70h40M200,70h40" stroke="#ffe08a" stroke-width="2" opacity=".6"/>`+tag(T3('','',''),0)+'':''}`;
S.y_table={label:T3('طاولة في الظلام','A table in the dark','Een tafel in het donker'),accept:{y_shirtR:'y_tableS'},art:tableArt(0,0)};
const LP=['l','r','t','b'].map(e=>({e,at:150,k:'light'}));
S.y_tableS={label:T3('القميص على الطاولة، والظلام لا يكشف شيئًا','The shirt on the table; in the dark nothing shows','Het hemd op de tafel; in het donker zie je niets'),ports:LP,sink:1,power:[{k:'light',to:'y_tableLit'}],art:tableArt(1,0)};
S.y_tableLit={label:T3('في الضوء: الدم على القميص، لكن القميص لم يُمزَّق','In the light: blood on the shirt, but the shirt is not torn','In het licht: bloed op het hemd, maar het hemd is niet gescheurd'),ports:LP,sink:1,
 art:tableArt(1,1)+`<g transform="translate(150 140)"><circle cx="0" cy="-20" r="74" fill="none" stroke="#fff1c4" stroke-width="2" stroke-dasharray="4 6"/></g>`};
S.y_lamp0={label:T3('سراج مطفأ','An unlit lamp','Een gedoofde lamp'),tap:[{x:160,y:150,r:80,set:'y_lamp1'}],art:`<rect width="300" height="300" fill="#140c06"/>${lampG(130,190,1.3,0)}`};
S.y_lamp1={label:T3('سراج مضاء','A lit lamp','Een brandende lamp'),src:['light'],ports:LP,art:`<rect width="300" height="300" fill="#3a2818"/>${lampG(130,190,1.3,1)}`};
S.y_wolf={label:T3('الصحراء في الليل، وذئب بعيد','The desert at night, and a wolf far away','De woestijn in de nacht, en een wolf in de verte'),
 art:nightBg('ywf')+moon(230,70,16)+nightDunes()+`<g fill="#14122a" transform="translate(110 200) scale(1.1)"><path d="M0,0C6,-10 24,-12 40,-8L48,-22L52,-8C58,-6 60,0 56,4L44,4L42,18H38L36,6H10L8,18H4L4,4C-4,4 -10,0 -14,-6C-8,-4 -4,-2 0,0Z"/></g>`};

/* =====================================================================
   4 · Sold for a few dirhams, honoured in Egypt (12:19–21)
   ===================================================================== */
S.y_car2={label:T3('القافلة في طريقها إلى مصر','The caravan on its way to Egypt','De karavaan op weg naar Egypte'),src:['road'],ports:[{e:'r',at:220,k:'road'}],
 art:dayDesert('yc2')+trail([{e:'r',at:220}],1,'road')+camel(80,200,1,'#4a2c18',bags('#a8452a'))+camel(170,212,.8,'#5a3a20',bags('#147a72'))};
S.y_rdH2=roadPiece([{e:'l',at:220},{e:'r',at:220}],T3('طريق الصحراء نحو النيل','The desert road toward the Nile','De woestijnweg naar de Nijl'),'yr3',palm(80,150,.55)+palm(230,156,.5));
const nileArt=(ready,on)=>bg(ready?'yn1':'yn0','#5a96c8','#e8e0c0')+`<rect y="150" width="300" height="150" fill="#cdb07a"/><path d="M110,150C100,200 120,250 100,300H200C220,250 196,200 190,150Z" fill="url(#pzwater)"/><path d="M130,180c10,4 20,4 30,0M140,230c10,4 20,4 30,0" stroke="#e6f6ff" stroke-width="2" fill="none" opacity=".7"/>
 ${palm(50,170,.6)}${palm(250,176,.55)}${trail([{e:'l',at:220}],on,'road')}${ready?trail([{e:'r',at:220}],on,'road'):''}
 <g transform="translate(${ready?150:176} ${ready?222:176}) scale(${ready?1:.6})"><path d="M-40,0H40L30,14H-30Z" fill="#6a4428"/><path d="M0,0V-46" stroke="#4a2e1a" stroke-width="3"/><path d="M2,-44L28,-6H2Z" fill="#f1e6c9"/></g>`;
S.y_nile0={label:T3('النيل، والمعدّية على الضفّة الأخرى','The Nile, with the ferry on the far bank','De Nijl, met de veerboot aan de overkant'),ports:[{e:'l',at:220,k:'road'}],sink:1,tap:[{x:176,y:170,r:50,set:'y_nile1'}],art:(c,x)=>nileArt(0,x.on)};
S.y_nile1={label:T3('المعدّية جاهزة لتعبر بالقافلة','The ferry is ready to carry the caravan across','De veerboot is klaar om de karavaan over te zetten'),ports:[{e:'l',at:220,k:'road'},{e:'r',at:220,k:'road'}],art:(c,x)=>nileArt(1,x.on)};
const egHouse=lit=>bg('yeh','#5a96c8','#f0e2c0')+`<rect y="230" width="300" height="70" fill="#cdb07a"/>${[0,1,2,3,4].map(i=>`<rect x="${46+i*48}" y="110" width="16" height="122" fill="#e8dcc0" stroke="#a08a60"/><rect x="${40+i*48}" y="100" width="28" height="12" fill="#c8a860"/>`).join('')}<rect x="34" y="86" width="232" height="16" fill="#b8925a"/><rect x="34" y="78" width="232" height="10" fill="#1d3f86"/>
 ${lit?`<rect x="62" y="112" width="176" height="118" fill="#ffe9a8" opacity=".55"/><circle cx="150" cy="170" r="110" fill="url(#pzglow)" opacity=".5"/>`:`<rect x="62" y="112" width="176" height="118" fill="#2a1a10" opacity=".55"/>`}${trail([{e:'l',at:220}],lit,'road')}`;
S.y_egHouse={label:T3('بيت عزيز مصر','The house of the official of Egypt','Het huis van de hoge ambtenaar van Egypte'),ports:[{e:'l',at:220,k:'road'}],sink:1,power:[{k:'road',to:'y_egHouseL'}],art:egHouse(0)};
S.y_egHouseL={label:T3('«أكرمي مثواه»: بيت يُكرَم فيه','“Make his stay honourable”: a home where he is honoured','“Maak zijn verblijf aangenaam”: een huis waar hij geëerd wordt'),ports:[{e:'l',at:220,k:'road'}],sink:1,art:egHouse(1)};
S.y_purse={label:T3('صُرّة فيها دراهم قليلة','A purse with a few dirhams','Een buidel met een paar dirhams'),
 art:`<rect width="300" height="300" fill="url(#pzwall)"/><rect y="220" width="300" height="80" fill="#a88a5a"/><path d="M110,140C90,170 90,230 150,236C210,230 210,170 190,140Z" fill="#7a4a2a"/><path d="M120,140C130,126 170,126 180,140" stroke="#c9a46a" stroke-width="5" fill="none"/>${coin(110,250)}${coin(136,262)}${coin(184,254)}`};
const scaleArt=sold=>`<rect width="300" height="300" fill="url(#pzwall)"/><rect y="240" width="300" height="60" fill="#a88a5a"/><path d="M150,240V70" stroke="#6a4a2a" stroke-width="8"/><path d="M120,240H180" stroke="#6a4a2a" stroke-width="10"/>
 <g transform="rotate(${sold?-8:0} 150 74)"><path d="M60,74H240" stroke="#8a6a3a" stroke-width="6"/><path d="M60,74L40,150M60,74L80,150M240,74L220,150M240,74L260,150" stroke="#8a6a3a" stroke-width="1.5"/><path d="M36,150H84C80,162 40,162 36,150ZM216,150H264C260,162 220,162 216,150Z" fill="#c8922e"/>${sold?coin(60,144,8)+coin(72,138,8):''}</g>
 ${sold?tag('دراهم معدودة',290,'#fff1c4'):''}`;
S.y_scale={label:T3('ميزان في السوق، كفّتاه فارغتان','A balance in the market, both pans empty','Een weegschaal op de markt, beide schalen leeg'),accept:{y_purse:'y_scaleSold'},art:scaleArt(0)};
S.y_scaleSold={label:T3('بيع بثمن بخس: دراهم معدودة','Sold for a low price: a few counted dirhams','Verkocht voor een lage prijs: een paar getelde dirhams'),art:scaleArt(1)};
S.y_pyr={label:T3('أهرام عند الغروب','Pyramids at sunset','Piramides bij zonsondergang'),art:bg('ypy','#3a2350','#f07a3a')+`<circle cx="230" cy="190" r="26" fill="#ffd08a"/><path d="M20,250L100,140L180,250Z" fill="#a8743a"/><path d="M100,140L180,250H120Z" fill="#7a5028"/><path d="M150,250L210,170L270,250Z" fill="#b8844a"/><rect y="250" width="300" height="50" fill="#c8a060"/>`};

/* =====================================================================
   5 · Two dreams in the prison (12:36)
   ===================================================================== */
const cellArt=(dawn)=>`<rect width="300" height="300" fill="${dawn?'#5a4a3a':'#241a14'}"/>${[...Array(8)].map((_,r)=>[...Array(6)].map((_,i)=>`<rect x="${i*52+(r%2)*26-10}" y="${r*38}" width="50" height="36" fill="none" stroke="${dawn?'#4a3a2a':'#1a120c'}" stroke-width="2"/>`).join('')).join('')}
 <rect x="110" y="40" width="80" height="60" rx="6" fill="${dawn?'#ffe3a0':'#0b1430'}"/>${dawn?'':field(8,60,3).replace(/cx="(\d+\.?\d*)"/g,(m,v)=>`cx="${110+(+v%80)}"`).replace(/cy="(\d+\.?\d*)"/g,(m,v)=>`cy="${40+(+v%60)}"`)}${[0,1,2,3].map(i=>`<rect x="${122+i*18}" y="40" width="5" height="60" fill="#3a3a44"/>`).join('')}
 ${dawn?`<path d="M110,100L190,100L300,300H0Z" fill="#ffe9a8" opacity=".28"/><path d="M0,150H300" stroke="#ffe08a" stroke-width="10" opacity=".25"/>`:''}<rect y="250" width="300" height="50" fill="${dawn?'#6a5440':'#1a120c'}"/>`;
S.y_cell={label:T3('زنزانة في الليل، ونافذة عالية بقضبان','A prison cell at night, with a high barred window','Een gevangeniscel in de nacht, met een hoog getralied raam'),zoom:[{x:150,y:70,r:44,to:'y_win'}],art:cellArt(0)};
const winArt=(dawn)=>`${dawn?bg('ywd','#2b3d78','#f4a25e'):bg('ywn','#050a20','#16285e')+field(30,300,4)}${dawn?sun(150,250,30):moon(200,90,22)}${[0,1,2,3,4].map(i=>`<rect x="${22+i*60}" y="0" width="14" height="300" fill="#2a2a34"/>`).join('')}<rect x="0" y="0" width="300" height="300" fill="none" stroke="#1a120c" stroke-width="20"/>`;
S.y_win={label:T3('من النافذة: الليل طويل','Through the window: the night is long','Door het raam: de nacht is lang'),up:'y_cell',tap:[{x:150,y:200,r:90,set:'y_winDawn'}],art:winArt(0)};
S.y_winDawn={label:T3('من النافذة: طلع الفجر','Through the window: dawn has come','Door het raam: de dageraad is gekomen'),up:'y_cellDawn',art:winArt(1)};
S.y_cellDawn={label:T3('الزنزانة في الصباح، والضوء يدخل منها','The cell in the morning, light pouring in','De cel in de ochtend, licht stroomt naar binnen'),src:['light'],ports:[{e:'l',at:150,k:'light'},{e:'r',at:150,k:'light'}],art:cellArt(1)};
const cloud=(lit,inner)=>`<rect width="300" height="300" fill="${lit?'#2b3d78':'#120c1a'}"/><g opacity="${lit?1:.25}"><path d="M60,220C20,220 20,160 60,160C60,100 130,90 150,120C170,80 250,90 240,150C290,150 290,220 240,220Z" fill="${lit?'#e8ecff':'#555'}"/>${inner}</g>`;
const grapes=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0,-30C-4,-40 6,-46 14,-44" stroke="#4f7a3a" stroke-width="3" fill="none"/><path d="M4,-40c10,-8 22,-6 26,2c-10,2 -20,2 -26,-2z" fill="#5a9a3a"/>${[[0,-24],[-10,-16],[10,-16],[-16,-6],[0,-6],[16,-6],[-10,4],[10,4],[0,14]].map(([gx,gy])=>`<circle cx="${gx}" cy="${gy}" r="7" fill="#6a2a6a" stroke="#3a1040" stroke-width="1"/>`).join('')}</g>`;
const press=`<path d="M100,200H200L190,240H110Z" fill="#8a6a3a" stroke="#4a2e1a" stroke-width="3"/><path d="M196,226h20v10h-14z" fill="#8a6a3a"/>`;
S.y_dGrape={label:T3('رؤيا السجين الأول، باهتة في الظلام','The first prisoner’s dream, faint in the dark','De droom van de eerste gevangene, vaag in het donker'),ports:[{e:'l',at:150,k:'light'}],sink:1,power:[{k:'light',to:'y_dGrapeL'}],art:cloud(0,grapes(150,170,1.4)+press)};
S.y_dGrapeL={label:T3('«إني أراني أعصر خمرًا»: عنب ومعصرة','“I saw myself pressing grapes”: grapes and a press','“Ik zag mezelf druiven persen”: druiven en een pers'),ports:[{e:'l',at:150,k:'light'}],sink:1,
 peels:[{x:110,y:110,w:90,h:90,make:'y_grapes'}],art:(c,x)=>cloud(1,(x.peeled&&x.peeled.y_grapes?'':grapes(150,150,1.4))+press)};
S.y_grapes={label:T3('عنقود عنب','A bunch of grapes','Een tros druiven'),art:`<rect width="300" height="300" fill="#2b3d78"/>${grapes(150,160,3)}`};
const bread=`<path d="M100,190C100,170 200,170 200,190L190,214H110Z" fill="#b8844a" stroke="#6a4428" stroke-width="2"/>${[0,1,2].map(i=>`<ellipse cx="${124+i*26}" cy="180" rx="14" ry="9" fill="#e0b070"/>`).join('')}`;
const birds=n=>[...Array(n)].map((_,i)=>`<path d="M${80+i*50},${110+(i%2)*20}q10,-10 20,0q10,-10 20,0" stroke="#2a2a3a" stroke-width="3" fill="none"/>`).join('');
S.y_dBread={label:T3('رؤيا السجين الثاني، باهتة في الظلام','The second prisoner’s dream, faint in the dark','De droom van de tweede gevangene, vaag in het donker'),ports:[{e:'r',at:150,k:'light'}],sink:1,power:[{k:'light',to:'y_dBreadL'}],art:cloud(0,bread+birds(3))};
S.y_dBreadL={label:T3('«أحمل فوق رأسي خبزًا تأكل الطير منه»','“I carried bread on my head, and birds were eating from it”','“Ik droeg brood op mijn hoofd, en vogels aten ervan”'),ports:[{e:'r',at:150,k:'light'}],sink:1,art:cloud(1,bread+birds(3))};
const tray=(full)=>`<rect width="300" height="300" fill="#1d1a30"/><rect width="300" height="300" fill="url(#zq)" opacity=".12"/><ellipse cx="150" cy="236" rx="110" ry="22" fill="#b8892f"/><ellipse cx="150" cy="232" rx="100" ry="18" fill="#e2ac46"/>${cup(150,190,1.3,full,full)}`;
S.y_cupE={label:T3('كأس الملك فارغة على صينية','The king’s cup, empty on a tray','De beker van de koning, leeg op een schaal'),accept:{y_grapes:'y_cupF'},art:tray(0)};
S.y_cupF={label:T3('سيعود الأول ساقيًا للملك','The first will again pour drink for the king','De eerste zal weer de koning te drinken geven'),art:tray(1)};

/* =====================================================================
   6 · The king's dream (12:43–49)
   ===================================================================== */
const YP=(a,b)=>[...(a!=null?[{e:'l',at:a,k:'year'}]:[]),...(b!=null?[{e:'r',at:b,k:'year'}]:[])];
S.y_kDream={label:T3('الملك نائم، ورؤياه تطلب من يعبرها','The king asleep, his dream waiting for someone to explain it','De koning slaapt; zijn droom wacht op uitleg'),src:['year'],ports:YP(null,80),
 art:`<rect width="300" height="300" fill="#140f2a"/><rect width="300" height="300" fill="url(#zq)" opacity=".1"/><path d="M40,60H260V80H40Z" fill="#7a1e3a"/><path d="M50,80V250M250,80V250" stroke="#b8892f" stroke-width="6"/><path d="M50,80C80,140 80,200 60,250M250,80C220,140 220,200 240,250" stroke="#7a1e3a" stroke-width="16" fill="none" opacity=".8"/>
 <rect x="70" y="200" width="160" height="34" rx="6" fill="#e8dcc0"/><rect x="70" y="228" width="160" height="22" fill="#1d3f86"/>
 <path d="M150,60C200,20 290,40 300,80" stroke="#cfe8a0" stroke-width="3" stroke-dasharray="3 8" fill="none"/>${cow(150,140,.5,1,'#c89a6a')}${ear(205,130,.6,1)}${cow(110,150,.45,0,'#8a7a6a')}`};
const yearBg=(id,a,b)=>bg(id,a,b);
const yearCard=(kind,on)=>{const p={plenty:['#5a96c8','#cfe8a0'],hard:['#a85a3a','#e8c48a'],rain:['#3a5a8a','#a8d0e8']}[kind],tl={plenty:'سبع سنين خصبة',hard:'سبع سنين شداد',rain:'عام فيه يغاث الناس'}[kind];
 let o=yearBg('yy'+kind+(on?1:0),p[0],p[1]);
 if(kind==='plenty')o+=`<rect y="200" width="300" height="100" fill="#6a9a3a"/>`+[...Array(7)].map((_,i)=>cow(40+i*38,236+(i%2)*14,.42,1,'#c89a6a')).join('')+[...Array(7)].map((_,i)=>ear(30+i*40,170,.6,1)).join('');
 if(kind==='hard')o+=`<rect y="200" width="300" height="100" fill="#c8a060"/><path d="M30,270l20,-12l10,10l22,-6M200,280l16,-10l12,8" stroke="#8a6a3a" stroke-width="1.5" fill="none"/>`+[...Array(7)].map((_,i)=>cow(40+i*38,236+(i%2)*14,.42,0,'#8a7a6a')).join('')+[...Array(7)].map((_,i)=>ear(30+i*40,170,.6,0)).join('');
 if(kind==='rain')o+=`<g fill="#dfe6ee">${[[100,80,34],[150,70,42],[200,84,30]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}<rect x="70" y="80" width="160" height="32" rx="16"/></g>${[...Array(9)].map((_,i)=>`<path d="M${80+i*18},${124+(i%3)*8}l-5,18" stroke="#9fd3ff" stroke-width="3" stroke-linecap="round"/>`).join('')}<rect y="210" width="300" height="90" fill="#5a8a3a"/>${grapes(80,250,.8)}${grapes(220,250,.8)}`;
 o+=tag(tl,34,on?'#fff1c4':'#d8ccb0');return o+(on?`<rect width="300" height="300" fill="#fff6d0" opacity=".08"/>`:'')};
S.y_plenty={label:T3('سبع سنين خصبة: بقرات سمان وسنبلات خضر','Seven years of plenty: fat cows and green ears','Zeven jaren van overvloed: vette koeien en groene aren'),ports:YP(80,150),power:[{k:'year',to:'y_plentyL'}],art:yearCard('plenty',0)};
S.y_plentyL={label:S.y_plenty.label,ports:YP(80,150),art:(c,x)=>yearCard('plenty',1)+trail(YP(80,150).map(p=>({e:p.e,at:p.at})),1,'year')};
S.y_hard={label:T3('سبع سنين شداد: بقرات عجاف وسنبلات يابسات','Seven hard years: lean cows and dry ears','Zeven harde jaren: magere koeien en droge aren'),ports:YP(150,220),power:[{k:'year',to:'y_hardL'}],art:yearCard('hard',0)};
S.y_hardL={label:S.y_hard.label,ports:YP(150,220),art:yearCard('hard',1)+trail([{e:'l',at:150},{e:'r',at:220}],1,'year')};
S.y_rain={label:T3('ثم عام فيه يُغاث الناس','Then a year in which people are given rain','Dan een jaar waarin de mensen regen krijgen'),ports:YP(220,null),sink:1,power:[{k:'year',to:'y_rainL'}],art:yearCard('rain',0)};
S.y_rainL={label:S.y_rain.label,ports:YP(220,null),sink:1,art:yearCard('rain',1)+trail([{e:'l',at:220}],1,'year')};
const herd=(fat)=>bg(fat?'yfh':'ylh',fat?'#5a96c8':'#a8684a',fat?'#e8f0c0':'#e8c48a')+`<rect y="190" width="300" height="110" fill="${fat?'#6a9a3a':'#c8a060'}"/>`+[...Array(7)].map((_,i)=>cow(46+(i%4)*68,180+Math.floor(i/4)*56+(i%2)*8,.62,fat,fat?'#c89a6a':'#8a7a6a')).join('');
const stalks=(green)=>bg(green?'ygs':'yds',green?'#5a96c8':'#a8684a',green?'#e8f0c0':'#e8c48a')+`<rect y="230" width="300" height="70" fill="${green?'#6a9a3a':'#c8a060'}"/>`+[...Array(7)].map((_,i)=>ear(36+i*38,190,1.1,green)).join('');
S.y_fat={label:T3('سبع بقرات سمان','Seven fat cows','Zeven vette koeien'),accept:{y_green:'y_plenty'},art:herd(1)};
S.y_lean={label:T3('سبع بقرات عجاف','Seven lean cows','Zeven magere koeien'),accept:{y_dry:'y_hard'},art:herd(0)};
S.y_green={label:T3('سبع سنبلات خضر','Seven green ears of grain','Zeven groene aren'),accept:{y_fat:'y_plenty'},art:stalks(1)};
S.y_dry={label:T3('سنبلات يابسات','Dry ears of grain','Droge aren'),accept:{y_lean:'y_hard'},art:stalks(0)};

/* =====================================================================
   7 · Leave it in its ears (12:47–48)
   ===================================================================== */
S.y_nileS={label:T3('النيل وآلة ترفع الماء','The Nile and a water lift','De Nijl en een waterheffer'),src:['water'],ports:[{e:'r',at:170,k:'water'}],
 art:bg('yns','#5a96c8','#e8e0c0')+`<path d="M0,190C60,180 100,200 140,196V300H0Z" fill="url(#pzwater)"/><rect x="140" y="160" width="160" height="140" fill="#b89a6a"/>${trail([{e:'r',at:170}],1,'water')}<path d="M100,120L200,90" stroke="#6a4a2a" stroke-width="6"/><path d="M150,104V196" stroke="#4a2e1a" stroke-width="7"/><path d="M100,120V176" stroke="#c9a46a" stroke-width="2"/><path d="M92,176h16l-2,12h-12z" fill="#6a4428"/><circle cx="204" cy="88" r="9" fill="#6a4428"/>`};
const fieldArt=(st,on)=>{const sky=st===3?['#5a96c8','#f2e0a0']:['#5a96c8','#e8f0c0'];let o=bg('yf'+st,sky[0],sky[1])+`<rect y="150" width="300" height="150" fill="${st===0&&!on?'#c8a060':'#8a6a3a'}"/>`;
 for(let r=0;r<3;r++)o+=`<path d="M0,${176+r*40}H300" stroke="${st===0&&!on?'#a8804a':'#6a4a2a'}" stroke-width="3"/>`;
 if(on||st>0)o+=trail([{e:'l',at:170}],1,'water');else o+=trail([{e:'l',at:170}],0,'water');
 if(st===1)o+=[...Array(9)].map((_,i)=>`<path d="M${20+i*32},${280-(i%2)*30}c0,-14 2,-22 6,-26" stroke="#7cb84a" stroke-width="3" fill="none"/>`).join('');
 if(st===2)o+=[...Array(9)].map((_,i)=>ear(26+i*32,250-(i%2)*30,.9,1)).join('');
 if(st===3)o+=[...Array(9)].map((_,i)=>`<g transform="translate(${26+i*32} ${250-(i%2)*30}) scale(.9)"><path d="M0,40C0,10 2,-10 4,-34" stroke="#c9a040" stroke-width="3" fill="none"/>${[...Array(6)].map((_,k)=>`<ellipse cx="${k%2?7:0}" cy="${-30+k*7}" rx="4" ry="7" transform="rotate(${k%2?25:-25} ${k%2?7:0} ${-30+k*7})" fill="#f2c14e"/>`).join('')}</g>`).join('');
 return o};
S.y_field0={label:T3('حقل جاف ينتظر الماء','A dry field waiting for water','Een droog veld dat op water wacht'),ports:[{e:'l',at:170,k:'water'}],sink:1,power:[{k:'water',to:'y_fieldW'}],art:fieldArt(0,0)};
S.y_fieldW={label:T3('حقل مرويّ: ازرعوا سبع سنين دأبًا','A watered field: sow for seven years in a row','Een bevloeid veld: zaai zeven jaar achter elkaar'),ports:[{e:'l',at:170,k:'water'}],sink:1,tap:[{x:150,y:230,r:90,set:'y_fieldG'}],art:fieldArt(1,1)};
S.y_fieldG={label:T3('الزرع يكبر','The crop is growing','Het gewas groeit'),ports:[{e:'l',at:170,k:'water'}],sink:1,tap:[{x:150,y:230,r:90,set:'y_fieldH'}],art:fieldArt(2,1)};
S.y_fieldH={label:T3('حان الحصاد: سنابل ذهبية','Harvest time: golden ears','Oogsttijd: gouden aren'),ports:[{e:'l',at:170,k:'water'}],sink:1,peels:[{x:10,y:160,w:280,h:130,make:'y_sheaf',keep:1}],art:fieldArt(3,1)};
S.y_sheaf={label:T3('حزمة سنابل، والحبّ باقٍ في سنبله','A sheaf of ears, the grain still in its ears','Een schoof aren, het graan nog in de aar'),art:bg('ysh','#5a96c8','#f2e0a0')+`<g transform="translate(150 170)">${[...Array(9)].map((_,i)=>`<g transform="rotate(${-32+i*8}) translate(0 -20)"><path d="M0,90V-60" stroke="#c9a040" stroke-width="3"/>${[...Array(5)].map((_,k)=>`<ellipse cx="${k%2?6:-1}" cy="${-60+k*8}" rx="4" ry="8" fill="#f2c14e"/>`).join('')}</g>`).join('')}<path d="M-20,40H20" stroke="#8a4a2a" stroke-width="8"/></g>`};
S.y_thresh={label:T3('بيدر الدِّراس: يُخرج الحبّ من سنبله','A threshing floor: it beats the grain out of its ears','Een dorsvloer: hij slaat het graan uit de aren'),
 art:bg('yth','#5a96c8','#f2e0a0')+`<ellipse cx="150" cy="220" rx="130" ry="40" fill="#d8b878"/><ellipse cx="150" cy="220" rx="100" ry="28" fill="#e8c888"/>${[...Array(40)].map((_,i)=>`<circle cx="${f1(70+(i*37)%160)}" cy="${f1(206+(i*13)%30)}" r="2" fill="#c9a040"/>`).join('')}<path d="M210,150L260,220" stroke="#6a4a2a" stroke-width="6"/><path d="M200,140l20,-6 4,16 -18,6z" fill="#8a6a3a"/>`};
const granArt=full=>bg(full?'ygf':'yge','#5a96c8','#e8e0c0')+`<rect y="230" width="300" height="70" fill="#c8a868"/>${silo(80,236,full)}${silo(150,236,full)}${silo(220,236,full)}`+(full?trail([{e:'b',at:150}],1,'grain'):'');
S.y_gran={label:T3('مخازن فارغة','Empty granaries','Lege graanschuren'),accept:{y_sheaf:'y_granF'},art:granArt(0)};
S.y_granF={label:T3('خُزن الحبّ في سنبله','The grain stored in its ears','Het graan opgeslagen in de aar'),src:['grain'],ports:[{e:'b',at:150,k:'grain'}],art:granArt(1)};
S.y_track={label:T3('طريق العربات من المخازن','A cart track from the granaries','Een karrenspoor vanaf de graanschuren'),ports:[{e:'t',at:150,k:'grain'},{e:'l',at:150,k:'grain'}],
 art:(c,x)=>bg('ytr','#a8684a','#e8c48a')+`<rect y="0" width="300" height="300" fill="#c8a060" opacity=".6"/>`+trail([{e:'t',at:150},{e:'l',at:150}],x.on,'road')+trail([{e:'t',at:150},{e:'l',at:150}],x.on,'grain')+(x.on?`<g transform="translate(150 150)"><rect x="-26" y="-14" width="52" height="24" rx="4" fill="#8a5a2a"/><circle cx="-16" cy="14" r="10" fill="#4a2e1a"/><circle cx="16" cy="14" r="10" fill="#4a2e1a"/>${[-14,0,14].map(d=>`<ellipse cx="${d}" cy="-16" rx="8" ry="6" fill="#f2c14e"/>`).join('')}</g>`:'')};
const cityArt=fed=>bg(fed?'ycf':'yci',fed?'#5a96c8':'#a8684a',fed?'#e8e0c0':'#e8c48a')+`<rect y="220" width="300" height="80" fill="${fed?'#c8b080':'#c8a060'}"/>${[[20,140,70,90],[100,120,60,110],[170,150,60,80],[236,130,50,100]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#e7d5ad" stroke="#a08a60"/><rect x="${x+w/2-6}" y="${y+h-24}" width="12" height="24" fill="#4a2e1a"/>`).join('')}
 ${fed?`<circle cx="150" cy="200" r="120" fill="url(#pzglowS)" opacity=".45"/>${[60,130,200,250].map(x=>`<ellipse cx="${x}" cy="250" rx="14" ry="8" fill="#f2c14e"/>`).join('')}`:`<path d="M30,260l20,-10M200,270l16,-8" stroke="#8a6a3a" stroke-width="2"/>`}`+trail([{e:'r',at:150}],fed,'grain');
S.y_city={label:T3('مدينة في سنين القحط','A city in the years of famine','Een stad in de jaren van hongersnood'),ports:[{e:'r',at:150,k:'grain'}],sink:1,power:[{k:'grain',to:'y_cityF'}],art:cityArt(0)};
S.y_cityF={label:T3('وصل الحبّ المخزون إلى الناس','The stored grain reached the people','Het opgeslagen graan bereikte de mensen'),ports:[{e:'r',at:150,k:'grain'}],sink:1,art:cityArt(1)};

/* =====================================================================
   8 · The cup in his brother's bag (12:69–76)
   ===================================================================== */
const hall=`<rect width="300" height="300" fill="#2a1a3a"/><rect width="300" height="300" fill="url(#zq)" opacity=".12"/>${[30,120,210].map(x=>`<path d="${arch(x,90,60,250)}" fill="#140c20" stroke="#b8892f" stroke-width="3"/>`).join('')}<rect y="250" width="300" height="50" fill="#7a5a3a"/>`;
S.y_hall={label:T3('قاعة في قصر مصر، وطاولة في وسطها','A hall in the palace of Egypt, a table in the middle','Een zaal in het paleis van Egypte, met een tafel in het midden'),zoom:[{x:150,y:230,r:50,to:'y_tableCup'}],
 art:hall+`<rect x="100" y="230" width="100" height="10" fill="#b8892f"/><path d="M112,240V262M188,240V262" stroke="#8a6a2a" stroke-width="5"/>${cup(150,222,.35,0,1)}`};
const tableTop=c=>`<rect width="300" height="300" fill="#2a1a3a"/><rect x="0" y="200" width="300" height="100" fill="#8a5a2a"/><rect x="0" y="200" width="300" height="8" fill="#b8892f"/>${c?cup(150,170,1.6,0,1):''}`;
S.y_tableCup={label:T3('سقاية الملك: الكأس التي يُكال بها','The king’s measuring cup','De maatbeker van de koning'),up:'y_hall',peels:[{x:90,y:90,w:120,h:130,make:'y_cupK',left:'y_tableE'}],art:tableTop(1)};
S.y_tableE={label:T3('الطاولة بلا كأس','The table without the cup','De tafel zonder beker'),up:'y_hall',art:tableTop(0)};
S.y_cupK={label:T3('السقاية','The measuring cup','De maatbeker'),art:`<rect width="300" height="300" fill="#2a1a3a"/>${cup(150,170,2,0,1)}`};
const CP=(a,b)=>[...(a!=null?[{e:'l',at:a,k:'call'}]:[]),...(b!=null?[{e:'r',at:b,k:'call'}]:[])];
const heraldArt=on=>bg(on?'yhc':'yhq','#5a96c8','#f0e2c0')+`<rect y="230" width="300" height="70" fill="#cdb07a"/><path d="M0,230V90H90V230" fill="#e7d5ad" stroke="#a08a60" stroke-width="3"/><path d="${arch(20,150,50,230)}" fill="#3a2414"/>
 <g transform="translate(170 230)" fill="#2a2440"><circle cx="0" cy="-104" r="13"/><path d="M-20,0L-16,-88C-16,-94 16,-94 16,-88L20,0Z"/><path d="M14,-84L${on?40:24},${on?-112:-60}" stroke="#2a2440" stroke-width="8" stroke-linecap="round"/></g>
 ${on?`<path d="M212,120q18,-10 30,0M218,100q26,-14 46,0M222,80q34,-18 60,0" stroke="#7fe0c9" stroke-width="3" fill="none"/>`+trail([{e:'r',at:150}],1,'call')+tag('أيتها العير إنكم لسارقون',290,'#fff1c4'):''}`;
S.y_herald={label:T3('منادٍ عند باب المدينة','A herald at the city gate','Een heraut bij de stadspoort'),tap:[{x:180,y:160,r:70,set:'y_heraldC'}],art:heraldArt(0)};
S.y_heraldC={label:T3('أذّن مؤذّن: أيتها العير إنكم لسارقون','A herald called out: O caravan, you are thieves','Een heraut riep: O karavaan, jullie zijn dieven'),src:['call'],ports:CP(null,150),art:heraldArt(1)};
S.y_bags={label:T3('جمال الإخوة وأوعيتهم: يُبدأ بها','The brothers’ camels and their bags: searched first','De kamelen van de broers en hun zakken: eerst doorzocht'),ports:CP(150,220),
 art:(c,x)=>dayDesert('ybg')+trail([{e:'l',at:150},{e:'r',at:220}],x.on,'call')+[0,1,2].map(i=>camel(60+i*80,190-(i%2)*10,.8,'#4a2c18',bags(['#a8452a','#1d3f86','#147a72'][i]))).join('')+(x.on?tag('ليس هنا',40):'')};
const bagB=(has,found)=>dayDesert(found?'ybf':'ybb')+camel(150,196,1.3,'#5a3a20',`<rect x="-14" y="-8" width="30" height="26" rx="5" fill="#e8dcc0" stroke="#2a1a0e" stroke-width="1.5"/>`)+AR(150,60,22,'وعاء أخيه','#3a2414','text-anchor="middle"')+
 (has?`<g opacity="${found?1:.35}">${cup(150,158,.5,0,found)}</g>`:'')+(found?`<circle cx="150" cy="170" r="80" fill="url(#pzglowS)" opacity=".7"/>`:'');
S.y_bagB={label:T3('جمل أخيه الأصغر ووعاؤه','His younger brother’s camel and bag','De kameel en de zak van zijn jongere broer'),ports:CP(220,null),sink:1,accept:{y_cupK:'y_bagBC'},art:bagB(0,0)};
S.y_bagBC={label:T3('السقاية مخبوءة في رحل أخيه','The cup hidden in his brother’s saddlebag','De beker verstopt in de zadeltas van zijn broer'),ports:CP(220,null),sink:1,power:[{k:'call',to:'y_bagBF'}],art:bagB(1,0)};
S.y_bagBF={label:T3('ثم استخرجها من وعاء أخيه','Then he brought it out of his brother’s bag','Toen haalde hij hem uit de zak van zijn broer'),ports:CP(220,null),sink:1,art:bagB(1,1)};
S.y_sacks={label:T3('أكياس القمح للقافلة','Sacks of wheat for the caravan','Zakken tarwe voor de karavaan'),art:`<rect width="300" height="300" fill="url(#pzwall)"/><rect y="230" width="300" height="70" fill="#a88a5a"/>${[[70,200],[150,206],[230,200],[110,150],[190,150]].map(([x,y])=>`<path d="M${x-32},${y+36}C${x-40},${y} ${x-26},${y-30} ${x},${y-34}C${x+26},${y-30} ${x+40},${y} ${x+32},${y+36}Z" fill="#d8c29a" stroke="#8a6a3a" stroke-width="2"/><path d="M${x-10},${y-30}l10,-8 10,8" stroke="#8a6a3a" stroke-width="3" fill="none"/>`).join('')}`};

/* =====================================================================
   9 · The scent of Yusuf (12:93–96)
   ===================================================================== */
S.y_ward={label:T3('غرفة في قصر مصر، وقميص على حامل','A room in the palace of Egypt, a shirt on a stand','Een kamer in het paleis van Egypte, een hemd op een standaard'),peels:[{x:80,y:60,w:140,h:170,make:'y_shirtY',left:'y_wardE'}],
 art:hall+`<path d="M150,250V60M110,70H190" stroke="#b8892f" stroke-width="5"/>`+shirt(150,140,1,0)+`<circle cx="150" cy="140" r="90" fill="url(#pzglowS)" opacity=".35"/>`};
S.y_wardE={label:T3('الحامل فارغ','The empty stand','De lege standaard'),art:hall+`<path d="M150,250V60M110,70H190" stroke="#b8892f" stroke-width="5"/>`};
S.y_shirtY={label:T3('قميص يوسف','Yusuf’s shirt','Het hemd van Yusuf'),art:`<rect width="300" height="300" fill="#2a1a3a"/>${shirt(150,150,1.3,0)}<circle cx="150" cy="150" r="120" fill="url(#pzglowS)" opacity=".4"/>`};
const car3=(sh)=>dayDesert(sh?'yc3s':'yc3')+(sh?trail([{e:'r',at:150}],1,'scent'):'')+camel(90,200,1,'#4a2c18',bags('#a8452a'))+camel(190,210,.85,'#5a3a20',sh?`<g transform="translate(0 -4) scale(.18)">${shirtD(0)}</g>`:bags('#1d3f86'))+AR(150,60,22,sh?'فصلت العير':'قافلة تستعدّ للرحيل','#3a2414','text-anchor="middle"');
S.y_car3={label:T3('قافلة الإخوة تستعدّ للعودة إلى أبيهم','The brothers’ caravan, ready to return to their father','De karavaan van de broers, klaar om terug te gaan naar hun vader'),accept:{y_shirtY:'y_car3S'},art:car3(0)};
S.y_car3S={label:T3('خرجت القافلة ومعها القميص','The caravan set out with the shirt','De karavaan vertrok met het hemd'),src:['scent'],ports:[{e:'r',at:150,k:'scent'}],art:car3(1)};
const windPiece=(ps,lab,id)=>({label:lab,ports:ps.map(p=>({...p,k:'scent'})),art:(c,x)=>bg(id,'#6aa0d0','#f2dcae')+dunes('#e0c088','#caa468','#b08a50')+trail(ps,x.on,'scent')+(x.on?`<path d="M60,100q20,-12 40,0t40,0M160,80q20,-12 40,0t40,0" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>`:'')});
S.y_sH=windPiece([{e:'l',at:150},{e:'r',at:150}],T3('ريح تجري في الصحراء من الغرب إلى الشرق','A wind running across the desert','Een wind die door de woestijn waait'),'ys1w');
S.y_sLB=windPiece([{e:'l',at:150},{e:'b',at:150}],T3('ريح تنعطف نحو الأسفل','A wind turning downward','Een wind die naar beneden draait'),'ys2w');
S.y_sV=windPiece([{e:'t',at:150},{e:'b',at:150}],T3('ريح تنزل من الأعلى إلى الأسفل','A wind blowing from top to bottom','Een wind die van boven naar beneden waait'),'ys3w');
S.y_sTL=windPiece([{e:'t',at:150},{e:'l',at:150}],T3('ريح تنعطف نحو اليسار','A wind turning to the left','Een wind die naar links draait'),'ys4w');
S.y_sLT=windPiece([{e:'l',at:150},{e:'t',at:150}],T3('ريح تصعد نحو الأعلى','A wind rising upward','Een wind die omhoog stijgt'),'ys5w');
S.y_sRB=windPiece([{e:'r',at:150},{e:'b',at:150}],T3('ريح تنزل نحو اليمين','A wind turning down and right','Een wind die naar rechtsonder draait'),'ys6w');
const canaan=(on)=>bg(on?'ycn1':'ycn0',on?'#ffd08a':'#2b2a5e',on?'#fff1c4':'#7a6a8a')+(on?sun(150,70,22):'')+dunes('#b89a6a','#a08050','#8a6a40')+stoneHouse(on?'#ffe08a':'#2a2030',on)+(on?trail([{e:'r',at:150}],1,'scent'):'')+(on?`<circle cx="150" cy="190" r="130" fill="url(#pzglow)" opacity=".35"/>`:'');
S.y_canaan={label:T3('بيت يعقوب في كنعان، والنوافذ معتمة','Yaʿqub’s house in Canaan, its windows dark','Het huis van Yaʿqub in Kanaän, de ramen donker'),ports:[{e:'r',at:150,k:'scent'}],sink:1,power:[{k:'scent',to:'y_canaanS'}],art:canaan(0)};
S.y_canaanS={label:T3('«إني لأجد ريح يوسف»، ثم ارتدّ بصيرًا','“I find the scent of Yusuf”, and then he could see again','“Ik ruik de geur van Yusuf”, en toen kon hij weer zien'),ports:[{e:'r',at:150,k:'scent'}],sink:1,art:canaan(1)};

/* =====================================================================
   10 · This is the meaning of my dream (12:99–100)
   ===================================================================== */
const throneArt=(s,m,done)=>`<rect width="300" height="300" fill="#1d1530"/><rect width="300" height="300" fill="url(#zq)" opacity=".1"/>${done?`<circle cx="150" cy="150" r="160" fill="url(#pzglow)" opacity=".5"/>`:''}
 ${done?arc11.map(([x,y])=>star(x,(y-60)*.5+20,6)).join(''):''}
 <rect x="60" y="250" width="180" height="16" fill="#b8892f"/><rect x="80" y="236" width="140" height="16" fill="#c89a3a"/><path d="M100,236V140C100,110 200,110 200,140V236Z" fill="#7a1e3a" stroke="#e2ac46" stroke-width="4"/><path d="M90,236V170H110M210,236V170H190" stroke="#e2ac46" stroke-width="6" fill="none"/>
 ${s?`<circle cx="70" cy="150" r="16" fill="#ffe08a"/><circle cx="70" cy="150" r="44" fill="url(#pzglowS)"/>`:''}${m?`<path d="M232,134A16,16 0 1 0 232,166A13,16 0 1 1 232,134Z" fill="#eef2ff"/><circle cx="230" cy="150" r="40" fill="url(#pzglowS)" opacity=".6"/>`:''}`;
S.y_throne={label:T3('عرش في قصر مصر','A throne in the palace of Egypt','Een troon in het paleis van Egypte'),accept:{y_sun:'y_throneS',y_moon:'y_throneM'},art:throneArt(0,0,0)};
S.y_throneS={label:T3('العرش، والشمس إلى جانبه','The throne, with the sun beside it','De troon, met de zon ernaast'),accept:{y_moon:'y_throneSM'},art:throneArt(1,0,0)};
S.y_throneM={label:T3('العرش، والقمر إلى جانبه','The throne, with the moon beside it','De troon, met de maan ernaast'),accept:{y_sun:'y_throneSM'},art:throneArt(0,1,0)};
S.y_throneSM={label:T3('رفع أبويه على العرش: الشمس والقمر','He raised his parents on the throne: the sun and the moon','Hij hief zijn ouders op de troon: de zon en de maan'),ports:[{e:'t',at:150,k:'star'}],sink:1,power:[{k:'star',e:'t',to:'y_throneDone'}],art:throneArt(1,1,0)};
S.y_throneDone={label:T3('هذا تأويل رؤياي من قبل','This is the meaning of my dream of before','Dit is de uitleg van mijn droom van vroeger'),ports:[{e:'t',at:150,k:'star'}],sink:1,art:throneArt(1,1,1)};
S.y_houseOld={label:T3('البيت القديم في كنعان، خالٍ الآن','The old house in Canaan, empty now','Het oude huis in Kanaän, nu leeg'),art:bg('yho','#2b2a5e','#7a6a8a')+nightDunes()+stoneHouse('#1a1430',0)};

NurPZ.scenes(S);

/* ---------------------------- the chapters ---------------------------- */
const SRC=(ar,en,nl)=>T3('المصدر: '+ar,'Source: '+en,'Bron: '+nl);
NurPZ.add({id:'story-yusuf',subject:'story-yusuf',start:0,
 title:T3('يوسف: أحسن القصص','Yusuf: the best of stories','Yusuf: het mooiste verhaal'),
 levels:[
 {id:'y1',grid:[2,3],par:6,diff:0,reveal:'رؤيا',
  title:T3('الرؤيا','The dream','De droom'),
  beat:T3('في أرض كنعان، منذ زمن بعيد، نام صبيّ في بيت أبيه. وفي تلك الليلة رأى رؤيا عجيبة، فلمّا استيقظ أسرع إلى أبيه يعقوب ليخبره بها. اجمع ما رآه في السماء، وأدخله إلى نافذته.',
   'In the land of Canaan, long ago, a boy slept in his father’s house. That night he saw a wondrous dream, and when he woke he hurried to tell his father, Yaʿqub. Gather what he saw in the sky and bring it to his window.',
   'In het land Kanaän, lang geleden, sliep een jongen in het huis van zijn vader. Die nacht zag hij een wonderlijke droom, en toen hij wakker werd, haastte hij zich om het zijn vader Yaʿqub te vertellen. Verzamel wat hij aan de hemel zag en breng het naar zijn raam.'),
  cards:[{id:'stars',scene:'y_starsS',at:0},{id:'house',scene:'y_house',at:1},{id:'moon',scene:'y_moonC',at:2},{id:'sun',scene:'y_sun',at:3},{id:'lamp',scene:'y_lamp',at:4}],
  goal:{scene:{house:'y_dream'}},keep:['stars','house','moon','sun'],
  sol:[['move','house',4],['move','moon',5],['move','stars',1],['tap','stars'],['tap','moon']],
  hint:T3('البيت يحتاج ثلاثة أنوار: الشمس من جهة، والقمر من الجهة الأخرى، والكواكب من فوقه. اجمع النجوم المتفرّقة بالنقر عليها، وأزل السحابة عن القمر. السراج نور من الأرض، وليس ممّا رآه في السماء.',
   'The house needs three lights: the sun on one side, the moon on the other, and the stars above it. Gather the scattered stars by tapping them, and clear the cloud from the moon. The lamp is a light from the earth, not something he saw in the sky.',
   'Het huis heeft drie lichten nodig: de zon aan de ene kant, de maan aan de andere kant en de sterren erboven. Verzamel de verspreide sterren door erop te tikken en haal de wolk weg van de maan. De lamp is een licht van de aarde, niet iets wat hij aan de hemel zag.'),
  learn:{h:T3('رؤيا يوسف','Yusuf’s dream','De droom van Yusuf'),
   ar:'إِذْ قَالَ يُوسُفُ لِأَبِيهِ يَـٰٓأَبَتِ إِنِّي رَأَيْتُ أَحَدَ عَشَرَ كَوْكَبًا وَٱلشَّمْسَ وَٱلْقَمَرَ رَأَيْتُهُمْ لِي سَٰجِدِينَ',key:'رَأَيْتُهُمْ لِي سَٰجِدِينَ',
   tr:T3('','“When Yusuf said to his father: O my father, indeed I have seen eleven stars and the sun and the moon; I saw them prostrating to me.” (Qur’an 12:4)','“Toen Yusuf tegen zijn vader zei: o mijn vader, ik heb elf sterren gezien, en de zon en de maan; ik zag ze voor mij neerknielen.” (Koran 12:4)'),
   p:T3('جمعتَ ما رآه يوسف: أحد عشر كوكبًا والشمس والقمر. فقال له أبوه: «يَا بُنَيَّ لَا تَقْصُصْ رُؤْيَاكَ عَلَىٰ إِخْوَتِكَ فَيَكِيدُوا لَكَ كَيْدًا» (12:5). عرف يعقوب أن لهذه الرؤيا شأنًا، وخاف عليه من حسد إخوته. وبهذه الرؤيا تبدأ «أحسن القصص» (12:3).',
    'You gathered what Yusuf saw: eleven stars, the sun and the moon. His father told him: “O my son, do not tell your dream to your brothers, or they will plot against you” (12:5). Yaʿqub knew this dream meant something great, and he feared his sons’ jealousy. With this dream begins “the best of stories” (12:3).',
    'Je verzamelde wat Yusuf zag: elf sterren, de zon en de maan. Zijn vader zei tegen hem: “O mijn zoon, vertel je droom niet aan je broers, anders smeden ze een plan tegen je” (12:5). Yaʿqub wist dat deze droom iets groots betekende, en hij vreesde de jaloezie van zijn zonen. Met deze droom begint “het mooiste verhaal” (12:3).'),
   src:SRC('القرآن 12:3–5','Qur’an 12:3–5','Koran 12:3–5')}},
 {id:'y2',grid:[2,3],par:8,diff:1,reveal:'بشرى',
  title:T3('غيابة الجبّ','The bottom of the well','De bodem van de put'),
  beat:T3('غار الإخوة من محبّة أبيهم ليوسف، فأخذوه معهم وألقوه في بئر في الصحراء. لكنّ الله أوحى إليه ألّا يحزن. وبعد أيام اقتربت قافلة عطشى. ارسم لها الطريق إلى البئر، ثم دَلِّ الدلو.',
   'The brothers grew jealous of their father’s love for Yusuf. They took him with them and threw him into a well in the desert. But Allah inspired him not to grieve. Days later a thirsty caravan came near. Lay its road to the well, then let down the bucket.',
   'De broers werden jaloers op de liefde van hun vader voor Yusuf. Ze namen hem mee en wierpen hem in een put in de woestijn. Maar Allah gaf hem in om niet te treuren. Dagen later kwam een dorstige karavaan dichterbij. Leg de weg naar de put, en laat dan de emmer zakken.'),
  cards:[{id:'well',scene:'y_well',at:0},{id:'bend',scene:'y_rdLB',at:1},{id:'car',scene:'y_car',at:2},{id:'road',scene:'y_rdH',at:3},{id:'hill',scene:'y_rdHill',at:4}],
  goal:{scene:{well:'y_wellLow'}},keep:['well','car','road','bend'],
  sol:[['move','well',5],['move','car',0],['move','road',1],['move','bend',2],['zoom','well'],['tap','well']],
  hint:T3('القافلة في الأعلى يسارًا، والبئر في الأسفل يمينًا. صِل طريق القافلة بالبئر: طريق مستقيم ثم منعطف ينزل إليها. درب التلال أعلى من طريق القوافل، فلا يلتقي به. ثم اقترب من البئر وأنزل الدلو.',
   'The caravan goes top left and the well bottom right. Join the caravan’s road to the well: a straight road, then a bend that goes down to it. The hill path is higher than the caravan road, so it never meets it. Then look into the well and let down the bucket.',
   'De karavaan gaat linksboven en de put rechtsonder. Verbind de weg van de karavaan met de put: een rechte weg en dan een bocht die naar beneden gaat. Het heuvelpad ligt hoger dan de karavaanweg, dus ze sluiten niet aan. Kijk daarna in de put en laat de emmer zakken.'),
  learn:{h:T3('يا بشرى','Good news!','Goed nieuws!'),
   ar:'وَجَآءَتْ سَيَّارَةٌ فَأَرْسَلُواْ وَارِدَهُمْ فَأَدْلَىٰ دَلْوَهُۥۖ قَالَ يَٰبُشْرَىٰ هَٰذَا غُلَٰمٌ',key:'يَٰبُشْرَىٰ هَٰذَا غُلَٰمٌ',
   tr:T3('','“And there came a company of travellers; they sent their water-drawer, and he let down his bucket. He said: Good news! Here is a boy.” (Qur’an 12:19)','“En er kwam een groep reizigers; zij stuurden hun waterhaler, en hij liet zijn emmer zakken. Hij zei: Goed nieuws! Hier is een jongen.” (Koran 12:19)'),
   p:T3('أوصلتَ القافلة إلى البئر، وأدليتَ الدلو كما فعل واردهم. وقبل ذلك، حين كان يوسف في قاع البئر وحيدًا، أوحى الله إليه: «لَتُنَبِّئَنَّهُم بِأَمْرِهِمْ هَٰذَا وَهُمْ لَا يَشْعُرُونَ» (12:15). فكان في أشدّ لحظة وعدٌ بأن القصة لم تنتهِ.',
    'You brought the caravan to the well and let down the bucket, just as their water-drawer did. Before that, when Yusuf was alone at the bottom of the well, Allah inspired him: “You will surely tell them about this deed of theirs while they do not realise it” (12:15). In his hardest moment there was a promise that the story was not over.',
    'Je bracht de karavaan naar de put en liet de emmer zakken, net als hun waterhaler. Daarvoor, toen Yusuf alleen op de bodem van de put zat, gaf Allah hem in: “Jij zult hun zeker vertellen over deze daad van hen, terwijl zij het niet beseffen” (12:15). Op zijn zwaarste moment was er een belofte dat het verhaal nog niet voorbij was.'),
   src:SRC('القرآن 12:15 و12:19','Qur’an 12:15 and 12:19','Koran 12:15 en 12:19')}},
 {id:'y3',grid:[2,2],par:5,diff:0,reveal:'صبر',
  title:T3('دم كذب','False blood','Vals bloed'),
  beat:T3('عاد الإخوة إلى أبيهم في المساء يبكون، وقالوا إن الذئب أكل يوسف، وجاؤوا بقميصه عليه دم. أخرج القميص من الخيمة، وضعه على الطاولة، وانظر إليه في الضوء.',
   'The brothers came back to their father in the evening, weeping. They said a wolf had eaten Yusuf, and they brought his shirt with blood on it. Take the shirt out of the tent, lay it on the table, and look at it in the light.',
   'De broers kwamen ’s avonds huilend terug bij hun vader. Ze zeiden dat een wolf Yusuf had opgegeten, en ze brachten zijn hemd met bloed erop. Haal het hemd uit de tent, leg het op de tafel en bekijk het in het licht.'),
  cards:[{id:'tent',scene:'y_tent',at:0},{id:'table',scene:'y_table',at:1},{id:'lamp',scene:'y_lamp0',at:2},{id:'wolf',scene:'y_wolf',at:3}],
  goal:{scene:{table:'y_tableLit'}},keep:['table','lamp'],
  sol:[['zoom','tent'],['peel','tent','y_shirtR','table'],['tap','lamp'],['move','lamp',3]],
  hint:T3('ادخل الخيمة واسحب القميص منها إلى الطاولة. ثم أشعل السراج وضعه بجانب الطاولة. الذئب البعيد لم يقترب من أحد.',
   'Go into the tent and drag the shirt out onto the table. Then light the lamp and put it next to the table. The distant wolf never came near anyone.',
   'Ga de tent in en sleep het hemd naar de tafel. Steek dan de lamp aan en zet die naast de tafel. De wolf in de verte is bij niemand in de buurt gekomen.'),
  learn:{h:T3('فصبر جميل','Beautiful patience','Mooi geduld'),
   ar:'وَجَآءُو عَلَىٰ قَمِيصِهِۦ بِدَمٍ كَذِبٍۚ قَالَ بَلْ سَوَّلَتْ لَكُمْ أَنفُسُكُمْ أَمْرًاۖ فَصَبْرٌ جَمِيلٌۖ وَٱللَّهُ ٱلْمُسْتَعَانُ عَلَىٰ مَا تَصِفُونَ',key:'فَصَبْرٌ جَمِيلٌ',
   tr:T3('','“And they brought his shirt with false blood. He said: Rather, your souls have tempted you to something, so patience is most fitting. And Allah is the One whose help is sought against what you describe.” (Qur’an 12:18)','“En zij brachten zijn hemd met vals bloed. Hij zei: Nee, jullie zielen hebben jullie iets ingegeven; dus geduld is het mooiste. En Allah is Degene bij Wie hulp gezocht wordt tegen wat jullie beschrijven.” (Koran 12:18)'),
   p:T3('في الضوء رأيتَ ما رآه يعقوب: على القميص دم، لكن القميص سليم لم يُمزَّق. يذكر ابن كثير في تفسيره أنهم نسوا أن يمزّقوا القميص، ولهذا لم يصدّقهم نبيّ الله يعقوب. ومع ذلك لم يغضب ولم ييأس، بل قال: «فصبر جميل»، أي صبر لا شكوى فيه إلا إلى الله.',
    'In the light you saw what Yaʿqub saw: there was blood on the shirt, but the shirt was whole and not torn. Ibn Kathir notes in his tafsir that they forgot to tear the shirt, which is why the Prophet Yaʿqub did not believe them. Yet he did not rage or despair. He said: “beautiful patience”, a patience that complains to no one but Allah.',
    'In het licht zag je wat Yaʿqub zag: er zat bloed op het hemd, maar het hemd was heel en niet gescheurd. Ibn Kathir merkt in zijn tafsir op dat ze vergaten het hemd te scheuren, en daarom geloofde de profeet Yaʿqub hen niet. Toch werd hij niet woedend en wanhoopte hij niet. Hij zei: “mooi geduld”, een geduld dat bij niemand klaagt behalve bij Allah.'),
   src:SRC('القرآن 12:16–18؛ تفسير ابن كثير للآية 12:18','Qur’an 12:16–18; Tafsir Ibn Kathir on 12:18','Koran 12:16–18; Tafsir Ibn Kathir bij 12:18')}},
 {id:'y4',grid:[2,4],par:8,diff:1,reveal:'مصر',
  title:T3('دراهم معدودة','A few dirhams','Een paar dirhams'),
  beat:T3('أخذ أهل القافلة الصبيّ معهم وأخفوه كأنه بضاعة، وساروا به إلى مصر. هناك باعوه بثمن قليل، واشتراه رجل من كبار مصر. ضع الدراهم في الميزان، ثم أوصل القافلة عبر النيل إلى بيته.',
   'The caravan took the boy with them, hid him like goods for sale, and travelled to Egypt. There they sold him for a small price, and an important man of Egypt bought him. Put the coins on the balance, then bring the caravan across the Nile to his house.',
   'De karavaan nam de jongen mee, verborg hem als handelswaar en reisde naar Egypte. Daar verkochten ze hem voor een lage prijs, en een belangrijk man van Egypte kocht hem. Leg de munten op de weegschaal en breng de karavaan dan over de Nijl naar zijn huis.'),
  cards:[{id:'nile',scene:'y_nile0',at:0},{id:'home',scene:'y_egHouse',at:1},{id:'car',scene:'y_car2',at:2},{id:'purse',scene:'y_purse',at:3},{id:'road',scene:'y_rdH2',at:4},{id:'scale',scene:'y_scale',at:5},{id:'pyr',scene:'y_pyr',at:6}],
  goal:{scene:{home:'y_egHouseL',scale:'y_scaleSold'}},keep:['nile','home','car','road','scale'],
  sol:[['drop','purse','scale'],['move','home',3],['move','nile',2],['move','road',1],['tap','nile']],
  hint:T3('ضع الصرّة على الميزان. ثم رتّب الصفّ العلوي: القافلة، ثم طريق الصحراء، ثم النيل، ثم البيت. المعدّية على الضفة الأخرى: انقر عليها لتأتي.',
   'Put the purse on the balance. Then arrange the top row: the caravan, the desert road, the Nile, then the house. The ferry is on the far bank: tap it to bring it over.',
   'Leg de buidel op de weegschaal. Zet dan de bovenste rij op volgorde: de karavaan, de woestijnweg, de Nijl en dan het huis. De veerboot ligt aan de overkant: tik erop om hem te laten komen.'),
  learn:{h:T3('مكّنّا ليوسف في الأرض','We established Yusuf in the land','Wij vestigden Yusuf in het land'),
   ar:'وَقَالَ ٱلَّذِي ٱشْتَرَىٰهُ مِن مِّصْرَ لِٱمْرَأَتِهِۦٓ أَكْرِمِي مَثْوَىٰهُ عَسَىٰٓ أَن يَنفَعَنَآ أَوْ نَتَّخِذَهُۥ وَلَدًاۚ وَكَذَٰلِكَ مَكَّنَّا لِيُوسُفَ فِي ٱلْأَرْضِ',key:'وَكَذَٰلِكَ مَكَّنَّا لِيُوسُفَ فِي ٱلْأَرْضِ',
   tr:T3('','“And the one from Egypt who bought him said to his wife: Make his stay honourable; perhaps he will benefit us, or we will adopt him as a son. And thus We established Yusuf in the land.” (Qur’an 12:21)','“En degene uit Egypte die hem kocht, zei tegen zijn vrouw: Maak zijn verblijf aangenaam; misschien zal hij ons van nut zijn, of nemen wij hem aan als zoon. En zo vestigden Wij Yusuf in het land.” (Koran 12:21)'),
   p:T3('باعوه «بِثَمَنٍ بَخْسٍ دَرَاهِمَ مَعْدُودَةٍ» (12:20)، ولم يعرفوا قدره. لكنّ الرجل الذي اشتراه قال لامرأته: أكرمي مثواه. فالطريق الذي بدأ في قاع بئر انتهى في بيت كريم في مصر. وتكمل الآية: «وَاللَّهُ غَالِبٌ عَلَىٰ أَمْرِهِ وَلَٰكِنَّ أَكْثَرَ النَّاسِ لَا يَعْلَمُونَ».',
    'They sold him “for a low price, a few dirhams” (12:20), not knowing his worth. But the man who bought him told his wife: make his stay honourable. The road that began at the bottom of a well ended in an honoured home in Egypt. The verse goes on: “And Allah has full power over His affair, but most people do not know.”',
    'Ze verkochten hem “voor een lage prijs, een paar dirhams” (12:20), zonder zijn waarde te kennen. Maar de man die hem kocht, zei tegen zijn vrouw: maak zijn verblijf aangenaam. De weg die op de bodem van een put begon, eindigde in een geëerd huis in Egypte. Het vers gaat verder: “En Allah heeft volledige macht over Zijn zaak, maar de meeste mensen weten het niet.”'),
   src:SRC('القرآن 12:19–21','Qur’an 12:19–21','Koran 12:19–21')}},
 {id:'y5',grid:[2,3],par:8,diff:1,reveal:'سجن',
  title:T3('رؤيا السجينين','The two prisoners’ dreams','De dromen van de twee gevangenen'),
  beat:T3('ظُلم يوسف فدخل السجن، ودخل معه فتيان. في صباحٍ قصّ كلّ منهما رؤياه، وطلبا منه أن يفسّرها، لأنهما رأياه من المحسنين. انتظر الفجر في الزنزانة، ودَعْ نوره يكشف الرؤيين.',
   'Yusuf was wronged and put in prison, and two young men entered it with him. One morning each told him his dream and asked him to explain it, because they saw that he was one of those who do good. Wait for dawn in the cell, and let its light show both dreams.',
   'Yusuf werd onrecht aangedaan en kwam in de gevangenis, en twee jonge mannen kwamen met hem mee. Op een ochtend vertelde ieder hem zijn droom en vroeg om uitleg, omdat ze zagen dat hij iemand was die goed doet. Wacht in de cel op de dageraad en laat het licht beide dromen tonen.'),
  cards:[{id:'cell',scene:'y_cell',at:0},{id:'grape',scene:'y_dGrape',at:1},{id:'cup',scene:'y_cupE',at:2},{id:'bread',scene:'y_dBread',at:3}],
  goal:{powered:['grape','bread'],scene:{cup:'y_cupF'}},keep:['cell','grape','bread','cup'],
  sol:[['zoom','cell'],['tap','cell'],['up','cell'],['move','cell',4],['move','grape',5],['peel','grape','y_grapes','cup']],
  hint:T3('انظر من النافذة العالية وانتظر الفجر، ثم ارجع إلى الزنزانة. ضع الزنزانة بين الرؤيين ليصل الضوء إلى كلتيهما. ثم خذ العنب من الرؤيا الأولى إلى كأس الملك.',
   'Look out of the high window and wait for dawn, then step back into the cell. Put the cell between the two dreams so the light reaches both. Then take the grapes from the first dream to the king’s cup.',
   'Kijk door het hoge raam en wacht op de dageraad, ga dan terug naar de cel. Zet de cel tussen de twee dromen zodat het licht beide bereikt. Breng dan de druiven uit de eerste droom naar de beker van de koning.'),
  learn:{h:T3('من المحسنين','Of those who do good','Van hen die goed doen'),
   ar:'وَدَخَلَ مَعَهُ ٱلسِّجْنَ فَتَيَانِۖ قَالَ أَحَدُهُمَآ إِنِّيٓ أَرَىٰنِيٓ أَعْصِرُ خَمْرًاۖ وَقَالَ ٱلْأٓخَرُ إِنِّيٓ أَرَىٰنِيٓ أَحْمِلُ فَوْقَ رَأْسِي خُبْزًا تَأْكُلُ ٱلطَّيْرُ مِنْهُۖ نَبِّئْنَا بِتَأْوِيلِهِۦٓۖ إِنَّا نَرَىٰكَ مِنَ ٱلْمُحْسِنِينَ',key:'إِنَّا نَرَىٰكَ مِنَ ٱلْمُحْسِنِينَ',
   tr:T3('','“And two young men entered the prison with him. One of them said: I saw myself pressing grapes. The other said: I saw myself carrying bread on my head, from which the birds were eating. Tell us its meaning; we see that you are one of those who do good.” (Qur’an 12:36)','“En twee jonge mannen kwamen met hem de gevangenis in. De een zei: Ik zag mezelf druiven persen. De ander zei: Ik zag mezelf brood op mijn hoofd dragen, waarvan de vogels aten. Vertel ons de uitleg; wij zien dat jij iemand bent die goed doet.” (Koran 12:36)'),
   p:T3('قبل أن يفسّر يوسف الرؤيين، دعا صاحبيه إلى عبادة الله وحده: «أَأَرْبَابٌ مُّتَفَرِّقُونَ خَيْرٌ أَمِ اللَّهُ الْوَاحِدُ الْقَهَّارُ» (12:39). ثم أخبر صاحب العنب أنه سيعود يسقي سيّده، وهو ما فعلتَه حين وضعت العنب في كأس الملك. وطلب منه أن يذكره عند الملك، لكنه نسي سنين (12:41–42).',
    'Before explaining the dreams, Yusuf called his two companions to worship Allah alone: “Are many separate lords better, or Allah, the One, the Prevailing?” (12:39). Then he told the man who pressed grapes that he would again pour drink for his master, which is what you did when you put the grapes into the king’s cup. He asked him to mention him to the king, but the man forgot for some years (12:41–42).',
    'Voordat Yusuf de dromen uitlegde, riep hij zijn twee metgezellen op om alleen Allah te aanbidden: “Zijn vele aparte heren beter, of Allah, de Ene, de Overweldigende?” (12:39). Daarna vertelde hij de man die druiven perste dat hij zijn heer weer te drinken zou geven, en dat deed jij toen je de druiven in de beker van de koning legde. Hij vroeg hem om hem bij de koning te noemen, maar de man vergat het enkele jaren (12:41–42).'),
   src:SRC('القرآن 12:36–42','Qur’an 12:36–42','Koran 12:36–42')}},
 {id:'y6',grid:[2,4],par:7,diff:2,reveal:'سبع',
  title:T3('رؤيا الملك','The king’s dream','De droom van de koning'),
  beat:T3('بعد سنين رأى ملك مصر رؤيا حيّرت كل من حوله: سبع بقرات سمان تأكلهنّ سبع عجاف، وسبع سنبلات خضر وأُخر يابسات. عندها تذكّر الساقي يوسف. اجمع كل بقرات مع سنابلها، ثم رتّب السنين كما جاءت في التفسير.',
   'Years later the king of Egypt saw a dream that puzzled everyone around him: seven fat cows eaten by seven lean ones, and seven green ears of grain and others dry. Then the cupbearer remembered Yusuf. Join each herd of cows with its ears of grain, then put the years in the order of the explanation.',
   'Jaren later zag de koning van Egypte een droom die iedereen om hem heen verbaasde: zeven vette koeien die door zeven magere werden opgegeten, en zeven groene aren en andere droge. Toen herinnerde de schenker zich Yusuf. Voeg elke kudde koeien bij haar aren en zet de jaren in de volgorde van de uitleg.'),
  cards:[{id:'rain',scene:'y_rain',at:0},{id:'fat',scene:'y_fat',at:1},{id:'king',scene:'y_kDream',at:2},{id:'dry',scene:'y_dry',at:3},{id:'green',scene:'y_green',at:4},{id:'lean',scene:'y_lean',at:5}],
  goal:{powered:['rain']},
  sol:[['drop','fat','green'],['drop','lean','dry'],['move','king',0],['move','dry',2],['move','green',1],['move','rain',3]],
  hint:T3('البقرات السمان مع السنبلات الخضر تصير سنين الخصب، والعجاف مع اليابسات سنين الشدّة. ثم ابدأ من رؤيا الملك: سنين الخصب، ثم سنين الشدّة، ثم عام الغيث. انظر إلى ارتفاع العلامات على الحواف.',
   'The fat cows with the green ears become the years of plenty; the lean cows with the dry ears become the hard years. Then start from the king’s dream: the years of plenty, then the hard years, then the year of rain. Watch the height of the marks on the edges.',
   'De vette koeien met de groene aren worden de jaren van overvloed; de magere koeien met de droge aren worden de harde jaren. Begin dan bij de droom van de koning: de jaren van overvloed, dan de harde jaren, dan het jaar van regen. Let op de hoogte van de tekens aan de randen.'),
  learn:{h:T3('سبع وسبع','Seven and seven','Zeven en zeven'),
   ar:'وَقَالَ ٱلْمَلِكُ إِنِّيٓ أَرَىٰ سَبْعَ بَقَرَٰتٍ سِمَانٍ يَأْكُلُهُنَّ سَبْعٌ عِجَافٌ وَسَبْعَ سُنۢبُلَٰتٍ خُضْرٍ وَأُخَرَ يَابِسَٰتٍ',key:'سَبْعَ بَقَرَٰتٍ سِمَانٍ يَأْكُلُهُنَّ سَبْعٌ عِجَافٌ',
   tr:T3('','“And the king said: Indeed, I have seen seven fat cows being eaten by seven lean ones, and seven green ears of grain and others dry.” (Qur’an 12:43)','“En de koning zei: Ik heb zeven vette koeien gezien die door zeven magere werden opgegeten, en zeven groene aren en andere droge.” (Koran 12:43)'),
   p:T3('رتّبتَ السنين كما فسّرها يوسف: سبع سنين يُزرع فيها بجدّ، ثم سبع شداد تأكل ما خُزن لها، ثم عام فيه يُغاث الناس وفيه يعصرون (12:47–49). ولم يطلب يوسف شيئًا لنفسه حين فسّر الرؤيا، بل أعطى الحلّ للناس جميعًا.',
    'You put the years in the order Yusuf explained: seven years of steady sowing, then seven hard years that eat what was stored for them, then a year in which people are given rain and press their fruit (12:47–49). Yusuf asked nothing for himself when he explained the dream; he gave the answer to everyone.',
    'Je zette de jaren in de volgorde die Yusuf uitlegde: zeven jaar van ijverig zaaien, dan zeven harde jaren die opeten wat voor hen was opgeslagen, dan een jaar waarin de mensen regen krijgen en hun vruchten persen (12:47–49). Yusuf vroeg niets voor zichzelf toen hij de droom uitlegde; hij gaf het antwoord aan iedereen.'),
   src:SRC('القرآن 12:43–49','Qur’an 12:43–49','Koran 12:43–49')}},
 {id:'y7',grid:[2,3],par:9,diff:2,reveal:'سنبل',
  title:T3('فذروه في سنبله','Leave it in its ears','Laat het in de aar'),
  beat:T3('جعل الملكُ يوسفَ على خزائن الأرض. فبدأ العمل كما فسّر الرؤيا: يُروى الحقل، ويُزرع، ويُحصد، ثم يُخزن الحبّ في سنبله لسنين القحط. اسقِ الحقل، واحصده، واملأ المخازن، ثم أوصل الحبّ إلى المدينة الجائعة.',
   'The king put Yusuf in charge of the storehouses of the land. The work began just as he had explained the dream: water the field, sow it, harvest it, then store the grain in its ears for the years of famine. Water the field, harvest it, fill the granaries, then bring the grain to the hungry city.',
   'De koning gaf Yusuf de leiding over de voorraadschuren van het land. Het werk begon precies zoals hij de droom had uitgelegd: het veld bevloeien, zaaien, oogsten, en het graan in de aar opslaan voor de jaren van hongersnood. Bevloei het veld, oogst het, vul de schuren en breng het graan dan naar de hongerige stad.'),
  cards:[{id:'gran',scene:'y_gran',at:0},{id:'nile',scene:'y_nileS',at:1},{id:'city',scene:'y_city',at:2},{id:'field',scene:'y_field0',at:3},{id:'track',scene:'y_track',at:4},{id:'thresh',scene:'y_thresh',at:5}],
  goal:{powered:['city']},keep:['gran','nile','field','track','city'],
  sol:[['move','nile',0],['move','field',1],['tap','field'],['tap','field'],['peel','field','y_sheaf','gran'],['move','gran',2],['move','city',4],['move','track',5]],
  hint:T3('ضع النيل بجانب الحقل ليرويه، ثم انقر على الحقل حتى يصفرّ الحصاد. اسحب الحزمة إلى المخازن كما هي، فالحبّ يبقى في سنبله. ثم صِل المخازن بالمدينة عبر طريق العربات.',
   'Put the Nile next to the field to water it, then tap the field until the harvest turns golden. Drag the sheaf into the granaries as it is: the grain stays in its ears. Then join the granaries to the city by the cart track.',
   'Zet de Nijl naast het veld om het te bevloeien en tik dan op het veld tot de oogst goud kleurt. Sleep de schoof zoals hij is naar de schuren: het graan blijft in de aar. Verbind dan de schuren met de stad via het karrenspoor.'),
  learn:{h:T3('الحبّ في سنبله','The grain in its ears','Het graan in de aar'),
   ar:'قَالَ تَزْرَعُونَ سَبْعَ سِنِينَ دَأَبًا فَمَا حَصَدتُّمْ فَذَرُوهُ فِي سُنۢبُلِهِۦٓ إِلَّا قَلِيلًا مِّمَّا تَأْكُلُونَ',key:'فَذَرُوهُ فِي سُنۢبُلِهِۦٓ',
   tr:T3('','“He said: You will sow for seven years in a row; then what you harvest, leave it in its ears, except a little from which you eat.” (Qur’an 12:47)','“Hij zei: Jullie zullen zeven jaar achter elkaar zaaien; laat wat jullie oogsten in de aar, behalve een beetje waarvan jullie eten.” (Koran 12:47)'),
   p:T3('لم تَدُس الحبّ في البيدر، بل خزنته في سنبله كما أمر يوسف. قال ابن كثير: ليكون أبقى له وأحفظ. فلمّا جاءت السنون الشداد وجد الناس طعامًا، وجاء الناس من البلاد المجاورة يطلبون الحبّ، ومنهم إخوة يوسف (12:58).',
    'You did not beat the grain out on the threshing floor; you stored it in its ears, as Yusuf instructed. Ibn Kathir explains: so that it keeps longer and better. When the hard years came, people had food, and people came from neighbouring lands asking for grain, among them Yusuf’s brothers (12:58).',
    'Je sloeg het graan niet uit op de dorsvloer; je bewaarde het in de aar, zoals Yusuf opdroeg. Ibn Kathir legt uit: zodat het langer en beter bewaard blijft. Toen de harde jaren kwamen, hadden de mensen voedsel, en uit de buurlanden kwamen mensen om graan vragen, onder wie de broers van Yusuf (12:58).'),
   src:SRC('القرآن 12:47–48 و12:58؛ تفسير ابن كثير للآية 12:47','Qur’an 12:47–48 and 12:58; Tafsir Ibn Kathir on 12:47','Koran 12:47–48 en 12:58; Tafsir Ibn Kathir bij 12:47')}},
 {id:'y8',grid:[2,3],par:8,diff:2,reveal:'سقاية',
  title:T3('السقاية في رحل أخيه','The cup in his brother’s bag','De beker in de zak van zijn broer'),
  beat:T3('جاء الإخوة إلى مصر يطلبون الطعام، فعرفهم يوسف وهم لا يعرفونه. وفي المرة الثانية جاؤوا معهم بأخيه الأصغر. ضمّه يوسف إليه وقال له: إني أنا أخوك. ثم دبّر أمرًا ليبقى أخوه معه. خبّئ السقاية، ثم دَع المنادي يفتّش الأوعية بالترتيب.',
   'The brothers came to Egypt asking for food. Yusuf knew them, but they did not know him. The second time they brought his younger brother with them. Yusuf drew him close and told him: I am your brother. Then he made a plan so that his brother could stay. Hide the cup, then let the herald search the bags in order.',
   'De broers kwamen naar Egypte om voedsel te vragen. Yusuf herkende hen, maar zij herkenden hem niet. De tweede keer brachten ze zijn jongere broer mee. Yusuf nam hem bij zich en zei: Ik ben je broer. Toen bedacht hij een plan zodat zijn broer kon blijven. Verstop de beker en laat dan de heraut de zakken op volgorde doorzoeken.'),
  cards:[{id:'bagB',scene:'y_bagB',at:0},{id:'hall',scene:'y_hall',at:1},{id:'herald',scene:'y_herald',at:2},{id:'bags',scene:'y_bags',at:3},{id:'sacks',scene:'y_sacks',at:4}],
  goal:{scene:{bagB:'y_bagBF'}},keep:['bagB','herald','bags'],
  sol:[['zoom','hall'],['peel','hall','y_cupK','bagB'],['tap','herald'],['move','bagB',5],['move','herald',3],['move','bags',4]],
  hint:T3('ادخل القاعة واقترب من الطاولة، واسحب السقاية إلى وعاء الأخ الأصغر. ثم انقر على المنادي ليؤذّن. يبدأ التفتيش بأوعية الإخوة قبل وعاء أخيه: المنادي، ثم جمال الإخوة، ثم جمل الأخ.',
   'Go into the hall, look closer at the table, and drag the cup into the younger brother’s bag. Then tap the herald so he calls out. The search begins with the brothers’ bags before his brother’s bag: the herald, then the brothers’ camels, then the brother’s camel.',
   'Ga de zaal in, kijk beter naar de tafel en sleep de beker naar de zak van de jongere broer. Tik dan op de heraut zodat hij roept. Het zoeken begint bij de zakken van de broers, vóór de zak van zijn broer: de heraut, dan de kamelen van de broers, dan de kameel van de broer.'),
  learn:{h:T3('كذلك كدنا ليوسف','Thus did We plan for Yusuf','Zo maakten Wij een plan voor Yusuf'),
   ar:'فَلَمَّا جَهَّزَهُم بِجَهَازِهِمْ جَعَلَ ٱلسِّقَايَةَ فِي رَحْلِ أَخِيهِ ثُمَّ أَذَّنَ مُؤَذِّنٌ أَيَّتُهَا ٱلْعِيرُ إِنَّكُمْ لَسَٰرِقُونَ',key:'جَعَلَ ٱلسِّقَايَةَ فِي رَحْلِ أَخِيهِ',
   tr:T3('','“So when he had furnished them with their supplies, he put the cup into his brother’s bag. Then a herald called out: O caravan, you are surely thieves.” (Qur’an 12:70)','“Toen hij hen van hun voorraad had voorzien, legde hij de beker in de zak van zijn broer. Toen riep een heraut: O karavaan, jullie zijn zeker dieven.” (Koran 12:70)'),
   p:T3('خبّأتَ السقاية كما فعل يوسف، ثم فُتّشت الأوعية بالترتيب الذي ذكره القرآن: «فَبَدَأَ بِأَوْعِيَتِهِمْ قَبْلَ وِعَاءِ أَخِيهِ ثُمَّ اسْتَخْرَجَهَا مِن وِعَاءِ أَخِيهِ» (12:76). لم يكن ذلك ظلمًا لأخيه، فقد أخبره يوسف من قبل أنه أخوه (12:69)، وكان التدبير ليبقى معه. «كَذَٰلِكَ كِدْنَا لِيُوسُفَ».',
    'You hid the cup as Yusuf did, and the bags were searched in the order the Qur’an gives: “He began with their bags before his brother’s bag, then brought it out of his brother’s bag” (12:76). It was no wrong to his brother: Yusuf had already told him that he was his brother (12:69), and the plan was so that he could stay with him. “Thus did We plan for Yusuf.”',
    'Je verstopte de beker zoals Yusuf deed, en de zakken werden doorzocht in de volgorde die de Koran noemt: “Hij begon met hun zakken vóór de zak van zijn broer, en haalde hem toen uit de zak van zijn broer” (12:76). Het was geen onrecht tegenover zijn broer: Yusuf had hem al verteld dat hij zijn broer was (12:69), en het plan was zodat hij bij hem kon blijven. “Zo maakten Wij een plan voor Yusuf.”'),
   src:SRC('القرآن 12:58–76','Qur’an 12:58–76','Koran 12:58–76')}},
 {id:'y9',grid:[3,3],par:11,diff:2,reveal:'ريح',
  title:T3('ريح يوسف','The scent of Yusuf','De geur van Yusuf'),
  beat:T3('بكى يعقوب على يوسف حتى ابيضّت عيناه من الحزن، لكنه لم ييأس من رَوح الله. وفي مصر عرف الإخوة أخاهم أخيرًا، فعفا عنهم وقال: لا تثريب عليكم اليوم. ثم أعطاهم قميصه. ضع القميص مع القافلة، وارسم طريق الريح عبر الصحراء إلى بيت أبيه.',
   'Yaʿqub wept for Yusuf until his eyes turned white with grief, but he never despaired of Allah’s mercy. In Egypt the brothers finally knew their brother. He forgave them and said: No blame on you today. Then he gave them his shirt. Put the shirt with the caravan, and lay the wind’s path across the desert to his father’s house.',
   'Yaʿqub huilde om Yusuf tot zijn ogen wit werden van verdriet, maar hij wanhoopte nooit aan Allahs barmhartigheid. In Egypte herkenden de broers eindelijk hun broer. Hij vergaf hen en zei: Geen verwijt op jullie vandaag. Toen gaf hij hun zijn hemd. Geef het hemd mee met de karavaan en leg de weg van de wind door de woestijn naar het huis van zijn vader.'),
  cards:[{id:'canaan',scene:'y_canaan',at:0},{id:'v',scene:'y_sV',at:1},{id:'ward',scene:'y_ward',at:2},{id:'h',scene:'y_sH',at:3},{id:'car',scene:'y_car3',at:4},{id:'lt',scene:'y_sLT',at:5},{id:'tl',scene:'y_sTL',at:6},{id:'lb',scene:'y_sLB',at:7},{id:'rb',scene:'y_sRB',at:8}],
  goal:{powered:['canaan']},keep:['canaan','car','h','lb','v','tl'],
  sol:[['peel','ward','y_shirtY','car'],['move','car',0],['move','h',1],['move','lb',2],['move','v',5],['move','tl',8],['move','canaan',7]],
  hint:T3('خذ القميص من الحامل وضعه مع القافلة. القافلة في الزاوية العليا اليسرى، وبيت يعقوب في وسط الصف الأخير. اتبع الريح: إلى اليمين، ثم إلى الأسفل، ثم إلى اليسار حتى تصل إلى البيت.',
   'Take the shirt off the stand and put it with the caravan. The caravan goes in the top-left corner and Yaʿqub’s house in the middle of the bottom row. Follow the wind: to the right, then down, then left until it reaches the house.',
   'Haal het hemd van de standaard en geef het mee met de karavaan. De karavaan gaat in de hoek linksboven en het huis van Yaʿqub in het midden van de onderste rij. Volg de wind: naar rechts, dan naar beneden, dan naar links tot hij het huis bereikt.'),
  learn:{h:T3('إني لأجد ريح يوسف','I find the scent of Yusuf','Ik ruik de geur van Yusuf'),
   ar:'وَلَمَّا فَصَلَتِ ٱلْعِيرُ قَالَ أَبُوهُمْ إِنِّي لَأَجِدُ رِيحَ يُوسُفَۖ لَوْلَآ أَن تُفَنِّدُونِ',key:'إِنِّي لَأَجِدُ رِيحَ يُوسُفَ',
   tr:T3('','“And when the caravan set out, their father said: Indeed, I find the scent of Yusuf, if only you would not think me senile.” (Qur’an 12:94)','“En toen de karavaan vertrok, zei hun vader: Ik ruik de geur van Yusuf, als jullie mij maar niet voor seniel zouden houden.” (Koran 12:94)'),
   p:T3('ما إن خرجت القافلة من مصر حتى وجد يعقوب ريح يوسف من مسافة بعيدة. ولمّا وصل البشير ألقى القميص على وجهه فارتدّ بصيرًا، فقال: «أَلَمْ أَقُل لَّكُمْ إِنِّي أَعْلَمُ مِنَ اللَّهِ مَا لَا تَعْلَمُونَ» (12:96). قبل ذلك قال لأبنائه: «وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ» (12:87).',
    'As soon as the caravan left Egypt, Yaʿqub found the scent of Yusuf from far away. When the bearer of good news arrived, he cast the shirt over his face and he could see again. He said: “Did I not tell you that I know from Allah what you do not know?” (12:96). Before that he had told his sons: “Do not despair of the mercy of Allah” (12:87).',
    'Zodra de karavaan Egypte verliet, rook Yaʿqub de geur van Yusuf van ver weg. Toen de brenger van goed nieuws aankwam, legde hij het hemd over zijn gezicht en kon hij weer zien. Hij zei: “Heb ik jullie niet gezegd dat ik van Allah weet wat jullie niet weten?” (12:96). Daarvoor had hij zijn zonen gezegd: “Wanhoop niet aan de barmhartigheid van Allah” (12:87).'),
   src:SRC('القرآن 12:84–96','Qur’an 12:84–96','Koran 12:84–96')}},
 {id:'y10',grid:[2,3],par:8,diff:1,reveal:'حقّ',
  title:T3('تأويل الرؤيا','The dream comes true','De droom wordt waar'),
  beat:T3('جاء يعقوب وأهله كلّهم من البادية إلى مصر. رفع يوسف أبويه على العرش، وتذكّر رؤيا الصبيّ في كنعان قبل سنين طويلة. أعِد الشمس والقمر والكواكب إلى مكانها، فهذه المرة ليست رؤيا.',
   'Yaʿqub and all his family came from the desert to Egypt. Yusuf raised his parents onto the throne, and remembered the boy’s dream in Canaan so many years before. Bring the sun, the moon and the stars back to their places: this time it is not a dream.',
   'Yaʿqub en zijn hele familie kwamen uit de woestijn naar Egypte. Yusuf hief zijn ouders op de troon en dacht terug aan de droom van de jongen in Kanaän, zoveel jaren eerder. Breng de zon, de maan en de sterren terug naar hun plaats: dit keer is het geen droom.'),
  cards:[{id:'throne',scene:'y_throne',at:0},{id:'moon',scene:'y_moonC',at:1},{id:'sun',scene:'y_sun',at:2},{id:'stars',scene:'y_starsS',at:3},{id:'old',scene:'y_houseOld',at:4}],
  goal:{scene:{throne:'y_throneDone'}},keep:['throne','stars'],
  sol:[['tap','moon'],['drop','moon','throne'],['drop','sun','throne'],['tap','stars'],['move','throne',4],['move','stars',1]],
  hint:T3('أزل السحابة عن القمر. ضع الشمس والقمر على العرش، فهما أبواه. ثم اجمع الكواكب الأحد عشر وضعها فوق العرش.',
   'Clear the cloud from the moon. Put the sun and the moon on the throne: they are his parents. Then gather the eleven stars and put them above the throne.',
   'Haal de wolk weg van de maan. Zet de zon en de maan op de troon: zij zijn zijn ouders. Verzamel dan de elf sterren en zet ze boven de troon.'),
  learn:{h:T3('قد جعلها ربّي حقًّا','My Lord has made it true','Mijn Heer heeft hem waargemaakt'),
   ar:'وَرَفَعَ أَبَوَيْهِ عَلَى ٱلْعَرْشِ وَخَرُّواْ لَهُۥ سُجَّدًاۖ وَقَالَ يَـٰٓأَبَتِ هَٰذَا تَأْوِيلُ رُءْيَٰيَ مِن قَبْلُ قَدْ جَعَلَهَا رَبِّي حَقًّاۖ',key:'هَٰذَا تَأْوِيلُ رُءْيَٰيَ مِن قَبْلُ',
   tr:T3('','“And he raised his parents upon the throne, and they bowed down before him. And he said: O my father, this is the meaning of my dream of before. My Lord has made it true.” (Qur’an 12:100)','“En hij hief zijn ouders op de troon, en zij bogen voor hem neer. En hij zei: O mijn vader, dit is de uitleg van mijn droom van vroeger. Mijn Heer heeft hem waargemaakt.” (Koran 12:100)'),
   p:T3('عادت الشمس والقمر والكواكب الأحد عشر كما في الفصل الأول، لكنها الآن حقيقة: أبواه وإخوته الأحد عشر. يذكر ابن كثير أن السجود تحيةً للكبير كان مباحًا في شرائع من قبلنا، ثم حُرِّم في شريعتنا، فلا سجود إلا لله. وختم يوسف بالدعاء: «تَوَفَّنِي مُسْلِمًا وَأَلْحِقْنِي بِالصَّالِحِينَ» (12:101).',
    'The sun, the moon and the eleven stars came back as in the first chapter, but now they are real: his parents and his eleven brothers. Ibn Kathir notes that bowing down to greet a person of rank was allowed in the laws before ours, and was later forbidden in our law: prostration is for Allah alone. Yusuf ended with a prayer: “Let me die as a Muslim and join me with the righteous” (12:101).',
    'De zon, de maan en de elf sterren kwamen terug zoals in het eerste hoofdstuk, maar nu zijn ze echt: zijn ouders en zijn elf broers. Ibn Kathir merkt op dat neerbuigen als groet voor iemand van aanzien toegestaan was in de wetten vóór de onze, en later verboden werd in onze wet: neerknielen is alleen voor Allah. Yusuf eindigde met een smeekbede: “Laat mij sterven als moslim en voeg mij bij de rechtschapenen” (12:101).'),
   src:SRC('القرآن 12:99–101؛ تفسير ابن كثير للآية 12:100','Qur’an 12:99–101; Tafsir Ibn Kathir on 12:100','Koran 12:99–101; Tafsir Ibn Kathir bij 12:100')}}
 ]});
})();
