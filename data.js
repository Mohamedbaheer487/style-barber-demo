/* STYLE barber shop (Port Ghalib) - demo content.
   Photos: STYLE's Google Maps profile. Videos: free stock clips from Pexels (display only). Reviews: Google (translated). No prices shown. */
const C = {
 key: 'st',
 name: { ar: 'ستايل', en: 'STYLE' }, sub: { ar: 'صالون حلاقة رجالي', en: 'Barber shop' },
 title: { ar: 'ستايل | صالون حلاقة رجالي في بورت غالب', en: 'STYLE | Barber shop in Port Ghalib' },
 phone: '01090610696', phoneShow: '010 9061 0696', wa: '201090610696',
 soc: [['Google Maps', 'https://www.google.com/maps/search/?api=1&query=STYLE+barber+shop+Port+Ghalib']],
 rating: '4.8', ratingTxt: { ar: '21 تقييمًا على جوجل', en: '21 Google reviews' },
 stats: [{ v: '4.8', ar: 'تقييم جوجل', en: 'Google rating' }, { v: '6/7', ar: 'أيام في الأسبوع', en: 'days a week' }, { v: '24h', ar: 'مفتوح طوال اليوم', en: 'Open all day' }, { v: '0', ar: 'دقائق انتظار بالحجز', en: 'wait when you book' }],
 marquee: { ar: ['قص', 'فيد', 'ذقن', 'فوطة ساخنة', 'موس', 'تنظيف بشرة', 'سشوار', 'ستايل'], en: ['Haircut', 'Skin fade', 'Beard', 'Hot towel', 'Straight razor', 'Face care', 'Blow-dry', 'STYLE'] },
 hero: { mode: 'cine', wide: 'razor-w', v: ['beard', 'trim', 'towel'] },
 cats: [{ id: 'hair', ar: 'الشعر', en: 'Hair' }, { id: 'beard', ar: 'الذقن', en: 'Beard' }, { id: 'care', ar: 'العناية', en: 'Care' }],
 services: [
  { id: 'cut', cat: 'hair', v: 'cut', min: 30, ar: 'قص شعر', en: 'Haircut', dAr: 'نسمع ما تريد أولًا، ثم قصة نظيفة ودقيقة تناسب وجهك.', dEn: 'We listen first, then a clean, precise cut that suits your face.', meta: [{ ar: '30 دقيقة', en: '30 min' }], incAr: ['استشارة قصيرة', 'قص بالمقص والماكينة', 'غسيل وتصفيف'], incEn: ['Short consultation', 'Scissor and clipper cut', 'Wash and style'] },
  { id: 'fade', cat: 'hair', v: 'trim', min: 40, ar: 'فيد وتدريج', en: 'Skin fade', dAr: 'تدريج ناعم من الجلد إلى الطول، بتفاصيل دقيقة على الجوانب والرقبة.', dEn: 'A smooth fade from skin to length, with sharp detail on the sides and neckline.', meta: [{ ar: '40 دقيقة', en: '40 min' }], incAr: ['فيد بالدرجات', 'تحديد الخطوط', 'تصفيف'], incEn: ['Graded fade', 'Line-up', 'Styling'] },
  { id: 'beard', cat: 'beard', v: 'beard', min: 20, ar: 'تهذيب الذقن', en: 'Beard trim', dAr: 'شكل ذقن متناسق مع خطوط حادة وزيت عناية.', dEn: 'A balanced beard shape with sharp lines and care oil.', meta: [{ ar: '20 دقيقة', en: '20 min' }], incAr: ['تهذيب وتحديد', 'خط بالموس', 'زيت ذقن'], incEn: ['Trim and shape', 'Razor line', 'Beard oil'] },
  { id: 'shave', cat: 'beard', v: 'towel', min: 30, ar: 'حلاقة بالفوطة الساخنة', en: 'Hot towel shave', dAr: 'الطريقة الكلاسيكية: فوطة ساخنة، رغوة، وموس مستقيم لنعومة كاملة.', dEn: 'The classic way: hot towel, rich lather and a straight razor for a perfectly smooth finish.', meta: [{ ar: '30 دقيقة', en: '30 min' }], incAr: ['فوطة ساخنة', 'موس مستقيم', 'فوطة باردة وبلسم'], incEn: ['Hot towel', 'Straight razor', 'Cold towel and balm'] },
  { id: 'face', cat: 'care', v: 'clean', min: 25, ar: 'تنظيف البشرة', en: 'Face clean', dAr: 'تنظيف عميق وماسك لبشرة مرتاحة بعد الشمس والبحر.', dEn: 'A deep clean and mask for skin that feels fresh after sun and sea.', meta: [{ ar: '25 دقيقة', en: '25 min' }], incAr: ['تنظيف', 'ماسك', 'ترطيب'], incEn: ['Cleanse', 'Mask', 'Moisturise'] },
  { id: 'style', cat: 'care', v: 'blow', min: 20, ar: 'غسيل وسشوار', en: 'Wash & blow-dry', dAr: 'غسيل وسشوار وتصفيف قبل مناسبة أو سهرة.', dEn: 'Wash, blow-dry and styling before an event or a night out.', meta: [{ ar: '20 دقيقة', en: '20 min' }], incAr: ['غسيل', 'سشوار', 'واكس أو جل'], incEn: ['Wash', 'Blow-dry', 'Wax or gel'] },
  { id: 'full', cat: 'care', v: 'straight', min: 75, ar: 'باقة ستايل الكاملة', en: 'The full STYLE package', dAr: 'قص وذقن وفوطة ساخنة وتنظيف بشرة في جلسة واحدة.', dEn: 'Haircut, beard, hot towel and face clean in one session.', meta: [{ ar: '75 دقيقة', en: '75 min' }], incAr: ['قص أو فيد', 'ذقن بالموس', 'فوطة ساخنة', 'تنظيف بشرة'], incEn: ['Cut or fade', 'Razor beard', 'Hot towel', 'Face clean'] }
 ],
 works: [
  { v: 'trim', ar: 'التفاصيل', en: 'The details', sAr: 'فيد نظيف', sEn: 'Clean fade' },
  { v: 'straight', ar: 'الموس', en: 'The razor', sAr: 'خطوط حادة', sEn: 'Sharp lines' },
  { v: 'towel', ar: 'الفوطة الساخنة', en: 'Hot towel', sAr: 'راحة كاملة', sEn: 'Total relaxation' },
  { v: 'comb', ar: 'المشط والمقص', en: 'Comb & scissors', sAr: 'قص كلاسيكي', sEn: 'Classic cut' },
  { v: 'beard2', ar: 'الذقن', en: 'The beard', sAr: 'شكل متناسق', sEn: 'Balanced shape' },
  { v: 'shop', ar: 'الصالون', en: 'The shop', sAr: 'جو مريح', sEn: 'Relaxed mood' }
 ],
 wall: [{ img: 'media/g2.jpg', ar: 'في الكرسي', en: 'In the chair' }, { img: 'media/g0.jpg', ar: 'الصالون', en: 'The shop' }, { img: 'media/g1.jpg' }, { img: 'media/g3.jpg', ar: 'واجهة ستايل', en: 'STYLE front' }, { img: 'media/g8.jpg', ar: 'تفاصيل', en: 'Details' }, { img: 'media/g6.jpg' }, { img: 'media/g4.jpg', ar: 'قبل وبعد', en: 'Before & after' }, { img: 'media/g9.jpg' }, { img: 'media/g7.jpg' }],
 why: [
  { ar: 'نفهمك أولًا', en: 'We listen first', dAr: 'الحلاق يأخذ وقته ليفهم ما تريد بالضبط، ثم ينفّذ.', dEn: 'The barber takes time to understand exactly what you want, then delivers.' },
  { ar: 'تفاصيل دقيقة', en: 'Attention to detail', dAr: 'ضيوفنا يكررون كلمة واحدة: الاهتمام بالتفاصيل.', dEn: 'Our guests keep repeating one thing: attention to detail.' },
  { ar: 'نظيف ومرتب', en: 'Clean and tidy', dAr: 'أدوات معقمة ومكان نظيف وجو راقٍ.', dEn: 'Sterilised tools, a clean shop and a refined mood.' },
  { ar: 'احجز وتعال', en: 'Book and walk in', dAr: 'احجز موعدك من الموقع وادخل الكرسي مباشرة بدون انتظار.', dEn: 'Book your slot online and sit straight in the chair, no waiting.' }
 ],
 reviews: [
  { n: 'Karim A.', ar: 'من أفضل الحلاقين الذين زرتهم! خدمة ممتازة واهتمام كبير بالتفاصيل وشغل احترافي. الحلاق يأخذ وقته ليفهم ما تريد بالضبط، والنتيجة فوق التوقعات. المكان نظيف ومريح.', en: 'One of the best barbers I have ever visited! Excellent service, outstanding attention to detail and truly professional work. The barber takes his time to understand exactly what you want and delivers beyond expectations. Clean, welcoming place.' },
  { n: 'Károly T.', ar: 'قصة شعر ممتازة وأنيقة بتفاصيل دقيقة. الفريق ودود ومحترف، والصالون نظيف ومرتب وجوه راقٍ.', en: 'Excellent, stylish haircut with great attention to detail. Friendly, professional staff, and the salon is clean, tidy and refined.' },
  { n: 'Zoltán K.', ar: 'قصة جميلة جدًا وخدمة ممتازة وفريق ودود فعلًا. أنصح به كل الرجال.', en: 'Very nice haircut, excellent service and genuinely friendly staff. I recommend it to all men.' },
  { n: 'Google guest', ar: 'المكان جميل جدًا، وجئت خصيصًا من مرسى علم إلى بورت غالب من أجله. الخدمة كاملة والحلاق فنان. شكرًا أستاذ إبراهيم وكل فريق الصالون.', en: 'A truly beautiful place; I came all the way from Marsa Alam to Port Ghalib for it. Complete service, and the stylist is an artist. Thank you Mr. Ibrahim and the whole team.' }
 ],
 visit: { addr: { ar: 'بورت غالب، مرسى علم (GJPG+JP7)', en: 'Port Ghalib, Marsa Alam (GJPG+JP7)' }, hours: { ar: 'السبت إلى الخميس، 24 ساعة · الجمعة مغلق', en: 'Saturday to Thursday, 24 hours · Friday closed' }, map: 'https://www.google.com/maps/search/?api=1&query=STYLE+barber+shop+Port+Ghalib', q: '25.5365327,34.6268074' },
 form: {
  svcLabel: { ar: 'ماذا تريد؟', en: 'What do you need?' },
  fields: [
   { k: 'date', type: 'date', def: 0, ar: 'اليوم', en: 'Day' },
   { k: 'time', type: 'times', opts: ['10:00', '11:00', '12:00', '13:00', '14:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00'], ar: 'الساعة', en: 'Time' },
   { k: 'barber', type: 'select', ar: 'الحلاق', en: 'Barber', opts: [{ v: 'any', ar: 'أي حلاق متاح', en: 'Any barber' }, { v: 'ibrahim', ar: 'أ. إبراهيم', en: 'Mr. Ibrahim' }, { v: 'b2', ar: 'الحلاق الثاني', en: 'Second barber' }] }
  ]
 },
 T: {
  ar: {
   slogan: 'صالون ستايل لتصفيف الشعر للرجال', navFeat: 'احجز دورك', navBook: 'احجز موعد',
   heroKick: 'صالون حلاقة رجالي · بورت غالب', heroTitle: 'قصة نظيفة. <em>تفاصيل دقيقة.</em>', heroSub: 'قص، فيد، ذقن بالموس وفوطة ساخنة على يد حلاق يأخذ وقته ليفهمك. احجز موعدك من موبايلك وادخل الكرسي بدون انتظار.',
   heroCta: 'احجز موعدك', heroCta2: 'الخدمات',
   svKick: 'الخدمات', svTitle: 'كل ما يحتاجه <em>الرجل الأنيق.</em>', svSub: 'الفيديوهات لقطات توضيحية للعرض.',
   wkKick: 'الحرفة', wkTitle: 'الحلاقة <em>فن.</em>',
   glKick: 'من الصالون', glTitle: 'صور حقيقية <em>من ستايل.</em>',
   whyKick: 'لماذا ستايل', whyTitle: 'ضيوفنا يقولون: <em>من أفضل الحلاقين.</em>',
   rvKick: 'آراء العملاء', rvTitle: '4.8 على <em>جوجل.</em>',
   bkKick: 'احجز', bkTitle: 'اختر الساعة، <em>والكرسي ينتظرك.</em>', bkSub: 'احجز في دقيقة ونرسل لك تأكيدًا على واتساب.',
   st1: 'اختر الخدمة والساعة', st2: 'يصلك تأكيد على واتساب', st3: 'تعال، الكرسي جاهز',
   fNotesPh: 'الستايل الذي تريده، أو أرسل صورة على واتساب',
   viKick: 'العنوان', viTitle: 'في قلب <em>بورت غالب.</em>',
   demoNote: 'نموذج تجريبي من Nova Digital Foundry. الصور من صفحة ستايل على خرائط جوجل، والفيديوهات لقطات مجانية من Pexels للعرض فقط، والتقييمات مترجمة من جوجل.'
  },
  en: {
   slogan: 'STYLE men\'s hair studio', navFeat: 'Book your slot', navBook: 'Book now',
   heroKick: 'Barber shop · Port Ghalib', heroTitle: 'Clean cuts. <em>Sharp details.</em>', heroSub: 'Haircuts, fades, razor beards and hot towels from a barber who takes time to understand you. Book from your phone and sit straight in the chair.',
   heroCta: 'Book your slot', heroCta2: 'Services',
   svKick: 'Services', svTitle: 'Everything a <em>sharp man needs.</em>', svSub: 'Videos are illustrative clips for display.',
   wkKick: 'The craft', wkTitle: 'Barbering is <em>an art.</em>',
   glKick: 'From the shop', glTitle: 'Real photos <em>from STYLE.</em>',
   whyKick: 'Why STYLE', whyTitle: 'Guests say: <em>one of the best barbers.</em>',
   rvKick: 'Reviews', rvTitle: '4.8 on <em>Google.</em>',
   bkKick: 'Book', bkTitle: 'Pick a time, <em>the chair waits for you.</em>', bkSub: 'Book in a minute and get a WhatsApp confirmation.',
   st1: 'Pick the service and time', st2: 'Get a WhatsApp confirmation', st3: 'Come in, the chair is ready',
   fNotesPh: 'The style you want, or send a photo on WhatsApp',
   viKick: 'Address', viTitle: 'In the heart of <em>Port Ghalib.</em>',
   demoNote: 'A demo by Nova Digital Foundry. Photos are from STYLE\'s Google Maps page, videos are free Pexels stock clips for display only, and reviews are translated from Google.'
  }
 },
 crm: {
  prefix: 'ST', start: 900, money: false,
  item: { ar: 'موعد', en: 'appointment' },
  flow: [{ id: 'new', ar: 'طلب جديد', en: 'Request' }, { id: 'confirmed', ar: 'مؤكد', en: 'Confirmed' }, { id: 'chair', ar: 'في الكرسي', en: 'In the chair' }, { id: 'done', ar: 'خلص', en: 'Done' }],
  doneId: 'done', lostId: 'noshow', lost: { ar: 'لم يحضر', en: 'No-show' },
  kpi: ['new', 'confirmed', 'chair'],
  kpiExtra: (I, h) => [[h.lang === 'ar' ? 'زبائن اليوم' : 'Clients today', I.filter(j => j.date === DB.off(0) && j.status !== 'noshow').length]],
  sources: ['walkin', 'website', 'whatsapp', 'google', 'hotel', 'referral', 'repeat'],
  fields: [
   { k: 'barber', type: 'select', ar: 'الحلاق', en: 'Barber', card: true, opts: [{ v: 'any', ar: 'أي حلاق', en: 'Any' }, { v: 'ibrahim', ar: 'إبراهيم', en: 'Ibrahim' }, { v: 'b2', ar: 'الحلاق الثاني', en: 'Barber 2' }] },
   { k: 'look', ar: 'الستايل المفضل', en: 'Usual style', full: true },
   { k: 'work', grp: 'cust', ar: 'يعمل في / مقيم في', en: 'Works / stays at' }
  ],
  blank: { barber: 'ibrahim', source: 'walkin' },
  custCol: 'look',
  line: (j, h) => h.svN(j) + (j.barber && j.barber !== 'any' ? ' · ' + h.fv(j, 'barber') : ''),
  msgs: (j, h) => h.lang === 'ar' ? [
   { ar: 'تأكيد الموعد', en: 'Confirm', text: `أهلًا ${j.name}، موعدك في صالون ستايل ${h.fmtD(j.date)} الساعة ${j.time || ''} (${h.svN(j)}). مستنيينك.` },
   { ar: 'تذكير قبلها بساعة', en: 'Reminder', text: `أهلًا ${j.name}، تذكير: موعدك في ستايل النهارده الساعة ${j.time || ''}. لو هتتأخر قولنا.` }
  ] : [
   { ar: 'تأكيد الموعد', en: 'Confirm', text: `Hi ${j.name}, your appointment at STYLE is ${h.fmtD(j.date)} at ${j.time || ''} (${h.svN(j)}). See you!` },
   { ar: 'تذكير', en: 'Reminder', text: `Hi ${j.name}, a reminder: your STYLE appointment is today at ${j.time || ''}. Let us know if you are running late.` }
  ],
  follow: { days: 21, ar: 'تذكير بالقصة القادمة', en: 'Next-cut reminder', msg: (j, h) => h.lang === 'en' ? `Hi ${j.name}, it has been 3 weeks since your last cut at STYLE. Want us to book your usual time? Reply with a day.` : `أهلًا ${j.name}، عدّى 3 أسابيع على آخر قصة في ستايل. تحب نحجزلك ميعادك المعتاد؟ ابعتلنا اليوم المناسب.` },
  print: { ar: 'كارت الموعد', en: 'Appointment card' },
  T: {
   ar: { newItem: '+ موعد جديد', v_board: 'المواعيد', s_board: 'من الحجز للكرسي', v_agenda: 'جدول اليوم', s_agenda: 'المواعيد بالساعة والحلاق', v_follow: 'رجّع الزبون', s_follow: 'تذكير بعد 3 أسابيع من آخر قصة', bySvc: 'أكثر الخدمات طلبًا', d_info: 'الموعد' },
   en: { newItem: '+ New appointment', v_board: 'Appointments', s_board: 'From booking to the chair', v_agenda: 'Today', s_agenda: 'Appointments by time and barber', v_follow: 'Bring them back', s_follow: 'Reminder 3 weeks after the last cut', d_info: 'Appointment' }
  },
  seed: [
   { name: 'Karim Alhot', phone: '01011223344', services: ['fade', 'beard'], d: 0, time: '18:00', status: 'confirmed', barber: 'ibrahim', look: 'Skin fade, short on top', source: 'repeat', work: 'Port Ghalib marina' },
   { name: 'Mostafa Ali', phone: '01122334455', services: ['cut'], d: 0, time: '17:00', status: 'chair', barber: 'b2', look: 'Classic side part', source: 'walkin', work: 'Hotel staff' },
   { name: 'Károly Tapodi', phone: '36301234567', services: ['cut', 'shave'], d: 0, time: '19:30', status: 'new', barber: 'any', source: 'website', work: 'Albatros Palace (guest)' },
   { name: 'Omar Hassan', phone: '01233445566', services: ['full'], d: 0, time: '20:30', status: 'confirmed', barber: 'ibrahim', look: 'Mid fade + razor beard', source: 'whatsapp' },
   { name: 'Youssef Nabil', phone: '01544556677', services: ['beard'], d: 1, time: '13:00', status: 'confirmed', barber: 'b2', source: 'referral' },
   { name: 'Zoltán Kollár', phone: '36209876543', services: ['cut'], d: 1, time: '11:00', status: 'new', barber: 'any', source: 'hotel', work: 'Port Ghalib Resort (guest)' },
   { name: 'Ahmed Salah', phone: '01066778899', services: ['fade'], d: 2, time: '21:00', status: 'confirmed', barber: 'ibrahim', look: 'High fade', source: 'repeat' },
   { name: 'Hassan Mahmoud', phone: '01177889900', services: ['cut', 'beard'], d: -22, time: '18:00', status: 'done', barber: 'ibrahim', look: 'Short crop', source: 'repeat' },
   { name: 'Mahmoud Reda', phone: '01288990011', services: ['fade'], d: -25, time: '16:00', status: 'done', barber: 'b2', look: 'Low fade', source: 'walkin' },
   { name: 'Sherif Adel', phone: '01099001122', services: ['shave'], d: -3, time: '12:00', status: 'done', barber: 'ibrahim', source: 'google' },
   { name: 'Tamer Fouad', phone: '01100112233', services: ['cut'], d: -1, time: '15:00', status: 'noshow', barber: 'b2', source: 'whatsapp' }
  ]
 }
};
