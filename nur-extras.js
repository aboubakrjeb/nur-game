/* Nūr extras: account menu with log out, tester feedback, and the admin settings panel.
   Loaded after the main script in index.html, which shares its internals through window.NUR. */
(()=>{
'use strict';
const N=window.NUR;if(!N){console.warn('Nūr extras: window.NUR is missing');return}
const $=id=>document.getElementById(id);
const {B,ic,esc,avatarSvg,openModal,closeModal,showErr,showMsg}=N;
const CFG=window.NUR_CONFIG||{};
const XVER='extras 2 · 2026-12-09';
const ls={get:(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};

/* ---------- icons ---------- */
Object.assign(N.IC,{chat:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',down:'<path d="M6 9l6 6 6-6"/>',
 dl:'<path d="M12 4v11M7 10l5 5 5-5M4 20h16"/>',ul:'<path d="M12 20V9M7 14l5-5 5 5M4 4h16"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
 bug:'<rect x="7" y="7" width="10" height="13" rx="5"/><path d="M12 7v13M3 12h4M17 12h4M4 7l3 2M20 7l-3 2M4 18l3-2M20 18l-3-2M9 4l1.5 2M15 4l-1.5 2"/>',
 idea:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',up:'<path d="M12 19V5M5 12l7-7 7 7"/>',dn:'<path d="M12 5v14M5 12l7 7 7-7"/>',
 dots:'<circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/>',txt:'<path d="M5 5h14M12 5v14M9 19h6"/>',
 flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',tool:'<path d="M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3z"/><path d="M14.5 6.5L17 4l3 3-2.5 2.5"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'});

/* ---------- text in Arabic, English and Dutch ---------- */
const X={
 acct:['حسابي','My account','Mijn account'],guestAcc:['لاعب ضيف (بدون حساب)','Guest player (no account)','Gastspeler (geen account)'],mailAcc:['حساب بالبريد الإلكتروني','Email account','Account met e-mail'],
 chAv:['غيّر صورتك الرمزية','Change avatar','Avatar wijzigen'],
 fbMenu:['أرسل ملاحظة','Send feedback','Feedback geven'],fbMenuD:['أخبرنا بما أعجبك أو بمشكلة وجدتها','Tell us what you liked or what went wrong','Vertel wat je leuk vond of wat er misging'],
 admMenu:['لوحة الإشراف','Admin panel','Beheerpaneel'],admMenuD:['اللاعبون والملاحظات والإعدادات','Players, feedback and settings','Spelers, feedback en instellingen'],
 sw:['بدّل اللاعب','Switch player','Andere speler'],swD:['دع شخصًا آخر يلعب على هذا الجهاز','Let someone else play on this device','Laat iemand anders spelen op dit apparaat'],
 lo:['تسجيل الخروج','Log out','Uitloggen'],loD:['اخرج من حسابك وارجع إلى صفحة البداية','Sign out and go back to the start page','Uitloggen en terug naar het beginscherm'],
 loQ:['هل تريد تسجيل الخروج؟','Log out of Nūr?','Uitloggen bij Nūr?'],
 loGuest:['أنت تلعب كضيف بدون حساب. بعد الخروج لن تستطيع العودة إلى هذا التقدّم. أنشئ حسابًا أولًا إن أردت الاحتفاظ به.','You are playing as a guest, without an account. After you log out, you can’t get back to this progress. Create an account first if you want to keep it.','Je speelt als gast, zonder account. Na het uitloggen kun je niet meer terug naar deze voortgang. Maak eerst een account als je die wilt houden.'],
 loMail:['يمكنك الدخول مرة أخرى في أي وقت ببريدك وكلمة المرور.','You can sign back in any time with your email and password.','Je kunt altijd weer inloggen met je e-mail en wachtwoord.'],
 swQ:['هل تريد تبديل اللاعب؟','Switch player?','Andere speler?'],
 cancel:['إلغاء','Cancel','Annuleren'],loDone:['تمّ تسجيل خروجك.','You are logged out.','Je bent uitgelogd.'],
 /* feedback form */
 fbT:['ساعدنا على تحسين نور','Help us improve Nūr','Help ons Nūr te verbeteren'],fbIntro:['رأيك يصل مباشرة إلى صانع اللعبة.','Your message goes straight to the game’s maker.','Je bericht gaat rechtstreeks naar de maker van het spel.'],
 fbCat:['ما نوع ملاحظتك؟','What is it about?','Waar gaat het over?'],
 c_bug:['خطأ تقني','Something is broken','Iets werkt niet'],c_hard:['صعب جدًا','Too hard','Te moeilijk'],c_easy:['سهل جدًا','Too easy','Te makkelijk'],c_idea:['فكرة أو اقتراح','Idea or suggestion','Idee of suggestie'],
 c_content:['خطأ في النص أو المحتوى','Mistake in the text','Fout in de tekst'],c_other:['شيء آخر','Something else','Iets anders'],c_rate:['تقييم مستوى','Level rating','Niveaubeoordeling'],
 fbRate:['كم تستمتع باللعبة؟ (اختياري)','How much do you enjoy the game? (optional)','Hoe leuk vind je het spel? (optioneel)'],
 fbMsg:['رسالتك','Your message','Je bericht'],fbPh:['ماذا حدث؟ ماذا كنت تتوقّع؟ ما الذي سيجعل اللعبة أفضل؟','What happened? What did you expect? What would make the game better?','Wat gebeurde er? Wat verwachtte je? Wat zou het spel beter maken?'],
 fbName:['اسمك (اختياري)','Your name (optional)','Je naam (optioneel)'],fbCtx:['أرفق ما كنت أفعله (المستوى، الموضوع، الجهاز)','Include what I was doing (level, subject, device)','Voeg toe wat ik aan het doen was (niveau, onderwerp, apparaat)'],
 fbSend:['أرسل','Send','Versturen'],fbShort:['اكتب بضع كلمات على الأقل.','Write at least a few words.','Schrijf minstens een paar woorden.'],fbPickCat:['اختر نوع الملاحظة.','Choose what it is about.','Kies waar het over gaat.'],
 fbThanks:['شكرًا لك! وصلت ملاحظتك.','Thank you! Your feedback was sent.','Dank je! Je feedback is verstuurd.'],
 fbLocal:['شكرًا لك! حُفظت ملاحظتك على هذا الجهاز. لكي تصل إلى صانع اللعبة، أرسلها أيضًا بالبريد أو انسخها.','Thank you! Your feedback is saved on this device. To make sure it reaches the game’s maker, also send it by email or copy it.','Dank je! Je feedback is op dit apparaat bewaard. Stuur hem ook per e-mail of kopieer hem, zodat hij zeker bij de maker komt.'],
 fbMail:['أرسل بالبريد الإلكتروني','Send by email','Per e-mail sturen'],fbCopy:['انسخ النص','Copy text','Tekst kopiëren'],copied:['نُسخ.','Copied.','Gekopieerd.'],
 fbBtn:['ملاحظات','Feedback','Feedback'],fbSlow:['أرسلت ملاحظات كثيرة. حاول بعد قليل.','You sent a lot of feedback. Try again in a little while.','Je hebt veel feedback gestuurd. Probeer het zo meteen opnieuw.'],
 qrT:['كيف كان هذا اللغز؟','How was this puzzle?','Hoe was deze puzzel?'],qrE:['سهل جدًا','Too easy','Te makkelijk'],qrOk:['مناسب','Just right','Precies goed'],qrH:['صعب جدًا','Too hard','Te moeilijk'],
 qrMore:['أخبرنا أكثر','Tell us more','Vertel meer'],qrThx:['شكرًا!','Thanks!','Bedankt!'],
 demoBadge:['نسخة تجريبية','Demo','Demo'],
 testerMsg:['هذه نسخة تجريبية من نور. رأيك يساعدنا على تحسينها.','This is a test version of Nūr. Your feedback helps make it better.','Dit is een testversie van Nūr. Jouw feedback maakt het beter.'],
 maintT:['اللعبة قيد التحديث','The game is being updated','Het spel wordt bijgewerkt'],maintP:['عُد بعد قليل، إن شاء الله.','Please come back a little later.','Kom later nog eens terug.'],
 hintIn:['التلميح بعد','Hint in','Hint over'],
 /* admin: feedback inbox */
 fbTab:['الملاحظات','Feedback','Feedback'],fbInbox:['صندوق الملاحظات','Feedback inbox','Feedback-inbox'],
 fAll:['الكل','All','Alles'],fNew:['جديدة','New','Nieuw'],fRead:['مقروءة','Read','Gelezen'],fDone:['منجزة','Done','Afgehandeld'],
 fbSearch:['ابحث في الملاحظات','Search feedback','Feedback zoeken'],fbNone:['لا توجد ملاحظات بعد.','No feedback yet.','Nog geen feedback.'],
 tTotal:['كل الملاحظات','All feedback','Alle feedback'],tNew:['غير مقروءة','Unread','Ongelezen'],tAvg:['متوسّط التقييم','Average rating','Gemiddelde score'],tBugs:['أخطاء مفتوحة','Open bugs','Open fouten'],
 mRead:['علّم كمقروءة','Mark read','Gelezen'],mDone:['علّم كمنجزة','Mark done','Afgehandeld'],mOpen:['أعد فتحها','Reopen','Heropenen'],
 note:['ملاحظة المشرف','Admin note','Notitie van beheerder'],notePh:['ملاحظة خاصة بك (لا يراها اللاعب)','Private note (players don’t see it)','Privénotitie (spelers zien dit niet)'],
 exCsv:['صدّر CSV','Export CSV','CSV exporteren'],exJson:['صدّر JSON','Export JSON','JSON exporteren'],imJson:['استورد JSON','Import JSON','JSON importeren'],refresh:['حدّث','Refresh','Vernieuwen'],
 imported:['استُوردت {n} ملاحظة.','Imported {n} items.','{n} items geïmporteerd.'],badFile:['هذا الملف غير مفهوم.','This file could not be read.','Dit bestand kon niet worden gelezen.'],
 fbDemo:['وضع العرض: كل ملاحظة تُحفظ في متصفّح المختبِر نفسه، فلا تراها هنا إلا إن كتبها أحد على هذا الجهاز. لتصلك الملاحظات تلقائيًا، فعّل Supabase (انظر README). إلى ذلك الحين، ضع بريدك في «بريد الملاحظات» في الإعدادات أو في config.js، ليتمكّن المختبرون من إرسالها إليك بنقرة.','Demo mode: each tester’s feedback is saved in their own browser, so you only see feedback written on this device. To receive feedback automatically, set up Supabase (see README). Until then, put your email in “Feedback email” in Settings or in config.js, so testers can email it to you with one tap.','Demomodus: feedback wordt in de browser van elke tester bewaard, dus je ziet hier alleen wat op dit apparaat is geschreven. Zet Supabase op (zie README) om feedback automatisch te ontvangen. Vul tot die tijd je e-mail in bij “Feedback-e-mail” in Instellingen of in config.js, zodat testers het je met één tik kunnen mailen.'],
 cSubj:['الموضوع','Subject','Onderwerp'],cLvl:['المستوى','Level','Niveau'],cDev:['الجهاز','Device','Apparaat'],cLang:['اللغة','Language','Taal'],cScreen:['الشاشة','Screen','Scherm'],cVer:['النسخة','Version','Versie'],
 anon:['مجهول','Anonymous','Anoniem'],dbFb:['جدول الملاحظات غير موجود: شغّل schema.sql من جديد في Supabase.','The feedback table is missing: run schema.sql again in Supabase.','De feedbacktabel ontbreekt: voer schema.sql opnieuw uit in Supabase.'],
 delAllFb:['احذف كل الملاحظات','Delete all feedback','Alle feedback verwijderen'],
 /* admin: settings */
 xsT:['إعدادات اللعبة والتطبيق','Game and app settings','Spel- en app-instellingen'],xsP:['تُطبَّق على كل اللاعبين بعد الحفظ.','These apply to every player after you save.','Deze gelden voor alle spelers zodra je opslaat.'],
 sSubj:['المواضيع','Subjects','Onderwerpen'],sSubjP:['المواضيع التي يمكن للاعبين اختيارها.','Which subjects players can choose.','Welke onderwerpen spelers kunnen kiezen.'],sDefSubj:['الموضوع الافتراضي للاعبين الجدد','Default subject for new players','Standaardonderwerp voor nieuwe spelers'],
 sPlay:['طريقة اللعب','Gameplay','Gameplay'],sDiff:['الصعوبة','Difficulty','Moeilijkheid'],dEasy:['سهلة','Easy','Makkelijk'],dNorm:['عادية','Normal','Normaal'],dHard:['صعبة','Hard','Moeilijk'],
 sDiffP:['تقرأها ألغاز المواضيع الجديدة لتغيّر حجم اللغز وعدد خطواته.','The new subject puzzles read this to change puzzle size and number of steps.','De nieuwe onderwerppuzzels gebruiken dit voor de grootte en het aantal stappen.'],
 sHints:['التلميحات','Hints','Hints'],hOn:['متاحة دائمًا','Always available','Altijd beschikbaar'],hDelay:['بعد مدّة','After a wait','Na een wachttijd'],hOff:['معطّلة','Turned off','Uit'],
 sHintDelay:['مدّة الانتظار قبل التلميح (بالثواني)','Wait before a hint (seconds)','Wachttijd voor een hint (seconden)'],sLb:['أظهر لوحة المتصدّرين','Show the leaderboard','Ranglijst tonen'],
 sLang:['اللغة والصوت','Language and sound','Taal en geluid'],sLangs:['اللغات المتاحة','Languages players can use','Talen voor spelers'],sDefLang:['اللغة الافتراضية','Default language','Standaardtaal'],
 sDefLangP:['تُستعمل حتى يختار اللاعب لغة بنفسه.','Used until a player picks a language themselves.','Wordt gebruikt tot een speler zelf een taal kiest.'],sSound:['الصوت مفعّل افتراضيًا','Sound on by default','Geluid standaard aan'],sSplash:['أظهر صفحة الترحيب (البسملة)','Show the welcome page (Bismillah)','Welkomstpagina tonen (Bismillah)'],
 sAcc:['اللاعبون والدخول','Players and sign-in','Spelers en inloggen'],sGuest:['اسمح باللعب كضيف','Allow playing as a guest','Spelen als gast toestaan'],sReg:['اسمح بإنشاء حسابات جديدة','Allow new accounts','Nieuwe accounts toestaan'],
 sAccP:['رمز اللعبة والمستويات المفتوحة في البطاقة أعلاه. لإدارة كل لاعب افتح تبويب «اللاعبون».','The game code and open levels are in the card above. To manage each player, open the Players tab.','De spelcode en open niveaus staan in de kaart hierboven. Beheer spelers in het tabblad Spelers.'],
 toPl:['افتح اللاعبين','Open Players','Spelers openen'],
 sFb:['الملاحظات والتجربة','Feedback and testing','Feedback en testen'],sFbBtn:['أظهر زرّ «ملاحظات» في اللعبة','Show the Feedback button in the game','Feedbackknop in het spel tonen'],
 sAsk:['اسأل عن رأي اللاعب بعد المستوى','Ask players to rate a level','Spelers een niveau laten beoordelen'],aEvery:['بعد كل مستوى','After every level','Na elk niveau'],a3:['كل 3 مستويات','Every 3 levels','Elke 3 niveaus'],aOff:['لا','Never','Nooit'],
 sMail:['بريد الملاحظات (لزرّ «أرسل بالبريد»)','Feedback email (for the “Send by email” button)','Feedback-e-mail (voor de knop “Per e-mail sturen”)'],
 sMailP:['ضعه أيضًا في config.js ليعمل عند كل المختبرين في وضع العرض.','Also put it in config.js so it works for every tester in demo mode.','Zet het ook in config.js, zodat het in demomodus bij elke tester werkt.'],
 sTester:['أظهر شريط «نسخة تجريبية»','Show the “test version” bar','Balk “testversie” tonen'],sAnn:['إعلان لكل اللاعبين (اختياري)','Announcement for all players (optional)','Mededeling voor alle spelers (optioneel)'],
 sAdv:['إعدادات متقدّمة','Advanced','Geavanceerd'],sAdvP:['غيّر هذه فقط إن كنت تعرف ما تفعل.','Only change these if you know what they do.','Wijzig deze alleen als je weet wat ze doen.'],
 sMaint:['وضع الصيانة: أوقف اللعب لكل اللاعبين','Maintenance mode: pause the game for all players','Onderhoudsmodus: spel pauzeren voor alle spelers'],sMaintMsg:['رسالة الصيانة','Maintenance message','Onderhoudsbericht'],
 sExp:['صدّر الإعدادات','Export settings','Instellingen exporteren'],sImp:['استورد الإعدادات','Import settings','Instellingen importeren'],sReset:['أرجع الإعدادات الافتراضية','Reset settings to default','Standaardinstellingen herstellen'],
 sDemoReset:['امسح بيانات العرض في هذا المتصفّح','Clear demo data in this browser','Demogegevens in deze browser wissen'],
 sSave:['احفظ الإعدادات','Save settings','Instellingen opslaan'],sOneSubj:['اختر موضوعًا واحدًا على الأقل.','Choose at least one subject.','Kies minstens één onderwerp.'],sOneLang:['اختر لغة واحدة على الأقل.','Choose at least one language.','Kies minstens één taal.'],
 sDbOld:['لم تُحفظ: شغّل schema.sql من جديد في Supabase لإضافة جدول الإعدادات الجديد.','Not saved: run schema.sql again in Supabase to add the new settings.','Niet opgeslagen: voer schema.sql opnieuw uit in Supabase voor de nieuwe instellingen.'],
 sDemo:['نسخة العرض (حدود اللعب)','Demo version (play limits)','Demoversie (speellimieten)'],
 sDemoOn:['فعّل حدود العرض: يلعب اللاعبون جزءًا من اللعبة فقط','Turn on demo limits: players can play only part of the game','Demolimieten aan: spelers spelen maar een deel van het spel'],
 sDemoP:['المستويات والفصول بعد الحدّ تظهر مقفلة مع رسالة «النسخة الكاملة قريبًا». المشرف لا يُقيَّد أبدًا.','Levels and chapters past the limit show as locked with the note “Full version coming soon”. Admins are never limited.','Niveaus en hoofdstukken na de grens staan op slot met de melding “Volledige versie komt binnenkort”. Beheerders worden nooit beperkt.'],
 sDemoLv:['مستويات مفتوحة في كل موضوع','Levels open in each subject','Open niveaus per onderwerp'],
 sDemoCh:['فصول مفتوحة في كل قصة (مثل يوسف)','Chapters open in each story (such as Yusuf)','Open hoofdstukken per verhaal (zoals Yusuf)'],
 sDemoEx:['لاعبون بلا حدود (مختبرون)','Players with no limits (testers)','Spelers zonder limiet (testers)'],
 sDemoExP:['اختر اللاعبين الذين يلعبون اللعبة كاملة حتى مع تفعيل حدود العرض.','Tick the players who can play the full game even with demo limits on.','Vink de spelers aan die het hele spel mogen spelen, ook met demolimieten aan.'],
 sDemoFind:['ابحث عن لاعب','Find a player','Zoek een speler'],sDemoNone:['لا يوجد لاعبون بعد.','No players yet.','Nog geen spelers.'],
 sDemoN:['{n} مختار','{n} chosen','{n} gekozen'],
 sure:['متأكّد؟ انقر مرة أخرى','Sure? Tap again','Zeker? Tik nog eens'],done:['تمّ.','Done.','Klaar.']
};
const LI={ar:0,en:1,nl:2};
const t=(k,vars)=>{const v=X[k];let s=v?(v[LI[N.L]]??v[1]):(N.T[N.L]?.[k]??k);if(vars)for(const [a,b] of Object.entries(vars))s=s.replace('{'+a+'}',b);return s};
N.T.en.logout='Log out';
for(const [k,a,e,n] of [['setT','الإعدادات','Settings','Instellingen'],['rulesT','رمز اللعبة والمستويات','Game code and levels','Spelcode en niveaus']]){N.T.ar[k]=a;N.T.en[k]=e;N.T.nl[k]=n}
{const h=document.querySelector('#setF h3 [data-t=setT]');if(h)h.dataset.t='rulesT';document.querySelectorAll('[data-t=setT],[data-t=rulesT]').forEach(e=>e.textContent=N.T[N.L][e.dataset.t])}

/* ---------- styles ---------- */
const css=document.createElement('style');css.textContent=`
.huacc{min-height:40px;padding:0 10px 0 3px;border-radius:22px;gap:8px;border-color:#c08f3a99}
.huacc .ic{width:16px;height:16px;color:var(--gold)}
@media(max-width:700px){.hu .huacc{width:auto;padding:0 6px 0 3px}.hu .huacc .huav{display:grid}}
.xacc{display:flex;gap:14px;align-items:center;margin-bottom:14px}.xacc svg{flex:none;border-radius:50%}.xacc b{font-size:19px;color:var(--ink)}
.xmenu{display:grid;gap:8px}.xmenu .mopt{min-height:58px;text-align:start}.xmenu .mopt span{display:grid;gap:2px;line-height:1.25}.xmenu .mopt small{color:var(--mut);font-size:13px;font-weight:400}
.xmenu .mopt.danger{border-color:#ff9b7a88}.xmenu .mopt.danger .ic{color:#ff9b7a}
.xwarn{background:#5a1c1066;border:1px solid #ff9b7a88;border-radius:10px;padding:10px 12px;margin:0 0 12px}
.xrow{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.xcats{display:flex;flex-wrap:wrap;gap:6px}.xcats button{min-height:38px;padding:0 12px;font-size:14px;border-color:#c08f3a88;color:var(--ink)}.xcats button.on{background:var(--gold);color:#1a1206;border-color:var(--gold)}
.xstars{display:flex;gap:2px;direction:ltr}.xstars button{width:40px;min-height:40px;padding:0;border:0;font-size:26px;color:#c08f3a77;background:none}.xstars button.on{color:var(--gold)}
textarea{font:16px 'Nur Arabic','Reem Kufi',sans-serif;min-height:110px;padding:10px 12px;border-radius:8px;border:1px solid #c08f3a99;background:#070d22;color:var(--ink);resize:vertical;width:100%}
textarea:focus-visible{outline:3px solid #fff1c4;outline-offset:1px}
.xfrm{display:grid;gap:12px}.xfrm label{display:grid;gap:4px;font-size:14px;color:var(--mut)}.xfrm .small{margin:0}
.xfab{position:fixed;z-index:90;bottom:max(16px,env(safe-area-inset-bottom));inset-inline-end:16px;min-height:44px;padding:0 16px;border-radius:22px;background:#0b1430f2;box-shadow:0 8px 24px #0008}
.xfab .ic{color:var(--gold)}
@media(max-width:700px){.xfab{padding:0;width:48px;min-height:48px;border-radius:50%}.xfab span{display:none}}
.xbadge{min-height:28px;height:28px;padding:0 12px;font-size:13px;border-radius:999px;background:#147a7240;border-color:#3fb3a6aa;color:#bdf2e6;align-self:center;margin-inline-end:auto}
:root[data-theme=light] .xbadge{background:#0f6a6218;border-color:#0f6a6266;color:#0f5a52}
.xban{display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;padding:8px 16px;background:#147a7240;border-bottom:1px solid #3fb3a666;font-size:15px;text-align:center}
.xban button{min-height:34px;padding:0 12px;font-size:14px}.xban .xx{width:34px;padding:0;border-radius:50%}
@media(max-width:700px){.xban{flex-wrap:nowrap;justify-content:space-between;text-align:start;font-size:14px;padding:6px 10px;line-height:1.35}.xban>.ic{display:none}.xban [data-b=fb]{width:34px;padding:0;flex:none}.xban [data-b=fb] span{display:none}.xban .xx{flex:none}}
.xqr{display:grid;gap:8px;justify-items:center;border:1px solid #c08f3a55;border-radius:12px;padding:10px 14px;background:#0b143099}
.xqr .xcats button{min-height:34px}
.xmaint{position:fixed;inset:0;z-index:150;display:grid;place-items:center;text-align:center;padding:24px;background:radial-gradient(circle at 50% 30%,#0f1d48,#070d22)}
.xmaint h2{color:var(--gold);font-size:clamp(28px,5vw,42px);margin:0 0 10px}
#hint .xcd{font-size:12px;color:var(--mut)}
.tabs button .xn{min-width:20px;height:20px;border-radius:10px;background:#b8542e;color:#fff;font-size:12px;display:inline-grid;place-items:center;padding:0 5px}
@media(max-width:700px){.tabs{grid-template-columns:repeat(5,minmax(0,1fr))}.tabs button .xn{position:absolute;margin-inline-start:22px;margin-top:-30px}.tabs button{position:relative}}
.xfbar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin-top:8px}.xfbar .seg{justify-content:flex-start}
.xfl{display:grid;gap:10px;margin-top:12px}
.xfb{border:1px solid #c08f3a44;border-radius:12px;padding:12px 14px;background:#ffffff06}.xfb.new{border-color:var(--gold);background:#e2ac460d}
.xfh{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center}.xfh .xst{color:var(--gold);letter-spacing:1px}
.xfm{margin:8px 0;white-space:pre-wrap;overflow-wrap:anywhere}
.xch{display:flex;flex-wrap:wrap;gap:4px}.xch span{font-size:12px;padding:2px 8px;border-radius:10px;background:#ffffff12;color:var(--mut)}
.xfb .acts{margin-top:8px;min-width:0}.xfb input{min-height:38px;font-size:14px;width:100%;margin-top:8px}
.badge.c-bug,.badge.c-content{background:#b8542e55;color:#ffd2c0}.badge.c-idea{background:#147a7255;color:#bff0e8}.badge.c-hard,.badge.c-easy{background:#7a4fd055;color:#e3d6ff}.badge.c-other,.badge.c-rate{background:#ffffff18;color:var(--ink)}
#xSet .card{display:grid;gap:12px;align-content:start}#xSet h3 .ic{color:var(--gold)}#xSet label{display:grid;gap:4px;font-size:14px;color:var(--mut)}#xSet .chk{color:var(--ink)}
#xSet .xdl{display:grid;gap:4px;max-height:240px;overflow:auto;padding:6px 2px;margin-top:6px;border-top:1px solid #ffffff1a}#xSet .xdl small{opacity:.7;font-size:12px}
#xSet .xgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:6px 16px}
#xSet input[type=number]{width:120px}#xSet input:not([type]),#xSet input[type=email],#xSet textarea{width:100%;max-width:560px}#xSet textarea{min-height:70px}
#xSet details{border:1px solid #ff9b7a55;border-radius:12px;padding:12px 16px;margin-top:16px;background:#0b1430e6}#xSet summary{cursor:pointer;color:#ffb89c;font-size:18px;min-height:32px}
#xSet .xsave{position:sticky;bottom:0;z-index:5;display:flex;gap:12px;align-items:center;flex-wrap:wrap;padding:12px 0;background:linear-gradient(#070d2200,#070d22 30%)}
@media(max-width:700px){#xSet .xsave{bottom:64px}}
.seg.xseg{justify-content:flex-start;width:max-content;max-width:100%}
`;document.head.appendChild(css);

/* ---------- app settings (stored in Supabase, or in this browser in demo mode) ---------- */
const DEF={subjects:['islamic','quran','arabic','hadith'],defSubject:'islamic',langs:['ar','en','nl'],defLang:'',sound:true,splash:true,
 difficulty:'normal',hints:'on',hintDelay:60,leaderboard:true,allowGuest:true,allowRegister:true,
 fbButton:true,fbAsk:'every',fbEmail:'',testerBar:true,announce:'',maintenance:false,maintMsg:'',
 demoOn:false,demoLevels:5,demoChapters:2,demoExempt:[]};
const clean=v=>{const o={...DEF,...(v&&typeof v==='object'?v:{})};
 o.subjects=(Array.isArray(o.subjects)?o.subjects:DEF.subjects).filter(s=>N.SUBJ.includes(s));if(!o.subjects.length)o.subjects=[...DEF.subjects];if(!o.subjects.includes(o.defSubject))o.defSubject=o.subjects[0];
 o.langs=(Array.isArray(o.langs)?o.langs:DEF.langs).filter(s=>s in LI);if(!o.langs.length)o.langs=[...DEF.langs];if(o.defLang&&!o.langs.includes(o.defLang))o.defLang='';
 if(!['easy','normal','hard'].includes(o.difficulty))o.difficulty='normal';if(!['on','off'].includes(o.hints))o.hints='on';o.hintDelay=Math.max(5,Math.min(900,+o.hintDelay||60));
 o.demoOn=o.demoOn===true;o.demoLevels=Math.max(1,Math.min(100,Math.round(+o.demoLevels)||5));o.demoChapters=Math.max(1,Math.min(100,Math.round(+o.demoChapters)||2));
 o.demoExempt=(Array.isArray(o.demoExempt)?o.demoExempt:[]).map(String).filter(x=>/^[\w-]{1,64}$/.test(x)).slice(0,300);
 if(!['every','every3','off'].includes(o.fbAsk))o.fbAsk='every';for(const k of ['announce','maintMsg','fbEmail'])o[k]=String(o[k]||'').slice(0,400);return o};
let SV=clean(ls.get('nur-app-cache',null));
const client=async()=>B.mode==='online'&&B.client?B.client():null;
async function loadSettings(){try{if(B.mode==='demo')SV=clean(ls.get('nur-app-settings',null));else{const sb=await client();const {data,error}=await sb.rpc('get_app_settings');if(error)throw error;SV=clean(data)}ls.set('nur-app-cache',SV)}catch(e){console.warn('Nūr extras: settings',e?.message||e)}apply()}
async function saveSettings(v){v=clean(v);if(B.mode==='demo')ls.set('nur-app-settings',v);else{const sb=await client();const {error}=await sb.rpc('admin_save_app_settings',{p_app:v});if(error)throw new Error(error.message)}SV=v;ls.set('nur-app-cache',v);apply()}

/* ---------- applying settings to the game ---------- */
const rulesEl=document.createElement('style');document.head.appendChild(rulesEl);
let langUser=!!ls.get('nur-lang-user',false),sndUser=!!ls.get('nur-sound-user',false),firstApply=true;
document.addEventListener('click',e=>{if(e.target.closest('#mBody .mopt[lang]'))ls.set('nur-lang-user',langUser=true);if(e.target.closest('#snd'))ls.set('nur-sound-user',sndUser=true)},true);
const isAdminPage=()=>location.hash==='#admin';
function apply(){const v=SV;window.NUR_SETTINGS={...v};try{dispatchEvent(new CustomEvent('nur-settings',{detail:window.NUR_SETTINGS}))}catch(e){}
 let r='';for(const s of N.SUBJ)if(!v.subjects.includes(s))r+=`main .sub[data-sub="${s}"],#join .sub[data-sub="${s}"]{display:none!important}`;
 for(const l of Object.keys(LI))if(!v.langs.includes(l))r+=`#mBody .mopt[lang="${l}"]{display:none!important}`;
 if(v.langs.length<2)r+='header .langb,#splash .langb{display:none!important}';
 if(!v.leaderboard)r+='#lb,.side h3:has(+#lb){display:none!important}';
 if(!v.allowGuest)r+='#seg [data-m=guest]{display:none!important}';if(!v.allowRegister)r+='#seg [data-m=register],#hu [data-hm=register]{display:none!important}';
 if(v.hints==='off')r+='#hint{display:none!important}';rulesEl.textContent=r;
 if(!v.langs.includes(N.L))N.setLang(v.defLang||v.langs[0]);else if(!langUser&&v.defLang&&v.defLang!==N.L)N.setLang(v.defLang);
 if(!sndUser&&N.SFX.on!==v.sound){N.SFX.set(v.sound);N.sndIcon()}
 if(firstApply&&!v.splash)$('splash').hidden=true;firstApply=false;
 fixJoin();fixSubject();drawFab();drawBanner();drawMaint();hintTick()}
function fixJoin(){const j=$('join');if(!j||j.hidden)return;const v=SV,m=j.dataset.m;
 if((m==='guest'&&!v.allowGuest)||(m==='register'&&!v.allowRegister)){const alt=v.allowGuest?'guest':v.allowRegister?'register':'login';if(alt!==m){N.setMode(alt);return}}
 const on=document.querySelector('#subs .sub.on');if(on&&!v.subjects.includes(on.dataset.sub))document.querySelector(`#subs .sub[data-sub="${v.defSubject}"]`)?.click()}
let subjFixed=false;
function fixSubject(){const p=N.player;if(!p||subjFixed||SV.subjects.includes(p.subject||'islamic'))return;subjFixed=true;document.querySelector(`#subs2 .sub[data-sub="${SV.defSubject}"]`)?.click()}
const watch=(el,fn,opt)=>{if(el)new MutationObserver(fn).observe(el,opt||{attributes:true,attributeFilter:['hidden','data-m']})};
watch($('join'),fixJoin);watch($('subs'),fixJoin,{childList:true});watch($('side'),()=>{subjFixed=false;fixSubject()});

/* hints after a wait: the timer restarts whenever a new level starts */
let hLvl=-1,hT0=Date.now();
['reset','next','again','begin'].forEach(id=>$(id)?.addEventListener('click',()=>{hT0=Date.now()}));$('lv')?.addEventListener('click',()=>{hT0=Date.now()});
function hintTick(){const b=$('hint');if(!b)return;if(N.cur!==hLvl){hLvl=N.cur;hT0=Date.now()}let cd=b.querySelector('.xcd');
 const left=0;/* no hint timer: hints open straight away */
 if(left>0){b.disabled=true;if(!cd){cd=document.createElement('small');cd.className='xcd';b.appendChild(cd)}cd.textContent=`${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}`;b.title=`${t('hintIn')} ${left}s`}
 else if(b.disabled||cd){b.disabled=false;cd?.remove();b.removeAttribute('title')}}
setInterval(hintTick,1000);

/* ---------- account menu: profile, feedback, admin, switch player, log out ---------- */
const isGuest=()=>{const p=N.player;if(!p)return false;if(B.mode==='demo')return !!p.is_anonymous||!p.email;try{const s=JSON.parse(sessionStorage.getItem('nur-player-auth'));return !!(s?.user?.is_anonymous)}catch(e){return false}};
const opt=(a,icon,label,desc,cls='')=>`<button type="button" class="mopt ${cls}" data-x="${a}">${ic(icon)}<span><b>${esc(label)}</b>${desc?`<small>${esc(desc)}</small>`:''}</span></button>`;
function accountMenu(){const p=N.player;if(!p){N.setMode('login');$('join').hidden=false;return}const T=N.T[N.L];
 openModal(t('acct'),null,null,null,box=>{
  box.innerHTML=`<div class="xacc">${avatarSvg(p.avatar,60)}<div><b>${esc(p.nickname||'')}</b><div class="small">${esc(isGuest()?t('guestAcc'):t('mailAcc'))}</div><div class="small">✓ ${esc(N.doneAll?N.doneAll():p.best||0)}/${esc(N.gTot?N.gTot():'')} · ★ ${esc(p.stars||0)} · <span class="badge ${p.verified?'ok':'wait'}">${esc(p.verified?T.verified:T.pending)}</span></div></div></div>
  <div class="xmenu">${opt('av','user',t('chAv'))}${SV.fbButton||true?opt('fb','chat',t('fbMenu'),t('fbMenuD')):''}${N.isAdm?opt('adm','shield',t('admMenu'),t('admMenuD')):''}${opt('sw','users',t('sw'),t('swD'))}${opt('lo','out',t('lo'),t('loD'),'danger')}</div>`;
  box.onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;const a=b.dataset.x;
   if(a==='av'){closeModal();$('avme').click()}else if(a==='fb'){closeModal();feedbackForm()}else if(a==='adm'){closeModal();location.hash='#admin'}
   else confirmOut(box,a)}})}
function confirmOut(box,kind){const g=isGuest();
 box.innerHTML=`<h4>${esc(t(kind==='lo'?'loQ':'swQ'))}</h4>${g?`<p class="xwarn">${esc(t('loGuest'))}</p>`:`<p class="small">${esc(t('loMail'))}</p>`}<div class="xrow"><button type="button" class="pri" data-y="1">${ic(kind==='lo'?'out':'users')}<span>${esc(t(kind))}</span></button><button type="button" data-y="0">${esc(t('cancel'))}</button></div>`;
 box.querySelector('[data-y="1"]').focus();
 box.onclick=async e=>{const b=e.target.closest('[data-y]');if(!b)return;if(b.dataset.y==='0'){accountMenu();return}closeModal();await signOut(kind)}}
async function signOut(kind){try{await $('outP').onclick()}catch(e){}subjFixed=false;
 if(kind==='lo'){const v=SV;N.setMode(v.allowRegister||!v.allowGuest?'login':'guest');if(v.splash){try{sessionStorage.removeItem('nur-splash')}catch(e){}$('splash').hidden=false;$('spGo')?.focus()}showMsg(t('loDone'))}
 else N.setMode(SV.allowGuest?'guest':'login')}
window.NURX={accountMenu,feedbackForm:(...a)=>feedbackForm(...a)};
N.drawHU?.();

/* ---------- feedback: what the tester was doing ---------- */
const device=()=>{const u=navigator.userAgent;const os=/Android/.test(u)?'Android':/iPhone|iPad|iPod/.test(u)?'iOS':/Windows/.test(u)?'Windows':/Mac OS/.test(u)?'Mac':/CrOS/.test(u)?'ChromeOS':/Linux/.test(u)?'Linux':'?';
 const br=/SamsungBrowser/.test(u)?'Samsung Internet':/Edg\//.test(u)?'Edge':/OPR\//.test(u)?'Opera':/Firefox\//.test(u)?'Firefox':/Chrome\//.test(u)?'Chrome':/Safari\//.test(u)?'Safari':'?';
 return `${os} · ${br}${matchMedia('(display-mode: standalone)').matches?' · app':''}`};
const screenNow=()=>['won','fin','gate','intro','join','blocked'].find(id=>$(id)&&!$(id).hidden)||'playing';
function context(){const p=N.player,cur=N.cur;return {subject:p?.subject||document.getElementById('board')?.dataset.s||'',level:cur+1,levelType:N.storyLvl(cur)?'story':'channels',
 best:N.best,screen:screenNow(),lang:N.L,device:device(),size:`${innerWidth}x${innerHeight}`,version:(document.querySelector('footer .ver')?.textContent||'').trim(),extras:XVER,mode:B.mode,difficulty:SV.difficulty,player_id:p?.id||''}}
const CATS=['bug','hard','easy','idea','content','other'];
const catIcon={bug:'bug',hard:'up',easy:'dn',idea:'idea',content:'txt',other:'dots',rate:'star'};
const fbEmail=()=>SV.fbEmail||CFG.feedbackEmail||'';

const FB={
 async send(f){const row={category:f.category,rating:f.rating||null,message:f.message||'',nickname:f.nickname||'',context:f.context||{}};if(f.images?.length)row.images=f.images;
  if(B.mode==='demo'){const all=ls.get('nur-feedback',[]);all.unshift({id:'L'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),created_at:new Date().toISOString(),status:'new',admin_note:'',...row});ls.set('nur-feedback',all.slice(0,2000));return 'local'}
  const sb=await client();const {error}=await sb.rpc('submit_feedback',{p_category:row.category,p_rating:row.rating,p_message:row.message,p_nick:row.nickname,p_context:row.context,...(row.images?{p_images:row.images}:{})});if(error)throw new Error(error.message);return 'online'},
 async list(){if(B.mode==='demo')return ls.get('nur-feedback',[]);const sb=await client();const {data,error}=await sb.from('feedback').select('*').order('created_at',{ascending:false}).limit(1000);if(error)throw new Error(error.message);return data||[]},
 async update(id,patch){if(B.mode==='demo'){ls.set('nur-feedback',ls.get('nur-feedback',[]).map(x=>String(x.id)===String(id)?{...x,...patch}:x));return}const sb=await client();const {error}=await sb.from('feedback').update(patch).eq('id',id);if(error)throw new Error(error.message)},
 async del(id){if(B.mode==='demo'){ls.set('nur-feedback',ls.get('nur-feedback',[]).filter(x=>String(x.id)!==String(id)));return}const sb=await client();const {error}=await sb.from('feedback').delete().eq('id',id);if(error)throw new Error(error.message)},
 async delAll(){if(B.mode==='demo'){ls.set('nur-feedback',[]);return}const sb=await client();const {error}=await sb.from('feedback').delete().gte('created_at','1970-01-01');if(error)throw new Error(error.message)},
 async importMany(rows){rows=rows.filter(r=>r&&typeof r==='object'&&(r.message||r.rating)).map(r=>({category:CATS.concat('rate').includes(r.category)?r.category:'other',rating:r.rating>=1&&r.rating<=5?Math.round(r.rating):null,message:String(r.message||'').slice(0,4000),nickname:String(r.nickname||'').slice(0,40),context:r.context&&typeof r.context==='object'?r.context:{},status:['new','read','done'].includes(r.status)?r.status:'new',admin_note:String(r.admin_note||''),created_at:r.created_at||new Date().toISOString(),images:Array.isArray(r.images)?r.images.filter(v=>window.NURIMG?.isRef(v)).slice(0,4):[],_id:r.id}));if(!rows.some(r=>r.images.length))rows.forEach(r=>delete r.images);
  if(B.mode==='demo'){const all=ls.get('nur-feedback',[]),have=new Set(all.map(x=>String(x.id)));const add=rows.filter(r=>!have.has(String(r._id))).map(({_id,...r})=>({id:_id&&!have.has(String(_id))?String(_id):'L'+Math.random().toString(36).slice(2,10),...r}));ls.set('nur-feedback',[...add,...all].sort((a,b)=>new Date(b.created_at)-new Date(a.created_at)));return add.length}
  const sb=await client();const {error}=await sb.from('feedback').insert(rows.map(({_id,...r})=>r));if(error)throw new Error(error.message);return rows.length}};

const plainText=f=>{const c=f.context||{},T=N.T.en;return `Nūr feedback\nType: ${X['c_'+f.category]?.[1]||f.category}${f.rating?`\nRating: ${f.rating}/5`:''}\nFrom: ${f.nickname||'Anonymous'}\n\n${f.message||''}\n\n— ${c.subject?`subject ${c.subject}, `:''}level ${c.level||'?'} (${c.levelType||''}), ${c.screen||''}, ${c.lang||''}, ${c.device||''} ${c.size||''}, ${c.version||''}`};

function feedbackForm(pre={}){const p=N.player;let cat=pre.category||'',rate=pre.rating||0;
 openModal(t('fbT'),null,null,null,box=>{
  box.innerHTML=`<form class="xfrm" novalidate><p class="small">${esc(t('fbIntro'))}</p>
   <div><div class="small" id="xcatL">${esc(t('fbCat'))}</div><div class="xcats" role="group" aria-labelledby="xcatL">${CATS.map(c=>`<button type="button" data-c="${c}" aria-pressed="${c===cat}" class="${c===cat?'on':''}">${ic(catIcon[c])}<span>${esc(t('c_'+c))}</span></button>`).join('')}</div></div>
   <div><div class="small" id="xrL">${esc(t('fbRate'))}</div><div class="xstars" role="group" aria-labelledby="xrL">${[1,2,3,4,5].map(n=>`<button type="button" data-r="${n}" aria-label="${n}/5" aria-pressed="${n<=rate}" class="${n<=rate?'on':''}">★</button>`).join('')}</div></div>
   <label><span>${esc(t('fbMsg'))}</span><textarea id="xmsg" maxlength="2000" placeholder="${esc(t('fbPh'))}">${esc(pre.message||'')}</textarea></label>
   ${p?'':`<label><span>${esc(t('fbName'))}</span><input id="xnm" maxlength="40" autocomplete="nickname"></label>`}
   ${window.NURIMG?'<div id="xpics"></div>':''}
   <label class="chk"><input type="checkbox" id="xctx" checked><span>${esc(t('fbCtx'))}</span></label>
   <p class="err" id="xerr" aria-live="polite"></p>
   <div class="xrow" style="margin:0"><button class="pri" id="xsend">${ic('chat')}<span>${esc(t('fbSend'))}</span></button></div></form>`;
  const f=box.querySelector('form');const pics=window.NURIMG&&$('xpics')?NURIMG.picker($('xpics')):null;
  box.querySelector('.xcats').onclick=e=>{const b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;box.querySelectorAll('[data-c]').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)})};
  box.querySelector('.xstars').onclick=e=>{const b=e.target.closest('[data-r]');if(!b)return;const n=+b.dataset.r;rate=rate===n?0:n;box.querySelectorAll('[data-r]').forEach(x=>{const on=+x.dataset.r<=rate;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)})};
  f.onsubmit=async e=>{e.preventDefault();const msg=$('xmsg').value.trim(),err=$('xerr');err.textContent='';
   if(!cat){err.textContent=t('fbPickCat');return}if(msg.length<3){err.textContent=t('fbShort');$('xmsg').focus();return}
   const fb={category:cat,rating:rate||null,message:msg,nickname:p?.nickname||$('xnm')?.value.trim()||'',context:$('xctx').checked?context():{lang:N.L}};
   if(pics?.busy()){err.textContent=NURIMG.t('working');return}
   $('xsend').disabled=true;let imgs=[];
   try{if(pics?.count()){imgs=await NURIMG.store(pics.blobs(),pics.progress);fb.images=imgs}const where=await FB.send(fb);ls.del('nur-fb-draft');thanks(box,fb,where,pics?.blobs())}
   catch(x){if(imgs.length)NURIMG.discard(imgs);delete fb.images;const m=String(x.message||x);err.textContent=/rate|too many|slow down/i.test(m)?t('fbSlow'):/does not exist|could not find|schema cache/i.test(m)?t('dbFb'):(N.T[N.L].netErr+' ('+m+')');$('xsend').disabled=false}};
  setTimeout(()=>(cat?$('xmsg'):box.querySelector('[data-c]'))?.focus(),30)})}
