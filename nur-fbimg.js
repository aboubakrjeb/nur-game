/* Nūr feedback pictures: testers attach screenshots or photos to their feedback, and the admin sees them in the Feedback inbox.
   Online: files go to the private Supabase Storage bucket "feedback-images", in a folder named after the tester's user id.
   Demo mode (no Supabase): files stay in this browser's IndexedDB, and testers can share them with the phone's share sheet.
   Loaded before nur-extras.js, which calls window.NURIMG. Everything here is optional: without this file the feedback form works as before. */
(()=>{
'use strict';
const N=window.NUR;if(!N){console.warn('Nūr pictures: window.NUR is missing');return}
const {B,esc}=N;
const BUCKET='feedback-images',MAX=4,SIDE=1600,TARGET=650*1024,IDB='nur-fb-images';

/* ---------- text in Arabic, English and Dutch ---------- */
const X={
 pics:['صور (اختياري، حتى {n})','Pictures (optional, up to {n})','Afbeeldingen (optioneel, max. {n})'],
 picsP:['لقطة شاشة للمشكلة تساعدنا كثيرًا. يمكنك أيضًا لصقها أو سحبها إلى هنا.','A screenshot of the problem helps a lot. You can also paste or drop it here.','Een screenshot van het probleem helpt enorm. Je kunt hem ook plakken of hierheen slepen.'],
 add:['أضف صورة','Add picture','Afbeelding toevoegen'],cam:['التقط صورة','Take photo','Foto maken'],
 rm:['احذف الصورة {n}','Remove picture {n}','Afbeelding {n} verwijderen'],view:['اعرض الصورة {n}','View picture {n}','Afbeelding {n} bekijken'],
 full:['وصلت إلى الحدّ الأقصى ({n} صور).','That is the maximum ({n} pictures).','Dat is het maximum ({n} afbeeldingen).'],
 bad:['تعذّرت قراءة هذه الصورة. جرّب صورة JPG أو PNG.','This picture could not be read. Try a JPG or PNG.','Deze afbeelding kon niet worden gelezen. Probeer een JPG of PNG.'],
 notImg:['هذا الملف ليس صورة.','That file is not a picture.','Dat bestand is geen afbeelding.'],
 needJoin:['لإرفاق الصور، ادخل اللعبة أولًا (كضيف أو بحساب).','To attach pictures, join the game first (as a guest or with an account).','Om afbeeldingen toe te voegen, doe eerst mee met het spel (als gast of met een account).'],
 working:['جارٍ تجهيز الصورة…','Preparing picture…','Afbeelding voorbereiden…'],
 uploading:['جارٍ رفع الصور {i}/{n}…','Uploading pictures {i}/{n}…','Afbeeldingen uploaden {i}/{n}…'],
 upErr:['تعذّر رفع الصور: {m}','The pictures could not be uploaded: {m}','De afbeeldingen konden niet worden geüpload: {m}'],
 noBucket:['مخزن الصور غير موجود: شغّل schema.sql من جديد في Supabase.','The picture storage is missing: run schema.sql again in Supabase.','De afbeeldingenopslag ontbreekt: voer schema.sql opnieuw uit in Supabase.'],
 share:['شارك مع الصور','Share with pictures','Delen met afbeeldingen'],
 demoPics:['الصور محفوظة على هذا الجهاز فقط. استعمل «شارك مع الصور» لإرسالها.','The pictures are saved on this device only. Use “Share with pictures” to send them.','De afbeeldingen staan alleen op dit apparaat. Gebruik “Delen met afbeeldingen” om ze te sturen.'],
 demoPicsNoShare:['الصور محفوظة على هذا الجهاز فقط. إن أرسلت بالبريد، أرفق لقطة الشاشة بنفسك.','The pictures are saved on this device only. If you send by email, attach your screenshot yourself.','De afbeeldingen staan alleen op dit apparaat. Stuur je per e-mail, voeg je screenshot dan zelf toe.'],
 gone:['الصورة غير متوفّرة','Picture not available','Afbeelding niet beschikbaar'],
 close:['أغلق','Close','Sluiten'],prev:['السابقة','Previous','Vorige'],next:['التالية','Next','Volgende'],orig:['افتح في نافذة جديدة','Open in a new tab','Openen in nieuw tabblad'],
 dl:['نزّل','Download','Downloaden'],count1:['صورة واحدة','1 picture','1 afbeelding'],count2:['صورتان','2 pictures','2 afbeeldingen'],count:['{n} صور','{n} pictures','{n} afbeeldingen'],
 demoLink:['(محفوظة في متصفّح المختبِر)','(stored in the tester’s browser)','(bewaard in de browser van de tester)']
};
const t=(k,v)=>{const i={ar:0,en:1,nl:2}[N.L]??1;let s=X[k]?.[i]??X[k]?.[1]??k;if(v)for(const [a,b] of Object.entries(v))s=s.split('{'+a+'}').join(b);return s};

/* ---------- icons ---------- */
Object.assign(N.IC,{img:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
 cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',share:'<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/>',
 ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>',chevL:'<path d="M15 5l-7 7 7 7"/>',chevR:'<path d="M9 5l7 7-7 7"/>'});
const ic=k=>N.ic(k);

/* ---------- styles ---------- */
const css=document.createElement('style');css.textContent=`
.xpics{display:grid;gap:8px;border:1px dashed #c08f3a77;border-radius:12px;padding:10px 12px;transition:background .15s,border-color .15s}
.xpics.drag{border-color:var(--gold);background:#e2ac4614}
.xpics .xph{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;justify-content:space-between;font-size:14px;color:var(--mut)}
.xpics .xpb{display:flex;flex-wrap:wrap;gap:6px}.xpics .xpb button{min-height:38px;padding:0 12px;font-size:14px}
.xpics .xpb button .ic{color:var(--gold)}
.xpics p{margin:0;font-size:13px;color:var(--mut)}.xpics p.err{color:#ffb89c}
.xpl{display:flex;flex-wrap:wrap;gap:8px}.xpl:empty{display:none}
.xpt{position:relative;width:76px;height:76px;border-radius:10px;overflow:hidden;border:1px solid #c08f3a88;background:#070d22;flex:none}
.xpt img{width:100%;height:100%;object-fit:cover;display:block;cursor:zoom-in}
.xpt .xpx{position:absolute;top:3px;inset-inline-end:3px;width:26px;min-height:26px;height:26px;padding:0;border-radius:50%;background:#070d22e6;border:1px solid #ffffff55;color:#fff;font-size:16px;line-height:1;display:grid;place-items:center}
.xpt .xpk{position:absolute;inset:auto 0 0 0;font-size:10px;text-align:center;background:#070d22cc;color:var(--mut);padding:1px 0}
.xpt.busy::after{content:'';position:absolute;inset:0;margin:auto;width:22px;height:22px;border-radius:50%;border:3px solid #e2ac4655;border-top-color:var(--gold);animation:xpspin .8s linear infinite}
@keyframes xpspin{to{transform:rotate(1turn)}}
.xfimgs{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 8px}
.xfimgs button{width:88px;height:88px;padding:0;border-radius:10px;overflow:hidden;border:1px solid #c08f3a88;background:#070d22;cursor:zoom-in;display:grid;place-items:center;color:var(--mut);font-size:11px;text-align:center;line-height:1.2}
.xfimgs img{width:100%;height:100%;object-fit:cover;display:block}
.xlb{position:fixed;inset:0;z-index:260;display:grid;grid-template-rows:auto 1fr auto;background:#03061ef2;backdrop-filter:blur(6px);color:var(--ink)}
.xlb[hidden]{display:none}
.xlb .xlt{display:flex;gap:8px;align-items:center;justify-content:flex-end;padding:10px max(12px,env(safe-area-inset-right)) 6px}
.xlb .xlt span{margin-inline-end:auto;color:var(--mut);font-size:14px;padding-inline-start:6px}
.xlb .xlt a,.xlb .xlt button{min-height:40px;padding:0 12px;display:inline-flex;gap:6px;align-items:center;font-size:14px}
.xlb .xli{display:grid;place-items:center;min-height:0;padding:0 56px;position:relative}
.xlb .xli img{max-width:100%;max-height:100%;object-fit:contain;border-radius:6px;box-shadow:0 10px 40px #000a;background:#0b1430}
.xlb .xlp,.xlb .xln{position:absolute;top:50%;transform:translateY(-50%);width:44px;height:44px;min-height:44px;padding:0;border-radius:50%;display:grid;place-items:center}
.xlb .xlp{inset-inline-start:8px}.xlb .xln{inset-inline-end:8px}
[dir=rtl] .xlb .xlp .ic,[dir=rtl] .xlb .xln .ic{transform:scaleX(-1)}
.xlb .xlf{height:12px}
@media(max-width:700px){.xlb .xli{padding:0 8px}.xlb .xlp,.xlb .xln{top:auto;bottom:-6px;transform:none}.xlb .xlf{height:56px}.xlb .xlt a span{display:none}}
`;document.head.appendChild(css);

/* ---------- making a phone photo small: longest side 1600 px, JPEG, about 650 KB at most ---------- */
async function decode(file){
 if(window.createImageBitmap){try{return await createImageBitmap(file,{imageOrientation:'from-image'})}catch(e){try{return await createImageBitmap(file)}catch(e2){}}}
 return new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{res(im);setTimeout(()=>URL.revokeObjectURL(u),1000)};im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error('decode'))};im.src=u})}
