import { 
  HeroSlide, 
  Booking, 
  ServiceRequest, 
  HomePost, 
  TeamMember, 
  FAQItem, 
  SiteSettings 
} from '../types';

// Default 5 Hero Slides
const defaultSlides: HeroSlide[] = [
  {
    id: 'slide-1',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1600&q=80',
    title: {
      en: 'LEGAL SOLUTIONS. PROFESSIONAL TRANSLATION.',
      am: 'የህግ መፍትሄዎች። ባለሙያ የትርጉም አገልግሎት።',
      om: 'TAJAAJILA SEERAA AMANAMAA. HIIKKAA AFAANII HAYYUUMMAA.',
      ti: 'ናይ ሕጊ መፍትሒታት። ሞያዊ ናይ ትርጉም ኣገልግሎት።',
      ar: 'حلول قانونية موثوقة. ترجمة احترافية.',
    },
    subtitle: {
      en: 'Huluagerie Law & Translation Center provides professional legal consultation, advocacy, business legal support, emigration documentation assistance, and multilingual translation services.',
      am: 'ሁሉአገሬ የህግ እና የትርጉም ማዕከል ፕሮፌሽናል የህግ ምክር፣ ድጋፍ፣ የንግድ ህግ እገዛ፣ የስደት ሰነዶች ዝግጅት እና የብዙ ቋንቋዎች ትርጉም ይሰጣል።',
      om: 'Wiirtuun Seeraa fi Hiikkaa Huluagerie gorsa seeraa, falmii seeraa, deeggarsa seera daldalaa, waraqaa godaansaa fi hiikkaa afaanoota baay’ee ni kenna.',
      ti: 'ሁሉአገሬ ማእከል ሕግን ትርጉምን ሞያዊ ናይ ሕጊ ምኽሪ፣ ደገፍ፣ ናይ ንግዲ ሕጊ ሓገዝ፣ ናይ ስደት ሰነዳት ምድላውን ናይ ብዙሕ ቋንቋታት ትርጉምን ይህብ።',
      ar: 'يقدم مركز هولوآجيري للقانون والترجمة استشارات قانونية احترافية، ومرافعة، ودعماً قانونياً للأعمال، ومساعدة في وثائق الهجرة، وخدمات ترجمة متعددة اللغات.',
    },
    buttonText: {
      en: 'Book a Consultation',
      am: 'ምክክር ይያዙ',
      om: 'Mariif Beellama Qabadhaa',
      ti: 'ምክክር ሕዙ',
      ar: 'احجز استشارة',
    },
    buttonLink: 'book',
    active: true,
    order: 1,
  },
  {
    id: 'slide-2',
    image: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1600&q=80',
    title: {
      en: 'DEDICATED BUSINESS & RETAINER LEGAL SUPPORT',
      am: 'ለድርጅቶች እና ለንግዶች የወሰነ የህግ ድጋፍ',
      om: 'DEEGGARSA SEERAA DHABBATA FI DALDALAAF',
      ti: 'ንንግድን ንትካላትን እተወሰነ ናይ ሕጊ ደገፍ',
      ar: 'دعم قانوني مخصص للشركات والمؤسسات',
    },
    subtitle: {
      en: 'Comprehensive legal retainers, contract reviews, and regulatory compliance for businesses, NGOs, and institutions in Ethiopia and abroad.',
      am: 'በኢትዮጵያና በውጭ ሀገር ላሉ ኩባንያዎች፣ ኤንጂኦዎችና ተቋማት የተሟላ የህግ ውል፣ የህግ ክትትልና ማረጋገጫ አገልግሎት።',
      om: 'Waliigaltee seeraa, hordoffii waliigaltee, fi seera kabachiisa dhaabbilee fi kumpaniillan Itoophiyaa fi alaaf.',
      ti: 'ኣብ ኢትዮጵያን ኣብ ወጻኢን ንዘለው ኩባንያታት፣ ኤንጂኦታትን ትካላትን እተመደበ ናይ ሕጊ ውዕልን ክትትልን።',
      ar: 'عقود استشارية قانونية شاملة، ومراجعة عقود، والامتثال التنظيمي للشركات والمنظمات غير الحكومية والمؤسسات.',
    },
    buttonText: {
      en: 'Explore Retainer Services',
      am: 'የሪቴነር አገልግሎትን ይመልከቱ',
      om: 'Tajaajila Ritayinera Daawwadhaa',
      ti: 'ናይ ሪቴነር ኣገልግሎት ርኣዩ',
      ar: 'استكشف عقود الاستشارة',
    },
    buttonLink: 'business',
    active: true,
    order: 2,
  },
  {
    id: 'slide-3',
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1600&q=80',
    title: {
      en: 'EXPERT EMIGRATION & INTERNATIONAL DOCUMENTATION',
      am: 'የስደት እና የአለምአቀፍ ሰነዶች አገልግሎት',
      om: 'WARAQAA GODAANSAA FI IDIL-ADDUNYAA',
      ti: 'ናይ ስደትን ዓለምለኸ ሰነዳትን ኣገልግሎት',
      ar: 'وثائق الهجرة والخدمات الدولية',
    },
    subtitle: {
      en: 'Professional assistance with affidavits, powers of attorney, document authentication guidance, and certified legal translations.',
      am: 'የቃለ-መሃላ ሰነዶች፣ የውክልና ሰነዶች፣ የሰነድ ማረጋገጫ መመሪያዎች እና ህጋዊ የትርጉም ስራዎች።',
      om: 'Kakuu seeraa, bakka bu’ummaa (POA), qajeelfama waraqaa mirkaneessuu fi hiikkaa seeraa seeressu.',
      ti: 'መሃላ ሰነዳት፣ ናይ ውክልና ሰነዳት (POA)፣ ናይ ሰነድ ማረጋገጺ መምርሒታትን ሕጋዊ ናይ ትርጉም ስራሕቲ።',
      ar: 'مساعدة احترافية في التوكيلات والشهادات المشفوعة بقسم وإرشادات توثيق المستندات والترجمة القانونية المعتمدة.',
    },
    buttonText: {
      en: 'International Documentation',
      am: 'አለምአቀፍ ሰነዶች',
      om: 'Waraqaa Idil-addunyaa',
      ti: 'ዓለምለኸ ሰነዳት',
      ar: 'الوثائق الدولية',
    },
    buttonLink: 'emigration',
    active: true,
    order: 3,
  },
  {
    id: 'slide-4',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1600&q=80',
    title: {
      en: 'PRECISION MULTILINGUAL TRANSLATION SERVICES',
      am: 'ትክክለኛ የብዙ ቋንቋዎች ትርጉም አገልግሎት',
      om: 'TAJAAJILA HIIKKAA AFAANOTAA PRECISION',
      ti: 'ትክክለኛ ናይ ብዙሕ ቋንቋታት ትርጉም ኣገልግሎት',
      ar: 'دقة عالية في خدمات الترجمة متعددة اللغات',
    },
    subtitle: {
      en: 'Official legal, business, certificate, and academic translations in Amharic, Afaan Oromo, Tigrinya, English, and Arabic.',
      am: 'በአማርኛ፣ አፋን ኦሮሞ፣ ትግርኛ፣ እንግሊዝኛ እና አረብኛ ህጋዊ፣ ንግድ፣ የምስክር ወረቀትና አካዳሚክ ትርጉሞች።',
      om: 'Hiikkaa seeraa, daldalaa, waraqaa ragaa fi barnootaa Afaan Oromoo, Amharic, Tigrinya, English fi Arabic n.',
      ti: 'ብትግርኛ፣ ኣምሓርኛ፣ አፋን ኦሮሞ፣ እንግሊዝኛን ዓረብኛን ሕጋዊ፣ ንግዲ፣ ምስክር ወረቐትን ኣካደሚክ ትርጉም::',
      ar: 'ترجمات قانونية وتجارية وأكاديمية وشهادات معتمدة باللغات الأمهرية والأورومية والتغرينية والإنجليزية والعربية.',
    },
    buttonText: {
      en: 'Request Translation',
      am: 'ትርጉም ይጠይቁ',
      om: 'Hiikkaa Gaafadhaa',
      ti: 'ትርጉም ሕተቱ',
      ar: 'طلب ترجمة',
    },
    buttonLink: 'request-service',
    active: true,
    order: 4,
  },
  {
    id: 'slide-5',
    image: 'https://images.unsplash.com/photo-1436450412740-6b988f486c6b?auto=format&fit=crop&w=1600&q=80',
    title: {
      en: 'TRUSTED LEGAL ADVOCACY & COMPREHENSIVE CONSULTATION',
      am: 'ታማኝ የህግ ድጋፍ እና የተሟላ የምክክር አገልግሎት',
      om: 'GORSA SEERAA AMANAMAA FI DEEGGARSA FULLA’AA',
      ti: 'ተኣማኒ ናይ ሕጊ ደገፍን ሙሉእ ናይ ምኽሪ ኣገልግሎትን',
      ar: 'مرافعة قانونية موثوقة واستشارات شاملة',
    },
    subtitle: {
      en: 'Tailored legal solutions designed with confidentiality, accuracy, and unwavering commitment to client success.',
      am: 'በምስጢረኝነት፣ በጥራትና በታማኝነት ለደንበኞቻችን የስኬት ጉዞ የተዘጋጁ የህግ መፍትሄዎች።',
      om: 'Icciitii eeguun, qulqullina fi amanantummaan milkaa’ina maamiltoota keenyaaf kan qophaa’e.',
      ti: 'ብምስጢራውነት፣ ብጥራትን ብተኣማንነትን ንዓደግትና ዓወት እተዳለወ ናይ ሕጊ መፍትሒታት።',
      ar: 'حلول قانونية مصممة خصيصاً مع السرية والدقة والتزام تام بنجاح عملائنا.',
    },
    buttonText: {
      en: 'Book Confidential Session',
      am: 'ምስጢራዊ ቀጠሮ ይያዙ',
      om: 'Beellama Icciitii Qabadhaa',
      ti: 'ምስጢራዊ ቀጠሮ ሕዙ',
      ar: 'احجز جلسة سرية',
    },
    buttonLink: 'book',
    active: true,
    order: 5,
  },
];