function thanks(box,fb,where,blobs){const mail=fbEmail(),txt=plainText(fb),pk=where!=='online'&&blobs?.length&&window.NURIMG;
 box.innerHTML=`<p>${esc(where==='online'?t('fbThanks'):t('fbLocal'))}</p>${pk?`<p class="small">${esc(NURIMG.demoNote(blobs))}</p>`:''}<div class="xrow">${pk&&NURIMG.canShare(blobs)?`<button type="button" data-k="share">${ic('share')}<span>${esc(NURIMG.t('share'))}</span></button>`:''}${where!=='online'&&mail?`<a class="nbtn" href="mailto:${encodeURIComponent(mail)}?subject=${encodeURIComponent('Nūr feedback: '+(X['c_'+fb.category]?.[1]||fb.category))}&body=${encodeURIComponent(txt)}">${ic('mail')}<span>${esc(t('fbMail'))}</span></a>`:''}${where!=='online'?`<button type="button" data-k="copy">${ic('copy')}<span>${esc(t('fbCopy'))}</span></button>`:''}<button type="button" class="pri" data-k="ok">${ic('check')}<span>${esc(N.T[N.L].close)}</span></button></div>`;
 box.onclick=async e=>{const b=e.target.closest('[data-k]');if(!b)return;if(b.dataset.k==='ok')closeModal();else if(b.dataset.k==='share')NURIMG.share(blobs,txt);else{try{await navigator.clipboard.writeText(txt);showMsg(t('copied'))}catch(x){showErr(x)}}};
 box.querySelector('[data-k=ok]').focus();N.SFX.play('reveal')}

