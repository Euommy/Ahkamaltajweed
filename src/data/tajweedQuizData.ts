// Tajweed Quiz Questions Database
// To add a new question, add it to the appropriate difficulty array below

export interface TajweedQuizQuestion {
  id: string;
  questionEn: string;
  questionAr: string;
  options: { en: string; ar: string }[];
  correctAnswer: number; // 0-3 index
  difficulty: 'easy' | 'medium' | 'difficult';
  category: string; // e.g., 'makharij', 'sifat', 'noon-rules', 'madd'
}

export const tajweedQuestions: TajweedQuizQuestion[] = [
  // EASY QUESTIONS
  {
    id: 'tj-e1',
    questionEn: 'What does "Tajweed" mean?',
    questionAr: 'ما معنى "التجويد"؟',
    options: [
      { en: 'Beautification and improvement', ar: 'التحسين والإتقان' },
      { en: 'Speed reading', ar: 'القراءة السريعة' },
      { en: 'Memorization', ar: 'الحفظ' },
      { en: 'Translation', ar: 'الترجمة' },
    ],
    correctAnswer: 0,
    difficulty: 'easy',
    category: 'basics',
  },
  {
    id: 'tj-e2',
    questionEn: 'What is the ruling of learning Tajweed?',
    questionAr: 'ما حكم تعلم التجويد؟',
    options: [
      { en: 'Sunnah', ar: 'سنة' },
      { en: 'Fard Kifayah (collective obligation)', ar: 'فرض كفاية' },
      { en: 'Fard Ayn (individual obligation)', ar: 'فرض عين' },
      { en: 'Mustahab (recommended)', ar: 'مستحب' },
    ],
    correctAnswer: 2,
    difficulty: 'easy',
    category: 'basics',
  },
  {
    id: 'tj-e3',
    questionEn: 'How many main articulation points (Makharij) are there?',
    questionAr: 'كم عدد مخارج الحروف الرئيسية؟',
    options: [
      { en: '5', ar: '٥' },
      { en: '10', ar: '١٠' },
      { en: '17', ar: '١٧' },
      { en: '28', ar: '٢٨' },
    ],
    correctAnswer: 0,
    difficulty: 'easy',
    category: 'makharij',
  },
  {
    id: 'tj-e4',
    questionEn: 'What is Ghunnah?',
    questionAr: 'ما هي الغنة؟',
    options: [
      { en: 'Nasalization sound', ar: 'صوت أنفي' },
      { en: 'Stopping on a word', ar: 'الوقف على الكلمة' },
      { en: 'Stretching a vowel', ar: 'مد الحرف' },
      { en: 'Joining two letters', ar: 'وصل حرفين' },
    ],
    correctAnswer: 0,
    difficulty: 'easy',
    category: 'ghunnah',
  },
  {
    id: 'tj-e5',
    questionEn: 'What is Qalqalah?',
    questionAr: 'ما هي القلقلة؟',
    options: [
      { en: 'A bouncing/echoing sound', ar: 'صوت ارتداد' },
      { en: 'Nasal sound', ar: 'صوت أنفي' },
      { en: 'Prolongation', ar: 'المد' },
      { en: 'Stopping', ar: 'الوقف' },
    ],
    correctAnswer: 0,
    difficulty: 'easy',
    category: 'qalqalah',
  },

  // MEDIUM QUESTIONS
  {
    id: 'tj-m1',
    questionEn: 'How many letters have the Qalqalah characteristic?',
    questionAr: 'كم عدد حروف القلقلة؟',
    options: [
      { en: '3', ar: '٣' },
      { en: '5', ar: '٥' },
      { en: '7', ar: '٧' },
      { en: '10', ar: '١٠' },
    ],
    correctAnswer: 1,
    difficulty: 'medium',
    category: 'qalqalah',
  },
  {
    id: 'tj-m2',
    questionEn: 'What are the letters of Qalqalah?',
    questionAr: 'ما هي حروف القلقلة؟',
    options: [
      { en: 'ق ط ب ج د', ar: 'ق ط ب ج د' },
      { en: 'ء ه ع ح غ خ', ar: 'ء ه ع ح غ خ' },
      { en: 'ن م و ي', ar: 'ن م و ي' },
      { en: 'ص ض ط ظ', ar: 'ص ض ط ظ' },
    ],
    correctAnswer: 0,
    difficulty: 'medium',
    category: 'qalqalah',
  },
  {
    id: 'tj-m3',
    questionEn: 'What is Idgham?',
    questionAr: 'ما هو الإدغام؟',
    options: [
      { en: 'Merging one letter into another', ar: 'إدخال حرف في حرف آخر' },
      { en: 'Hiding a letter', ar: 'إخفاء حرف' },
      { en: 'Changing a letter', ar: 'تغيير حرف' },
      { en: 'Pronouncing clearly', ar: 'النطق بوضوح' },
    ],
    correctAnswer: 0,
    difficulty: 'medium',
    category: 'noon-rules',
  },
  {
    id: 'tj-m4',
    questionEn: 'What letters cause Idgham with Ghunnah for Noon Sakinah?',
    questionAr: 'ما هي حروف الإدغام بغنة للنون الساكنة؟',
    options: [
      { en: 'ي ن م و', ar: 'ي ن م و' },
      { en: 'ر ل', ar: 'ر ل' },
      { en: 'ب', ar: 'ب' },
      { en: 'ت ث ج', ar: 'ت ث ج' },
    ],
    correctAnswer: 0,
    difficulty: 'medium',
    category: 'noon-rules',
  },
  {
    id: 'tj-m5',
    questionEn: 'What is Iqlab?',
    questionAr: 'ما هو الإقلاب؟',
    options: [
      { en: 'Converting Noon Sakinah to Meem when followed by Ba', ar: 'قلب النون الساكنة ميماً عند الباء' },
      { en: 'Merging two letters', ar: 'دمج حرفين' },
      { en: 'Hiding a letter', ar: 'إخفاء حرف' },
      { en: 'Clear pronunciation', ar: 'الإظهار' },
    ],
    correctAnswer: 0,
    difficulty: 'medium',
    category: 'noon-rules',
  },
  {
    id: 'tj-m6',
    questionEn: 'What is Madd (prolongation)?',
    questionAr: 'ما هو المد؟',
    options: [
      { en: 'Stretching the sound of a vowel letter', ar: 'إطالة صوت حرف المد' },
      { en: 'Stopping on a letter', ar: 'الوقف على حرف' },
      { en: 'Emphasizing a letter', ar: 'تفخيم حرف' },
      { en: 'Nasalization', ar: 'الغنة' },
    ],
    correctAnswer: 0,
    difficulty: 'medium',
    category: 'madd',
  },

  // DIFFICULT QUESTIONS
  {
    id: 'tj-d1',
    questionEn: 'What are the three Madd letters (Huruf al-Madd)?',
    questionAr: 'ما هي حروف المد الثلاثة؟',
    options: [
      { en: 'Alif, Waw, Ya (with sukoon and preceded by corresponding vowel)', ar: 'الألف والواو والياء الساكنات' },
      { en: 'Ba, Ta, Tha', ar: 'ب ت ث' },
      { en: 'Any voweled letter', ar: 'أي حرف متحرك' },
      { en: 'Noon, Meem, Waw', ar: 'ن م و' },
    ],
    correctAnswer: 0,
    difficulty: 'difficult',
    category: 'madd',
  },
  {
    id: 'tj-d2',
    questionEn: 'What is the length of Madd Tabee\'i (Natural Madd)?',
    questionAr: 'ما مقدار المد الطبيعي؟',
    options: [
      { en: '2 counts (Harakaat)', ar: 'حركتان' },
      { en: '4 counts', ar: 'أربع حركات' },
      { en: '6 counts', ar: 'ست حركات' },
      { en: '1 count', ar: 'حركة واحدة' },
    ],
    correctAnswer: 0,
    difficulty: 'difficult',
    category: 'madd',
  },
  {
    id: 'tj-d3',
    questionEn: 'What is the ruling when Noon Sakinah is followed by one of the Halqi letters (ء ه ع ح غ خ)?',
    questionAr: 'ما حكم النون الساكنة إذا جاء بعدها أحد حروف الحلق؟',
    options: [
      { en: 'Izhar (Clear pronunciation)', ar: 'الإظهار' },
      { en: 'Idgham (Merging)', ar: 'الإدغام' },
      { en: 'Ikhfa (Hiding)', ar: 'الإخفاء' },
      { en: 'Iqlab (Converting)', ar: 'الإقلاب' },
    ],
    correctAnswer: 0,
    difficulty: 'difficult',
    category: 'noon-rules',
  },
  {
    id: 'tj-d4',
    questionEn: 'What is Madd Munfasil (Separated Prolongation)?',
    questionAr: 'ما هو المد المنفصل؟',
    options: [
      { en: 'When Madd letter is at end of one word and Hamza at start of next', ar: 'حرف المد في آخر كلمة والهمزة في أول الكلمة التالية' },
      { en: 'When Madd and Hamza are in the same word', ar: 'حرف المد والهمزة في نفس الكلمة' },
      { en: 'When stopping on a word', ar: 'عند الوقف على كلمة' },
      { en: 'Natural prolongation', ar: 'المد الطبيعي' },
    ],
    correctAnswer: 0,
    difficulty: 'difficult',
    category: 'madd',
  },
  {
    id: 'tj-d5',
    questionEn: 'What is the difference between Tafkheem and Tarqeeq?',
    questionAr: 'ما الفرق بين التفخيم والترقيق؟',
    options: [
      { en: 'Tafkheem is heavy/full sound, Tarqeeq is light/thin sound', ar: 'التفخيم صوت ثقيل، والترقيق صوت خفيف' },
      { en: 'Both mean the same thing', ar: 'كلاهما بنفس المعنى' },
      { en: 'Tafkheem is soft, Tarqeeq is hard', ar: 'التفخيم لين، والترقيق شديد' },
      { en: 'They relate to pausing', ar: 'متعلقان بالوقف' },
    ],
    correctAnswer: 0,
    difficulty: 'difficult',
    category: 'sifat',
  },
];

