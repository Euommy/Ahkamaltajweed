import { surahs } from './quranData';

export interface QuizQuestion {
  id: string;
  questionEn: string;
  questionAr: string;
  options: { en: string; ar: string }[];
  correctAnswer: number;
  difficulty: 'easy' | 'medium' | 'difficult';
  surahNumber?: number;
  ayahNumber?: number;
}

// Generate questions based on the date to ensure daily refresh
const generateDailyQuestions = (): QuizQuestion[] => {
  const today = new Date();
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  
  const allQuestions: QuizQuestion[] = [
    // Easy Questions
    {
      id: 'e1',
      questionEn: 'What is the first surah of the Quran?',
      questionAr: 'ما هي أول سورة في القرآن الكريم؟',
      options: [
        { en: 'Al-Fatihah', ar: 'الفاتحة' },
        { en: 'Al-Baqarah', ar: 'البقرة' },
        { en: 'Al-Ikhlas', ar: 'الإخلاص' },
        { en: 'An-Nas', ar: 'الناس' },
      ],
      correctAnswer: 0,
      difficulty: 'easy',
      surahNumber: 1,
    },
    {
      id: 'e2',
      questionEn: 'How many ayahs are in Surah Al-Fatihah?',
      questionAr: 'كم عدد آيات سورة الفاتحة؟',
      options: [
        { en: '5', ar: '٥' },
        { en: '6', ar: '٦' },
        { en: '7', ar: '٧' },
        { en: '8', ar: '٨' },
      ],
      correctAnswer: 2,
      difficulty: 'easy',
      surahNumber: 1,
    },
    {
      id: 'e3',
      questionEn: 'What does "Bismillah" mean?',
      questionAr: 'ماذا تعني "بسم الله"؟',
      options: [
        { en: 'Praise be to Allah', ar: 'الحمد لله' },
        { en: 'In the name of Allah', ar: 'بسم الله' },
        { en: 'Glory to Allah', ar: 'سبحان الله' },
        { en: 'Allah is Great', ar: 'الله أكبر' },
      ],
      correctAnswer: 1,
      difficulty: 'easy',
    },
    {
      id: 'e4',
      questionEn: 'Which surah is known as "The Heart of the Quran"?',
      questionAr: 'ما هي السورة المعروفة بـ "قلب القرآن"؟',
      options: [
        { en: 'Al-Fatihah', ar: 'الفاتحة' },
        { en: 'Ya-Sin', ar: 'يس' },
        { en: 'Al-Baqarah', ar: 'البقرة' },
        { en: 'Ar-Rahman', ar: 'الرحمن' },
      ],
      correctAnswer: 1,
      difficulty: 'easy',
      surahNumber: 36,
    },
    {
      id: 'e5',
      questionEn: 'What is the last surah of the Quran?',
      questionAr: 'ما هي آخر سورة في القرآن الكريم؟',
      options: [
        { en: 'Al-Falaq', ar: 'الفلق' },
        { en: 'Al-Ikhlas', ar: 'الإخلاص' },
        { en: 'An-Nas', ar: 'الناس' },
        { en: 'Al-Kawthar', ar: 'الكوثر' },
      ],
      correctAnswer: 2,
      difficulty: 'easy',
      surahNumber: 114,
    },

    // Medium Questions
    {
      id: 'm1',
      questionEn: 'Which surah contains Ayat al-Kursi (The Throne Verse)?',
      questionAr: 'في أي سورة توجد آية الكرسي؟',
      options: [
        { en: 'Al-Fatihah', ar: 'الفاتحة' },
        { en: 'Al-Baqarah', ar: 'البقرة' },
        { en: 'Aal-Imran', ar: 'آل عمران' },
        { en: 'An-Nisa', ar: 'النساء' },
      ],
      correctAnswer: 1,
      difficulty: 'medium',
      surahNumber: 2,
      ayahNumber: 255,
    },
    {
      id: 'm2',
      questionEn: 'How many surahs are in the Quran?',
      questionAr: 'كم عدد سور القرآن الكريم؟',
      options: [
        { en: '100', ar: '١٠٠' },
        { en: '114', ar: '١١٤' },
        { en: '120', ar: '١٢٠' },
        { en: '110', ar: '١١٠' },
      ],
      correctAnswer: 1,
      difficulty: 'medium',
    },
    {
      id: 'm3',
      questionEn: 'Which is the longest surah in the Quran?',
      questionAr: 'ما هي أطول سورة في القرآن الكريم؟',
      options: [
        { en: 'Al-Fatihah', ar: 'الفاتحة' },
        { en: 'An-Nisa', ar: 'النساء' },
        { en: 'Al-Baqarah', ar: 'البقرة' },
        { en: 'Al-Maidah', ar: 'المائدة' },
      ],
      correctAnswer: 2,
      difficulty: 'medium',
      surahNumber: 2,
    },
    {
      id: 'm4',
      questionEn: 'What is the meaning of "Ar-Rahman"?',
      questionAr: 'ما معنى "الرحمن"؟',
      options: [
        { en: 'The All-Knowing', ar: 'العليم' },
        { en: 'The Most Merciful', ar: 'الرحمن' },
        { en: 'The All-Powerful', ar: 'القدير' },
        { en: 'The All-Seeing', ar: 'البصير' },
      ],
      correctAnswer: 1,
      difficulty: 'medium',
    },
    {
      id: 'm5',
      questionEn: 'In which city was the Quran first revealed?',
      questionAr: 'في أي مدينة نزل القرآن أول مرة؟',
      options: [
        { en: 'Medina', ar: 'المدينة' },
        { en: 'Jerusalem', ar: 'القدس' },
        { en: 'Mecca', ar: 'مكة' },
        { en: 'Taif', ar: 'الطائف' },
      ],
      correctAnswer: 2,
      difficulty: 'medium',
    },

    // Difficult Questions
    {
      id: 'd1',
      questionEn: 'What is the exact number of ayahs in the Quran?',
      questionAr: 'ما هو العدد الدقيق لآيات القرآن الكريم؟',
      options: [
        { en: '6,236', ar: '٦٬٢٣٦' },
        { en: '6,348', ar: '٦٬٣٤٨' },
        { en: '6,000', ar: '٦٬٠٠٠' },
        { en: '6,500', ar: '٦٬٥٠٠' },
      ],
      correctAnswer: 0,
      difficulty: 'difficult',
    },
    {
      id: 'd2',
      questionEn: 'Which prophet is mentioned most frequently in the Quran?',
      questionAr: 'من هو النبي الأكثر ذكراً في القرآن الكريم؟',
      options: [
        { en: 'Prophet Muhammad ﷺ', ar: 'النبي محمد ﷺ' },
        { en: 'Prophet Ibrahim (AS)', ar: 'النبي إبراهيم عليه السلام' },
        { en: 'Prophet Musa (AS)', ar: 'النبي موسى عليه السلام' },
        { en: 'Prophet Isa (AS)', ar: 'النبي عيسى عليه السلام' },
      ],
      correctAnswer: 2,
      difficulty: 'difficult',
    },
    {
      id: 'd3',
      questionEn: 'How many years did it take to reveal the complete Quran?',
      questionAr: 'كم سنة استغرق نزول القرآن الكريم كاملاً؟',
      options: [
        { en: '20 years', ar: '٢٠ سنة' },
        { en: '23 years', ar: '٢٣ سنة' },
        { en: '25 years', ar: '٢٥ سنة' },
        { en: '30 years', ar: '٣٠ سنة' },
      ],
      correctAnswer: 1,
      difficulty: 'difficult',
    },
    {
      id: 'd4',
      questionEn: 'Which surah does not begin with "Bismillah"?',
      questionAr: 'أي سورة لا تبدأ بـ "بسم الله الرحمن الرحيم"؟',
      options: [
        { en: 'Al-Anfal', ar: 'الأنفال' },
        { en: 'At-Tawbah', ar: 'التوبة' },
        { en: 'Al-Fatihah', ar: 'الفاتحة' },
        { en: 'Al-Hajj', ar: 'الحج' },
      ],
      correctAnswer: 1,
      difficulty: 'difficult',
    },
    {
      id: 'd5',
      questionEn: 'In which surah is the phrase "فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ" repeated 31 times?',
      questionAr: 'في أي سورة تتكرر عبارة "فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ" ٣١ مرة؟',
      options: [
        { en: 'Ar-Rahman', ar: 'الرحمن' },
        { en: 'Al-Waqiah', ar: 'الواقعة' },
        { en: 'Al-Mulk', ar: 'الملك' },
        { en: 'Al-Qamar', ar: 'القمر' },
      ],
      correctAnswer: 0,
      difficulty: 'difficult',
      surahNumber: 55,
    },
  ];

  // Shuffle questions based on seed
  const shuffledEasy = allQuestions
    .filter(q => q.difficulty === 'easy')
    .sort(() => ((seed * 7) % 11) - 5);
  
  const shuffledMedium = allQuestions
    .filter(q => q.difficulty === 'medium')
    .sort(() => ((seed * 13) % 17) - 8);
  
  const shuffledDifficult = allQuestions
    .filter(q => q.difficulty === 'difficult')
    .sort(() => ((seed * 19) % 23) - 11);

  return [...shuffledEasy, ...shuffledMedium, ...shuffledDifficult];
};

export const getDailyQuiz = (difficulty: 'easy' | 'medium' | 'difficult'): QuizQuestion[] => {
  const allQuestions = generateDailyQuestions();
  return allQuestions.filter(q => q.difficulty === difficulty).slice(0, 5);
};

export const allQuizQuestions = generateDailyQuestions();
