/** Copy after the academic calendar, taken from Forma no. 3. */

export type Tri = { bn: string; en: string; ar: string };

export const GAIN_INTRO: Tri = {
  bn: "আপনার সন্তান \" থ্রি ল্যাঙ্গুয়েজেস ফোর স্কিলস বেইজড আইডিয়াল গ্লোবাল কোরআনিক স্কুল \" থেকে কি পাচ্ছে?",
  en: "What is your child gaining from the \"Three Languages, Four Skills-based Ideal Global Quranic School\"?",
  ar: "ما الذي يكتسبه طفلك من \"المدرسة القرآنية العالمية المثالية القائمة على ثلاث لغات وأربع مهارات\"؟",
};

export const GAIN_TITLES: Tri[] = [
  { bn: "থ্রি ল্যাঙ্গুয়েজেস কারিকুলাম", en: "Three Languages Curriculum", ar: "منهج اللغات الثلاث" },
  { bn: "ফোর স্কিলস", en: "Four Skills", ar: "المهارات الأربع" },
  { bn: "কেয়ারিং সেবা", en: "Caring service", ar: "خدمة الرعاية" },
  { bn: "হিফযুল কোরআন", en: "Hifzul Quran", ar: "حفظ القرآن" },
  { bn: "কারিকুলাম ও ভার্সন", en: "Curriculum and version", ar: "المنهج والنسخة" },
  { bn: "সাংস্কৃতিক চর্চা", en: "Cultural practice", ar: "الممارسة الثقافية" },
  { bn: "শারীরিক ও সাংস্কৃতিক কার্যক্রম", en: "Physical and cultural activities", ar: "الأنشطة البدنية والثقافية" },
  { bn: "খেলাধুলা", en: "Sports", ar: "الرياضة" },
  { bn: "সাংস্কৃতিক দক্ষতা", en: "Cultural skill", ar: "المهارة الثقافية" },
];