// Get Tajweed quiz questions by difficulty
export const getTajweedQuiz = (difficulty: 'easy' | 'medium' | 'difficult'): TajweedQuizQuestion[] => {
  const today = new Date();
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  
  const filtered = tajweedQuestions.filter(q => q.difficulty === difficulty);
  
  // Shuffle based on date
  const shuffled = [...filtered].sort(() => ((seed * 17) % 23) - 11);
  
  return shuffled.slice(0, 5);
};

/*
================================================================================
HOW TO ADD NEW TAJWEED QUIZ QUESTIONS:
================================================================================

To add a new question, add an object to the tajweedQuestions array above with this format:

{
  id: 'tj-XX',                    // Unique ID (e.g., 'tj-e6' for easy question 6)
  questionEn: 'Your question in English?',
  questionAr: 'سؤالك بالعربية؟',
  options: [
    { en: 'Option 1 in English', ar: 'الخيار ١ بالعربية' },
    { en: 'Option 2 in English', ar: 'الخيار ٢ بالعربية' },
    { en: 'Option 3 in English', ar: 'الخيار ٣ بالعربية' },
    { en: 'Option 4 in English', ar: 'الخيار ٤ بالعربية' },
  ],
  correctAnswer: 0,               // Index of correct answer (0-3)
  difficulty: 'easy',             // 'easy', 'medium', or 'difficult'
  category: 'makharij',           // Category for organization
}

Categories you can use:
- 'basics'       - Basic Tajweed concepts
- 'makharij'     - Articulation points
- 'sifat'        - Letter characteristics
- 'noon-rules'   - Noon Sakinah and Tanween rules
- 'meem-rules'   - Meem Sakinah rules
- 'madd'         - Prolongation rules
- 'qalqalah'     - Qalqalah rules
- 'ghunnah'      - Nasalization
- 'waqf'         - Stopping rules

================================================================================
*/
