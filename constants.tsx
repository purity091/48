
import { DesignTheme } from './types';

export const THEMES: DesignTheme[] = [
  {
    id: 'dark-neon',
    name: 'نيون مظلم',
    primary: '#00ffa3',
    secondary: '#1f2937',
    background: '#0d1117',
    cardBg: '#161b22',
    accent: '#00ffa3',
    textColor: '#ffffff'
  },
  {
    id: 'elegant-blue',
    name: 'أزرق أنيق',
    primary: '#3b82f6',
    secondary: '#1e3a8a',
    background: '#0f172a',
    cardBg: '#1e293b',
    accent: '#60a5fa',
    textColor: '#f1f5f9'
  },
  {
    id: 'premium-gold',
    name: 'ذهبي فاخر',
    primary: '#d4af37',
    secondary: '#262626',
    background: '#171717',
    cardBg: '#262626',
    accent: '#fbbf24',
    textColor: '#fafafa'
  },
  {
    id: 'vibrant-purple',
    name: 'بنفسجي حيوي',
    primary: '#a855f7',
    secondary: '#3b0764',
    background: '#1e1b4b',
    cardBg: '#312e81',
    accent: '#c084fc',
    textColor: '#f5f3ff'
  }
];

export const INITIAL_SLIDES = [
  {
    id: '1',
    title: 'الركائز الاستراتيجية للتحول الرقمي',
    subtitle: 'تحليل البيانات والنمو الاقتصادي المستدام للمشاريع الناشئة',
    features: [
      { id: 'f1', name: 'اقتصاد متنوع ومستدام', ourStatus: true, traditionalStatus: false, note: 'نستخدم خوارزميات الذكاء الاصطناعي لتنويع المصادر.' },
      { id: 'f2', name: 'بنية تحتية متطورة', ourStatus: true, traditionalStatus: true, note: 'تغطية شاملة لشبكات الجيل الخامس.' },
      { id: 'f3', name: 'تمكين المواهب الوطنية', ourStatus: true, traditionalStatus: false, note: 'برامج تدريبية مكثفة للسوق المحلي.' }
    ]
  }
];
