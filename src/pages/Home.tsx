import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, GraduationCap, Trophy, ArrowRight, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { getDailyVerse } from '@/data/quranData';

export default function Home() {
  const { t, language, isRTL } = useLanguage();
  const dailyVerse = getDailyVerse();

  const features = [
    {
      icon: BookOpen,
      title: t('home.features.quran'),
      description: t('home.features.quran.desc'),
      link: '/quran',
      gradient: 'from-emerald-500 to-teal-600',
    },
    {
      icon: GraduationCap,
      title: t('home.features.books'),
      description: t('home.features.books.desc'),
      link: '/books',
      gradient: 'from-amber-500 to-orange-600',
    },
    {
      icon: Trophy,
      title: t('home.features.quiz'),
      description: t('home.features.quiz.desc'),
      link: '/books',
      gradient: 'from-purple-500 to-pink-600',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        {/* Background Pattern */}
        <div className="absolute inset-0 islamic-pattern opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />

        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-gold/10 blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-primary/10 blur-3xl animate-float delay-300" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            {/* Decorative top element */}
            <div className="flex items-center justify-center gap-4 mb-8 animate-fade-up">
              <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold" />
              <Sparkles className="w-6 h-6 text-gold" />
              <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold" />
            </div>

            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 animate-fade-up">
              <span className="text-gradient-gold">{t('home.hero.title')}</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-fade-up delay-100">
              {t('home.hero.subtitle')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up delay-200">
              <Link
                to="/quran"
                className="btn-islamic inline-flex items-center justify-center gap-2 text-lg"
              >
                {t('home.hero.cta')}
                <ArrowRight className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
              </Link>
              <Link
                to="/books"
                className="btn-gold inline-flex items-center justify-center gap-2 text-lg"
              >
                {t('home.features.books')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-heading">
              {language === 'ar' ? 'ميزاتنا' : 'Our Features'}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Link
                key={feature.title}
                to={feature.link}
                className={`card-islamic group animate-fade-up delay-${(index + 1) * 100}`}
              >
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <feature.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
                <div className="mt-4 flex items-center text-primary font-medium group-hover:gap-2 transition-all">
                  {language === 'ar' ? 'المزيد' : 'Learn More'}
                  <ArrowRight className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''} opacity-0 group-hover:opacity-100 transition-opacity`} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="card-islamic text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                {language === 'ar' ? 'مهمتنا ورؤيتنا' : 'Our Mission & Vision'}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                {language === 'ar'
                  ? 'تم إنشاء هذا الموقع كصدقة جارية للدكتورة زينب الشرقاوي، أستاذة التجويد في الكويت، مصر، تركيا، الولايات المتحدة الأمريكية، وكندا. مهمتنا هي تقديم المعرفة الإسلامية الأصيلة والتعليم القرآني الصحيح للمسلمين حول العالم.'
                  : 'This website is created as Sadaqa Jariyah (ongoing charity) for Dr. Zeinab Alsharqawy, Professor of Tajweed in Kuwait, Egypt, Turkey, USA, and Canada. Our mission is to provide authentic Islamic knowledge and proper Quranic education to Muslims worldwide.'}
              </p>
              <p className="text-muted-foreground">
                {language === 'ar'
                  ? 'نتطلع إلى عالم يستطيع فيه كل مسلم تلاوة القرآن بتجويد صحيح، وفهم معانيه، وتطبيق تعاليمه في الحياة اليومية.'
                  : 'We envision a world where every Muslim can recite the Quran with proper Tajweed, understanding its meanings, and implementing its teachings in daily life.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Verse Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="section-heading">{t('home.daily.title')}</h2>
              <p className="text-muted-foreground">{t('home.daily.verse')}</p>
            </div>

            <div className="relative">
              {/* Decorative frame */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-gold/20 via-transparent to-primary/20 blur-xl" />
              
              <div className="relative glass-card rounded-2xl p-8 md:p-12 text-center">
                {/* Arabic verse */}
                <p className="font-arabic text-2xl md:text-4xl text-foreground leading-loose mb-6 arabic-text">
                  {dailyVerse.ayah.text}
                </p>

                {/* Translation */}
                <p className="text-lg text-muted-foreground italic mb-6">
                  "{dailyVerse.ayah.translation}"
                </p>

                {/* Reference */}
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary">
                  <span className="font-medium">
                    {dailyVerse.surah.nameArabic} ({dailyVerse.surah.name})
                  </span>
                  <span className="text-muted-foreground">
                    {language === 'ar' ? 'آية' : 'Ayah'} {dailyVerse.ayah.number}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Philosophy Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-heading">
              {language === 'ar' ? 'فلسفتنا التعليمية' : 'Our Teaching Philosophy'}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {language === 'ar'
                ? 'في أحكام التجويد، نؤمن بأن تعلم التجويد يجب أن يكون في متناول الجميع، ممتعاً، ومجزياً روحياً.'
                : 'At Ahkam Al-Tajweed, we believe that learning Tajweed should be accessible, enjoyable, and spiritually rewarding.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="card-islamic text-center">
              <h3 className="font-display text-lg font-semibold text-foreground mb-3">
                {language === 'ar' ? 'الأصالة التقليدية' : 'Traditional Authenticity'}
              </h3>
              <p className="text-muted-foreground text-sm">
                {language === 'ar'
                  ? 'الحفاظ على سند النقل الأصيل وطرق التدريس التقليدية'
                  : 'Preserving the authentic chain of transmission and traditional teaching methods'}
              </p>
            </div>
            <div className="card-islamic text-center">
              <h3 className="font-display text-lg font-semibold text-foreground mb-3">
                {language === 'ar' ? 'المنهجية الحديثة' : 'Modern Methodology'}
              </h3>
              <p className="text-muted-foreground text-sm">
                {language === 'ar'
                  ? 'استخدام أدوات التدريس المعاصرة ومنصات التعلم التفاعلية'
                  : 'Utilizing contemporary teaching tools and interactive learning platforms'}
              </p>
            </div>
            <div className="card-islamic text-center">
              <h3 className="font-display text-lg font-semibold text-foreground mb-3">
                {language === 'ar' ? 'التعلم الشخصي' : 'Personalized Learning'}
              </h3>
              <p className="text-muted-foreground text-sm">
                {language === 'ar'
                  ? 'تخصيص التعليم ليناسب أساليب التعلم الفردية'
                  : 'Tailoring instruction to individual learning styles and pace'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
            {language === 'ar' ? 'ابدأ رحلتك الآن' : 'Start Your Journey Today'}
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            {language === 'ar'
              ? 'انضم إلى آلاف المسلمين الذين يتعلمون ويتطورون يومياً'
              : 'Join thousands of Muslims who are learning and growing every day'}
          </p>
          <Link to="/quran" className="btn-gold inline-flex items-center gap-2">
            {language === 'ar' ? 'اقرأ القرآن' : 'Read the Quran'}
            <ArrowRight className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
          </Link>
        </div>
      </section>
    </div>
  );
}