const toBlob=(c,q)=>new Promise(r=>c.toBlob(r,'image/jpeg',q));
async function shrink(file){
 const im=await decode(file),w0=im.width||im.naturalWidth,h0=im.height||im.naturalHeight;if(!w0||!h0)throw new Error('decode');
 let side=SIDE,q=.82,out=null;
 for(let step=0;step<5;step++){
  const k=Math.min(1,side/Math.max(w0,h0)),w=Math.max(1,Math.round(w0*k)),h=Math.max(1,Math.round(h0*k));
  const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.fillStyle='#0b1430';g.fillRect(0,0,w,h);g.imageSmoothingQuality='high';g.drawImage(im,0,0,w,h);
  out=await toBlob(c,q);if(!out)throw new Error('encode');if(out.size<=TARGET)break;
  if(q>.66)q-=.08;else side=Math.round(side*.8)}
 im.close?.();
 /* a small PNG or JPEG that is already light is kept as it is, so screenshots stay sharp */
 if((file.type==='image/png'||file.type==='image/jpeg')&&file.size<=Math.min(out.size*1.15,TARGET)&&Math.max(w0,h0)<=SIDE)return file;
 return out}

/* ---------- this browser's picture store, for demo mode ---------- */
let dbp=null;
const db=()=>dbp||(dbp=new Promise((res,rej)=>{if(!window.indexedDB)return rej(new Error('no IndexedDB'));const r=indexedDB.open(IDB,1);r.onupgradeneeded=()=>r.result.createObjectStore('img');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
const idb=async(mode,fn)=>{const d=await db();return new Promise((res,rej)=>{const tx=d.transaction('img',mode),st=tx.objectStore('img');const r=fn(st);tx.oncomplete=()=>res(r?.result);tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error)})};

/* ---------- Supabase ---------- */
const online=()=>B.mode==='online'&&!!B.client;
const sbc=async()=>online()?B.client():null;
async function uid(){const sb=await sbc();if(!sb)return null;try{const {data}=await sb.auth.getSession();return data?.session?.user?.id||null}catch(e){return null}}
const rid=()=>(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2,10)).replace(/-/g,'').slice(0,20);
const isRef=s=>typeof s==='string'&&(/^idb:[a-z0-9]{6,40}$/i.test(s)||/^[0-9a-f-]{36}\/[0-9]{4}-[0-9]{2}\/[a-z0-9]{6,40}\.(jpe?g|png|webp)$/i.test(s));

/* Can this visitor attach pictures? Demo: yes. Online: only once signed in (guest or account), because files are filed under the user id. */
async function canAttach(){if(!online())return !!window.indexedDB;return !!(await uid())}

/* Saves the pictures and returns their references for the feedback row. */
async function store(blobs,onStep){if(!blobs?.length)return [];
 if(!online()){const refs=[];for(const b of blobs){const k='idb:'+rid();await idb('readwrite',st=>st.put(b,k));refs.push(k)}return refs}
 const sb=await sbc(),u=await uid();if(!u)throw new Error(t('needJoin'));const month=new Date().toISOString().slice(0,7),refs=[];
 try{for(let i=0;i<blobs.length;i++){onStep?.(i+1,blobs.length);const b=blobs[i],ext=b.type==='image/png'?'png':b.type==='image/webp'?'webp':'jpg',path=`${u}/${month}/${rid()}.${ext}`;
   const {error}=await sb.storage.from(BUCKET).upload(path,b,{contentType:b.type||'image/jpeg',cacheControl:'31536000',upsert:false});
   if(error)throw error;refs.push(path)}}
 catch(e){discard(refs);const m=String(e?.message||e);throw new Error(/bucket not found/i.test(m)?t('noBucket'):t('upErr',{m}))}
 return refs}
/* Removes pictures again (when sending failed, or when the admin deletes feedback). Failures are only logged. */
async function discard(refs){refs=(refs||[]).filter(isRef);if(!refs.length)return;
 try{const loc=refs.filter(r=>r.startsWith('idb:')),rem=refs.filter(r=>!r.startsWith('idb:'));
  if(loc.length&&window.indexedDB)await idb('readwrite',st=>{loc.forEach(k=>st.delete(k))});
  if(rem.length&&online()){const sb=await sbc();for(let i=0;i<rem.length;i+=100){const {error}=await sb.storage.from(BUCKET).remove(rem.slice(i,i+100));if(error)throw error}}}
 catch(e){console.warn('Nūr pictures: could not remove',e)}}

/* Web addresses for pictures: signed links for Supabase (private bucket), object URLs for this browser's store. */
const cache=new Map();
async function links(refs,ttl=3600){refs=[...new Set((refs||[]).filter(isRef))];const out={};
 const loc=refs.filter(r=>r.startsWith('idb:')),rem=refs.filter(r=>!r.startsWith('idb:'));
 if(loc.length&&window.indexedDB){for(const k of loc){try{const b=await idb('readonly',st=>st.get(k));if(b)out[k]=URL.createObjectURL(b)}catch(e){}}}
 if(rem.length&&online()){const sb=await sbc();for(let i=0;i<rem.length;i+=100){const {data,error}=await sb.storage.from(BUCKET).createSignedUrls(rem.slice(i,i+100),ttl);if(error){console.warn('Nūr pictures:',error);continue}for(const d of data||[])if(d.signedUrl&&!d.error)out[d.path]=d.signedUrl}}
 return out}
/* Called by the inbox after each load: prepares links for every picture it will show. Links last an hour and are renewed after 50 minutes. */
async function prep(rows){const need=[];const now=Date.now();
 for(const r of rows||[])for(const ref of (r.images||[]))if(isRef(ref)){const c=cache.get(ref);if(!c||c.until<now)need.push(ref)}
 if(!need.length)return;const got=await links(need,3600);
 for(const ref of need){const old=cache.get(ref);if(old?.url?.startsWith('blob:')&&old.url!==got[ref])URL.revokeObjectURL(old.url);cache.set(ref,{url:got[ref]||'',until:now+(ref.startsWith('idb:')?864e5:50*60e3)})}}
/* The thumbnails for one feedback message in the inbox. */
function thumbs(refs){refs=(refs||[]).filter(isRef);if(!refs.length)return '';
 return `<div class="xfimgs" data-xpg="${esc(JSON.stringify(refs))}">${refs.map((r,i)=>{const u=cache.get(r)?.url;return `<button type="button" data-xpi="${i}" aria-label="${esc(t('view',{n:i+1}))}">${u?`<img src="${esc(u)}" alt="" loading="lazy">`:`<span>${esc(t('gone'))}</span>`}</button>`}).join('')}</div>`}
/* A short label for the inbox chips, such as "2 pictures". */
const label=refs=>{const n=(refs||[]).filter(isRef).length;return !n?'':n===1?t('count1'):n===2?t('count2'):t('count',{n})};
/* Plain links for the CSV export. Signed links work for 7 days. */
async function csvLinks(rows){const all=[];for(const r of rows||[])all.push(...(r.images||[]).filter(isRef));const map=online()?await links(all.filter(r=>!r.startsWith('idb:')),7*86400):{};
 return r=>(r.images||[]).filter(isRef).map(ref=>ref.startsWith('idb:')?t('demoLink'):(map[ref]||ref)).join(' ')}

/* ---------- full-size viewer ---------- */
let lb=null,lbList=[],lbI=0,lbBack=null;
function lbDraw(){const it=lbList[lbI],n=lbList.length;
 lb.innerHTML=`<div class="xlt"><span>${n>1?`${lbI+1} / ${n}`:''}</span>${it.url?`<a class="nbtn" href="${esc(it.url)}" target="_blank" rel="noopener" download="${esc(it.name||'nur-feedback.jpg')}">${ic('ext')}<span>${esc(t('orig'))}</span></a>`:''}<button type="button" data-l="x">✕<span>${esc(t('close'))}</span></button></div>
 <div class="xli">${it.url?`<img src="${esc(it.url)}" alt="${esc(t('view',{n:lbI+1}))}">`:`<p>${esc(t('gone'))}</p>`}${n>1?`<button type="button" class="xlp" data-l="p" aria-label="${esc(t('prev'))}">${ic('chevL')}</button><button type="button" class="xln" data-l="n" aria-label="${esc(t('next'))}">${ic('chevR')}</button>`:''}</div><div class="xlf"></div>`;
 lb.querySelector('[data-l=x]').focus()}
function open(list,i){if(!list.length)return;lbBack=document.activeElement;lbList=list;lbI=Math.max(0,Math.min(i,list.length-1));
 if(!lb){lb=document.createElement('div');lb.className='xlb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');document.body.appendChild(lb);
  lb.onclick=e=>{const b=e.target.closest('[data-l]');if(b){const k=b.dataset.l;if(k==='x')close();else{lbI=(lbI+(k==='n'?1:-1)+lbList.length)%lbList.length;lbDraw()}return}if(e.target===lb||e.target.classList.contains('xli'))close()}}
 lb.hidden=false;lbDraw()}