export const GAIN_TOPICS: Array<{ id: string; heading: string; body: Tri }> = [
  {
    id: "gain-languages",
    heading: "থ্রি ল্যাঙ্গুয়েজেস কারিকুলাম",
    body: {
      bn: "মাতৃভাষা বাংলা, আন্তর্জাতিক ভাষা ইংরেজি এর পাশাপাশি কোরআনের ভাষা আরবির উপর সমান পারদর্শিতা অর্জন।",
      en: "Achieving equal proficiency in one's mother tongue (Bengali), the international language (English), and the language of the Quran (Arabic).",
      ar: "تحقيق كفاءة متساوية في اللغة الأم (البنغالية)، واللغة الدولية (الإنجليزية)، ولغة القرآن (العربية).",
    },
  },
  {
    id: "gain-skills",
    heading: "ফোর স্কিলস",
    body: {
      bn: "শোনা, বলা, পড়া ও লেখা। এই চারটি বিষয়ের দক্ষতায় পূর্ণতা অর্জন।",
      en: "To bring proficiency in the four skills —listening, speaking, reading, and writing to full maturity.",
      ar: "الاستماع، والتحدث، والقراءة، والكتابة. الارتقاء بالكفاءة في هذه المجالات الأربعة إلى مرحلة النضج الكامل.",
    },
  },
  {
    id: "gain-care",
    heading: "কেয়ারিং সেবা",
    body: {
      bn: "শারীরিক ও মানসিক বিকাশে শিশু মনোবিজ্ঞানী, খাদ্য ও পুষ্টি বিশেষজ্ঞ এবং চিকিৎসক কর্তৃক সেবা প্রদান।",
      en: "Services provided by child psychologists, food and nutrition experts, and physicians to support physical and mental development.",
      ar: "خدمات يقدمها أخصائيو علم نفس الأطفال، وخبراء الغذاء والتغذية، والأطباء لدعم النمو البدني والعقلي.",
    },
  },
  {
    id: "gain-hifz",
    heading: "হিফযুল কোরআন",
    body: {
      bn: "কেজি ও স্ট্যান্ডার্ড ওয়ান থেকে প্রি-হিফজ তথা নাযরা সম্পূর্ণ করে দ্বিতীয় শ্রেণি বা স্ট্যান্ডার্ড টু থেকে হিফযুল কোরআন কার্যক্রম শুরু। পঞ্চম শ্রেণি বা স্ট্যান্ডার্ড ফাইভ থেকে ষষ্ঠ শ্রেণি বা স্ট্যান্ডার্ড সিক্স পর্যন্ত সময়কালে বাংলা ও ইংরেজি উভয় ভার্সনে, বাংলা ও ইংরেজিতে অর্থসহ পবিত্র কুরআনুল কারীমের হিফয সম্পন্ন করুন।",
      en: "The Hifzul Quran (Quran memorization) program begins in Grade 2 (Standard 2), following the completion of foundational studies—ranging from Pre-Play/Kindergarten through Grade 1 (Standard 1)—which include Pre-Hifz (preparatory Quranic studies) and Nazra (recitation of the Quran). By the end of the period spanning Grade 5 (Standard 5) to Grade 6 (Standard 6), students complete the memorization of the Holy Quran, including an understanding of its meaning.",
      ar: "يبدأ برنامج حفظ القرآن في الصف الثاني، بعد إتمام المراحل التأسيسية من مرحلة ما قبل الروضة وحتى الصف الأول، والتي تشمل دراسات تمهيدية للحفظ وقراءة القرآن (النظرة). وبحلول نهاية الفترة الممتدة من الصف الخامس إلى الصف السادس، يتم الطلاب حفظ القرآن الكريم مع استيعاب معانيه، في النسختين البنغالية والإنجليزية.",
    },
  },
  {
    id: "gain-curriculum",
    heading: "কারিকুলাম ও ভার্সন",
    body: {
      bn: "ন্যাশনাল কারিকুলাম ইংলিশ ভার্সন অধ্যয়নের মাধ্যমে আন্তর্জাতিক ভাষা জানার পাশাপাশি জাতীয় ঐতিহ্য ও মূল্যবোধ সংরক্ষণ।",
      en: "By studying the English version of the National Curriculum, students can learn international languages and preserve national traditions and values.",
      ar: "من خلال دراسة النسخة الإنجليزية من المنهج الوطني، يمكن للطلاب تعلم لغة دولية والحفاظ على التقاليد والقيم الوطنية.",
    },
  },
  {
    id: "gain-culture",
    heading: "সাংস্কৃতিক চর্চা",
    body: {
      bn: "সাংস্কৃতিক প্রতিভা বিকাশে তারতিল ও হদরসহ কেরাতুল কোরআন, ইসলামিক সংগীত, অভিনয় ও আবৃত্তিসহ বিভিন্ন ইভেন্টে প্রশিক্ষণ গ্রহণের মাধ্যমে নিজেকে বিকশিত করার সুযোগ।",
      en: "An opportunity for self-development through training in various fields—such as the recitation of the Holy Quran (including tartil and hadr), Islamic music, acting, and elocution—to foster one's cultural talents.",
      ar: "فرصة لتطوير الذات من خلال التدريب في مجالات متنوعة، مثل تلاوة القرآن الكريم بالترتيل والحدر، والموسيقى الإسلامية، والتمثيل، والإلقاء، وذلك بهدف تنمية المواهب الثقافية.",
    },
  },
  {
    id: "gain-activities",
    heading: "শারীরিক ও সাংস্কৃতিক কার্যক্রম",
    body: {
      bn: "নিয়মিত প্যারেড, ইনডোর গেমস এবং বার্ষিক ক্রীড়া ও সাংস্কৃতিক প্রতিযোগিতার মতো কার্যকলাপ। এগুলো শারীরিক প্রশিক্ষণ ও সুস্বাস্থ্য গড়ে তুলতে সহায়তা করে।",
      en: "Activities such as regular parades, indoor games, and annual sports and cultural competitions—furthermore, these contribute to physical training and the development of good health.",
      ar: "أنشطة مثل العروض المنتظمة، والألعاب الداخلية، والمسابقات الرياضية والثقافية السنوية. وهي تسهم في التدريب البدني وتعزيز الصحة الجيدة.",
    },
  },
  {
    id: "gain-sports",
    heading: "খেলাধুলা",
    body: {
      bn: "উপযুক্ত পরিবেশে ফুটবল, ক্রিকেট, ব্যাডমিন্টন ও সাঁতারসহ বিভিন্ন খেলাধুলার বিশেষ প্রশিক্ষণ প্রদান করা।",
      en: "To provide specialized training in various sports—including football, cricket, badminton, and swimming—within a suitable environment.",
      ar: "توفير تدريب متخصص في رياضات متنوعة، بما في ذلك كرة القدم والكريكيت والريشة الطائرة والسباحة، ضمن بيئة ملائمة.",
    },
  },
  {
    id: "gain-cultural-skill",
    heading: "সাংস্কৃতিক দক্ষতা",
    body: {
      bn: "একাধিক টিভি চ্যানেলের মাধ্যমে সাংস্কৃতিক ক্ষেত্রে নিজ দক্ষতা প্রদর্শন।",
      en: "Demonstrating one's skills in the cultural sphere through various TV channels.",
      ar: "إبراز مهارات المرء في المجال الثقافي عبر قنوات تلفزيونية متنوعة.",
    },
  },
];

