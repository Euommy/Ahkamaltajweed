import React, { useState } from 'react';
import { Send, User, MessageSquare, Clock, MapPin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function Contact() {
  const { t, language, isRTL } = useLanguage();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    toast({
      title: language === 'ar' ? 'تم الإرسال' : 'Message Sent',
      description: t('contact.success'),
    });

    setFormData({ name: '', message: '' });
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: language === 'ar' ? 'الموقع' : 'Location',
      value: language === 'ar' ? 'متاح عالمياً' : 'Available Worldwide',
    },
    {
      icon: Clock,
      title: language === 'ar' ? 'ساعات العمل' : 'Hours',
      value: language === 'ar' ? 'متاح ٢٤/٧' : 'Available 24/7',
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="section-heading animate-fade-up">{t('contact.title')}</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto animate-fade-up delay-100">
            {language === 'ar'
              ? 'نسعد بتواصلكم معنا. أرسل لنا رسالة وسنرد عليك في أقرب وقت.'
              : "We'd love to hear from you. Send us a message and we'll respond as soon as possible."}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Form */}
          <div className="card-islamic animate-fade-up delay-200">
            <h2 className="font-display text-xl font-semibold text-foreground mb-6">
              {language === 'ar' ? 'أرسل لنا رسالة' : 'Send us a Message'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  {t('contact.name')}
                </label>
                <div className="relative">
                  <User className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground ${isRTL ? 'right-4' : 'left-4'}`} />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={cn(
                      "w-full py-3 px-12 rounded-xl bg-background border border-border focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all",
                      isRTL ? "text-right" : "text-left"
                    )}
                    placeholder={language === 'ar' ? 'أدخل اسمك' : 'Enter your name'}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  {t('contact.message')}
                </label>
                <div className="relative">
                  <MessageSquare className={`absolute top-4 w-5 h-5 text-muted-foreground ${isRTL ? 'right-4' : 'left-4'}`} />
                  <textarea
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={cn(
                      "w-full py-3 px-12 rounded-xl bg-background border border-border focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all resize-none",
                      isRTL ? "text-right" : "text-left"
                    )}
                    placeholder={language === 'ar' ? 'اكتب رسالتك هنا...' : 'Write your message here...'}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={cn(
                  "w-full btn-islamic flex items-center justify-center gap-2",
                  isSubmitting && "opacity-70 cursor-not-allowed"
                )}
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
                    {t('contact.send')}
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <div className="card-islamic animate-fade-up delay-300">
              <h2 className="font-display text-xl font-semibold text-foreground mb-6">
                {language === 'ar' ? 'معلومات التواصل' : 'Contact Information'}
              </h2>

              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <div key={info.title} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl gradient-emerald flex items-center justify-center shrink-0">
                      <info.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{info.title}</p>
                      <p className="font-medium text-foreground">{info.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Islamic Quote */}
            <div className="card-islamic text-center animate-fade-up delay-400">
              <p className="font-arabic text-xl text-foreground mb-4 leading-relaxed">
                "وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ"
              </p>
              <p className="text-muted-foreground italic">
                "And cooperate in righteousness and piety"
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                — {language === 'ar' ? 'سورة المائدة ٥:٢' : "Surah Al-Ma'idah 5:2"}
              </p>
            </div>

            {/* About the Project */}
            <div className="card-islamic animate-fade-up delay-500">
              <h2 className="font-display text-xl font-semibold text-foreground mb-4">
                {language === 'ar' ? 'عن المشروع' : 'About This Project'}
              </h2>
              <p className="text-muted-foreground">
                {language === 'ar'
                  ? 'هذا الموقع صدقة جارية للدكتورة زينب الشرقاوي، أستاذة التجويد في الكويت، مصر، تركيا، الولايات المتحدة، وكندا.'
                  : 'This website is a Sadaqa Jariyah (ongoing charity) for Dr. Zeinab Alsharqawy, Professor of Tajweed in Kuwait, Egypt, Turkey, USA, and Canada.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}