// Initial Site Settings
const defaultSiteSettings: SiteSettings = {
  phone: '+251913294988',
  email: 'danieleyuel@gmail.com',
  telegramUser: 'https://t.me/EyuelDanielBeyene',
  telegramPage: 'https://t.me/Huluagerie_Law_12_Translation',
  facebook: 'https://www.facebook.com/share/1Jzu2tP7h3/',
  whatsapp: 'https://wa.me/251913294988',
  officeNote: {
    en: 'Bahir Dar, Amhara Region, Ethiopia',
    am: 'ባሕር ዳር፣ አማራ ክልል፣ ኢትዮጵያ',
    om: 'Baahir Daar, Naannoo Amaaraa, Itoophiyaa',
    ti: 'ባሕር ዳር፣ ክልል ኣምሓራ፣ ኢትዮጵያ',
    ar: 'بحر دار، إقليم أمهرة، إثيوبيا',
  },
  workingHours: {
    en: 'Monday – Saturday: 8:30 AM – 6:00 PM (EAT)',
    am: 'ሰኞ – ቅዳሜ: ከጠዋቱ 2:30 እስከ ምሽቱ 12:00',
    om: 'Wiitata – Saniisa: Sa\'aatii 2:30 – 12:00',
    ti: 'ሰኑይ – ቅዳም: ካብ ንግሆ 2:30 ክሳብ ምሽት 12:00',
    ar: 'الإثنين – السبت: 8:30 صباحاً – 6:00 مساءً',
  },
};