export const HOLISTIC_TITLE: Tri = {
  bn: "শিশুর চাই সামগ্রিক শিক্ষা",
  en: "A child needs holistic education",
  ar: "يحتاج الطفل إلى تعليم شامل",
};

export const COCURRICULAR_INTRO: Tri = {
  bn: "কো-কারিকুলাম কার্যক্রম: স্কুলে থাকবে কালচারাল সেকশন এর অধীনে নিম্নোক্ত বিষয়সমূহ-",
  en: "Co-curricular activities: The school will offer the following courses under the cultural section.",
  ar: "الأنشطة الموازية للمنهج الدراسي: ستقدم المدرسة المقررات التالية ضمن القسم الثقافي.",
};

export const COCURRICULAR: Tri[] = [
  {
    bn: "হদর ও তারতিলসহ বিশুদ্ধ কিরাত প্রশিক্ষণ",
    en: "Training in authentic Quranic recitation (Tilawat) and Qira'at, incorporating Hadr (rapid recitation) and Tartil (measured, rhythmic recitation).",
    ar: "التدريب على التلاوة القرآنية الأصيلة والقراءات، مع تضمين أسلوبي الحدر (التلاوة السريعة) والترتيل (التلاوة المتأنية ذات الإيقاع المنتظم).",
  },
  {
    bn: "ইসলামিক সংগীত প্রশিক্ষণ",
    en: "Islamic Music Training",
    ar: "التدريب على الموسيقى الإسلامية",
  },
  {
    bn: "ড্রয়িং-ক্রাফট (আর্ট চারুলিপি)",
    en: "Drawing & Craft: Art & Calligraphy",
    ar: "الرسم والأعمال اليدوية: الفن والخط",
  },
  {
    bn: "আবৃত্তি ও উপস্থাপনা",
    en: "Recitation & Presentation",
    ar: "الإلقاء والعرض",
  },
  {
    bn: "অভিনয় প্রশিক্ষণ",
    en: "Acting Training",
    ar: "تدريب على التمثيل",
  },
  {
    bn: "সংবাদ পাঠ ও উপস্থাপনা",
    en: "News Reading and Presentation",
    ar: "قراءة الأخبار وتقديمها",
  },
  {
    bn: "সাংবাদিকতা ও স্পট রিপোর্টিং",
    en: "Journalism and Spot Reporting",
    ar: "الصحافة والتغطية الميدانية",
  },
];

export const BENEFITS_TITLE: Tri = {
  bn: "অন্যান্য সুবিধা সমূহ",
  en: "Other benefits",
  ar: "مزايا أخرى",
};

