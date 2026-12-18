export interface LessonPoster {
  lessonId: string;
  unitId: number;
  unitTitle: string;
  lessonTitle: string;
  posterTitle: string;
  description: string;
  imageSrc: string;
  pageRange: string;
  whiteboardSrc?: string;
  extraImages?: string[];
}

export const LESSON_POSTERS: Record<string, LessonPoster> = {
  u1_l1: {
    lessonId: 'u1_l1',
    unitId: 1,
    unitTitle: 'الوحدة الأولى: الملامح الطبيعية لقارتي آسيا وأوروبا',
    lessonTitle: 'الدرس الأول: موقع ومظاهر سطح قارتي آسيا وأوروبا',
    posterTitle: 'مقارنة جغرافية ومظاهر السطح بين آسيا وأوروبا',
    description: 'لوحة بصرية شاملة للموقع الفلكي والجغرافي وأهم السلاسل الجبلية والهضاب والسهول والأنهار في قارتي آسيا وأوروبا.',
    imageSrc: '/assets/aistudio/_____________________________________6c80e39a.png',
    pageRange: '10 - 19',
  },
  u1_l2: {
    lessonId: 'u1_l2',
    unitId: 1,
    unitTitle: 'الوحدة الأولى: الملامح الطبيعية لقارتي آسيا وأوروبا',
    lessonTitle: 'الدرس الثاني: المعادن ومصادر الطاقة في قارتي آسيا وأوروبا',
    posterTitle: 'الثروة المعدنية ومصادر الطاقة في قارتي آسيا وأوروبا: التوزيع والتنمية المستدامة',
    description: 'توزيع الحديد، البوكسيت، اليورانيوم، الفحم، النفط والغاز، والطاقة المتجددة مع مشكلات التعدين وتطبيق المناجم الخضراء.',
    imageSrc: '/assets/aistudio/___________________________________________90a17b17.png',
    pageRange: '20 - 29',
  },
  u2_l1: {
    lessonId: 'u2_l1',
    unitId: 2,
    unitTitle: 'الوحدة الثانية: الحضارات القديمة في قارة آسيا وعلاقتها بمصر',
    lessonTitle: 'الدرس الأول: نماذج للحضارات القديمة بالشرق الأدنى (العراق وفينيقيا)',
    posterTitle: 'نماذج للحضارات القديمة بالشرق الأدنى: بلاد العراق القديم وفينيقيا',
    description: 'مراحل حضارات العراق (السومرية، الأكادية، البابلية، الآشورية)، والحضارة الفينيقية، والريادة البحرية، وعلاقتهما الحضارية بمصر القديمة.',
    imageSrc: '/assets/aistudio/_________________________________________9928241b.png',
    pageRange: '32 - 41',
  },
  u2_l2: {
    lessonId: 'u2_l2',
    unitId: 2,
    unitTitle: 'الوحدة الثانية: الحضارات القديمة في قارة آسيا وعلاقتها بمصر',
    lessonTitle: 'الدرس الثاني: نماذج لحضارات بلاد اليمن القديم (معين، سبأ، حمير)',
    posterTitle: 'حضارات اليمن القديم وعلاقتها بمصر: معين وسبأ وحمير',
    description: 'ملوك وحضارات اليمن القديم، سد مأرب التاريخي، النشاط التجاري وطرق البخور، والتواصل الاقتصادي والثقافي مع مصر الفرعونية.',
    imageSrc: '/assets/aistudio/_____________________________________d584fb0a.png',
    pageRange: '42 - 49',
  },
  u2_l3: {
    lessonId: 'u2_l3',
    unitId: 2,
    unitTitle: 'الوحدة الثانية: الحضارات القديمة في قارة آسيا وعلاقتها بمصر',
    lessonTitle: 'الدرس الثالث: نماذج للحضارات القديمة بالشرق الأقصى (الهند والصين)',
    posterTitle: 'حضارات الشرق الأقصى: الهند والصين وإنجازاتهما العلمية والمعمارية',
    description: 'طريق الحرير، سور الصين العظيم، العلوم والرياضيات والزراعة في الهند القديمة، والعلاقات التجارية مع مصر وحضارات العالم القديم.',
    imageSrc: '/assets/aistudio/______________________________________f38c758e.png',
    pageRange: '50 - 59',
  },
  u2_l4: {
    lessonId: 'u2_l4',
    unitId: 2,
    unitTitle: 'الوحدة الثانية: الحضارات القديمة في قارة آسيا وعلاقتها بمصر',
    lessonTitle: 'الدرس الرابع: الحضارة الإسلامية وعوامل قيامها وازدهارها',
    posterTitle: 'الحضارة الإسلامية: العوامل والتطور والملامح والريادة الإنسانية',
    description: 'الأسس الإيمانية والعلمية، الترجمة وبيت الحكمة، الإسهامات في الطب والفلك والجغرافيا، وأثر الحضارة الإسلامية على نهضة أوروبا.',
    imageSrc: '/assets/aistudio/________________________________________________97946b39.png',
    pageRange: '60 - 69',
  },
  u3_l1: {
    lessonId: 'u3_l1',
    unitId: 3,
    unitTitle: 'الوحدة الثالثة: النظم البيئية في قارتي آسيا وأوروبا',
    lessonTitle: 'الدرس الأول: نظم الغابات في قارتي آسيا وأوروبا',
    posterTitle: 'نُظُم الغابات في آسيا وأوروبا: المدارية والبحر المتوسط والنفضية والصنوبرية (التايجا)',
    description: 'توزيع الغابات وخصائصها النباتية والحيوانية، الأهمية البيئية والاقتصادية للغابات، وجهود الحفاظ على الغطاء الشجري.',
    imageSrc: '/assets/aistudio/___________________________________11bc0896.png',
    pageRange: '72 - 81',
    whiteboardSrc: '/whiteboards/u3_l1-l2.html',
    extraImages: ['/assets/aistudio/u3_l1_forests_compare.jpg'],
  },
  u3_l2: {
    lessonId: 'u3_l2',
    unitId: 3,
    unitTitle: 'الوحدة الثالثة: النظم البيئية في قارتي آسيا وأوروبا',
    lessonTitle: 'الدرس الثاني: نظم الحشائش ونظم الصحاري في قارتي آسيا وأوروبا',
    posterTitle: 'نُظُم الحشائش والصحاري بآسيا وأوروبا: السافانا والاستبس والصحاري الحارة والمعتدلة والباردة (التندرا)',
    description: 'الاستبس ومراعي الماشية والأغنام، الصحراء الحارة في شبه الجزيرة، وصحراء جوبي وصحاري التندرا الجليدية، والتكيف الحيوي.',
    imageSrc: '/assets/aistudio/___________________________________________871a17a6.png',
    pageRange: '82 - 91',
    whiteboardSrc: '/whiteboards/u3_l1-l2.html#l2',
    extraImages: ['/assets/aistudio/u3_l2_grasslands_compare.jpg'],
  },
  u3_l3: {
    lessonId: 'u3_l3',
    unitId: 3,
    unitTitle: 'الوحدة الثالثة: النظم البيئية في قارتي آسيا وأوروبا',
    lessonTitle: 'الدرس الثالث: النظم البيئية المائية في قارتي آسيا وأوروبا والجهود البيئية',
    posterTitle: 'النُّظم البيئية المائية في قارتي آسيا وأوروبا: العذبة والمالحة والأخطار البيئية والمبادرات',
    description: 'الأنهار والبحيرات (الميكونج، الدانوب، بايكال، لادوجا)، والبحار والشعاب المرجانية، ومخاطر الأعاصير والانهيارات الجليدية والتلوث والمبادرات البيئية.',
    imageSrc: '/assets/aistudio/___________________________________________6fa31ea2.png',
    pageRange: '92 - 101',
  },
  u4_l1: {
    lessonId: 'u4_l1',
    unitId: 4,
    unitTitle: 'الوحدة الرابعة: الحضارات القديمة في قارة أوروبا وعلاقتها بمصر',
    lessonTitle: 'الدرس الأول: الحضارة اليونانية ومصر تحت حكم البطالمة والتواصل الحضاري',
    posterTitle: 'الحضارة اليونانية وعلاقتها بمصر القديمة: كريت وإسبارطة وأثينا ودولة البطالمة',
    description: 'حضارات بلاد اليونان، الإسكندر الأكبر، تأسيس الإسكندرية، مكتبة ومنارة الإسكندرية، والتأثيرات المتبادلة بين الحضارتين المصرية والإغريقية.',
    imageSrc: '/assets/aistudio/___________________________________________36b032a5.png',
    pageRange: '104 - 113',
  },
  u4_l2: {
    lessonId: 'u4_l2',
    unitId: 4,
    unitTitle: 'الوحدة الرابعة: الحضارات القديمة في قارة أوروبا وعلاقتها بمصر',
    lessonTitle: 'الدرس الثاني: الحضارة الرومانية والحقبة القبطية والفن والعمارة',
    posterTitle: 'الحضارة الرومانية والعصر القبطي بمصر: النظام السياسي والاجتماعي ودخول المسيحية والفنون',
    description: 'الإمبراطورية الرومانية، مصر ولاية رومانية، ظهور المسيحية ودور الكنيسة المصرية والرهبنة، والآثار القبطية والرومانية الخالدة.',
    imageSrc: '/assets/aistudio/________________________________________3415cf27.png',
    pageRange: '114 - 123',
  },
};

export const LESSON_POSTERS_LIST = Object.values(LESSON_POSTERS);

/**
 * Helper to get a poster for a lesson ID with intelligent fallback for revision/monthly units
 */
export function getPosterForLesson(lessonId: string): LessonPoster {
  if (LESSON_POSTERS[lessonId]) {
    return LESSON_POSTERS[lessonId];
  }

  // Handle monthly tests / unit revisions
  if (lessonId.startsWith('u1')) return LESSON_POSTERS['u1_l1'];
  if (lessonId.startsWith('u2')) return LESSON_POSTERS['u2_l1'];
  if (lessonId.startsWith('u3')) return LESSON_POSTERS['u3_l1'];
  if (lessonId.startsWith('u4')) return LESSON_POSTERS['u4_l1'];

  return LESSON_POSTERS['u1_l1'];
}
