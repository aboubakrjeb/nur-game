/* Nūr story mode: the catalogue of stories (stories.js)
   Each story is a long chain of panel puzzles (about 8 to 12 chapters) with a short narration before each chapter.
   status 'play' means its chapters are written (subject 'story-<id>' in a pz-*.js file); 'soon' shows it as coming.
   Quran and hadith in every story follow the same rule as the rest of the game: checked against quran.com and
   sunnah.com, with the source named. Prophets are never drawn as figures. */
(function(){
'use strict';
const T3=(ar,en,nl)=>({ar,en,nl});
const cats=[
 {id:'prophets',ic:'star',name:T3('قصص الأنبياء','Stories of the prophets','Verhalen van de profeten')},
 {id:'seerah',ic:'moon',name:T3('السيرة النبوية ﷺ','The life of the Prophet ﷺ','Het leven van de Profeet ﷺ')},
 {id:'quran',ic:'book',name:T3('قصص من القرآن','Stories from the Qur’an','Verhalen uit de Koran')},
 {id:'names',ic:'bulb',name:T3('أسماء الله الحسنى','The Beautiful Names of Allah','De Schone Namen van Allah')},
 {id:'history',ic:'globe',name:T3('من تاريخ المسلمين','From Muslim history','Uit de islamitische geschiedenis')}];
const S=(id,cat,status,title,line,ch,mins)=>({id,cat,status,title,line,chapters:ch,mins});
const items=[
 S('yusuf','prophets','play',T3('يوسف: أحسن القصص','Yusuf: the best of stories','Yusuf: het mooiste verhaal'),T3('من رؤيا في كنعان إلى عرش مصر · سورة يوسف','From a dream in Canaan to the throne of Egypt · Sūrat Yūsuf','Van een droom in Kanaän tot de troon van Egypte · soera Yūsuf'),10,40),
 S('nuh','prophets','soon',T3('نوح والسفينة','Nuh and the Ark','Nuh en de Ark'),T3('الصبر الطويل والطوفان','Long patience and the flood','Lang geduld en de vloed'),9,35),
 S('ibrahim','prophets','soon',T3('إبراهيم خليل الله','Ibrahim, the friend of Allah','Ibrahim, de vriend van Allah'),T3('من النار الباردة إلى بناء الكعبة','From the cool fire to building the Kaaba','Van het koele vuur tot de bouw van de Kaäba'),10,40),
 S('musa','prophets','soon',T3('موسى والبحر','Musa and the sea','Musa en de zee'),T3('من التابوت في النيل إلى انفلاق البحر','From the basket on the Nile to the parting of the sea','Van het mandje op de Nijl tot het splijten van de zee'),12,50),
 S('yunus','prophets','soon',T3('يونس في بطن الحوت','Yunus in the whale','Yunus in de walvis'),T3('دعاء في ظلمات ثلاث','A prayer in three darknesses','Een smeekbede in drie duisternissen'),6,25),
 S('sulayman','prophets','soon',T3('سليمان والنملة والهدهد','Sulayman, the ant and the hoopoe','Sulayman, de mier en de hop'),T3('ملك يشكر ربّه','A king who thanks his Lord','Een koning die zijn Heer dankt'),8,30),
 S('maryam','prophets','soon',T3('مريم وعيسى','Maryam and ʿIsa','Maryam en ʿIsa'),T3('رزق في المحراب ونخلة في المخاض','Provision in the prayer niche, a palm tree in labour','Voorziening in de gebedsnis, een palmboom bij de bevalling'),8,30),
 S('hira','seerah','soon',T3('غار حراء: اقرأ','The cave of Hira: Read','De grot van Hira: Lees'),T3('بداية الوحي في مكة','The first revelation in Makkah','De eerste openbaring in Mekka'),8,30),
 S('hijra','seerah','soon',T3('الهجرة','The Hijra','De Hidjra'),T3('من غار ثور إلى المدينة','From the cave of Thawr to Madinah','Van de grot van Thawr naar Medina'),10,40),
 S('masjid','seerah','soon',T3('بناء المسجد النبوي','Building the Prophet’s mosque','De bouw van de moskee van de Profeet'),T3('المهاجرون والأنصار إخوة','The emigrants and the helpers become brothers','De emigranten en de helpers worden broeders'),8,30),
 S('fath','seerah','soon',T3('فتح مكة','The opening of Makkah','De opening van Mekka'),T3('يوم العفو','The day of forgiveness','De dag van vergeving'),8,30),
 S('kahf','quran','soon',T3('أصحاب الكهف','The people of the cave','De mensen van de grot'),T3('فتية آمنوا بربّهم · سورة الكهف','Young men who believed in their Lord · Sūrat al-Kahf','Jonge mannen die in hun Heer geloofden · soera al-Kahf'),8,30),
 S('khidr','quran','soon',T3('موسى والخضر','Musa and al-Khidr','Musa en al-Khidr'),T3('السفينة والغلام والجدار','The boat, the boy and the wall','De boot, de jongen en de muur'),8,30),
 S('qarnayn','quran','soon',T3('ذو القرنين والسدّ','Dhul-Qarnayn and the wall','Dhul-Qarnayn en de dam'),T3('رحلة إلى مطلع الشمس ومغربها','A journey to where the sun rises and sets','Een reis naar waar de zon opkomt en ondergaat'),8,30),
 S('fil','quran','soon',T3('أصحاب الفيل','The people of the elephant','De mensen van de olifant'),T3('عام الفيل · سورة الفيل','The Year of the Elephant · Sūrat al-Fīl','Het Jaar van de Olifant · soera al-Fīl'),6,25),
 S('luqman','quran','soon',T3('وصايا لقمان','Luqman’s advice','Het advies van Luqman'),T3('أب يعلّم ابنه','A father teaches his son','Een vader leert zijn zoon'),6,25),
 S('rahma','names','soon',T3('الرحمن الرحيم الغفور','Ar-Raḥmān, Ar-Raḥīm, Al-Ghafūr','Ar-Raḥmān, Ar-Raḥīm, Al-Ghafūr'),T3('أسماء الرحمة','Names of mercy','Namen van barmhartigheid'),8,30),
 S('rizq','names','soon',T3('الرزّاق الكريم الوهّاب','Ar-Razzāq, Al-Karīm, Al-Wahhāb','Ar-Razzāq, Al-Karīm, Al-Wahhāb'),T3('أسماء العطاء','Names of giving','Namen van geven'),8,30),
 S('ilm','names','soon',T3('العليم الخبير اللطيف','Al-ʿAlīm, Al-Khabīr, Al-Laṭīf','Al-ʿAlīm, Al-Khabīr, Al-Laṭīf'),T3('أسماء العلم','Names of knowledge','Namen van kennis'),8,30),
 S('nur','names','soon',T3('النور الهادي','An-Nūr, Al-Hādī','An-Nūr, Al-Hādī'),T3('أسماء النور والهداية','Names of light and guidance','Namen van licht en leiding'),8,30),
 S('qarawiyyin','history','soon',T3('فاطمة الفهرية وجامع القرويين','Fatima al-Fihri and al-Qarawiyyin','Fatima al-Fihri en al-Qarawiyyin'),T3('فاس، المغرب · 859م','Fez, Morocco · 859 CE','Fez, Marokko · 859 n.Chr.'),8,30),
 S('qurtuba','history','soon',T3('قرطبة والجامع الكبير','Córdoba and its Great Mosque','Córdoba en de Grote Moskee'),T3('الأندلس · الأمويون','Al-Andalus · the Umayyads','Al-Andalus · de Omajjaden'),8,30),
 S('marrakesh','history','soon',T3('مراكش والكتبية','Marrakesh and the Koutoubia','Marrakesh en de Koutoubia'),T3('المرابطون والموحدون · المغرب','The Almoravids and Almohads · Morocco','De Almoraviden en Almohaden · Marokko'),8,30),
 S('baghdad','history','soon',T3('بيت الحكمة في بغداد','The House of Wisdom in Baghdad','Het Huis van Wijsheid in Bagdad'),T3('العباسيون · العراق','The Abbasids · Iraq','De Abbasiden · Irak'),8,30),
 S('quds','history','soon',T3('صلاح الدين والقدس','Salah ad-Din and Jerusalem','Salah ad-Din en Jeruzalem'),T3('الأيوبيون · 1187م','The Ayyubids · 1187 CE','De Ajjoebiden · 1187 n.Chr.'),8,30),
 S('timbuktu','history','soon',T3('منسا موسى وتمبكتو','Mansa Musa and Timbuktu','Mansa Musa en Timboektoe'),T3('إمبراطورية مالي · غرب أفريقيا','The Mali Empire · West Africa','Het Malirijk · West-Afrika'),8,30),
 S('battuta','history','soon',T3('رحلة ابن بطوطة','The journey of Ibn Battuta','De reis van Ibn Battuta'),T3('من طنجة إلى الصين','From Tangier to China','Van Tanger naar China'),10,40),
 S('istanbul','history','soon',T3('إسطنبول وسنان المعمار','Istanbul and Sinan the architect','Istanbul en Sinan de architect'),T3('العثمانيون · تركيا','The Ottomans · Turkey','De Ottomanen · Turkije'),8,30),
 S('samarkand','history','soon',T3('سمرقند ومرصد أولوغ بيك','Samarkand and Ulugh Beg’s observatory','Samarkand en de sterrenwacht van Ulugh Beg'),T3('التيموريون · آسيا الوسطى','The Timurids · Central Asia','De Timuriden · Centraal-Azië'),8,30),
 S('mughal','history','soon',T3('المغول في الهند ومسجد بادشاهي','The Mughals and the Badshahi Mosque','De Mogols en de Badshahi-moskee'),T3('جنوب آسيا','South Asia','Zuid-Azië'),8,30),
 S('malacca','history','soon',T3('ملقا وتجّار المحيط','Malacca and the ocean traders','Malakka en de handelaars van de oceaan'),T3('سلطنة ملقا · ماليزيا','The Sultanate of Malacca · Malaysia','Het sultanaat Malakka · Maleisië'),8,30),
 S('jawa','history','soon',T3('الأولياء التسعة في جاوة','The Wali Songo of Java','De Wali Songo van Java'),T3('إندونيسيا','Indonesia','Indonesië'),8,30),
 S('zeila','history','soon',T3('زيلع ومقديشو وسلطنة أجوران','Zeila, Mogadishu and the Ajuran','Zeila, Mogadishu en de Ajuran'),T3('الصومال والقرن الأفريقي','Somalia and the Horn of Africa','Somalië en de Hoorn van Afrika'),8,30),
 S('kilwa','history','soon',T3('كلوة والساحل السواحيلي','Kilwa and the Swahili coast','Kilwa en de Swahili-kust'),T3('شرق أفريقيا','East Africa','Oost-Afrika'),8,30),
 S('today','history','soon',T3('المسلمون اليوم: من الرباط إلى جاكرتا','Muslims today: from Rabat to Jakarta','Moslims vandaag: van Rabat tot Jakarta'),T3('من الاستقلال إلى زمننا','From independence to our time','Van de onafhankelijkheid tot nu'),8,30)];
window.NUR_STORIES={cats,items};
})();
