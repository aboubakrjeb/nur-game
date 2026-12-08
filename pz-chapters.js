/* Nūr puzzle content (pz-chapters.js)
   Everything here is data for pz-engine.js: scenes (art + behaviour) and chapters (levels).
   To add a chapter for a subject, register its scenes with NurPZ.scenes({...}) and call NurPZ.add({...}).
   Facts used in the lessons were checked against the sources named in each lesson's "src". */
(function(){
'use strict';
if(!window.NurPZ)return;
const G='#e2ac46',IV='#f1e6c9',TE='#b8542e',TL='#147a72',LA='#1d3f86',INK='#120c18';
const f=n=>n.toFixed(1);
const star8=(cx,cy,r,k=.765)=>{let p=[];for(let i=0;i<16;i++){const a=Math.PI/8*i-Math.PI/2,rr=i%2?r*k:r;p.push(f(cx+rr*Math.cos(a))+','+f(cy+rr*Math.sin(a)))}return p.join(' ')};
const arch=(x,sy,w,by)=>{const R=w*.58;return `M${x},${by}V${sy}A${f(R)},${f(R)} 0 1 1 ${x+w},${sy}V${by}Z`};
const T3=(ar,en,nl)=>({ar,en,nl});
const AR=(x,y,s,txt,fill,extra='')=>`<text x="${x}" y="${y}" font-family="Amiri,serif" font-weight="700" font-size="${s}" fill="${fill}" direction="rtl" ${extra}>${txt}</text>`;

/* =====================================================================
   ISLAMIC STUDIES · Chapter "The keeper of time" (al-muwaqqit)
   The sun panel, a sundial rod, a minaret, the Kaaba and a prayer hall.
   Light from the sun panel enters a neighbouring panel at the height where the sun stands,
   so where you put the sky, and when, decides what shadow falls.
   ===================================================================== */
const SKY=[
 {n:'sky0',sun:[42,226],p:{e:'r',at:230},top:'#22306a',bot:'#f0965a',lab:T3('السماء عند الشروق','The sky at sunrise','De lucht bij zonsopgang')},
 {n:'sky1',sun:[72,110],p:{e:'r',at:110},top:'#2c6db0',bot:'#bfe0f0',lab:T3('السماء في الضحى','The sky in mid-morning','De lucht in de ochtend')},
 {n:'sky2',sun:[150,60],p:{e:'b',at:150},top:'#2a78c0',bot:'#d4ecf6',lab:T3('السماء عند الزوال','The sky at midday','De lucht om het middaguur')},
 {n:'sky3',sun:[228,150],p:{e:'l',at:150},top:'#3d77b0',bot:'#f2d79a',lab:T3('السماء بعد الظهر','The sky in the afternoon','De lucht in de namiddag')},
 {n:'sky4',sun:[258,226],p:{e:'l',at:230},top:'#3a2350',bot:'#f07a3a',lab:T3('السماء عند الغروب','The sky at sunset','De lucht bij zonsondergang')},
 {n:'sky5',top:'#060c24',bot:'#1b3170',lab:T3('السماء في الليل','The sky at night','De lucht in de nacht')}];
const city=`<g fill="#0b1022"><path d="M0,300V258H40V250H70V262H100V246H128V300Z"/><rect x="196" y="190" width="26" height="110"/><rect x="200" y="176" width="18" height="16"/><path d="M200,176L209,164L218,176Z"/><path d="M150,300V256C150,238 170,230 180,226C190,230 210,238 210,256V300Z"/><path d="M222,300V252H262V244H300V300Z"/></g>
 <g fill="#f0bf55" opacity=".55"><rect x="206" y="200" width="6" height="12" rx="3"/><rect x="60" y="270" width="6" height="10" rx="3"/><rect x="240" y="266" width="6" height="10" rx="3"/></g>`;
function skyArt(s){const g=`sg_${s.n}`;let o=`<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.top}"/><stop offset="1" stop-color="${s.bot}"/></linearGradient></defs><rect width="300" height="300" fill="url(#${g})"/>`;
 o+=SKY.filter(x=>x.sun).map(x=>`<circle cx="${x.sun[0]}" cy="${x.sun[1]}" r="3" fill="#fff6d0" opacity=".45"/>`).join('');
 if(s.sun){const [x,y]=s.sun,e=s.p.e,to=e==='r'?[300,s.p.at]:e==='l'?[0,s.p.at]:[150,300];
  o+=`<line x1="${x}" y1="${y}" x2="${to[0]}" y2="${to[1]}" stroke="#fff1c4" stroke-width="10" stroke-opacity=".28" stroke-linecap="round"/><line x1="${x}" y1="${y}" x2="${to[0]}" y2="${to[1]}" stroke="#fff6d0" stroke-width="2.5" stroke-opacity=".8"/>
  <circle cx="${x}" cy="${y}" r="44" fill="url(#halo)"/><circle cx="${x}" cy="${y}" r="20" fill="#ffe08a" stroke="#fff6d0" stroke-width="3"/>`}
 else{let st='';for(let i=0;i<40;i++){const a=(i*137.5)%300,b=(i*71.3)%230;st+=`<circle cx="${f(a)}" cy="${f(b)}" r="${(i%3)*.5+.6}" fill="#f6e7b8" opacity="${.3+(i%5)*.12}"/>`}
  o+=st+`<path transform="rotate(-20 150 90)" fill="#f7d27c" d="M150,62A28,28 0 0 0 150,118A36,36 0 0 1 150,62Z"/>`}
 return o+city}
const SC={};
SKY.forEach((s,i)=>{const nx=SKY[(i+1)%SKY.length].n;
 SC[s.n]={label:s.lab,art:skyArt(s),src:s.sun?['sun']:[],ports:s.sun?[{...s.p,k:'sun'}]:[],tap:[{x:s.sun?s.sun[0]:150,y:s.sun?s.sun[1]:90,r:46,set:nx}]}});

/* the sundial rod, seen from the side. Rod 100 high, base at y=232. */
const wall=`<rect width="300" height="300" fill="#e7d5ad"/><rect y="176" width="300" height="56" fill="url(#z1)" opacity=".9"/><rect y="172" width="300" height="5" fill="${TE}"/>
 <rect y="232" width="300" height="68" fill="#cdb98f"/><rect y="232" width="300" height="68" fill="url(#z2)" opacity=".35"/><rect y="231" width="300" height="3" fill="#8a6a2a"/>`;
const rod=`<ellipse cx="150" cy="234" rx="18" ry="5" fill="#6b5226"/><rect x="146" y="132" width="8" height="101" fill="#b8892f" stroke="#7a5a1c"/><circle cx="150" cy="130" r="6" fill="${G}" stroke="#7a5a1c"/>`;
const SH={noon:'M142,233L158,233L166,266L134,266Z',morn:'M154,231L222,234L222,246L154,246Z',rise:'M154,231L300,233L300,246L154,246Z',asr:'M146,231L30,234L30,246L146,246Z',set:'M146,231L0,233L0,246L146,246Z'};
const ENTRY={noon:[150,0],morn:[0,110],rise:[0,230],asr:[300,150],set:[300,230]};
function dialArt(marked,state,call){let o=wall;
 if(marked)o+=`<line x1="30" y1="226" x2="30" y2="248" stroke="${state==='asr'?'#fff1c4':G}" stroke-width="${state==='asr'?5:3}"/><rect x="30" y="242" width="100" height="5" fill="#8a6a2a" opacity=".55" rx="2"/><line x1="130" y1="240" x2="130" y2="250" stroke="#8a6a2a" stroke-width="2"/>`+AR(30,276,22,'العصر',state==='asr'?INK:'#7a5a1c','text-anchor="middle"');
 if(state){const [x,y]=ENTRY[state];o+=`<line x1="${x}" y1="${y}" x2="150" y2="130" stroke="#fff6d0" stroke-width="8" stroke-opacity=".35"/><line x1="${x}" y1="${y}" x2="150" y2="130" stroke="#fff1c4" stroke-width="2"/><path d="${SH[state]}" fill="#2a1d14" opacity=".6"/>`}
 o+=rod;if(call)o+=`<path d="M150,128C150,200 60,250 0,270M150,128C150,200 240,250 300,270${call==='a'?'M150,128C150,220 150,260 150,300':''}" fill="none" stroke="#7fe0c9" stroke-width="2.5" stroke-dasharray="4 8" opacity=".9"/>`;
 return o}
const SUNP=[{e:'t',at:150,k:'sun'},{e:'l',at:110,k:'sun'},{e:'l',at:230,k:'sun'},{e:'r',at:150,k:'sun'},{e:'r',at:230,k:'sun'}];
const DPOW=pfx=>[{k:'sun',e:'t',to:pfx+'Noon'},{k:'sun',e:'l',at:110,to:pfx+'Morn'},{k:'sun',e:'l',at:230,to:pfx+'Rise'},{k:'sun',e:'r',at:150,to:pfx+'Asr'},{k:'sun',e:'r',at:230,to:pfx+'Set'}];
const dLab=T3('مِزْوَلة: عمود ينظر الموقّت إلى ظلّه','A sundial rod: the timekeeper reads its shadow','Een zonnewijzerstaaf: de tijdwaarnemer leest haar schaduw');
SC.dial={label:dLab,up:'court',art:dialArt(0,null),ports:SUNP,power:DPOW('dial'),accept:{staff:'dialM'}};
SC.dialM={label:dLab,art:dialArt(1,null),ports:SUNP,power:DPOW('dialM')};
for(const [st,nm] of [['noon','Noon'],['morn','Morn'],['rise','Rise'],['asr','Asr'],['set','Set']]){
 SC['dial'+nm]={label:dLab,art:dialArt(0,st,st==='noon'?'d':null),ports:[...SUNP,...(st==='noon'?[{e:'l',at:270,k:'callD'},{e:'r',at:270,k:'callD'}]:[])],src:st==='noon'?['callD']:[]};
 SC['dialM'+nm]={label:dLab,art:dialArt(1,st,st==='noon'?'d':st==='asr'?'a':null),ports:[...SUNP,...(st==='noon'?[{e:'l',at:270,k:'callD'},{e:'r',at:270,k:'callD'}]:st==='asr'?[{e:'l',at:270,k:'callA'},{e:'r',at:270,k:'callA'},{e:'b',at:150,k:'callA'}]:[])],src:st==='noon'?['callD']:st==='asr'?['callA']:[]}}

SC.court={label:T3('صحن رياض فيه مزولة','A riad courtyard with a sundial','Een binnenplaats van een riad met een zonnewijzer'),zoom:[{x:150,y:200,r:46,to:'dial'}],
 art:`<rect width="300" height="300" fill="#e7d5ad"/>${[20,115,210].map(x=>`<path d="${arch(x,100,70,200)}" fill="#0d1a3c" stroke="#b48a3c" stroke-width="4"/>`).join('')}
 ${[55,150,245].map(x=>`<polygon points="${star8(x,72,7)}" fill="${TE}"/>`).join('')}<rect y="200" width="300" height="100" fill="url(#z2)"/><rect y="198" width="300" height="5" fill="${TE}"/>
 <rect x="128" y="206" width="44" height="40" fill="#cdb98f" stroke="#8a6a2a" stroke-width="2"/><rect x="122" y="200" width="56" height="8" fill="#b8a27a"/><rect x="148" y="170" width="4" height="31" fill="#b8892f"/><circle cx="150" cy="169" r="3.5" fill="${G}"/><path d="M152,201L178,204" stroke="#2a1d14" stroke-width="3" opacity=".45"/>`};
SC.niche={label:T3('كوّة في الجدار فيها عصا القياس','A wall niche holding the measuring staff','Een nis in de muur met de meetstok'),peels:[{x:95,y:62,w:110,h:196,make:'staff'}],
 art:(c,x)=>`<rect width="300" height="300" fill="#e7d5ad"/><rect y="250" width="300" height="50" fill="url(#z1)"/><rect y="246" width="300" height="5" fill="${TE}"/>
 <path d="${arch(84,110,132,258)}" fill="none" stroke="#b48a3c" stroke-width="4"/><path d="${arch(92,116,116,252)}" fill="#3b2418"/>
 ${x.peeled&&x.peeled.staff?`<rect x="146" y="110" width="8" height="140" fill="none" stroke="#e7d5ad" stroke-opacity=".35" stroke-dasharray="4 5"/>`:`<rect x="145" y="108" width="10" height="144" rx="2" fill="#c9a467" stroke="#7d5f35"/>${[0,1,2,3,4].map(i=>`<line x1="145" y1="${122+i*26}" x2="152" y2="${122+i*26}" stroke="#7d5f35" stroke-width="2"/>`).join('')}`}
 <polygon points="${star8(150,40,12)}" fill="${TE}"/>`};
SC.staff={label:T3('عصا بطول عمود المزولة تمامًا','A staff exactly as long as the sundial rod','Een stok precies zo lang als de staaf van de zonnewijzer'),
 art:`<rect width="300" height="300" fill="#f3e8cc"/><rect x="10" y="10" width="280" height="280" fill="none" stroke="${G}" stroke-width="2"/>
 <rect x="50" y="200" width="200" height="12" rx="3" fill="#c9a467" stroke="#7d5f35"/>${[0,1,2,3,4,5].map(i=>`<line x1="${50+i*40}" y1="200" x2="${50+i*40}" y2="208" stroke="#7d5f35" stroke-width="2"/>`).join('')}
 <rect x="146" y="60" width="8" height="100" fill="#b8892f" opacity=".6"/><circle cx="150" cy="58" r="6" fill="${G}" opacity=".6"/><path d="M60,180H240" stroke="${TL}" stroke-width="2" stroke-dasharray="5 5"/>${AR(150,262,28,'= العمود','#5a3a10','text-anchor="middle"')}`};
function minArt(st){const lit=!!st;return `<rect width="300" height="300" fill="${lit?'#f2d79a':'#c9b48a'}"/><rect width="300" height="300" fill="url(#z2)" opacity=".12"/>
 <rect x="104" y="70" width="92" height="230" fill="#d9b98a" stroke="#8a6a2a" stroke-width="2"/><rect x="104" y="70" width="92" height="8" fill="${TL}"/>
 ${[110,170,230].map(y=>`<path d="${arch(136,y,28,y+34)}" fill="#3b2418"/><rect x="118" y="${y-14}" width="64" height="4" fill="${TL}" opacity=".7"/>`).join('')}
 <rect x="126" y="34" width="48" height="36" fill="#d9b98a" stroke="#8a6a2a" stroke-width="2"/><path d="M126,34C130,18 170,18 174,34Z" fill="${TL}"/><rect x="149" y="2" width="2" height="18" fill="${G}"/>${[6,11,16].map(y=>`<circle cx="150" cy="${y}" r="3" fill="${G}"/>`).join('')}
 <path d="${arch(140,46,20,68)}" fill="${lit?'#fff1c4':'#2a1d14'}"/>${lit?`<circle cx="150" cy="56" r="40" fill="url(#halo)"/>`:''}
 ${lit?`<rect x="70" y="246" width="160" height="40" rx="8" fill="#fff6dccc"/>`+AR(150,276,28,{a:'العصر',d:'الظهر',f:'الفجر',m:'المغرب'}[st],INK,'text-anchor="middle"'):''}`}
const MP=[{e:'l',at:270,k:'callD'},{e:'r',at:270,k:'callD'},{e:'t',at:150,k:'callD'},{e:'l',at:270,k:'callA',hide:1},{e:'r',at:270,k:'callA',hide:1},{e:'t',at:150,k:'callA',hide:1},...['callF','callM'].flatMap(k=>[{e:'l',at:270,k,hide:1},{e:'r',at:270,k,hide:1},{e:'t',at:150,k,hide:1}])];
const mLab=T3('مئذنة ينتظر مؤذّنها دخول الوقت','A minaret whose muezzin waits for the time','Een minaret waarvan de muezzin op het juiste moment wacht');
SC.min={label:mLab,art:minArt(null),ports:MP,power:[{k:'callD',to:'minD'},{k:'callA',to:'minA'},{k:'callF',to:'minF'},{k:'callM',to:'minM'}]};
SC.minD={label:mLab,art:minArt('d'),ports:MP};SC.minA={label:mLab,art:minArt('a'),ports:MP};SC.minF={label:mLab,art:minArt('f'),ports:MP};SC.minM={label:mLab,art:minArt('m'),ports:MP};

/* qibla level */
function kaabaArt(z){return `<rect width="300" height="300" fill="${z?'#f7e6b8':'#e9e2d2'}"/>${[0,60,120,180,240].map(x=>`<path d="${arch(x+8,60,44,110)}" fill="#cfc4ad" stroke="#b8a27a" stroke-width="2"/>`).join('')}<rect y="108" width="300" height="4" fill="#b8a27a"/>
 <rect y="112" width="300" height="188" fill="#f4f1ea"/>${[150,190,230,270].map(r=>`<ellipse cx="150" cy="232" rx="${r*.7}" ry="${r*.2}" fill="none" stroke="#d9d2c2"/>`).join('')}
 ${z?`<circle cx="150" cy="40" r="90" fill="url(#halo)"/><circle cx="150" cy="30" r="18" fill="#ffe08a" stroke="#fff6d0" stroke-width="3"/><line x1="150" y1="0" x2="150" y2="118" stroke="#fff1c4" stroke-width="3"/>`:`<path d="M205,232L262,226L262,246L205,246Z" fill="#2a1d14" opacity=".35"/>`}
 <path d="M100,130L200,130L230,120L230,224L200,240L100,240Z" fill="#1a1a1a"/><path d="M200,130L230,120L230,224L200,240Z" fill="#2c2c2c"/>
 <path d="M100,148H200L230,138V152L200,162H100Z" fill="#c9a14a"/><rect x="166" y="180" width="20" height="44" fill="#c9a14a"/>
 ${z?`<path d="M100,200H0" stroke="#fff1c4" stroke-width="2" stroke-dasharray="3 9"/>`:''}`}
SC.kaaba={label:T3('الكعبة المشرّفة في مكة','The Kaaba in Makkah','De Kaäba in Mekka'),art:kaabaArt(0),ports:[{e:'t',at:150,k:'sun'}],power:[{k:'sun',e:'t',to:'kaabaZ'}]};
SC.kaabaZ={label:T3('الشمس فوق الكعبة تمامًا: لا ظلّ','The sun straight above the Kaaba: no shadow','De zon recht boven de Kaäba: geen schaduw'),art:kaabaArt(1),ports:[{e:'t',at:150,k:'sun'},{e:'l',at:200,k:'far'}],src:['far']};
SC.courtQ={label:T3('صحن مسجد في فاس فيه عصا قائمة','A mosque courtyard in Fes with an upright stick','Een moskeebinnenplaats in Fez met een rechtopstaande stok'),zoom:[{x:150,y:195,r:50,to:'rodQ'}],
 art:`<rect width="300" height="300" fill="#e7d5ad"/>${[30,190].map(x=>`<path d="${arch(x,96,80,192)}" fill="#0d1a3c" stroke="#b48a3c" stroke-width="4"/>`).join('')}<rect y="190" width="300" height="110" fill="url(#z1)" opacity=".85"/><rect y="188" width="300" height="5" fill="${TE}"/>
 <ellipse cx="150" cy="232" rx="60" ry="16" fill="#e9dcbc" stroke="#8a6a2a" stroke-width="2"/><rect x="148" y="176" width="4" height="56" fill="#7a5a1c"/>${AR(150,60,26,'فاس','#8a6a2a','text-anchor="middle"')}`};
function rodQArt(s){return `<rect width="300" height="300" fill="#efe3c4"/><ellipse cx="150" cy="222" rx="130" ry="40" fill="#e3d3ac" stroke="#b48a3c" stroke-width="2"/>
 ${[0,1,2,3].map(i=>`<line x1="${150-125*Math.cos(i*Math.PI/4)}" y1="${222-38*Math.sin(i*Math.PI/4)}" x2="${150+125*Math.cos(i*Math.PI/4)}" y2="${222+38*Math.sin(i*Math.PI/4)}" stroke="#c9b48a" stroke-width="1.5"/>`).join('')}
 ${s?`<line x1="300" y1="200" x2="150" y2="112" stroke="#fff6d0" stroke-width="8" stroke-opacity=".35"/><line x1="300" y1="200" x2="150" y2="112" stroke="#fff1c4" stroke-width="2"/><path d="M150,219L36,226L36,232L150,226Z" fill="#2a1d14" opacity=".6"/>
  <path d="M160,262H262" stroke="${TL}" stroke-width="6"/><path d="M262,252L282,262L262,272Z" fill="${TL}"/>${AR(210,294,22,'القبلة',TL,'text-anchor="middle"')}
  <path d="M150,112C150,60 150,30 150,0" stroke="#9fd3ff" stroke-width="2.5" stroke-dasharray="4 8"/>`:''}
 <rect x="147" y="112" width="6" height="110" fill="#7a5a1c"/><circle cx="150" cy="110" r="4" fill="${G}"/>`}
SC.rodQ={label:T3('عصا قائمة في فاس','An upright stick in Fes','Een rechtopstaande stok in Fez'),up:'courtQ',art:rodQArt(0),ports:[{e:'r',at:200,k:'far'}],power:[{k:'far',e:'r',to:'rodQS'}]};
SC.rodQS={label:T3('الظلّ يشير بعيدًا عن الكعبة','The shadow points away from the Kaaba','De schaduw wijst van de Kaäba af'),art:rodQArt(1),ports:[{e:'r',at:200,k:'far'},{e:'t',at:150,k:'qibla'}],src:['qibla']};
function mosqueArt(q){return `<rect width="300" height="300" fill="#e7d5ad"/><rect y="0" width="300" height="120" fill="#d9c49a"/>${[10,230].map(x=>`<path d="${arch(x,50,60,120)}" fill="#0d1a3c" stroke="#b48a3c" stroke-width="3"/>`).join('')}
 <path d="${arch(115,50,70,124)}" fill="${q?'#f3cf7a':'#3b2418'}" stroke="${G}" stroke-width="4"/>${q?`<circle cx="150" cy="80" r="60" fill="url(#halo)"/>`:''}
 <rect y="120" width="300" height="180" fill="#8a2a2e"/><g transform="rotate(${q?0:-14} 150 210)">${[150,190,230,270].map(y=>`<rect x="20" y="${y}" width="260" height="24" fill="#6d1f22" stroke="${G}" stroke-width="1.5"/>${[40,90,140,190,240].map(x=>`<path d="M${x},${y+4}h24v16h-24z" fill="none" stroke="${G}" stroke-opacity=".6"/>`).join('')}`).join('')}</g>
 ${q?AR(150,40,24,'القبلة','#5a3a10','text-anchor="middle"'):''}`}
SC.mosque={label:T3('بيت صلاة لم يُحدَّد محرابه بعد','A prayer hall whose mihrab is not yet set','Een gebedszaal waarvan de mihrab nog niet is bepaald'),art:mosqueArt(0),ports:[{e:'b',at:150,k:'qibla'}],power:[{k:'qibla',to:'mosqueQ'}]};
SC.mosqueQ={label:T3('الصفوف متّجهة إلى القبلة','The rows face the qibla','De rijen zijn naar de qibla gericht'),art:mosqueArt(1),ports:[{e:'b',at:150,k:'qibla'}]};

/* =====================================================================
   ARABIC · Chapter "The scribe's lessons"
   Each letter panel carries its own joining stroke (kashida) to the panel edge at the baseline.
   Ink starts at a letter in its initial form and runs right to left through every stroke that meets another.
   ===================================================================== */
const TW='ـ'.repeat(12),BY=188;
function letterArt(kind,ch,on){const fill=on?INK:'#8a7a5a',op=on?1:.55;let t,x,anc;
 if(kind==='i'){t=ch+TW;x=232;anc='start'}else if(kind==='m'){t=TW+ch+TW;x=150;anc='middle'}else if(kind==='f'){t=TW+ch;x=70;anc='end'}else{t=ch;x=150;anc='middle'}
 return `<rect width="300" height="300" fill="#f3e8cc"/><rect width="300" height="300" fill="url(#z2)" opacity=".07"/><line x1="0" y1="${BY+2}" x2="300" y2="${BY+2}" stroke="#c9b48a" stroke-dasharray="2 6"/>
 <g opacity="${op}">${AR(x,BY,132,t,fill,`text-anchor="${anc}"`)}</g>`}
const LP={i:[{e:'l',at:BY-4,k:'ink'}],m:[{e:'l',at:BY-4,k:'ink'},{e:'r',at:BY-4,k:'ink'}],f:[{e:'r',at:BY-4,k:'ink'}],s:[]};
function letter(name,kind,ch,label,extra={}){SC[name]={label,art:(c,x)=>letterArt(kind,ch,x.on),ports:LP[kind],src:kind==='i'?['ink']:[],...extra}}
const L1=(a,e,n)=>T3(a,e,n);
letter('qI','i','ق',L1('القاف في أوّل الكلمة','Qāf at the start of a word','Qāf aan het begin van een woord'));
letter('qF','f','ق',L1('القاف في آخر الكلمة','Qāf at the end of a word','Qāf aan het eind van een woord'));
letter('lM','m','ل',L1('اللام في وسط الكلمة','Lām in the middle of a word','Lām in het midden van een woord'));
letter('lI','i','ل',L1('اللام في أوّل الكلمة','Lām at the start of a word','Lām aan het begin van een woord'));
letter('mF','f','م',L1('الميم في آخر الكلمة','Mīm at the end of a word','Mīm aan het eind van een woord'));
letter('nI','i','ن',L1('النون في أوّل الكلمة','Nūn at the start of a word','Nūn aan het begin van een woord'));
letter('wF','f','و',L1('الواو موصولة بما قبلها','Wāw joined to the letter before it','Wāw verbonden met de letter ervoor'));
letter('wS','s','و',L1('الواو وحدها','Wāw on its own','Wāw alleen'));
letter('rF','f','ر',L1('الراء موصولة بما قبلها','Rāʾ joined to the letter before it','Rāʾ verbonden met de letter ervoor'));
letter('rS','s','ر',L1('الراء وحدها','Rāʾ on its own','Rāʾ alleen'));

/* dots: the same tooth shape becomes five letters */
const DOTS={b:'ب',y:'ي',t:'ت',th:'ث',n:'ن'},DMAP={d1b:'b',d2b:'y',d2a:'t',d3a:'th',d1a:'n'};
const rh=(x,y,s=9)=>`<path d="M${x},${y-s}L${x+s},${y}L${x},${y+s}L${x-s},${y}Z" fill="${INK}"/>`;
const DOTART={d1a:[[0,-1]],d2a:[[-1,-1],[1,-1]],d3a:[[-1,-1],[1,-1],[0,-2.4]],d1b:[[0,1]],d2b:[[-1,1],[1,1]]};
const dotsAt=(cx,cy,k,s)=>DOTART[k].map(([a,b])=>rh(cx+a*s*1.25,cy+b*s*1.1+(b<0?-s*.6:s*.6),s)).join('');
for(const k in DOTART)SC['dots_'+k]={art:`<rect width="300" height="300" fill="#f3e8cc"/><line x1="40" y1="150" x2="260" y2="150" stroke="#c9b48a" stroke-dasharray="3 7"/>${dotsAt(150,150,k,26)}`};
const acc=kind=>Object.fromEntries(Object.entries(DMAP).map(([d,l])=>['dots_'+d,'t'+kind+'_'+l]));
const tLab=T3('سِنٌّ بلا نقاط','A tooth with no dots','Een tand zonder punten');
for(const kind of ['I','M','F']){const k=kind.toLowerCase();
 SC['t'+kind+'_0']={label:tLab,art:(c,x)=>letterArt(k,'ٮ',x.on),ports:LP[k],src:k==='i'?['ink']:[],accept:acc(kind)};
 for(const [l,ch] of Object.entries(DOTS))SC['t'+kind+'_'+l]={label:T3('حرف بنقاطه','A letter with its dots','Een letter met zijn punten'),art:(c,x)=>letterArt(k,ch,x.on),ports:LP[k],src:k==='i'?['ink']:[],accept:acc(kind)}}
const TRAY=[['d1b',20,24],['d2b',110,24],['d2a',200,24],['d3a',65,160],['d1a',155,160]];
SC.tray={label:T3('صينية النقاط: اسحب النقاط إلى حرف','The dot tray: drag dots onto a letter','Het puntenbakje: sleep punten op een letter'),
 peels:TRAY.map(([k,x,y])=>({x,y,w:80,h:116,make:'dots_'+k,keep:true})),
 art:`<rect width="300" height="300" fill="#3b2418"/><rect x="8" y="8" width="284" height="284" rx="10" fill="#6b4226" stroke="${G}" stroke-width="3"/>
 ${TRAY.map(([k,x,y])=>`<rect x="${x}" y="${y}" width="80" height="116" rx="8" fill="#f3e8cc" stroke="#8a6a2a" stroke-width="2"/>${dotsAt(x+40,y+58,k,10)}`).join('')}`};
SC.house={label:T3('دار مغربية','A Moroccan house','Een Marokkaans huis'),zoom:[{x:150,y:200,r:50,to:'houseDoor'}],
 art:`<rect width="300" height="300" fill="#bfe0f0"/><rect x="40" y="110" width="220" height="190" fill="#f4f1ea" stroke="#d9d2c2"/><path d="M30,112L150,62L270,112Z" fill="${TL}"/><path d="M30,112H270" stroke="#0f5a45" stroke-width="4"/>
 <path d="${arch(118,190,64,300)}" fill="#1d3f86" stroke="${G}" stroke-width="4"/><rect x="132" y="168" width="36" height="16" rx="3" fill="#f3e8cc" stroke="${G}"/>
 ${[70,210].map(x=>`<path d="${arch(x,150,24,186)}" fill="#0d1a3c"/>`).join('')}`};
SC.houseDoor={label:T3('لوحة على باب الدار','A sign on the door of the house','Een bordje op de deur van het huis'),up:'house',
 art:`<rect width="300" height="300" fill="#1d3f86"/>${[0,1,2,3].map(i=>[0,1,2,3].map(j=>`<circle cx="${45+i*70}" cy="${170+j*35}" r="4" fill="${G}"/>`).join('')).join('')}
 <rect x="30" y="40" width="240" height="110" rx="10" fill="#f3e8cc" stroke="${G}" stroke-width="4"/>${AR(150,122,86,'ٮٮٮ',INK,'text-anchor="middle"')}`};

/* lantern for the word نور */
function lampArt(mode){const lit=mode==='lit';return `<rect width="300" height="300" fill="${lit?'#1d2e66':'#0e1838'}"/><line x1="150" y1="0" x2="150" y2="50" stroke="#6b5a3a" stroke-width="3"/>${lit?`<circle cx="150" cy="150" r="140" fill="url(#halo)"/>`:''}
 <path d="M126,50h48l16,26h-80z" fill="${lit?'#f0bf55':'#6b5a3a'}"/><path d="M104,76h92l14,34-14,110h-92l-14,-110z" fill="${lit?'url(#lglow)':'#2e281e'}" stroke="${lit?'#f0bf55':'#6b5a3a'}" stroke-width="4"/>
 ${lit?AR(150,180,64,'نور','#5a2a0a','text-anchor="middle"'):`<path d="M120,150H180" stroke="#6b5a3a" stroke-dasharray="3 6"/>`}<path d="M104,220h92l-26,26h-40z" fill="${lit?'#f0bf55':'#6b5a3a'}"/>`}
SC.lamp={label:T3('فانوس مطفأ على زجاجه كتابة باهتة','An unlit lantern with faint writing on its glass','Een gedoofde lantaarn met vage letters op het glas'),zoom:[{x:150,y:150,r:60,to:'lampGlass'}],art:lampArt('off')};
SC.lampGlass={label:T3('كلمة على زجاج الفانوس','A word on the lantern glass','Een woord op het lantaarnglas'),up:'lamp',
 art:`<rect width="300" height="300" fill="#2e281e"/><rect x="20" y="20" width="260" height="260" fill="#3a3326" stroke="#6b5a3a" stroke-width="6"/>${AR(150,190,130,'نور','none','text-anchor="middle" stroke="#d8c08a" stroke-width="2.5" stroke-dasharray="4 6"')}`};
SC.lampLit={label:T3('الفانوس مضاء','The lantern is lit','De lantaarn brandt'),art:lampArt('lit')};
SC.book={label:T3('كتاب مغلق','A closed book','Een gesloten boek'),zoom:[{x:150,y:150,r:70,to:'bookOpen'}],
 art:`<rect width="300" height="300" fill="#3b2418"/><rect x="66" y="52" width="168" height="196" rx="6" fill="#6d1f22"/><rect x="78" y="64" width="144" height="172" fill="none" stroke="${G}" stroke-width="2"/><polygon points="${star8(150,150,42)}" fill="${G}"/><polygon points="${star8(150,150,24)}" fill="#6d1f22"/>`};
SC.bookOpen={label:T3('في الكتاب كلمة وصورة قلم','In the book: a word and a picture of a pen','In het boek: een woord en een tekening van een pen'),up:'book',
 art:`<rect width="300" height="300" fill="#3b2418"/><path d="M150,52C120,40 70,38 24,46V254C70,246 120,248 150,260Z" fill="#efe2c2"/><path d="M150,52C180,40 230,38 276,46V254C230,246 180,248 150,260Z" fill="#e6d6b0"/><path d="M150,52V260" stroke="#b9a47a" stroke-width="2"/>
 ${AR(222,176,70,'قلم',INK,'text-anchor="middle"')}<line x1="48" y1="220" x2="120" y2="96" stroke="#c9a467" stroke-width="10" stroke-linecap="round"/><path d="M48,220l-6,18 14,-12z" fill="${INK}"/>`};

NurPZ.scenes(SC);
NurPZ.kit={G,IV,TE,TL,LA,INK,f,star8,arch,T3,AR,minArt};

/* ---------------------------- chapters ---------------------------- */
NurPZ.add({id:'islamic-muwaqqit',subject:'islamic',start:0,
 title:T3('الموقّت: حافظ الوقت','The keeper of time','De tijdwaarnemer'),
 levels:[
 {id:'dhuhr',sol:[['move','sky',1],['move','court',3],['zoom','court'],['tap','sky'],['tap','sky']],grid:[2,2],par:6,reveal:'الظهر',
  title:T3('أقصر ظلّ','The shortest shadow','De kortste schaduw'),
  cards:[{id:'court',scene:'court',at:0},{id:'sky',scene:'sky0',at:3},{id:'min',scene:'min',at:2}],
  goal:{scene:{min:'minD'}},
  hint:T3('اقترب من المزولة في الصحن. ثم انقر على الشمس لتسير في السماء، وضع السماء حيث يسقط نورها على العمود. حين يصير الظلّ أقصر ما يكون، يعرف الموقّت أنّ الظهر قد دخل، فيبلغ المؤذّنَ بجانبه.',
   'Look closer at the sundial in the courtyard. Then tap the sun to move it across the sky, and place the sky where its light falls on the rod. When the shadow is at its shortest, the timekeeper knows Dhuhr has come and tells the muezzin beside him.',
   'Kijk beter naar de zonnewijzer op de binnenplaats. Tik dan op de zon om haar langs de hemel te laten gaan, en zet de lucht zo dat haar licht op de staaf valt. Als de schaduw op haar kortst is, weet de tijdwaarnemer dat Dhuhr is begonnen en waarschuwt hij de muezzin naast hem.'),
  learn:{h:T3('وقت الظهر','The time of Dhuhr','De tijd van Dhuhr'),
   p:T3('يدخل وقت الظهر بعد الزوال مباشرة، أي حين تتجاوز الشمس أعلى نقطة في السماء. عندها يكون الظلّ في أقصر حالاته ثم يبدأ بالزيادة. وكان في المساجد الكبرى موقّت يراقب الظلال والنجوم ليحدّد أوقات الصلوات الخمس، ومنهم ابن الشاطر، موقّت الجامع الأموي بدمشق، الذي صنع مزولة لمئذنته سنة 1371م.',
    'Dhuhr begins just after the sun passes its highest point in the sky. At that moment shadows are at their shortest, and then they start to grow. Great mosques had a muwaqqit, a timekeeper who watched shadows and stars to set the five daily prayers. One of them, Ibn al-Shatir of the Umayyad Mosque in Damascus, built a sundial for its minaret in 1371.',
    'Dhuhr begint net nadat de zon haar hoogste punt aan de hemel voorbij is. Dan zijn schaduwen op hun kortst en beginnen ze weer te groeien. Grote moskeeën hadden een muwaqqit, een tijdwaarnemer die schaduwen en sterren volgde om de vijf dagelijkse gebeden te bepalen. Een van hen, Ibn al-Shatir van de Omajjadenmoskee in Damascus, bouwde in 1371 een zonnewijzer voor de minaret.'),
   src:T3('المصدر: ويكيبيديا، «ابن الشاطر» و«العصر»','Source: Wikipedia, “Ibn al-Shatir” and “Asr”','Bron: Wikipedia, “Ibn al-Shatir” en “Asr”')}},
 {id:'qibla',sol:[['move','kaaba',3],['move','court',2],['zoom','court'],['tap','sky'],['tap','sky'],['tap','sky']],grid:[2,2],par:7,reveal:'القبلة',
  title:T3('يومَ تقف الشمس فوق الكعبة','The day the sun stands over the Kaaba','De dag dat de zon boven de Kaäba staat'),
  cards:[{id:'kaaba',scene:'kaaba',at:0},{id:'court',scene:'courtQ',at:1},{id:'sky',scene:'sky5',at:2},{id:'mosque',scene:'mosque',at:3}],
  goal:{scene:{mosque:'mosqueQ'}},
  hint:T3('أوقف شمس الظهيرة فوق الكعبة حتى يختفي ظلّها. في تلك اللحظة نفسها تُلقي العصا في فاس، غربَ مكة، ظلًّا يشير بعيدًا عن الكعبة. اجعل العصا غربَ الكعبة، ثم ضع بيت الصلاة حيث يمكنه أن يأخذ اتجاه القبلة منها.',
   'Hold the midday sun right above the Kaaba until its shadow disappears. At that same moment, the stick in Fes, west of Makkah, casts a shadow pointing away from the Kaaba. Put the stick to the west of the Kaaba, then place the prayer hall where it can take the qibla from it.',
   'Houd de middagzon recht boven de Kaäba tot haar schaduw verdwijnt. Op datzelfde moment werpt de stok in Fez, ten westen van Mekka, een schaduw die van de Kaäba af wijst. Zet de stok ten westen van de Kaäba en plaats de gebedszaal zo dat hij de qibla van de stok kan overnemen.'),
  learn:{h:T3('رصد القبلة بالشمس','Finding the qibla by the sun','De qibla vinden met de zon'),
   p:T3('مرّتين في السنة تكون الشمس فوق الكعبة تمامًا: نحو 27 أو 28 مايو الساعة 12:18، ونحو 15 أو 16 يوليو الساعة 12:27 بتوقيت مكة. في تلك اللحظة يشير ظلّ كل عمود قائم تراه الشمس بعيدًا عن الكعبة، فتكون القبلة في الاتجاه المعاكس للظلّ.',
    'Twice a year the sun stands right above the Kaaba: around 27 or 28 May at 12:18, and around 15 or 16 July at 12:27, Makkah time. At that moment, the shadow of any upright stick the sun can reach points directly away from the Kaaba, so the qibla is the opposite direction of the shadow.',
    'Twee keer per jaar staat de zon recht boven de Kaäba: rond 27 of 28 mei om 12:18 en rond 15 of 16 juli om 12:27, tijd in Mekka. Op dat moment wijst de schaduw van elke rechtopstaande stok die de zon kan bereiken recht van de Kaäba af. De qibla is dus de tegenovergestelde richting van de schaduw.'),
   src:T3('المصدر: ويكيبيديا، «رصد القبلة بالظلّ»','Source: Wikipedia, “Qibla observation by shadows”','Bron: Wikipedia, “Qibla observation by shadows”')}},
 {id:'asr',sol:[['zoom','court'],['peel','niche','staff','court'],['move','min',3],['move','sky',5],['tap','sky'],['tap','sky']],grid:[2,3],par:9,reveal:'العصر',
  title:T3('ظلّ بطول صاحبه','A shadow as long as its object','Een schaduw zo lang als het voorwerp'),
  cards:[{id:'sky',scene:'sky1',at:0},{id:'niche',scene:'niche',at:2},{id:'court',scene:'court',at:4},{id:'min',scene:'min',at:5}],
  goal:{scene:{min:'minA'}},
  hint:T3('لا يعرف الموقّت العصر بالنظر وحده. خذ العصا من الكوّة، فطولها بطول العمود، وضعها على المزولة لترسم علامة العصر. ثم سِر بالشمس نحو الغرب حتى يمتدّ الظلّ إلى العلامة، ودع المئذنة تسمع.',
   'The timekeeper cannot tell Asr by eye alone. Lift the staff out of the niche (it is exactly as long as the rod) and lay it on the sundial to mark the Asr line. Then move the sun west until the shadow reaches the mark, and let the minaret hear.',
   'De tijdwaarnemer kan Asr niet alleen op het oog bepalen. Haal de stok uit de nis (hij is precies zo lang als de staaf) en leg hem op de zonnewijzer om de Asr-lijn te markeren. Laat de zon dan naar het westen gaan tot de schaduw de markering bereikt, en laat de minaret het horen.'),
  learn:{h:T3('وقت العصر','The time of Asr','De tijd van Asr'),
   p:T3('عند المالكية والشافعية والحنابلة يدخل العصر حين يصير ظلّ الشيء مثله، مضافًا إليه ظلّه وقت الزوال. والمذهب المالكي هو المعمول به في المغرب. وعند الحنفية يدخل حين يصير الظلّ مثلَيه مع ظلّ الزوال.',
    'In the Maliki, Shafiʿi and Hanbali schools, Asr begins when an object’s shadow equals the object’s own length plus its shadow at midday. Morocco follows the Maliki school. In the Hanafi school, Asr begins when the shadow is twice the object’s length plus the midday shadow.',
    'Volgens de malikitische, sjafiʿitische en hanbalitische school begint Asr als de schaduw van een voorwerp even lang is als het voorwerp, plus zijn schaduw op het middaguur. Marokko volgt de malikitische school. Volgens de hanafitische school begint Asr als de schaduw twee keer zo lang is als het voorwerp, plus de middagschaduw.'),
   src:T3('المصدر: ويكيبيديا، «صلاة العصر»','Source: Wikipedia, “Asr prayer”','Bron: Wikipedia, “Asr”')}}
 ]});

NurPZ.add({id:'arabic-scribe',subject:'arabic',start:0,
 title:T3('دروس الخطّاط','The scribe’s lessons','De lessen van de schrijver'),
 levels:[
 {id:'qalam',sol:[['move','l',1],['move','q',2]],grid:[2,3],par:4,reveal:'قلم',
  title:T3('القلم يكتب من اليمين','The pen writes from the right','De pen schrijft van rechts'),
  cards:[{id:'m',scene:'mF',at:0},{id:'q',scene:'qI',at:1},{id:'book',scene:'book',at:2},{id:'l',scene:'lM',at:3},{id:'qf',scene:'qF',at:4},{id:'li',scene:'lI',at:5}],
  goal:{powered:['l','m']},
  hint:T3('افتح الكتاب لترى الكلمة. يبدأ الحبر من الحرف الذي في أوّل الكلمة ويجري نحو اليسار. انظر إلى أطراف كل حرف: من له وصلة من الجهتين يقع في الوسط، ومن له وصلة من اليمين وحده يقع في الآخر.',
   'Open the book to see the word. The ink starts at the letter in its first-position form and runs to the left. Look at each letter’s strokes: a letter with a joining stroke on both sides belongs in the middle, and one joined only on its right belongs at the end.',
   'Open het boek om het woord te zien. De inkt begint bij de letter in zijn beginvorm en loopt naar links. Kijk naar de verbindingslijnen: een letter met een lijn aan beide kanten hoort in het midden, een letter met alleen rechts een lijn hoort aan het eind.'),
  learn:{h:T3('الحرف يتغيّر بمكانه','A letter changes with its place','Een letter verandert met zijn plaats'),ar:'قـ ـلـ ـم ← قلم',
   p:T3('تُكتب العربية من اليمين إلى اليسار، وتتّصل أكثر الحروف بما بعدها، فيتغيّر شكل الحرف بحسب موقعه: في أوّل الكلمة أو وسطها أو آخرها أو منفردًا. «قلم» من قـ و ـلـ و ـم. وقد أقسم الله بالقلم: «نٓ ۚ وَٱلْقَلَمِ وَمَا يَسْطُرُونَ» (القلم: 1).',
    'Arabic is written from right to left, and most letters join the letter that follows, so a letter’s shape changes with its place: at the start, in the middle, at the end, or on its own. Qalam, the pen, is قـ + ـلـ + ـم. Allah swears by the pen: “Nūn. By the pen and what they inscribe” (Qur’an 68:1).',
    'Arabisch wordt van rechts naar links geschreven, en de meeste letters verbinden zich met de volgende letter. Daardoor verandert de vorm met de plaats: aan het begin, in het midden, aan het eind of alleen. Qalam, de pen, is قـ + ـلـ + ـم. Allah zweert bij de pen: “Nūn. Bij de pen en wat zij schrijven” (Koran 68:1).')}},
 {id:'nur',sol:[['move','lamp',3]],grid:[2,3],par:5,reveal:'نور',onSolve:{lamp:'lampLit'},
  title:T3('حروف لا تمسك يد جارتها','Letters that never hold the next hand','Letters die de volgende hand nooit vasthouden'),
  cards:[{id:'r',scene:'rS',at:0},{id:'w',scene:'wF',at:1},{id:'lamp',scene:'lamp',at:2},{id:'n',scene:'nI',at:3},{id:'ws',scene:'wS',at:4},{id:'rf',scene:'rF',at:5}],
  goal:{powered:['w'],seq:['n','w','r']},
  hint:T3('اقرأ الكلمة على زجاج الفانوس. الواو تأخذ الحبر ممّا قبلها، لكنّها لا تمدّه إلى ما بعدها. فأيّ راء تقف بعدها: الموصولة أم المنفردة؟',
   'Read the word on the lantern glass. Wāw takes the ink from the letter before it, but it never passes it on. So which rāʾ stands after it: the joined one or the one on its own?',
   'Lees het woord op het glas van de lantaarn. Wāw neemt de inkt van de letter ervoor, maar geeft hem nooit door. Welke rāʾ staat er dan achter: de verbonden of de losse?'),
  learn:{h:T3('ستة حروف لا تتّصل بما بعدها','Six letters never join the next one','Zes letters verbinden zich nooit met de volgende'),ar:'ا د ذ ر ز و',
   p:T3('هذه الحروف الستة تتّصل بما قبلها فقط، ولا تتّصل بما بعدها أبدًا. لذلك في «نور» تتّصل النون بالواو، ثم تأتي الراء منفصلة.',
    'These six letters join only the letter before them, never the one after. That is why in نور (nūr, light) the nūn joins the wāw, and then the rāʾ stands apart.',
    'Deze zes letters verbinden zich alleen met de letter ervoor, nooit met die erna. Daarom is in نور (nūr, licht) de nūn met de wāw verbonden, en staat de rāʾ los.')}},
 {id:'bayt',sol:[['move','i',2],['move','f',0],['peel','tray','dots_d1b','i'],['peel','tray','dots_d2b','m'],['peel','tray','dots_d2a','f']],grid:[2,3],par:8,reveal:'بيت',
  title:T3('سِنٌّ واحدة وخمسة حروف','One tooth, five letters','Eén tand, vijf letters'),
  cards:[{id:'tray',scene:'tray',at:0},{id:'m',scene:'tM_0',at:1},{id:'f',scene:'tF_0',at:3},{id:'house',scene:'house',at:4},{id:'i',scene:'tI_0',at:5}],
  goal:{powered:['m','f'],scene:{i:'tI_b',m:'tM_y',f:'tF_t'}},
  hint:T3('اقترب من باب الدار: كُتبت الكلمة بلا نقاط. صِل الأسنان الثلاث ليجري الحبر، ثم اسحب النقاط من الصينية: الدار بالعربية «بيت»، باء ثم ياء ثم تاء.',
   'Look closer at the door of the house: the word is written without dots. Join the three teeth so the ink runs, then drag dots from the tray. House in Arabic is bayt: bāʾ, then yāʾ, then tāʾ.',
   'Kijk beter naar de deur van het huis: het woord staat er zonder punten. Verbind de drie tanden zodat de inkt loopt, en sleep dan punten uit het bakje. Huis is in het Arabisch bayt: bāʾ, dan yāʾ, dan tāʾ.'),
  learn:{h:T3('النقاط تفرّق بين الحروف','Dots tell the letters apart','Punten maken het verschil'),ar:'ٮ ← ب ت ث ن ي',
   p:T3('الباء والتاء والثاء، والنون والياء في أوّل الكلمة ووسطها، لها هيكل واحد، ولا يفرّق بينها إلا النقاط. وكانت أقدم المصاحف تستعمل هذه النقاط قليلًا، ثم صار وضعها هو المعتاد.',
    'Bāʾ, tāʾ and thāʾ, and also nūn and yāʾ at the start or in the middle of a word, share one shape. Only the dots tell them apart. The earliest Qur’an manuscripts used these dots only sparingly; later they became standard.',
    'Bāʾ, tāʾ en thāʾ, en ook nūn en yāʾ aan het begin of in het midden van een woord, hebben één vorm. Alleen de punten maken het verschil. De oudste Koranhandschriften gebruikten die punten maar spaarzaam; later werden ze de norm.'),
   src:T3('المصدر: ويكيبيديا، «رسم»','Source: Wikipedia, “Rasm”','Bron: Wikipedia, “Rasm”')}}
 ]});
})();
