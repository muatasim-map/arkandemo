/**
 * Arabic draft for the home page. KEY = the exact English string; VALUE = the Arabic.
 * A missing key simply falls back to English, so nothing breaks while a line is pending.
 *
 * STATUS: DRAFT by the site builder, NOT reviewed by a native speaker or by Arkan.
 * Everything here must be read and approved before the Arabic page is shown to the public.
 * Lines marked REVIEW carry the most risk (story copy, official names, legal wording).
 * See docs/arabic-review.md.
 *
 * Rules followed: Modern Standard Arabic, Western digits, instrument tags and frame
 * counters stay Latin, the legal name "Arkan Al Tessa" stays Latin (no official Arabic
 * form was supplied), ISO wording stays "implemented in line with", never "certified".
 */
export const AR: Record<string, string> = {
  // ---- Header, navigation, shared actions
  'Services': 'الخدمات',
  'Clients': 'العملاء',
  'About': 'عن أركان',
  'Contact': 'تواصل معنا',
  'Request a Quote': 'اطلب عرض سعر',
  'Menu': 'القائمة',
  'Primary': 'التنقل الرئيسي',
  'Skip to content': 'انتقل إلى المحتوى',
  'Our services': 'خدماتنا',
  'Page sections': 'أقسام الصفحة',

  // ---- Hero
  'Al Jubail · Eastern Province': 'الجبيل · المنطقة الشرقية',
  'Frame': 'الإطار',
  'Introduction': 'مقدمة',
  'We keep Saudi industry': 'نُبقي الصناعة السعودية', // REVIEW
  'running': 'عاملة', // REVIEW (the five words complete the headline)
  'equipped': 'مجهّزة',
  'supplied': 'مُزوَّدة',
  'staffed': 'مأهولة', // REVIEW
  'moving': 'متحرّكة',
  'running, equipped, supplied, staffed and moving.': 'عاملة، مجهّزة، مُزوَّدة، مأهولة ومتحرّكة.',
  'Operation, maintenance, fabrication, supply, manpower and logistics for industrial plants in Saudi Arabia.':
    'التشغيل والصيانة والتصنيع والتوريد والقوى العاملة والخدمات اللوجستية للمنشآت الصناعية في المملكة العربية السعودية.',
  'Story chapters': 'فصول القصة',
  'Scroll to run the line': 'مرّر لتشغيل الخط',

  // Story beats (REVIEW: these are the headline story lines)
  'Plant': 'المصنع',
  'Fault': 'العطل',
  'Supply': 'التوريد',
  'Crew': 'الطاقم',
  'Repair': 'الإصلاح',
  'Restart': 'إعادة التشغيل',
  'Sectors': 'القطاعات',
  'A plant at full output.': 'مصنع يعمل بكامل طاقته.',
  'A line goes down.': 'يتوقف خط الإنتاج.',
  'The fault is found and the job is scoped.': 'يُحدَّد العطل ويُحصر نطاق العمل.',
  'The part is on the road.': 'القطعة في الطريق.',
  'Spares sourced, loaded and delivered to the work front.': 'تُوفَّر قطع الغيار وتُحمَّل وتُسلَّم إلى موقع العمل.',
  'The crew is on site.': 'الطاقم في الموقع.',
  'Technicians and supervisors mobilised to the job.': 'يُحشَد الفنيون والمشرفون إلى العمل.',
  'The fix is made and fitted.': 'يُنفَّذ الإصلاح وتُركَّب القطعة.',
  'Fabrication, repair and installation on site.': 'التصنيع والإصلاح والتركيب في الموقع.',
  'The line runs again.': 'يعود الخط إلى العمل.',
  'Handed back to production.': 'يُسلَّم من جديد إلى الإنتاج.',
  'Across Saudi industry.': 'عبر الصناعة السعودية.',
  'Sectors we serve': 'القطاعات التي نخدمها',
  'Trading & Procurement · Logistics': 'التجارة والمشتريات · الخدمات اللوجستية',

  // ---- Divisions: names are the approved English names translated (REVIEW with Arkan)
  'Operation & Maintenance': 'التشغيل والصيانة',
  'Industrial Services & Fabrication': 'الخدمات الصناعية والتصنيع',
  'Industrial Trading & Procurement': 'التجارة والمشتريات الصناعية',
  'Manpower & Technical Support': 'القوى العاملة والدعم الفني',
  'Logistics & Supply Chain': 'الخدمات اللوجستية وسلاسل الإمداد',
  'O&M': 'التشغيل والصيانة',
  'Fabrication': 'التصنيع',
  'Procurement': 'المشتريات',
  'Manpower': 'القوى العاملة',
  'Logistics': 'اللوجستيات',
  'Maintain': 'الصيانة',
  'Fabricate': 'التصنيع',
  'Staff': 'الكوادر',
  'Move': 'النقل',
  'Five divisions · twenty services': 'خمسة أقسام · عشرون خدمة',
  'One contractor for the <em>whole</em> stoppage.': 'مقاول واحد لـ<em>كامل</em> فترة التوقف.',
  'Maintenance, fabrication, procurement, manpower and logistics are usually bought from five different companies. At Arkan they are five divisions of one.':
    'تُشترى الصيانة والتصنيع والمشتريات والقوى العاملة والخدمات اللوجستية عادةً من خمس شركات مختلفة. في أركان هي خمسة أقسام في شركة واحدة.',
  'Explore the division': 'استكشف القسم',
  'A plant is judged on the hours it runs, not the hours it is worked on.': 'يُقاس المصنع بساعات تشغيله، لا بساعات العمل عليه.',
  'When the part does not exist, or no longer fits, it is made.': 'حين لا توجد القطعة، أو لم تعد مناسبة، تُصنَع.',
  'The part is rarely the problem. Finding it in time usually is.': 'القطعة نادرًا ما تكون المشكلة؛ المشكلة غالبًا في العثور عليها في الوقت المناسب.',
  'Scope is only ever as real as the people standing in front of it.': 'لا يكون النطاق حقيقيًا إلا بقدر الأشخاص الذين يقفون أمامه.',
  'A part in a warehouse is not a part. It becomes one at the work front.': 'القطعة في المستودع ليست قطعة؛ تصبح كذلك عند موقع العمل.',
  // Services (approved English names translated, REVIEW with Arkan)
  'Industrial plant maintenance': 'صيانة المنشآت الصناعية',
  'Mechanical and electrical maintenance': 'الصيانة الميكانيكية والكهربائية',
  'Preventive and corrective maintenance': 'الصيانة الوقائية والتصحيحية',
  'Shutdown and turnaround support': 'دعم أعمال التوقف والصيانة الشاملة',
  'Steel and metal fabrication': 'تصنيع الصلب والمعادن',
  'Equipment repair and modification': 'إصلاح المعدات وتعديلها',
  'Industrial installation': 'التركيب الصناعي',
  'Valve marking and engraving': 'ترقيم الصمامات والنقش عليها',
  'Industrial spare parts': 'قطع الغيار الصناعية',
  'Electrical and mechanical equipment': 'المعدات الكهربائية والميكانيكية',
  'Tools and consumables': 'الأدوات والمواد الاستهلاكية',
  'OEM and international sourcing': 'التوريد من المصنّعين الأصليين والمصادر الدولية',
  'Skilled and unskilled manpower': 'العمالة الماهرة وغير الماهرة',
  'Technicians and supervisors': 'الفنيون والمشرفون',
  'Shutdown manpower': 'عمالة أعمال التوقف',
  'Project-based workforce solutions': 'حلول القوى العاملة للمشاريع',
  'Industrial transportation': 'النقل الصناعي',
  'Door-to-door delivery': 'التوصيل من الباب إلى الباب',
  'Equipment and material handling coordination': 'تنسيق مناولة المعدات والمواد',
  'B2B logistics solutions': 'حلول لوجستية بين الشركات',

  // ---- Clients
  'Working with the names <em>behind</em> Saudi industry.': 'نعمل مع الأسماء <em>خلف</em> الصناعة السعودية.',

  // ---- About
  'About Arkan': 'عن أركان',
  // REVIEW: the English says "Arkan Al Tessa"; the Arabic uses أركان (no official Arabic legal name supplied)
  'Arkan Al Tessa is a Saudi company delivering operation, maintenance and industrial services to plants across the Kingdom, with fabrication, procurement, manpower and logistics under one roof.':
    'أركان شركة سعودية تقدّم خدمات التشغيل والصيانة والخدمات الصناعية للمنشآت في أنحاء المملكة، مع التصنيع والمشتريات والقوى العاملة والخدمات اللوجستية تحت سقف واحد.',
  'Oil & Gas': 'النفط والغاز',
  'Power & Utilities': 'الطاقة والمرافق',
  'Petrochemicals': 'البتروكيماويات',
  'Manufacturing & Industrial Plants': 'التصنيع والمنشآت الصناعية',
  'Water & Wastewater': 'المياه ومياه الصرف',
  'Infrastructure & Construction': 'البنية التحتية والإنشاءات',
  'National vision': 'الرؤية الوطنية',
  'Supporting Saudi Vision 2030': 'دعمًا لرؤية السعودية 2030',
  'Operation, maintenance and industrial services across the six sectors above.': 'خدمات التشغيل والصيانة والخدمات الصناعية عبر القطاعات الستة أعلاه.',
  // ---- Image alt text
  'Illustration: a pump skid on a pipe rack at night': 'رسم توضيحي: وحدة مضخات على حامل أنابيب ليلًا',
  'Illustration: a welder at a pipe spool in a workshop': 'رسم توضيحي: لحّام عند وصلة أنابيب في ورشة',
  'Illustration: a forklift in a parts warehouse': 'رسم توضيحي: رافعة شوكية في مستودع قطع الغيار',
  'Illustration: a crew walking to a process unit': 'رسم توضيحي: طاقم يتجه إلى وحدة تشغيل',
  'Illustration: a flatbed truck leaving the plant gate': 'رسم توضيحي: شاحنة مسطحة تغادر بوابة المصنع',
  'Saudi Vision 2030': 'رؤية السعودية 2030',
  'Quality': 'الجودة',
  'Vision 2030 logo': 'شعار رؤية 2030',
  "(awaiting Arkan's file)": '(بانتظار ملف أركان)', // REVIEW
  // REVIEW (legal wording): "implemented in line with", never "certified"
  'Quality management system implemented in line with ISO 9001:2015': 'نظام إدارة الجودة مُطبَّق بما يتوافق مع معيار ISO 9001:2015',

  // ---- Checklist
  'Request a quote': 'اطلب عرض سعر',
  'Send us five things. <em>We take it from there.</em>': 'أرسل لنا خمسة أشياء. <em>ونتولى الباقي.</em>',
  'READY': 'جاهز',
  'Send RFQ': 'أرسل طلب العرض',
  'Download company profile': 'حمّل ملف الشركة',
  'Send RFQ opens your own email app with your answers filled in.': 'زر «أرسل طلب العرض» يفتح تطبيق البريد لديك وقد أُدرجت فيه إجاباتك.',
  'Scope': 'النطاق',
  'What needs doing, and what is out of scope.': 'ما المطلوب تنفيذه، وما هو خارج النطاق.',
  'Equipment': 'المعدات',
  'Tag number, nameplate photo, drawing or part number.': 'رقم التاج، صورة لوحة البيانات، رسم أو رقم القطعة.',
  'Location': 'الموقع',
  'Site, plant area and access conditions.': 'الموقع ومنطقة المصنع وظروف الوصول.',
  'Dates': 'التواريخ',
  'Required-by date or the shutdown window.': 'تاريخ التسليم المطلوب أو فترة التوقف.',
  'Quantities': 'الكميات',
  'Crew size, trades, or item quantities.': 'حجم الطاقم أو التخصصات أو كميات الأصناف.',
  'Type your scope…': 'اكتب النطاق…',
  'Type your equipment…': 'اكتب المعدات…',
  'Type your location…': 'اكتب الموقع…',
  'Type your dates…': 'اكتب التواريخ…',
  'Type your quantities…': 'اكتب الكميات…',

  // ---- Band
  'Line down, or a shutdown coming?': 'الخط متوقف، أم أن توقفًا مجدولًا قادم؟',
  'Line down?': 'الخط متوقف؟',
  'Talk to Arkan.': 'تحدّث إلى أركان.',
  'WhatsApp': 'واتساب',

  // ---- Contact (phone and hours are visible placeholders, kept marked)
  'Reach <em>Arkan</em>.': 'تواصل مع <em>أركان</em>.',
  'Email': 'البريد الإلكتروني',
  'Phone': 'الهاتف',
  'Address': 'العنوان',
  'Hours': 'ساعات العمل',
  'placeholder': 'بيانات مؤقتة',
  'Madinah Al Munawarah St.': 'شارع المدينة المنورة',
  'Al Jubail 35514': 'الجبيل 35514',
  'Eastern Province': 'المنطقة الشرقية',
  'Kingdom of Saudi Arabia': 'المملكة العربية السعودية',
  'Sun–Thu · 08:00–17:00 (sample)': 'الأحد–الخميس · 08:00–17:00 (مثال)',
  'Map of Saudi Arabia with a marker at Al Jubail, Eastern Province': 'خريطة المملكة العربية السعودية مع علامة على الجبيل، المنطقة الشرقية',
  'RED SEA': 'البحر الأحمر',
  'ARABIAN GULF': 'الخليج العربي',
  'AL JUBAIL': 'الجبيل',
  'EASTERN PROVINCE': 'المنطقة الشرقية',
  'Map outline only. A live map loads after cookie consent.': 'مخطط الخريطة فقط. تُحمَّل خريطة تفاعلية بعد الموافقة على ملفات تعريف الارتباط.',

  // ---- Footer
  'The line is running': 'الخط يعمل',
  'Divisions': 'الأقسام',
  'Company': 'الشركة',
  'Careers': 'الوظائف',
  '(placeholder)': '(بيانات مؤقتة)',
  'Legal': 'قانوني',
  'Privacy': 'الخصوصية',
  'Terms': 'الشروط',
  'Cookies': 'ملفات تعريف الارتباط',

  // ---- Cookie bar, floating button
  'Cookie notice': 'إشعار ملفات تعريف الارتباط',
  'This site uses no tracking or advertising cookies. A live map or analytics may be added later, and only with your consent.':
    'لا يستخدم هذا الموقع ملفات تعريف ارتباط للتتبع أو الإعلان. قد تُضاف لاحقًا خريطة تفاعلية أو أدوات تحليلات، وبموافقتك فقط.',
  'Decline': 'رفض',
  'Accept': 'موافق',
  'WhatsApp chat (coming soon)': 'محادثة واتساب (قريبًا)',
  'Chat on WhatsApp': 'تحدّث عبر واتساب',

  // ---- Fuse tracker
  'START': 'البداية',
  'CLIENTS': 'العملاء',
  'DIVISIONS': 'الأقسام',
  'ABOUT': 'عن أركان',
  'CHECKLIST': 'القائمة',
  'QUOTE': 'العرض',
  'CONTACT': 'التواصل',

  // ---- Intro (status words only)
  'SYSTEM CHECK': 'فحص النظام',
  'PRESSURE': 'الضغط',
  'POWER': 'الطاقة',
  'VALVES': 'الصمامات',
  'PUMPS': 'المضخات',
  'CONTROL LOOP': 'حلقة التحكم',
  'SAFETY INTERLOCK': 'قفل الأمان',
  'LINE 01': 'الخط 01',
  'OK': 'سليم',
  'SKIP ↵': 'تخطّي ↵',
  'ARKAN SAUDI ◆ OPERATION ◆ MAINTENANCE ◆ FABRICATION ◆ SUPPLY ◆ MANPOWER ◆ LOGISTICS ◆ AL JUBAIL, EASTERN PROVINCE ◆ ':
    'أركان ◆ التشغيل ◆ الصيانة ◆ التصنيع ◆ التوريد ◆ القوى العاملة ◆ الخدمات اللوجستية ◆ الجبيل، المنطقة الشرقية ◆ ',
};

/** Strings the scripts need (injected as window.__i18n on /ar/ only, so English pays nothing). */
export const UI_AR: Record<string, string> = {
  'LINE 01 — STOPPED': 'الخط 01 — متوقف',
  'LINE 01 — STARTING': 'الخط 01 — يبدأ',
  'LINE 01 — RUNNING': 'الخط 01 — يعمل',
  running: AR.running,
  equipped: AR.equipped,
  supplied: AR.supplied,
  staffed: AR.staffed,
  moving: AR.moving,
  Scroll: 'مرّر',
  Explore: 'استكشف',
  Quote: 'عرض سعر',
  Email: 'بريد',
  Call: 'اتصال',
  Chat: 'محادثة',
  Soon: 'قريبًا',
  Download: 'تحميل',
  'AL JUBAIL': 'الجبيل',
  'coming soon': 'قريبًا',
  'WhatsApp (number not supplied yet)': 'واتساب (لم يُقدَّم الرقم بعد)',
  'WhatsApp chat': 'محادثة واتساب',
  'Click to call': 'اضغط للاتصال',
  LinkedIn: 'لينكدإن',
  '#Skip': 'تخطّي',
};
