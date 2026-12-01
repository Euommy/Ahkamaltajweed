export interface Book {
  id: string;
  title: string;
  titleArabic: string;
  author: string;
  authorArabic: string;
  description: string;
  descriptionArabic: string;
  category: string;
  categoryArabic: string;
  pages: number;
  coverColor: string;
}

export const books: Book[] = [
  {
    id: 'tajweed-rules',
    title: 'Rules of Tajweed',
    titleArabic: 'أحكام التجويد',
    author: 'Dr. Zeinab Alsharqawy',
    authorArabic: 'د. زينب الشرقاوي',
    description: 'A comprehensive guide to the rules of Tajweed, covering all the fundamental rules for proper Quran recitation.',
    descriptionArabic: 'دليل شامل لأحكام التجويد، يغطي جميع القواعد الأساسية للتلاوة الصحيحة للقرآن.',
    category: 'Tajweed',
    categoryArabic: 'تجويد',
    pages: 200,
    coverColor: 'from-emerald-600 to-emerald-800',
  },
  {
    id: 'makharij-huruf',
    title: 'Makharij Al-Huruf',
    titleArabic: 'مخارج الحروف',
    author: 'Dr. Zeinab Alsharqawy',
    authorArabic: 'د. زينب الشرقاوي',
    description: 'Learn the articulation points of Arabic letters for proper pronunciation in Quran recitation.',
    descriptionArabic: 'تعلم مخارج الحروف العربية للنطق الصحيح في تلاوة القرآن.',
    category: 'Tajweed',
    categoryArabic: 'تجويد',
    pages: 150,
    coverColor: 'from-blue-600 to-blue-800',
  },
  {
    id: 'sifat-huruf',
    title: 'Sifat Al-Huruf',
    titleArabic: 'صفات الحروف',
    author: 'Dr. Zeinab Alsharqawy',
    authorArabic: 'د. زينب الشرقاوي',
    description: 'Understanding the characteristics and qualities of Arabic letters in Quranic recitation.',
    descriptionArabic: 'فهم خصائص وصفات الحروف العربية في التلاوة القرآنية.',
    category: 'Tajweed',
    categoryArabic: 'تجويد',
    pages: 180,
    coverColor: 'from-purple-600 to-purple-800',
  },
  {
    id: 'ahkam-noon-meem',
    title: 'Ahkam Noon & Meem',
    titleArabic: 'أحكام النون والميم',
    author: 'Dr. Zeinab Alsharqawy',
    authorArabic: 'د. زينب الشرقاوي',
    description: 'Detailed rules of Noon Sakinah, Tanween, and Meem Sakinah with practical examples.',
    descriptionArabic: 'قواعد تفصيلية للنون الساكنة والتنوين والميم الساكنة مع أمثلة عملية.',
    category: 'Tajweed',
    categoryArabic: 'تجويد',
    pages: 120,
    coverColor: 'from-amber-600 to-amber-800',
  },
  {
    id: 'madd-rules',
    title: 'Rules of Madd',
    titleArabic: 'أحكام المد',
    author: 'Dr. Zeinab Alsharqawy',
    authorArabic: 'د. زينب الشرقاوي',
    description: 'Complete guide to the rules of elongation (Madd) in Quranic recitation.',
    descriptionArabic: 'دليل كامل لأحكام المد في التلاوة القرآنية.',
    category: 'Tajweed',
    categoryArabic: 'تجويد',
    pages: 100,
    coverColor: 'from-teal-600 to-teal-800',
  },
  {
    id: 'waqf-ibtida',
    title: 'Waqf & Ibtida',
    titleArabic: 'الوقف والابتداء',
    author: 'Dr. Zeinab Alsharqawy',
    authorArabic: 'د. زينب الشرقاوي',
    description: 'Understanding where to stop and start in Quran recitation for proper meaning.',
    descriptionArabic: 'فهم مواضع الوقف والابتداء في تلاوة القرآن للمعنى الصحيح.',
    category: 'Tajweed',
    categoryArabic: 'تجويد',
    pages: 140,
    coverColor: 'from-rose-600 to-rose-800',
  },
];