/* floating button, tester bar, announcement and maintenance screen */
function drawFab(){let b=$('xfab');const show=SV.fbButton&&!isAdminPage()&&SV.maintenance!==true;
 if(!b){b=document.createElement('button');b.type='button';b.id='xfab';b.className='xfab';b.onclick=()=>feedbackForm();document.body.appendChild(b)}
 b.innerHTML=`${ic('chat')}<span>${esc(t('fbBtn'))}</span>`;b.setAttribute('aria-label',t('fbMenu'));b.hidden=!show}
/* the test version is a small badge in the header (tap it to send feedback); the full-width bar is kept for the admin's announcement only */
function drawBadge(){let b=$('xbadge');const show=SV.testerBar&&!isAdminPage();
 if(!b){b=document.createElement('button');b.type='button';b.id='xbadge';b.className='xbadge';b.onclick=()=>feedbackForm();const h=document.querySelector('body>header h1');if(h)h.after(b);else return}
 b.textContent=t('demoBadge');b.title=t('testerMsg');b.setAttribute('aria-label',t('testerMsg')+' '+t('fbMenu'));b.hidden=!show}
function drawBanner(){drawBadge();let el=$('xban');const msg=SV.announce||'',key='nur-ban-x:'+msg;
 const show=!!msg&&!isAdminPage()&&!ls.get(key,false);
 if(!el){el=document.createElement('div');el.id='xban';el.className='xban';el.setAttribute('role','status');document.querySelector('body>header')?.after(el)}
 el.hidden=!show;if(!show)return;el.innerHTML=`${ic('info')}<span>${esc(msg)}</span>${SV.fbButton?`<button type="button" data-b="fb">${ic('chat')}<span>${esc(t('fbMenu'))}</span></button>`:''}<button type="button" class="xx" data-b="x" aria-label="${esc(N.T[N.L].close)}">×</button>`;
 el.onclick=e=>{const b=e.target.closest('[data-b]');if(!b)return;if(b.dataset.b==='fb')feedbackForm();else{ls.set(key,true);el.hidden=true}}}