export const BENEFITS: Tri[] = [
  {
    bn: "অত্যাধুনিক পাঠাগারের সুবিধা।",
    en: "Facilities of a state-of-the-art library.",
    ar: "مرافق لمكتبة متطورة للغاية.",
  },
  {
    bn: "নিয়মিত হেলথ চেক-আপ।",
    en: "Regular health check-up.",
    ar: "فحص صحي دوري.",
  },
  {
    bn: "সাপ্তাহিক ও মাসিক পরীক্ষা — পাঠ মূল্যায়ন।",
    en: "System for assessing learning through weekly and monthly tests.",
    ar: "نظام لتقييم التعلم من خلال اختبارات أسبوعية وشهرية.",
  },
  {
    bn: "শিক্ষক অভিভাবক মতবিনিময় সভা।",
    en: "Teacher-Parent Consultation Meeting.",
    ar: "اجتماع تشاوري بين المعلم وأولياء الأمور.",
  },
  {
    bn: "জাতীয় ও আন্তর্জাতিক শিক্ষাবিদদের সমন্বয়ে একাডেমিক কাউন্সিল।",
    en: "Academic Council comprising national and international education experts.",
    ar: "مجلس أكاديمي يضم خبراء تربويين من داخل البلاد وخارجها.",
  },
  {
    bn: "আন্তর্জাতিক শিক্ষানীতি অনুসরণে প্রতি শ্রেণি/শাখাতে শিক্ষার্থীর সংখ্যা অনূর্ধ্ব ৩০।",
    en: "In line with international educational policy, the number of students in each class/section shall not exceed 30.",
    ar: "تماشيًا مع السياسة التعليمية الدولية، يجب ألا يتجاوز عدد الطلاب في كل صف/شعبة ٣٠ طالبًا.",
  },
];

export const ADMISSION_TITLE = "ভর্তির নিয়মাবলী";

export const ADMISSION_TEST_TITLE: Tri = {
  bn: "ভর্তি পরীক্ষা",
  en: "Admission Test",
  ar: "اختبار القبول",
};

export const ADMISSION_TESTS: Tri[] = [
  {
    bn: "প্রি-প্লে গ্রুপ থেকে কে-জি: শুধুমাত্র মৌখিক পরীক্ষা দ্বারাই ভর্তির জন্য শিক্ষার্থীরা নির্বাচিত হবেন।",
    en: "Pre-play group to KG: Admission will be based solely on an oral assessment.",
    ar: "من مرحلة ما قبل الروضة حتى الروضة: يعتمد القبول حصرًا على تقييم شفهي.",
  },
  {
    bn: "স্ট্যান্ডার্ড ওয়ান থেকে স্ট্যান্ডার্ড থ্রি: উভয় ভার্সনে লিখিত পরীক্ষার মাধ্যমে ভর্তির জন্য নির্বাচিত হবেন।",
    en: "Standard 1 to Standard 3: Admission for both versions will be based on a written examination.",
    ar: "من الصف الأول إلى الصف الثالث: يعتمد القبول في كلا المسارين على اختبار تحريري.",
  },
  {
    bn: "শুধুমাত্র লিখিত পরীক্ষায় উত্তীর্ণ শিক্ষার্থীদের ভাইবা বা মৌখিক পরীক্ষার জন্য ডাকা হবে।",
    en: "Only those students who pass the written examination will be called for an oral interview (viva).",
    ar: "يُستدعى للمقابلة الشفهية فقط الطلاب الذين يجتازون الاختبار التحريري.",
  },
];

export const ATTACHMENT_LEAD: Tri = {
  bn: "সংযুক্তি: ভর্তি ফরমের সাথে যেসব তথ্যগুলো অফিসে জমা দিতে হবে।",
  en: "Attachment: Information to be submitted to the office along with the admission form.",
  ar: "مرفق: المعلومات التي تُقدَّم إلى المكتب مع استمارة القبول.",
};

