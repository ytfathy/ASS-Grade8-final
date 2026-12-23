export interface NavItem {
  id: string;
  label: string;
  icon: string;
  shortLabel?: string;
  description?: string;
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  { 
    id: 'home', 
    label: 'الصفحة الرئيسية', 
    shortLabel: 'الرئيسية', 
    icon: '🏠',
    description: 'الواجهة الرئيسية وخريطة الوحدات'
  },
  { 
    id: 'zaker_li', 
    label: 'ذاكر لي (إنفوجرافيك)', 
    shortLabel: 'ذاكر لي', 
    icon: '💡',
    description: 'اللوحات البصرية الذكية والملصقات بأسلوب NotebookLM'
  },
  { 
    id: 'weekly', 
    label: 'التقييمات الأسبوعية', 
    shortLabel: 'التقييمات', 
    icon: '📅',
    description: 'الأداء الصفي والمنزلي ونماذج الامتحانات المعتمدة'
  },
  {
    id: 'question_bank',
    label: 'بنك الأسئلة',
    shortLabel: 'بنك الأسئلة',
    icon: '🗂️',
    description: 'كل أسئلة التقييمات الأسبوعية في صورة اختيار من متعدد'
  },
  { 
    id: 'skills', 
    label: 'التدريب حسب المهارة', 
    shortLabel: 'المهارات', 
    icon: '🎯',
    description: 'تدريب متخصص في الخرائط والمعادن والنظم والحضارات'
  },
  { 
    id: 'generator', 
    label: 'منشئ الامتحانات الذكي', 
    shortLabel: 'منشئ الامتحانات', 
    icon: '⚡',
    description: 'توليد اختبارات مخصصة بأسئلة عشوائية وتصحيح تلقائي'
  },
  { 
    id: 'progress', 
    label: 'نتائجي وتقدمي', 
    shortLabel: 'نتائجي', 
    icon: '📊',
    description: 'لوحة إنجازات الطالب وسجل الاختبارات والأوسمة'
  },
  { 
    id: 'solutions', 
    label: 'دليل الإجابات', 
    shortLabel: 'الإجابات', 
    icon: '📖',
    description: 'الدليل النموذجي الكامل لإجابات كتاب الوزارة'
  },
];

export function getNavItemById(id: string): NavItem | undefined {
  return MAIN_NAV_ITEMS.find(item => item.id === id);
}

export function isValidTabId(id: string): boolean {
  return MAIN_NAV_ITEMS.some(item => item.id === id) || id === 'admin_infographics' || id === 'november_review' || id === 'exam_night' || id === 'common_questions';
}

export interface TabDestination {
  activeTab: string;
  zakerLiMode?: 'infographic' | 'poster';
}

export function resolveTabDestination(requestedTab: string): TabDestination {
  if (requestedTab === 'poster') {
    return { activeTab: 'zaker_li', zakerLiMode: 'poster' };
  }
  if (requestedTab === 'zaker_li') {
    return { activeTab: 'zaker_li', zakerLiMode: 'infographic' };
  }
  return { activeTab: requestedTab };
}