// Default Team Members
const defaultTeam: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Eyuel Daniel Beyene',
    position: {
      en: 'Director & Lead Legal Consultant',
      am: 'ዳይሬክተር እና ዋና የህግ አማካሪ',
      om: 'Daayirektara fi Gorsaa Seeraa Ol\'aanaa',
      ti: 'ዳይሬክተርን ዋና ናይ ሕጊ ኣማካሪን',
      ar: 'المدير والمستشار القانوني الرئيسي',
    },
    title: 'LL.B., Senior Attorney & Translation Specialist',
    practiceArea: {
      en: 'Business Law, Contract Drafting, Emigration Process',
      am: 'የንግድ ህግ፣ የውል ዝግጅት፣ የስደት ህግ',
      om: 'Seera Daldalaa, Waliigaltee, Adeemsa Godaansaa',
      ti: 'ናይ ንግዲ ሕጊ፣ ውዕል ምድላው፣ ናይ ስደት ሕጊ',
      ar: 'القانون التجاري، صياغة العقود، إجراءات الهجرة',
    },
    languages: ['Amharic', 'English', 'Afaan Oromo'],
    bio: {
      en: 'Over a decade of experience in Ethiopian advocacy, corporate retainer management, and certified international document processing.',
      am: 'ከአስር ዓመታት በላይ በኢትዮጵያ የህግ አማካሪነት፣ በድርጅቶች የህግ ክትትል እና በአለምአቀፍ ሰነዶች ማረጋገጫ ላይ ያካበተ ልምድ ያለው።',
      om: 'Muxannoo waggaa kudhan ol gorsa seeraa, bulchiinsa kumpaniilee fi waraqaa idil-addunyaa mirkaneessuu irratti kan qabu.',
      ti: 'ካብ ዓሰርተ ዓመታት ንላዕሊ ኣብ ናይ ኢትዮጵያ ሕጊ ምኽሪ፣ ትካላዊ ክትትልን ዓለምለኸ ሰነዳት ማረጋገጺን ልምዲ ዘለዎ።',
      ar: 'خبرة تزيد عن عشر سنوات في المرافعة القانونية وإدارة عقود الشركات وتوثيق المستندات الدولية.',
    },
    photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
    active: true,
  },
  {
    id: 'team-2',
    name: 'Senior Sworn Translators Team',
    position: {
      en: 'Certified Multilingual Translation Bureau',
      am: 'የተረጋገጡ የብዙ ቋንቋዎች ተርጓሚዎች',
      om: 'Biiroo Hiikkaa Afaanoota Mirkanaa\'e',
      ti: 'ዝተረጋገጹ ናይ ብዙሕ ቋንቋታት ተርጎምቲ',
      ar: 'مكتب المترجمين المحلفين المعتمدين',
    },
    title: 'Certified Sworn Translators',
    practiceArea: {
      en: 'Legal Documents, Certificates, Academic Transcripts, Commercial Contracts',
      am: 'ህጋዊ ሰነዶች፣ ምስክር ወረቀቶች፣ ትራንስክሪፕት፣ የንግድ ውሎች',
      om: 'Waraqaa Seeraa, Waraqaa Ragaa, Barnoota, Waliigaltee Daldalaa',
      ti: 'ሕጋዊ ሰነዳት፣ ምስክር ወረቐት፣ ትራንስክሪፕት፣ ናይ ንግዲ ውዕል',
      ar: 'المستندات القانونية، الشهادات، السجلات الأكاديمية، العقود التجارية',
    },
    languages: ['Amharic', 'Afaan Oromo', 'Tigrinya', 'English', 'Arabic'],
    bio: {
      en: 'Sworn translators providing high-fidelity legal translations for government offices, embassies, and private institutions.',
      am: 'ለመንግስት መስሪያ ቤቶች፣ ለኤምባሲዎች እና ለግል ተቋማት ህጋዊ ትርጉሞችን የሚያዘጋጁ ማህተም ያላቸው ባለሙያዎች።',
      om: 'Biiroolee mootummaa, ambassii fi dhaabbilee dhuunfaaf hiikkaa seeraa mirkanaa’e kan dhiyeessan.',
      ti: 'ንመንግስቲ ኣካላት፣ ኤምባሲታትን ንግሊ ተካላትን ሕጋዊ ትርጉም ዘዳሉዉ ማሕተም ዘለዎም ሞያተኛታት።',
      ar: 'مترجمون محلفون يقدمون ترجمات قانونية عالية الدقة للمؤسسات الحكومية والسفارات والجهات الخاصة.',
    },
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    active: true,
  },
];