export const ATTACHMENTS: Tri[] = [
  {
    bn: "শিক্ষার্থীদের জন্য সনদ/টিকা কার্ড।",
    en: "Student's birth certificate / vaccination card.",
    ar: "شهادة ميلاد الطالب / بطاقة التطعيمات.",
  },
  {
    bn: "দুই কপি রঙিন পাসপোর্ট সাইজের ছবি (ইউনিফর্ম পরিহিত)।",
    en: "Two copies of a color passport-sized photograph (in uniform).",
    ar: "نسختان من صورة شخصية ملونة بحجم جواز السفر (بالزي المدرسي).",
  },
  {
    bn: "মা-বাবা / অভিভাবক/লোকাল অভিভাবক এর জাতীয় পরিচয় পত্র (ফটোকপি) ২ কপি। পাসপোর্ট সাইজ ছবি (মায়েদের ক্ষেত্রে অবশ্যই মুখ ঢাকা অবস্থায় ছবি দিতে হবে)।",
    en: "National ID card of the parent(s) / guardian / local guardian (photocopy).",
    ar: "صورة ضوئية من بطاقة الهوية الوطنية للوالد (أو الوالدين) / ولي الأمر / الوصي المحلي.",
  },
  {
    bn: "মার্কশিট ও TC (প্রযোজ্য হলে)।",
    en: "Mark sheet and TC (Transfer Certificate) (if applicable).",
    ar: "كشف الدرجات وشهادة الانتقال (في حال توفرها).",
  },
];

export const TUITION_TITLE: Tri = {
  bn: "শিক্ষার্থীদের মাসিক বেতন সংক্রান্ত",
  en: "Monthly tuition fees for students",
  ar: "الرسوم الدراسية الشهرية للطلاب",
};

export const TUITION: Tri[] = [
  {
    bn: "শিক্ষার্থীদের মাসিক বেতন প্রতি চলতি মাসের এক থেকে সাত তারিখের মধ্যে পরিশোধযোগ্য।",
    en: "Students' monthly tuition fees are payable between the 1st and the 7th of the current month.",
    ar: "تُستحق الرسوم الدراسية الشهرية للطلاب في الفترة ما بين اليوم الأول واليوم السابع من الشهر الجاري.",
  },
  {
    bn: "উক্ত সময়ের মধ্যে পরিশোধ করতে না পারলে কর্তৃপক্ষকে যথাযথ নিয়মে অবহিত করে যৌক্তিক সময়ের মধ্যে পরিশোধ করবেন, ইনশাআল্লাহ।",
    en: "If payment cannot be made within the specified timeframe, you must notify the authorities in accordance with the prescribed procedure and make the payment within a reasonable period.",
    ar: "إذا تعذّر إجراء الدفع خلال الإطار الزمني المحدد، فيجب عليك إخطار السلطات وفقًا للإجراءات المقررة، وإتمام عملية الدفع خلال فترة زمنية معقولة.",
  },
];

export const ADMISSION_SUBJECTS: Tri = {
  bn: "ভর্তি পরীক্ষার বিষয়বস্তু: ইংরেজি, আরবি, বাংলা, গণিত ও অন্যান্য।",
  en: "Admission Test Content: English, Arabic, Bengali, Mathematics, and others.",
  ar: "محتوى اختبار القبول: اللغة الإنجليزية، اللغة العربية، اللغة البنغالية، الرياضيات، ومواد أخرى.",
};

export const SOFTWARE_TITLE: Tri = {
  bn: "স্কুল ম্যানেজমেন্ট সফটওয়্যার",
  en: "School Management Software",
  ar: "برنامج إدارة المدارس",
};

export const STUDENT_FEATURES: Tri[] = [
  { bn: "স্টুডেন্ট প্রোফাইল", en: "Student Profile", ar: "ملف الطالب" },
  { bn: "অ্যাটেনডেন্স", en: "Attendance", ar: "الحضور" },
  { bn: "ক্লাস রুটিন", en: "Class Routine", ar: "الجدول الدراسي" },
  { bn: "সিলেবাস", en: "Syllabus", ar: "المنهج" },
  { bn: "নোটিশ এন্ড ইভেন্ট", en: "Notices and Events", ar: "الإعلانات والفعاليات" },
  { bn: "ফিস", en: "Fees", ar: "الرسوم" },
  { bn: "অনলাইন পেমেন্ট", en: "Online Payment", ar: "الدفع الإلكتروني" },
  { bn: "এক্সাম শিডিউল", en: "Exam Schedule", ar: "جدول الامتحانات" },
  { bn: "রেজাল্ট", en: "Results", ar: "النتائج" },
  { bn: "ক্লাস নোট", en: "Class Notes", ar: "الملاحظات الدراسية" },
];
