import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { BookOpen, Globe, Users, Target, GraduationCap, Award } from 'lucide-react';

export default function About() {
  const { t, language } = useLanguage();

  const qualifications = [
    {
      icon: GraduationCap,
      title: language === 'ar' ? 'الخلفية التعليمية' : 'Educational Background',
      description: language === 'ar'
        ? 'دكتوراه في علوم القرآن والتجويد من جامعة الأزهر، مصر'
        : 'PhD in Quranic Sciences and Tajweed from Al-Azhar University, Egypt',
    },
    {
      icon: Award,
      title: language === 'ar' ? 'الشهادات' : 'Certifications',
      description: language === 'ar'
        ? 'إجازة في رواية حفص وشعبة، شهادات متعددة في القراءات'
        : 'Ijazah in Hafs and Shubah narrations, Multiple Qiraat certifications',
    },
  ];

  const achievements = [
    language === 'ar' ? 'تأسيس 5 معاهد للتجويد' : 'Established 5 Tajweed Institutes',
    language === 'ar' ? 'إرشاد أكثر من 100 معلم قرآن' : 'Mentored 100+ Quran Teachers',
    language === 'ar' ? 'خبرة تدريس دولية' : 'International Teaching Experience',
    language === 'ar' ? 'أوراق بحثية منشورة' : 'Published Research Papers',
  ];

  const teachingPhilosophy = [
    {
      title: language === 'ar' ? 'الأصالة التقليدية' : 'Traditional Authenticity',
      description: language === 'ar'
        ? 'الحفاظ على سند النقل الأصيل وطرق التدريس التقليدية التي تناقلتها أجيال من علماء القرآن'
        : 'Preserving the authentic chain of transmission and traditional teaching methods passed down through generations of Quran scholars',
    },
    {
      title: language === 'ar' ? 'المنهجية الحديثة' : 'Modern Methodology',
      description: language === 'ar'
        ? 'استخدام أدوات التدريس المعاصرة، ومنصات التعلم التفاعلية، والمناهج المنظمة لنقل المعرفة بشكل فعال'
        : 'Utilizing contemporary teaching tools, interactive learning platforms, and structured curriculum for effective knowledge transfer',
    },
    {
      title: language === 'ar' ? 'التعلم الشخصي' : 'Personalized Learning',
      description: language === 'ar'
        ? 'تخصيص التعليم ليناسب أساليب التعلم الفردية، والسرعة، والأهداف مع الحفاظ على معايير عالية للتعليم القرآني'
        : 'Tailoring instruction to individual learning styles, pace, and goals while maintaining high standards of Quranic education',
    },
  ];

  return (
    <div className="min-h-screen py-12">
      {/* Hero Section */}
      <section className="relative py-16">
        <div className="absolute inset-0 islamic-pattern opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <h1 className="section-heading text-4xl md:text-5xl text-center mb-8 animate-fade-up">
              {t('about.title')}
            </h1>
            
            {/* Teacher Profile Card */}
            <div className="card-islamic animate-fade-up delay-100">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                {/* Profile Icon */}
                <div className="w-32 h-32 rounded-full gradient-emerald flex items-center justify-center shrink-0 shadow-lg">
                  <BookOpen className="w-16 h-16 text-primary-foreground" />
                </div>
                
                {/* Profile Info */}
                <div className="flex-1 text-center md:text-left">
                  <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                    {language === 'ar' ? 'الدكتورة زينب الشرقاوي' : 'Dr. Zeinab Alsharqawy'}
                  </h2>
                  <p className="text-lg text-muted-foreground italic mb-4">
                    {language === 'ar' ? 'أستاذة في التجويد والدراسات الإسلامية' : 'Professor of Tajweed & Islamic Studies'}
                  </p>
                  <div className="inline-block px-4 py-2 rounded-full gradient-gold text-primary font-bold">
                    {language === 'ar' ? 'خبرة تدريس تزيد عن 50 عاماً' : '50+ Years Teaching Experience'}
                  </div>
                </div>
              </div>
              
              <p className="text-muted-foreground leading-relaxed mt-8">
                {language === 'ar'
                  ? 'الدكتورة زينب الشرقاوي هي عالمة مرموقة في مجال التجويد والعلوم القرآنية. مع خبرة تدريس تزيد عن 50 عاماً، قامت بتعليم الآلاف من الطلاب عبر عدة دول. تحمل إجازة في قراءات متعددة وتكرس جهودها للحفاظ على التلاوة الأصيلة للقرآن من خلال الجمع بين طرق التدريس التقليدية والمناهج التعليمية الحديثة.'
                  : 'Dr. Zeinab Alsharqawy is a renowned scholar in the field of Tajweed and Quranic sciences. With over 50 years of teaching experience, she has educated thousands of students across multiple countries. She holds Ijazah in multiple Qiraat and is dedicated to preserving the authentic recitation of the Quran through traditional teaching methods combined with modern educational approaches.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Qualifications Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {qualifications.map((qual, index) => (
                <div
                  key={qual.title}
                  className={`card-islamic border-l-4 border-primary animate-fade-up delay-${(index + 1) * 100}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl gradient-emerald flex items-center justify-center shrink-0">
                      <qual.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                        {qual.title}
                      </h3>
                      <p className="text-muted-foreground">{qual.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Achievements */}
            <div className="mt-8 text-center">
              <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                {language === 'ar' ? 'أبرز الإنجازات' : 'Key Achievements'}
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                {achievements.map((achievement, index) => (
                  <span
                    key={index}
                    className="px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 text-sm font-medium"
                  >
                    {achievement}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Teaching Philosophy Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="card-islamic text-center mb-8">
              <h2 className="font-display text-2xl font-bold text-foreground mb-4">
                {language === 'ar' ? 'فلسفتنا التعليمية' : 'Our Teaching Philosophy'}
              </h2>
              <p className="text-muted-foreground">
                {language === 'ar'
                  ? 'في أحكام التجويد، نؤمن بأن تعلم التجويد يجب أن يكون في متناول الجميع، ممتعاً، ومجزياً روحياً.'
                  : 'At Ahkam Al-Tajweed, we believe that learning Tajweed should be accessible, enjoyable, and spiritually rewarding.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {teachingPhilosophy.map((item, index) => (
                <div
                  key={item.title}
                  className={`card-islamic text-center animate-fade-up delay-${(index + 1) * 100}`}
                >
                  <h3 className="font-display text-lg font-semibold text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">
            {language === 'ar' ? 'مهمتنا ورؤيتنا' : 'Our Mission & Vision'}
          </h2>
          <p className="text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
            {language === 'ar'
              ? 'تم إنشاء هذا الموقع كصدقة جارية للدكتورة زينب الشرقاوي. نتطلع إلى عالم يستطيع فيه كل مسلم تلاوة القرآن بتجويد صحيح، وفهم معانيه، وتطبيق تعاليمه في الحياة اليومية.'
              : 'This website is created as Sadaqa Jariyah (ongoing charity) for Dr. Zeinab Alsharqawy. We envision a world where every Muslim can recite the Quran with proper Tajweed, understanding its meanings, and implementing its teachings in daily life.'}
          </p>
        </div>
      </section>
    </div>
  );
}