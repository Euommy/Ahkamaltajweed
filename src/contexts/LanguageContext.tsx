import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.books': 'Tajweed',
    'nav.quran': 'Quran',
    'nav.contact': 'Contact',
    
    // Home page
    'home.hero.title': 'Ahkam Al-Tajweed',
    'home.hero.subtitle': 'Your daily platform to read the Quran, learn Tajweed, and quiz your knowledge',
    'home.hero.cta': 'Start Learning',
    'home.features.quran': 'Daily Quran Reading',
    'home.features.quran.desc': 'Read your daily portion of the Quran with proper Tajweed rules and translations',
    'home.features.books': 'Learn Tajweed',
    'home.features.books.desc': 'Master the rules of Tajweed with interactive lessons and practice exercises',
    'home.features.quiz': 'Quiz Your Knowledge',
    'home.features.quiz.desc': 'Test your understanding with daily quizzes at three difficulty levels',
    'home.daily.title': 'Daily Inspiration',
    'home.daily.verse': 'Verse of the Day',
    
    // About page
    'about.title': 'About Dr. Zeinab Alsharqawy',
    'about.mission': 'Our Mission',
    'about.mission.text': 'This website is created as Sadaqa Jariyah for Dr. Zeinab Alsharqawy, Professor of Tajweed.',
    
    // Books page
    'books.title': 'Tajweed Library',
    'books.search': 'Search books...',
    'books.bookmark': 'Bookmark',
    'books.bookmarked': 'Bookmarked',
    'books.continue': 'Continue Reading',
    'books.quiz.title': 'Daily Quran Quiz',
    'books.quiz.easy': 'Easy',
    'books.quiz.medium': 'Medium',
    'books.quiz.difficult': 'Difficult',
    'books.quiz.score': 'Your Score',
    'books.quiz.correct': 'Correct Answers',
    'books.quiz.wrong': 'Wrong Answers',
    
    // Quran page
    'quran.title': 'The Holy Quran',
    'quran.search': 'Search in Quran (Arabic)...',
    'quran.surah': 'Surah',
    'quran.ayah': 'Ayah',
    'quran.translation': 'Translation',
    'quran.bookmark': 'Bookmark Ayah',
    'quran.bookmarks': 'Your Bookmarks',
    
    // Contact page
    'contact.title': 'Contact Us',
    'contact.name': 'Your Name',
    'contact.email': 'Email Address',
    'contact.message': 'Your Message',
    'contact.send': 'Send Message',
    'contact.success': 'Message sent successfully!',
    
    // Common
    'common.loading': 'Loading...',
    'common.error': 'An error occurred',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.delete': 'Delete',
    'common.viewAll': 'View All',
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.about': 'من نحن',
    'nav.books': 'التجويد',
    'nav.quran': 'القرآن',
    'nav.contact': 'اتصل بنا',
    
    // Home page
    'home.hero.title': 'أحكام التجويد',
    'home.hero.subtitle': 'منصتك اليومية لقراءة القرآن، وتعلم التجويد، واختبار معرفتك',
    'home.hero.cta': 'ابدأ التعلم',
    'home.features.quran': 'قراءة القرآن اليومية',
    'home.features.quran.desc': 'اقرأ جزءك اليومي من القرآن مع قواعد التجويد الصحيحة والترجمات',
    'home.features.books': 'تعلم التجويد',
    'home.features.books.desc': 'أتقن قواعد التجويد مع دروس تفاعلية وتمارين عملية',
    'home.features.quiz': 'اختبر معرفتك',
    'home.features.quiz.desc': 'اختبر فهمك باختبارات يومية بثلاث مستويات صعوبة',
    'home.daily.title': 'إلهام اليوم',
    'home.daily.verse': 'آية اليوم',
    
    // About page
    'about.title': 'عن الدكتورة زينب الشرقاوي',
    'about.mission': 'رسالتنا',
    'about.mission.text': 'تم إنشاء هذا الموقع كصدقة جارية للدكتورة زينب الشرقاوي، أستاذة التجويد.',
    
    // Books page
    'books.title': 'مكتبة التجويد',
    'books.search': 'ابحث في الكتب...',
    'books.bookmark': 'حفظ',
    'books.bookmarked': 'تم الحفظ',
    'books.continue': 'متابعة القراءة',
    'books.quiz.title': 'اختبار القرآن اليومي',
    'books.quiz.easy': 'سهل',
    'books.quiz.medium': 'متوسط',
    'books.quiz.difficult': 'صعب',
    'books.quiz.score': 'نتيجتك',
    'books.quiz.correct': 'إجابات صحيحة',
    'books.quiz.wrong': 'إجابات خاطئة',
    
    // Quran page
    'quran.title': 'القرآن الكريم',
    'quran.search': 'ابحث في القرآن...',
    'quran.surah': 'سورة',
    'quran.ayah': 'آية',
    'quran.translation': 'الترجمة',
    'quran.bookmark': 'حفظ الآية',
    'quran.bookmarks': 'الآيات المحفوظة',
    
    // Contact page
    'contact.title': 'اتصل بنا',
    'contact.name': 'الاسم',
    'contact.email': 'البريد الإلكتروني',
    'contact.message': 'رسالتك',
    'contact.send': 'إرسال',
    'contact.success': 'تم إرسال الرسالة بنجاح!',
    
    // Common
    'common.loading': 'جاري التحميل...',
    'common.error': 'حدث خطأ',
    'common.save': 'حفظ',
    'common.cancel': 'إلغاء',
    'common.delete': 'حذف',
    'common.viewAll': 'عرض الكل',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  };

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const isRTL = language === 'ar';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}