// Default FAQs
const defaultFAQs: FAQItem[] = [
  {
    id: 'faq-1',
    question: {
      en: 'Do you translate Amharic, Afaan Oromo, or Tigrinya documents into English or Arabic?',
      am: 'የአማርኛ፣ አፋን ኦሮሞ ወይም የትግርኛ ሰነዶችን ወደ እንግሊዝኛ ወይም አረብኛ ትተርጉማላችሁ?',
      om: 'Waraqaa Afaan Oromoo, Amharic ykn Tigrinya gara English ykn Arabic tii ni hiiktuu?',
      ti: 'ናይ ኣምሓርኛ፣ አፋን ኦሮሞ ወይ ትግርኛ ሰነዳት ናብ እንግሊዝኛ ወይ ዓረብኛ ትተርጉሙዶ?',
      ar: 'هل تقومون بترجمة المستندات بالأمهرية أو الأورومية أو التغرينية إلى الإنجليزية أو العربية؟',
    },
    answer: {
      en: 'Yes. Huluagerie provides certified, sworn translations across Amharic, Afaan Oromo, Tigrinya, English, and Arabic for official use, embassies, and legal institutions.',
      am: 'አዎ! ሁሉአገሬ በአማርኛ፣ አፋን ኦሮሞ፣ ትግርኛ፣ እንግሊዝኛ እና አረብኛ የተረጋገጡ ህጋዊ ትርጉሞችን ለኤምባሲዎች እና ለተቋማት ያዘጋጃል።',
      om: 'Eeyyee. Huluagerie hiikkaa mirkanaa’e Afaan Oromoo, Amharic, Tigrinya, English fi Arabic n ni dhiyeessa.',
      ti: 'እወ! ሁሉአገሬ ብኣምሓርኛ፣ አፋን ኦሮሞ፣ ትግርኛ፣ እንግሊዝኛን ዓረብኛን ዝተረጋገጹ ሕጋዊ ትርጉማት የዳሉ።',
      ar: 'نعم. يقدم هولوآجيري ترجمات معتمدة ومحلفة باللغات الأمهرية والأورومية والتغرينية والإنجليزية والعربية للاستخدام الرسمي والسفارات.',
    },
    category: 'translation',
    isPublished: true,
  },
  {
    id: 'faq-2',
    question: {
      en: 'Do you provide business legal retainer services for companies and NGOs?',
      am: 'ለንግድ ድርጅቶች እና ለኤንጂኦዎች የህግ ሪቴነር (Retainer) አገልግሎት ትሰጣላችሁ?',
      om: 'Kumpaniilee fi NGO tiif tajaajila ritayinera seera daldalaa ni kennituu?',
      ti: 'ንንግዲ ትካላትን ንኤንጂኦታትን ናይ ሕጊ ሪቴነር (Retainer) ኣገልግሎት ትህቡዶ?',
      ar: 'هل تقدمون خدمات العقود السنوية والاستشارات للشركات والمنظمات؟',
    },
    answer: {
      en: 'Yes. We offer flexible ongoing retainer packages for contract drafting, compliance review, dispute consultation, and ongoing corporate representation.',
      am: 'አዎ! ለድርጅቶች የውል ማዘጋጀት፣ የህግ ማረጋገጫ፣ የንግድ ክርክር ምክር እና ቀጣይነት ያለው የህግ ክትትል በሪቴነር ስምምነት እንሰጣለን።',
      om: 'Eeyyee. Waliigaltee qopheessuu, sakatta’iinsa seeraa fi deeggarsa itti fufiinsa qabuuf tajaajila ritayinera ni dhiyeessina.',
      ti: 'እወ! ንትካላት ውዕል ምድላው፣ ናይ ሕጊ ማረጋገጺን ቀጻሊ ክትትልን ብሪቴነር ስምምሕ ንህብ።',
      ar: 'نعم. نقدم حزم استشارية سنوية مرنة تشمل صياغة العقود ومراجعة الامتثال والتفاوض والدعم القانوني المستمر.',
    },
    category: 'business',
    isPublished: true,
  },
  {
    id: 'faq-3',
    question: {
      en: 'Can you assist individuals living abroad with document preparation in Ethiopia?',
      am: 'በውጭ ሀገር የሚኖሩ ኢትዮጵያውያንን በሰነድ ዝግጅት እና በህግ ጉዳይ መርዳት ትችላላችሁ?',
      om: 'Namoota biyya ala jiraataniif qophii waraqaa fi dhimma seeraa Itoophiyaa irratti ni gargaartuu?',
      ti: 'ኣብ ወጻኢ ንዝነብሩ ሰባት ኣብ ሰነድ ምድላውን ሕጋዊ ጉዳያትን ክትሕግዙ ትኽእሉዶ?',
      ar: 'هل يمكنكم مساعدة الأفراد المقيمين في الخارج في إعداد المستندات المعنية في إثيوبيا؟',
    },
    answer: {
      en: 'Absolutely. We regularly work with diaspora clients abroad regarding powers of attorney, affidavits, translation, document authentication guidance, and local legal matters.',
      am: 'በእርግጥ! በውጭ ሀገር ከሚኖሩ ደንበኞቻችን ጋር በውክልና፣ በቃለ-መሃላ፣ በትርጉም እና በህግ ጉዳዮች ላይ በቅርበት እንሰራለን።',
      om: 'Mala malee. Maamiltoota dhiyasporaa biyya alaa jiraatan wajjin bakka bu’ummaa, kakuu seeraa fi hiikkaa irratti walitti fureen hojjenna.',
      ti: 'ብርግጽ! ኣብ ወጻኢ ካብ ዝነብሩ ዓደግትና ምስ ናይ ውክልና፣ መሃላ፣ ትርጉምን ሕጋዊ ጉዳያትን ብቐረባ ንሰርሕ።',
      ar: 'بالتأكيد. نعمل بانتظام مع العملاء المقيمين في الخارج فيما يتعلق بالتوكيلات والشهادات المشفوعة بقسم والترجمة وإرشادات توثيق المستندات.',
    },
    category: 'emigration',
    isPublished: true,
  },
  {
    id: 'faq-4',
    question: {
      en: 'Can I submit documents for review online?',
      am: 'የምስክር ወረቀቶችን ወይም ሰነዶችን በኦንላይን መላክ እችላለሁ?',
      om: 'Waraqaa sakatta’iinsaaf toora internetiitiin erguu nin danda’aa?',
      ti: 'ሰነዳት ንምርመራ ብኦንላይን ክስድድ እኽእልዶ?',
      ar: 'هل يمكنني تقديم المستندات للمراجعة عبر الإنترنت؟',
    },
    answer: {
      en: 'Yes. You can upload files directly through our "Request a Service" form, or send them securely via email or Telegram.',
      am: 'አዎ! ሰነዶችዎን "አገልግሎት ይጠይቁ" ከሚለው ገጻችን ላይ በቀጥታ ወይም በኢሜይል እና በቴሌግራም መላክ ይችላሉ።',
      om: 'Eeyyee. Unka "Tajaajila Gaafadhaa" irratti maxxansuu ykn imeelii fi Telegram aan erguu dandeessu.',
      ti: 'እወ! ሰነዳትኩም "ኣገልግሎት ሕተቱ" ካብ ዝብል ገጽና ብቐጥታ ወይ ብኢሜይልን ቴሌግራምን ክትስዱ ትኽእሉ።',
      ar: 'نعم. يمكنك تحميل الملفات مباشرة عبر نموذج "طلب خدمة"، أو إرسالها بأمان عبر البريد الإلكتروني أو التليجرام.',
    },
    category: 'general',
    isPublished: true,
  },
  {
    id: 'faq-5',
    question: {
      en: 'Do you guarantee visa or immigration approvals?',
      am: 'የቪዛ ወይም የስደት ፍቃድ ዋስትና ትሰጣላችሁ?',
      om: 'Warrantaa Viizaa ykn Godaansaa ni kennituu?',
      ti: 'ናይ ቪዛ ወይ ናይ ስደት ፍቓድ ዋስትና ትህቡዶ?',
      ar: 'هل تضمنون الحصول على التأشيرة أو الموافقة على الهجرة؟',
    },
    answer: {
      en: 'No. Huluagerie provides professional assistance with documentation and related processes, but decisions made by embassies, immigration authorities, courts, and other government institutions remain subject to the relevant authorities.',
      am: 'አንሰጥም። ሁሉአገሬ ከሰነድ አዘጋጅነት እና ተያያዥ ሂደቶች ጋር ፕሮፌሽናል እገዛ ያደርጋል፤ ነገር ግን በኤምባሲዎች፣ በፍርድ ቤቶች እና በመንግስት አካላት የሚሰጡ ውሳኔዎች በራሳቸው በባለስልጣናቱ የሚወሰኑ ናቸው።',
      om: 'Lakkii. Huluagerie waraqaa qopheessuu fi adeemsa walqabateen deeggarsa ni kenna; garuu murtii ambassii fi abbaa taayitaa godaansaa gwarantii kennuu hin danda\'u.',
      ti: 'ኣይንህብን። ሁሉአገሬ ካብ ሰነድ ምድላውን ምስኡ ዝተኣሳሰሩ ኣሰራርሓታትን ሞያዊ ሓገዝ ይገብር፤ ነገር ግን በኤምባሲታትን በፍርድ ቤታትን ዝወሃቡ ውሳነታት ብባዕሎም ብሰልጣናት ዝውሰኑ እዮም።',
      ar: 'لا. يقدم هولوآجيري مساعدة احترافية في إعداد الوثائق والإجراءات المعنية، ولكن القرارات الصادرة عن السفارات والمحاكم وهيئات الهجرة تظل حصرية لهذه الجهات الرسمية.',
    },
    category: 'emigration',
    isPublished: true,
  },
];

