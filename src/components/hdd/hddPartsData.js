// Single source of truth for the 3D hard-drive component data.
// Shared by the section (chips list) and the lazy-loaded three.js viewer,
// so it must stay free of any `three` imports.

export const HDD_PARTS = [
  {
    id: 'cover',
    num: 1,
    accent: '#94a3b8',
    en: { label: 'Top Cover', desc: 'Sealed aluminum lid that protects the internal components from dust and external damage.' },
    ar: { label: 'الغطاء العلوي', desc: 'غطاء ألمنيوم محكم يحمي المكونات الداخلية من الغبار والأضرار الخارجية.' },
  },
  {
    id: 'platters',
    num: 2,
    accent: '#38bdf8',
    en: { label: 'Platters', desc: 'Magnetic disks that store all your data. Information is written and read on both sides of each platter.' },
    ar: { label: 'الأقراص المغناطيسية', desc: 'أقراص مغناطيسية تخزّن جميع بياناتك. تُكتب المعلومات وتُقرأ على كلا وجهي كل قرص.' },
  },
  {
    id: 'spindle',
    num: 3,
    accent: '#a78bfa',
    en: { label: 'Spindle Motor', desc: 'Spins the platters at high speed (5400–10,000+ RPM) to allow fast data access.' },
    ar: { label: 'محرك المغزل', desc: 'يدوّر الأقراص بسرعة عالية (5400–10000+ دورة/دقيقة) لإتاحة وصول سريع للبيانات.' },
  },
  {
    id: 'heads',
    num: 4,
    accent: '#34d399',
    en: { label: 'Read/Write Heads', desc: 'Tiny heads that fly nanometers above the platters to read and write your data.' },
    ar: { label: 'رؤوس القراءة/الكتابة', desc: 'رؤوس دقيقة تحلّق على ارتفاع نانومترات فوق الأقراص لقراءة بياناتك وكتابتها.' },
  },
  {
    id: 'arm',
    num: 5,
    accent: '#fbbf24',
    en: { label: 'Actuator Arm', desc: 'Moves the read/write heads across the platters to access your data with high precision.' },
    ar: { label: 'ذراع المحرك', desc: 'يحرّك رؤوس القراءة/الكتابة عبر الأقراص للوصول إلى بياناتك بدقة عالية.' },
  },
  {
    id: 'vcm',
    num: 6,
    accent: '#22d3ee',
    en: { label: 'Actuator Assembly (VCM)', desc: 'Positions the actuator arm accurately using voice-coil motor magnets.' },
    ar: { label: 'مجموعة المحرك (الملف الصوتي)', desc: 'تضبط موضع ذراع المحرك بدقة باستخدام مغناطيسات محرك الملف الصوتي.' },
  },
  {
    id: 'flex',
    num: 7,
    accent: '#fb923c',
    en: { label: 'Flex Cable', desc: 'Flexible ribbon that connects the read/write heads to the drive electronics.' },
    ar: { label: 'الكابل المرن', desc: 'شريط مرن يربط رؤوس القراءة/الكتابة بإلكترونيات القرص.' },
  },
  {
    id: 'chassis',
    num: 8,
    accent: '#60a5fa',
    en: { label: 'Base Chassis', desc: 'Rigid cast-aluminum body that holds every component and absorbs shock.' },
    ar: { label: 'الهيكل القاعدي', desc: 'هيكل صلب من الألمنيوم المصبوب يحمل جميع المكونات ويمتص الصدمات.' },
  },
  {
    id: 'pcb',
    num: 9,
    accent: '#4ade80',
    en: { label: 'PCB Board', desc: "Contains the drive's controller, firmware and cache that manage all data operations." },
    ar: { label: 'لوحة الدوائر الإلكترونية', desc: 'تحتوي على وحدة التحكم والبرامج الثابتة وذاكرة التخزين المؤقت التي تدير جميع عمليات البيانات.' },
  },
  {
    id: 'sata',
    num: 10,
    accent: '#f472b6',
    en: { label: 'SATA & Power Connectors', desc: 'Provide the data and power link between the drive and your system.' },
    ar: { label: 'موصلات SATA والطاقة', desc: 'توفّر وصلة البيانات والطاقة بين القرص وجهازك.' },
  },
];

// Parts hidden inside the closed drive: their markers fade out while the
// model is assembled, and selecting one auto-triggers the exploded view.
export const INTERIOR_PART_IDS = new Set(['platters', 'spindle', 'heads', 'arm', 'vcm', 'flex']);