function close(){if(!lb||lb.hidden)return;lb.hidden=true;lb.innerHTML='';try{lbBack?.focus()}catch(e){}}
addEventListener('keydown',e=>{if(!lb||lb.hidden)return;const rtl=document.documentElement.dir==='rtl';
 if(e.key==='Escape'){e.stopImmediatePropagation();e.preventDefault();close()}
 else if(lbList.length>1&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){lbI=(lbI+((e.key==='ArrowRight')!==rtl?1:-1)+lbList.length)%lbList.length;lbDraw()}},true);
/* Inbox thumbnails open the viewer. */
document.addEventListener('click',e=>{const b=e.target.closest('.xfimgs [data-xpi]');if(!b)return;let refs=[];try{refs=JSON.parse(b.parentElement.dataset.xpg)}catch(x){}
 open(refs.map((r,i)=>({url:cache.get(r)?.url||'',name:`nur-feedback-${i+1}.${(r.split('.').pop()||'jpg').replace('idb:','jpg')}`})),+b.dataset.xpi)});

/* ---------- the picker inside the feedback form ---------- */
function picker(host){
 const items=[];let busy=0,allowed=true;
 const touch=matchMedia('(pointer:coarse)').matches;
 host.className='xpics';
 host.innerHTML=`<div class="xph"><span>${esc(t('pics',{n:MAX}))}</span><div class="xpb"><button type="button" data-p="add">${ic('img')}<span>${esc(t('add'))}</span></button>${touch?`<button type="button" data-p="cam">${ic('cam')}<span>${esc(t('cam'))}</span></button>`:''}</div></div>
  <div class="xpl" role="list"></div><p class="xpm">${esc(t('picsP'))}</p>
  <input type="file" accept="image/*" multiple hidden data-p="in"><input type="file" accept="image/*" capture="environment" hidden data-p="ci">`;
 const list=host.querySelector('.xpl'),msg=host.querySelector('.xpm'),inp=host.querySelector('[data-p=in]'),cin=host.querySelector('[data-p=ci]');
 const say=(s,err)=>{msg.textContent=s;msg.classList.toggle('err',!!err)};
 const draw=()=>{list.innerHTML=items.map((it,i)=>`<div class="xpt${it.blob?'':' busy'}" role="listitem">${it.url?`<img src="${it.url}" alt="" data-v="${i}" title="${esc(t('view',{n:i+1}))}">`:''}${it.blob?`<button type="button" class="xpx" data-x="${i}" aria-label="${esc(t('rm',{n:i+1}))}">×</button><span class="xpk">${Math.max(1,Math.round(it.blob.size/1024))} KB</span>`:''}</div>`).join('');
  const full=items.length>=MAX;host.querySelectorAll('.xpb button').forEach(b=>b.disabled=full||!allowed)};
 async function add(files){if(!allowed){say(t('needJoin'),true);return}
  files=[...(files||[])];if(!files.length)return;let warned=false;
  for(const f of files){if(items.length>=MAX){say(t('full',{n:MAX}),true);warned=true;break}
   if(!/^image\//.test(f.type)&&!/\.(heic|heif|jpe?g|png|webp|gif)$/i.test(f.name||'')){say(t('notImg'),true);warned=true;continue}
   const it={blob:null,url:''};items.push(it);busy++;draw();say(t('working'));
   try{it.blob=await shrink(f);it.url=URL.createObjectURL(it.blob)}catch(e){items.splice(items.indexOf(it),1);say(t('bad'),true);warned=true}
   busy--;draw()}
  if(!warned)say(t('picsP'))}
 host.onclick=e=>{const b=e.target.closest('[data-p],[data-x],[data-v]');if(!b)return;
  if(b.dataset.p==='add')inp.click();else if(b.dataset.p==='cam')cin.click();
  else if(b.dataset.x!==undefined){const it=items.splice(+b.dataset.x,1)[0];if(it?.url)URL.revokeObjectURL(it.url);draw();say(t('picsP'));list.querySelector('.xpx')?.focus()}
  else if(b.dataset.v!==undefined)open(items.filter(x=>x.url).map(x=>({url:x.url,name:'picture.jpg'})),+b.dataset.v)};
 inp.onchange=cin.onchange=e=>{const fs=[...e.target.files];e.target.value='';add(fs)};
 /* drop and paste: a desktop tester can press Print Screen, then Ctrl+V in the form */
 host.ondragover=e=>{if([...(e.dataTransfer?.types||[])].includes('Files')){e.preventDefault();host.classList.add('drag')}};
 host.ondragleave=()=>host.classList.remove('drag');
 host.ondrop=e=>{e.preventDefault();host.classList.remove('drag');add(e.dataTransfer?.files)};
 const form=host.closest('form')||host;
 form.addEventListener('paste',e=>{const fs=[...(e.clipboardData?.items||[])].filter(i=>i.kind==='file'&&/^image\//.test(i.type)).map(i=>i.getAsFile()).filter(Boolean);if(fs.length){e.preventDefault();add(fs)}});
 draw();
 canAttach().then(ok=>{allowed=ok;if(!ok)say(t('needJoin'));draw()});
 return {count:()=>items.filter(x=>x.blob).length,busy:()=>busy>0,blobs:()=>items.filter(x=>x.blob).map(x=>x.blob),
  progress:(i,n)=>say(t('uploading',{i,n})),error:m=>say(m,true),
  clear(){items.forEach(x=>x.url&&URL.revokeObjectURL(x.url));items.length=0;draw()}}}

/* ---------- after sending in demo mode: share the pictures with the phone's share sheet ---------- */
function canShare(blobs){try{const files=blobs.map((b,i)=>new File([b],`nur-feedback-${i+1}.jpg`,{type:b.type||'image/jpeg'}));return !!(navigator.canShare&&navigator.canShare({files}))}catch(e){return false}}
async function share(blobs,text){const files=blobs.map((b,i)=>new File([b],`nur-feedback-${i+1}.${b.type==='image/png'?'png':'jpg'}`,{type:b.type||'image/jpeg'}));
 try{await navigator.share({title:'Nūr feedback',text,files});return true}catch(e){if(e?.name!=='AbortError')N.showErr(e);return false}}
const demoNote=blobs=>t(canShare(blobs)?'demoPics':'demoPicsNoShare');

window.NURIMG={MAX,BUCKET,isRef,canAttach,picker,store,discard,links,prep,thumbs,label,csvLinks,open,close,canShare,share,demoNote,t,shrink};
})();