// Helper to manage local storage
export const getStorageData = <T>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
};

export const setStorageData = <T>(key: string, value: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error('Failed to save to localStorage:', err);
  }
};

// Initializers
export const loadHeroSlides = (): HeroSlide[] => getStorageData('huluagerie_hero_slides', defaultSlides);
export const saveHeroSlides = (slides: HeroSlide[]) => setStorageData('huluagerie_hero_slides', slides);

export const loadBookings = (): Booking[] => getStorageData('huluagerie_bookings', []);
export const saveBookings = (bookings: Booking[]) => setStorageData('huluagerie_bookings', bookings);

export const loadServiceRequests = (): ServiceRequest[] => getStorageData('huluagerie_service_requests', []);
export const saveServiceRequests = (requests: ServiceRequest[]) => setStorageData('huluagerie_service_requests', requests);

export const loadHomePosts = (): HomePost[] => getStorageData('huluagerie_posts', [
  {
    id: 'post-1',
    title: {
      en: 'Essential Guidelines for Legal Document Translation & Authentication in Ethiopia',
      am: 'ለህጋዊ የትርጉም እና የሰነድ ማረጋገጫ አስፈላጊ መመሪያዎች',
      om: 'Qajeelfama Barbaachisaa Hiikkaa Waraqaa Seeraa fi Mirkaneessuu',
      ti: 'ንሕጋዊ ትርጉምን ሰነድ ማረጋገጺን ኣገደስቲ መምርሒታት',
      ar: 'إرشادات أساسية لترجمة الوثائق القانونية وتوثيقها في إثيوبيا',
    },
    content: {
      en: 'When preparing documents for international use or legal process, certified sworn translations and proper authentication chains are mandatory. Contact Huluagerie for document reviews prior to submission.',
      am: 'ሰነዶችን ለአለምአቀፍ ወይም ለህግ ሂደት በሚያዘጋጁበት ጊዜ የተረጋገጠ የትርጉም ስራ እና ቅደም ተከተሉን የጠበቀ የሰነድ ማረጋገጫ አስፈላጊ ነው። ከመስጠትዎ በፊት ለመግምገም ሁሉአገሬን ያነጋግሩ።',
      om: 'Waraqaa adeemsa idil-addunyaaf qopheessan hiikkaa mirkanaa’e fi sarara mirkaneessuu hordofuun dirqama. Huluagerie quunnamaa.',
      ti: 'ሰነዳት ንዓለምለኸ ወይ ንሕጋዊ ኣሰራርሓ እንተዳሊኹም ዝተረጋገፀ ትርጉምን ስርዓት ዝሓለወ ሰነድ ማረጋገጺን ኣገዳሲ እዩ። ንምርመራ ንሁሉአገሬ ረኽቡ።',
      ar: 'عند إعداد المستندات للاستخدام الدولي، تعد الترجمات المحلفة المعتمدة وسلسلة التوثيق الصحيحة أمرًا إلزاميًا. اتصل بمركز هولوآجيري لمراجعة المستندات.',
    },
    category: 'Legal Guide',
    publishDate: '2026-08-10',
    isPublished: true,
  }
]);
export const saveHomePosts = (posts: HomePost[]) => setStorageData('huluagerie_posts', posts);