function drawMaint(){let el=$('xmaint');const show=SV.maintenance&&!isAdminPage()&&!N.isAdm;
 if(!el){el=document.createElement('div');el.id='xmaint';el.className='xmaint';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');document.body.appendChild(el)}
 el.hidden=!show;if(show)el.innerHTML=`<div><h2>${esc(t('maintT'))}</h2><p>${esc(SV.maintMsg||t('maintP'))}</p></div>`}
addEventListener('hashchange',()=>{if(isAdminPage())$('splash').hidden=true;drawFab();drawBanner();drawMaint()});
new MutationObserver(()=>{drawFab();drawBanner();drawMaint();refreshTabs();if(!$('xSet')?.hidden)drawSettings()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});

/* quick rating when a level is solved */
let qr=null,qrCount=0;
const qrBox=document.createElement('div');qrBox.className='xqr';qrBox.hidden=true;$('next')?.before(qrBox);
function showQuick(){const v=SV.fbAsk;qrCount++;if(v==='off'||(v==='every3'&&qrCount%3!==1)){qrBox.hidden=true;return}
 qr={rating:0,feel:'',level:N.cur,sent:false};drawQuick();qrBox.hidden=false}
function drawQuick(){qrBox.innerHTML=`<div class="small">${esc(t('qrT'))}</div><div class="xstars">${[1,2,3,4,5].map(n=>`<button type="button" data-r="${n}" aria-label="${n}/5" class="${n<=qr.rating?'on':''}" aria-pressed="${n<=qr.rating}">★</button>`).join('')}</div>
 <div class="xcats">${[['easy','qrE'],['ok','qrOk'],['hard','qrH']].map(([k,l])=>`<button type="button" data-f="${k}" class="${qr.feel===k?'on':''}" aria-pressed="${qr.feel===k}">${esc(t(l))}</button>`).join('')}<button type="button" data-m="1">${ic('chat')}<span>${esc(t('qrMore'))}</span></button></div>${qr.sent?`<div class="small">${esc(t('qrThx'))}</div>`:''}`}
qrBox.onclick=e=>{const b=e.target.closest('button');if(!b||!qr)return;
 if(b.dataset.m){const pre={category:qr.feel==='easy'?'easy':qr.feel==='hard'?'hard':'',rating:qr.rating};qr.sent=true;sendQuick(true);feedbackForm(pre);return}
 if(b.dataset.r)qr.rating=+b.dataset.r;if(b.dataset.f)qr.feel=qr.feel===b.dataset.f?'':b.dataset.f;qr.dirty=true;drawQuick();clearTimeout(qr.h);qr.h=setTimeout(()=>sendQuick(),5000)};
async function sendQuick(skip){if(!qr||!qr.dirty||qr.done)return;clearTimeout(qr.h);qr.done=true;if(skip)return;
 const feel={easy:'too easy',ok:'just right',hard:'too hard'}[qr.feel]||'';const ctx={...context(),level:qr.level+1,levelType:N.storyLvl(qr.level)?'story':'channels',screen:'solved',feel:qr.feel||''};
 try{await FB.send({category:'rate',rating:qr.rating||null,message:feel,nickname:N.player?.nickname||'',context:ctx});qr.sent=true;if(!qrBox.hidden)drawQuick()}catch(e){console.warn('Nūr extras: quick rating',e)}}
watch($('won'),()=>{if(!$('won').hidden)showQuick();else sendQuick()});

/* ---------- admin: feedback inbox tab ---------- */
const atabs=$('atabs');
if(atabs){const b=document.createElement('button');b.dataset.v='fb';b.innerHTML=`${ic('chat')}<span data-xt="fbTab"></span><b class="xn" hidden></b>`;atabs.querySelector('[data-v=ac]')?.before(b)}
const fbView=document.createElement('div');fbView.id='xFb';fbView.hidden=true;
const setView=document.createElement('div');setView.id='xSet';setView.hidden=true;
$('setF')?.after(setView);$('setF')?.after(fbView);
let fbs=[],ff={st:'new',cat:'',q:''};
function refreshTabs(){atabs?.querySelectorAll('[data-xt]').forEach(e=>e.textContent=t(e.dataset.xt));const n=fbs.filter(x=>x.status==='new').length,x=atabs?.querySelector('.xn');if(x){x.textContent=n>99?'99+':n;x.hidden=!n}}
function syncViews(){const fbOn=!!atabs?.querySelector('[data-v=fb].on');if(fbView.hidden===fbOn){fbView.hidden=!fbOn;if(fbOn)loadFb()}const sOn=!$('setF')?.hidden;if(setView.hidden===sOn){setView.hidden=!sOn;if(sOn)drawSettings()}}
if(atabs)new MutationObserver(syncViews).observe(atabs,{attributes:true,subtree:true,attributeFilter:['class']});watch($('setF'),syncViews);
watch($('admBody'),()=>{if(!$('admBody').hidden)loadFb(true)});
async function loadFb(quiet){try{fbs=await FB.list();try{await window.NURIMG?.prep(fbs)}catch(e){console.warn('Nūr extras: pictures',e)}refreshTabs();if(!fbView.hidden)drawFb()}catch(e){fbs=[];refreshTabs();if(!quiet&&!fbView.hidden){drawFb();const m=String(e.message||e);fbView.querySelector('.xfl').innerHTML=`<p class="errbox">${esc(/does not exist|schema cache|could not find/i.test(m)?t('dbFb'):m)}</p>`}}}
setInterval(()=>{if(isAdminPage()&&!document.hidden&&!$('admBody')?.hidden&&!fbView.contains(document.activeElement))loadFb(true)},30000);
const agoX=d=>{const m=Math.max(0,Math.round((Date.now()-new Date(d))/60000));return m<60?`${m} min`:m<1440?`${Math.round(m/60)} h`:new Date(d).toLocaleDateString(N.L)};
const stars=n=>n?'★'.repeat(n)+'☆'.repeat(5-n):'';
function drawFb(){const T=N.T[N.L],all=fbs,rated=all.filter(x=>x.rating),avg=rated.length?(rated.reduce((a,x)=>a+x.rating,0)/rated.length).toFixed(1):'–';
 const q=ff.q.toLowerCase(),rows=all.filter(x=>(!ff.st||x.status===ff.st)&&(!ff.cat||x.category===ff.cat)&&(!q||[x.message,x.nickname,x.admin_note,JSON.stringify(x.context||{})].join(' ').toLowerCase().includes(q)));
 if(!fbView.dataset.built){fbView.dataset.built=1;fbView.innerHTML=`<div class="tiles" id="xfTiles"></div><div class="card"><div class="row"><h3>${ic('chat')}<span id="xfH"></span></h3><div class="row"><input id="xfq" type="search"><button type="button" data-k="ref">${ic('refresh')}<span></span></button></div></div>
  <p class="small" id="xfDemo"></p><div class="xfbar"><div class="seg xseg" id="xfSt"></div><div class="xcats" id="xfCat"></div></div><div class="xfbar"><div class="xrow" style="margin:0"><button type="button" data-k="csv">${ic('dl')}<span></span></button><button type="button" data-k="json">${ic('dl')}<span></span></button><button type="button" data-k="imp">${ic('ul')}<span></span></button><input type="file" id="xfFile" accept="application/json,.json" hidden></div></div><div class="xfl"></div></div>`;
  $('xfq').oninput=e=>{ff.q=e.target.value;drawFb()};fbView.addEventListener('click',fbClick);fbView.addEventListener('change',fbChange)}
 $('xfH').textContent=t('fbInbox');$('xfq').placeholder=t('fbSearch');$('xfq').setAttribute('aria-label',t('fbSearch'));$('xfDemo').textContent=B.mode==='demo'?t('fbDemo'):'';
 for(const [k,l] of [['ref','refresh'],['csv','exCsv'],['json','exJson'],['imp','imJson']])fbView.querySelector(`[data-k=${k}] span`).textContent=t(l);
 $('xfTiles').innerHTML=[['chat',t('tTotal'),all.length],['mail',t('tNew'),all.filter(x=>x.status==='new').length],['star',t('tAvg'),avg],['bug',t('tBugs'),all.filter(x=>x.category==='bug'&&x.status!=='done').length]].map(([i,k,v])=>`<div class="tile">${ic(i)}<b>${esc(v)}</b><span>${esc(k)}</span></div>`).join('');
 $('xfSt').innerHTML=[['','fAll'],['new','fNew'],['read','fRead'],['done','fDone']].map(([v,l])=>`<button type="button" data-st="${v}" class="${ff.st===v?'on':''}" aria-pressed="${ff.st===v}">${esc(t(l))} (${v?all.filter(x=>x.status===v).length:all.length})</button>`).join('');
 $('xfCat').innerHTML=['',...CATS,'rate'].map(c=>`<button type="button" data-fc="${c}" class="${ff.cat===c?'on':''}" aria-pressed="${ff.cat===c}">${c?ic(catIcon[c]):''}<span>${esc(c?t('c_'+c):t('fAll'))}</span></button>`).join('');
 const list=fbView.querySelector('.xfl');
 list.innerHTML=rows.length?rows.map(x=>{const c=x.context||{},chips=[window.NURIMG?.label(x.images),c.subject&&`${t('cSubj')}: ${T['s_'+c.subject]||c.subject}`,c.level&&`${t('cLvl')} ${c.level}${c.levelType?` (${c.levelType})`:''}`,c.feel&&c.feel,c.screen&&c.screen!=='playing'&&c.screen,c.lang&&`${t('cLang')}: ${c.lang.toUpperCase()}`,c.device&&`${t('cDev')}: ${c.device}`,c.size&&`${t('cScreen')}: ${c.size}`,c.difficulty&&c.difficulty!=='normal'&&c.difficulty,c.version&&c.version].filter(Boolean);
  return `<article class="xfb ${x.status==='new'?'new':''}" data-id="${esc(x.id)}"><div class="xfh"><span class="badge c-${esc(x.category)}">${esc(t('c_'+x.category))}</span>${x.rating?`<span class="xst" aria-label="${x.rating}/5">${stars(x.rating)}</span>`:''}<b>${esc(x.nickname||t('anon'))}</b><span class="small">${esc(agoX(x.created_at))}</span>${x.status!=='new'?`<span class="badge ${x.status==='done'?'ok':'wait'}">${esc(t(x.status==='done'?'fDone':'fRead'))}</span>`:''}</div>
   ${x.message?`<p class="xfm">${esc(x.message)}</p>`:''}${window.NURIMG?NURIMG.thumbs(x.images):''}<div class="xch">${chips.map(s=>`<span>${esc(s)}</span>`).join('')}</div>
   <input class="xnote" value="${esc(x.admin_note||'')}" placeholder="${esc(t('notePh'))}" aria-label="${esc(t('note'))}" maxlength="1000">
   <div class="acts">${x.status==='new'?`<button data-a="read">${ic('eye')}<span>${esc(t('mRead'))}</span></button>`:''}${x.status!=='done'?`<button data-a="done">${ic('check')}<span>${esc(t('mDone'))}</span></button>`:`<button data-a="new">${ic('undo')}<span>${esc(t('mOpen'))}</span></button>`}<button data-a="copy">${ic('copy')}<span>${esc(t('fbCopy'))}</span></button><button data-a="del">${ic('trash')}<span>${esc(T.del)}</span></button></div></article>`}).join(''):`<p class="small">${esc(t('fbNone'))}</p>`}
const dl=(name,text,type)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)};
const stamp=()=>new Date().toISOString().slice(0,10);
const csvCell=v=>{const s=String(v??'');return /[",\n;]/.test(s)?`"${s.replace(/"/g,'""')}"`:s};
async function fbClick(e){const b=e.target.closest('button');if(!b)return;
 if(b.dataset.st!==undefined){ff.st=b.dataset.st;drawFb();return}if(b.dataset.fc!==undefined){ff.cat=b.dataset.fc;drawFb();return}
 const k=b.dataset.k;if(k==='ref'){loadFb();return}
 if(k==='csv'){const im=window.NURIMG?await NURIMG.csvLinks(fbs).catch(()=>x=>(x.images||[]).join(' ')):()=>'';const cols=['created_at','status','category','rating','nickname','message','subject','level','levelType','feel','screen','lang','device','size','version','admin_note','images'];
  dl(`nur-feedback-${stamp()}.csv`,'﻿'+cols.join(',')+'\n'+fbs.map(x=>{const c=x.context||{};return cols.map(h=>csvCell(h==='images'?im(x):h in c&&!(h in x)?c[h]:x[h])).join(',')}).join('\n'),'text/csv;charset=utf-8');return}
 if(k==='json'){dl(`nur-feedback-${stamp()}.json`,JSON.stringify({app:'nur',kind:'feedback',exported:new Date().toISOString(),feedback:fbs},null,1),'application/json');return}
 if(k==='imp'){$('xfFile').click();return}
 const card=b.closest('.xfb'),a=b.dataset.a;if(!card||!a)return;const id=card.dataset.id,x=fbs.find(f=>String(f.id)===id);if(!x)return;
 if(a==='copy'){try{await navigator.clipboard.writeText(plainText(x));showMsg(t('copied'))}catch(err){showErr(err)}return}
 if(a==='del'&&!b.dataset.sure){b.dataset.sure=1;b.classList.add('warn');b.querySelector('span').textContent=N.T[N.L].sure;return}
 try{if(a==='del'){await FB.del(x.id);window.NURIMG?.discard(x.images)}else await FB.update(x.id,{status:a});}catch(err){showErr(err)}loadFb()}
async function fbChange(e){if(e.target.id==='xfFile'){const f=e.target.files?.[0];e.target.value='';if(!f)return;try{const d=JSON.parse(await f.text());const rows=Array.isArray(d)?d:Array.isArray(d.feedback)?d.feedback:null;if(!rows)throw new Error(t('badFile'));const n=await FB.importMany(rows);showMsg(t('imported',{n}));loadFb()}catch(err){showErr(err.message===t('badFile')?err:t('badFile'))}return}
 const i=e.target.closest('.xnote');if(!i)return;const id=i.closest('.xfb').dataset.id;try{await FB.update(id,{admin_note:i.value.trim()});const x=fbs.find(f=>String(f.id)===id);if(x)x.admin_note=i.value.trim();showMsg(N.T[N.L].saved)}catch(err){showErr(err)}}

/* ---------- admin: settings for the whole game and app ---------- */
let draft=null;
const LN={ar:'العربية',en:'English',nl:'Nederlands'};
let dq='',dpl=null;
function exList(d){if(!dpl)return `<p class="small">…</p>`;const q=dq.trim().toLowerCase(),ex=new Set(d.demoExempt);
 const rows=dpl.filter(p=>!q||String(p.nickname||'').toLowerCase().includes(q)||String(p.email||'').toLowerCase().includes(q)).sort((a,b)=>(ex.has(String(b.id))-ex.has(String(a.id)))||String(a.nickname||'').localeCompare(String(b.nickname||'')));
 if(!dpl.length)return `<p class="small">${esc(t('sDemoNone'))}</p>`;
 return rows.slice(0,200).map(p=>`<label class="chk"><input type="checkbox" data-ex="${esc(String(p.id))}"${ex.has(String(p.id))?' checked':''}><span>${esc(p.nickname||'—')}${p.email?` <small class="small">${esc(p.email)}</small>`:''}</span></label>`).join('')}
async function loadDemoPlayers(){try{dpl=(await B.players()).filter(p=>p.joined!==false)}catch(e){dpl=[]}const el=$('xdL');if(el&&draft)el.innerHTML=exList(draft)}
function drawSettings(){if(!dpl)loadDemoPlayers();const v=draft||SV,T=N.T[N.L];draft={...v,subjects:[...v.subjects],langs:[...v.langs],demoExempt:[...(v.demoExempt||[])]};const d=draft;
 const ck=(k,label)=>`<label class="chk"><input type="checkbox" data-s="${k}"${d[k]?' checked':''}><span>${esc(t(label))}</span></label>`;
 const seg=(k,opts)=>`<div class="seg xseg" data-seg="${k}">${opts.map(([val,l])=>`<button type="button" data-v="${val}" class="${d[k]===val?'on':''}" aria-pressed="${d[k]===val}">${esc(t(l))}</button>`).join('')}</div>`;
 setView.innerHTML=`<div class="card"><h3>${ic('gear')}<span>${esc(t('xsT'))}</span></h3><p class="small" style="margin:0">${esc(t('xsP'))}</p></div>
 <div class="cols">
 <div class="card"><h3>${ic('book')}<span>${esc(t('sSubj'))}</span></h3><p class="small" style="margin:0">${esc(t('sSubjP'))}</p>
  <div class="xgrid">${N.SUBJ.map(s=>`<label class="chk"><input type="checkbox" data-sub="${s}"${d.subjects.includes(s)?' checked':''}>${ic(N.SUBIC[s])}<span>${esc(T['s_'+s])}</span></label>`).join('')}</div>
  <label><span>${esc(t('sDefSubj'))}</span><select data-s="defSubject">${d.subjects.map(s=>`<option value="${s}"${s===d.defSubject?' selected':''}>${esc(T['s_'+s])}</option>`).join('')}</select></label></div>
 <div class="card"><h3>${ic('grid')}<span>${esc(t('sPlay'))}</span></h3>
  <div><div class="small">${esc(t('sDiff'))}</div>${seg('difficulty',[['easy','dEasy'],['normal','dNorm'],['hard','dHard']])}<p class="small" style="margin:4px 0 0">${esc(t('sDiffP'))}</p></div>
  <div><div class="small">${esc(t('sHints'))}</div>${seg('hints',[['on','hOn'],['off','hOff']])}</div>
  
  ${ck('leaderboard','sLb')}</div>
 <div class="card"><h3>${ic('globe')}<span>${esc(t('sLang'))}</span></h3>
  <div><div class="small">${esc(t('sLangs'))}</div><div class="xgrid">${Object.keys(LI).map(l=>`<label class="chk"><input type="checkbox" data-lang="${l}"${d.langs.includes(l)?' checked':''}><span lang="${l}">${LN[l]}</span></label>`).join('')}</div></div>
  <label><span>${esc(t('sDefLang'))}</span><select data-s="defLang"><option value="">–</option>${d.langs.map(l=>`<option value="${l}"${l===d.defLang?' selected':''}>${LN[l]}</option>`).join('')}</select></label><p class="small" style="margin:0">${esc(t('sDefLangP'))}</p>
  ${ck('sound','sSound')}${ck('splash','sSplash')}</div>
 <div class="card"><h3>${ic('users')}<span>${esc(t('sAcc'))}</span></h3>${ck('allowGuest','sGuest')}${ck('allowRegister','sReg')}<p class="small" style="margin:0">${esc(t('sAccP'))}</p><div><button type="button" data-k="pl">${ic('users')}<span>${esc(t('toPl'))}</span></button></div></div>
 <div class="card"><h3>${ic('chat')}<span>${esc(t('sFb'))}</span></h3>${ck('fbButton','sFbBtn')}
  <div><div class="small">${esc(t('sAsk'))}</div>${seg('fbAsk',[['every','aEvery'],['every3','a3'],['off','aOff']])}</div>
  <label><span>${esc(t('sMail'))}</span><input type="email" data-s="fbEmail" value="${esc(d.fbEmail)}" placeholder="${esc(CFG.feedbackEmail||'name@example.com')}"></label><p class="small" style="margin:0">${esc(t('sMailP'))}</p>
  ${ck('testerBar','sTester')}<label><span>${esc(t('sAnn'))}</span><textarea data-s="announce" maxlength="400">${esc(d.announce)}</textarea></label></div>
 <div class="card xdemo"><h3>${ic('lock')}<span>${esc(t('sDemo'))}</span></h3>${ck('demoOn','sDemoOn')}<p class="small" style="margin:0">${esc(t('sDemoP'))}</p>
  <div class="xgrid"><label><span>${esc(t('sDemoLv'))}</span><input type="number" min="1" max="100" data-s="demoLevels" value="${d.demoLevels}"></label><label><span>${esc(t('sDemoCh'))}</span><input type="number" min="1" max="100" data-s="demoChapters" value="${d.demoChapters}"></label></div>
  <div><div class="small">${esc(t('sDemoEx'))} · <span id="xdN">${esc(t('sDemoN',{n:d.demoExempt.length}))}</span></div><p class="small" style="margin:2px 0 6px">${esc(t('sDemoExP'))}</p>
  <input type="search" id="xdQ" placeholder="${esc(t('sDemoFind'))}" aria-label="${esc(t('sDemoFind'))}" value="${esc(dq)}"><div class="xdl" id="xdL">${exList(d)}</div></div></div>
 </div>
 <details><summary>${esc(t('sAdv'))}</summary><div style="display:grid;gap:12px;margin-top:10px"><p class="small" style="margin:0">${esc(t('sAdvP'))}</p>
  ${ck('maintenance','sMaint')}<label><span>${esc(t('sMaintMsg'))}</span><textarea data-s="maintMsg" maxlength="400" placeholder="${esc(t('maintP'))}">${esc(d.maintMsg)}</textarea></label>
  <div class="xrow"><button type="button" data-k="exp">${ic('dl')}<span>${esc(t('sExp'))}</span></button><button type="button" data-k="imp">${ic('ul')}<span>${esc(t('sImp'))}</span></button><input type="file" id="xsFile" accept="application/json,.json" hidden>
  <button type="button" data-k="def" data-two="1">${ic('undo')}<span>${esc(t('sReset'))}</span></button><button type="button" data-k="delfb" data-two="1">${ic('trash')}<span>${esc(t('delAllFb'))}</span></button>${B.mode==='demo'?`<button type="button" data-k="demo" data-two="1">${ic('trash')}<span>${esc(t('sDemoReset'))}</span></button>`:''}</div>
  <p class="small" style="margin:0">${esc(XVER)}</p></div></details>
 <div class="xsave"><button type="button" class="pri" data-k="save">${ic('save')}<span>${esc(t('sSave'))}</span></button><span class="small" id="xsMsg" aria-live="polite"></span></div>`}
setView.addEventListener('input',e=>{const el=e.target;if(!draft)return;
 if(el.dataset.sub){draft.subjects=N.SUBJ.filter(s=>setView.querySelector(`[data-sub="${s}"]`).checked);if(!draft.subjects.includes(draft.defSubject))draft.defSubject=draft.subjects[0]||'islamic';drawSettings();return}
 if(el.dataset.lang){draft.langs=Object.keys(LI).filter(l=>setView.querySelector(`[data-lang="${l}"]`).checked);if(draft.defLang&&!draft.langs.includes(draft.defLang))draft.defLang='';drawSettings();return}
 if(el.id==='xdQ'){dq=el.value;$('xdL').innerHTML=exList(draft);return}
 if(el.dataset.ex){const id=el.dataset.ex,set=new Set(draft.demoExempt);el.checked?set.add(id):set.delete(id);draft.demoExempt=[...set];$('xdN').textContent=t('sDemoN',{n:set.size});return}
 const k=el.dataset.s;if(!k)return;draft[k]=el.type==='checkbox'?el.checked:el.type==='number'?+el.value:el.value});
setView.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||!draft)return;const msg=$('xsMsg');
 const sg=b.closest('[data-seg]');if(sg){draft[sg.dataset.seg]=b.dataset.v;drawSettings();return}
 const k=b.dataset.k;if(!k)return;
 if(b.dataset.two&&!b.dataset.sure){b.dataset.sure=1;b.classList.add('warn');b.querySelector('span').textContent=t('sure');return}
 if(k==='pl'){atabs?.querySelector('[data-v=pl]')?.click();return}
 if(k==='exp'){dl(`nur-settings-${stamp()}.json`,JSON.stringify({app:'nur',kind:'settings',settings:SV},null,1),'application/json');return}
 if(k==='imp'){$('xsFile').click();return}
 if(k==='def'){draft={...DEF,subjects:[...DEF.subjects],langs:[...DEF.langs],demoExempt:[]};drawSettings();$('xsMsg').textContent=t('sSave')+' ↓';return}
 if(k==='delfb'){try{const imgs=fbs.flatMap(f=>f.images||[]);await FB.delAll();window.NURIMG?.discard(imgs);fbs=[];refreshTabs();showMsg(t('done'))}catch(err){showErr(err)}drawSettings();return}
 if(k==='demo'){for(const key of ['nur-demo-players','nur-demo-settings','nur-demo-acc','nur-demo-me','nur-feedback','nur-app-settings','nur-app-cache'])ls.del(key);try{sessionStorage.removeItem('nur-demo-me')}catch(x){}location.reload();return}
 if(k==='save'){if(!draft.subjects.length){msg.textContent=t('sOneSubj');return}if(!draft.langs.length){msg.textContent=t('sOneLang');return}
  b.disabled=true;try{await saveSettings(draft);draft=null;drawSettings();$('xsMsg').textContent=N.T[N.L].saved;setTimeout(()=>{if($('xsMsg'))$('xsMsg').textContent=''},3000)}catch(err){const m=String(err.message||err);msg.textContent=/does not exist|could not find|schema cache/i.test(m)?t('sDbOld'):m}finally{b.disabled=false}}});
setView.addEventListener('change',async e=>{if(e.target.id!=='xsFile')return;const f=e.target.files?.[0];e.target.value='';if(!f)return;try{const d=JSON.parse(await f.text());draft=clean(d.settings||d);drawSettings();$('xsMsg').textContent=t('sSave')+' ↓'}catch(err){showErr(t('badFile'))}});

/* ---------- start ---------- */
refreshTabs();apply();loadSettings();setInterval(()=>{if(!document.hidden)loadSettings()},120000);
console.log('Nūr',XVER);
})();