export const loadTeam = (): TeamMember[] => getStorageData('huluagerie_team', defaultTeam);
export const saveTeam = (team: TeamMember[]) => setStorageData('huluagerie_team', team);

export const loadFAQs = (): FAQItem[] => getStorageData('huluagerie_faqs', defaultFAQs);
export const saveFAQs = (faqs: FAQItem[]) => setStorageData('huluagerie_faqs', faqs);

export const loadSiteSettings = (): SiteSettings => getStorageData('huluagerie_site_settings', defaultSiteSettings);
export const saveSiteSettings = (settings: SiteSettings) => setStorageData('huluagerie_site_settings', settings);

import { 
  isSupabaseConfigured, 
  uploadToSupabaseStorage, 
  deleteFromSupabaseStorage 
} from './supabase';

// Unified Image Upload Helper (Supabase Storage > ImageBB > Data URL Fallback)
export const uploadImageFile = async (
  file: File, 
  onProgress?: (percent: number) => void
): Promise<string> => {
  // 1. Try Supabase Storage first if configured
  if (isSupabaseConfigured()) {
    try {
      const result = await uploadToSupabaseStorage(file, onProgress);
      return result.url;
    } catch (err: any) {
      console.warn('Supabase storage upload failed, attempting fallbacks:', err?.message || err);
    }
  }

  // 2. Fallback to ImageBB if API key is provided
  const env = (import.meta as any).env || {};
  const imgbbKey = env.VITE_IMGBB_API_KEY;
  if (imgbbKey) {
    try {
      if (onProgress) onProgress(30);
      const formData = new FormData();
      formData.append('image', file);
      const res = await fetch(`https://api.imgbb.com/1/upload?key=${imgbbKey}`, {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (onProgress) onProgress(100);
      if (data.success) {
        return data.data.url;
      }
    } catch (err) {
      console.warn('ImageBB upload error:', err);
    }
  }

  // 3. Last fallback: Data URL
  return new Promise((resolve) => {
    if (onProgress) onProgress(50);
    const reader = new FileReader();
    reader.onloadend = () => {
      if (onProgress) onProgress(100);
      resolve(reader.result as string);
    };
    reader.readAsDataURL(file);
  });
};

// Legacy ImageBB Upload Helper compatibility wrapper
export const uploadToImageBB = async (file: File): Promise<string> => {
  return uploadImageFile(file);
};

// Delete image from storage if it belongs to Supabase
export const deleteImageFile = async (url: string): Promise<boolean> => {
  if (!url) return false;
  return deleteFromSupabaseStorage(url);
};

