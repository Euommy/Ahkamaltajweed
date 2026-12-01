import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Heart, Send, MessageSquare } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function Footer() {
  const { t, language, isRTL } = useLanguage();
  const { toast } = useToast();
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleQuickMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    
    setIsSubmitting(true);
    // Simulate sending message
    await new Promise(resolve => setTimeout(resolve, 800));
    
    toast({
      title: language === 'ar' ? 'تم الإرسال' : 'Message Sent',
      description: language === 'ar' ? 'شكراً لتواصلك معنا!' : 'Thank you for reaching out!',
    });
    
    setMessage('');
    setIsSubmitting(false);
  };

  return (
    <footer className="bg-primary text-primary-foreground py-12 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center">
                <span className="text-xl font-arabic text-primary">☪</span>
              </div>
              <span className="font-display text-xl font-bold">
                {language === 'ar' ? 'أحكام التجويد' : 'Ahkam Al-Tajweed'}
              </span>
            </Link>
            <p className="text-primary-foreground/80 max-w-md">
              {language === 'ar'
                ? 'صدقة جارية للدكتورة زينب الشرقاوي، أستاذة التجويد. منصة شاملة لتعلم التجويد وقراءة القرآن الكريم.'
                : 'A Sadaqa Jariyah for Dr. Zeinab Alsharqawy, Professor of Tajweed. A comprehensive platform for learning Tajweed and reading the Holy Quran.'}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4">
              {language === 'ar' ? 'روابط سريعة' : 'Quick Links'}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/quran" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  {t('nav.quran')}
                </Link>
              </li>
              <li>
                <Link to="/books" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  {t('nav.books')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-primary-foreground/80 hover:text-gold transition-colors">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Message */}
          <div>
            <h3 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5" />
              {language === 'ar' ? 'رسالة سريعة' : 'Quick Message'}
            </h3>
            <form onSubmit={handleQuickMessage} className="space-y-3">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={language === 'ar' ? 'اكتب رسالتك...' : 'Type your message...'}
                rows={3}
                className={cn(
                  "w-full px-3 py-2 rounded-lg bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-gold resize-none text-sm",
                  isRTL ? "text-right" : "text-left"
                )}
              />
              <button
                type="submit"
                disabled={isSubmitting || !message.trim()}
                className={cn(
                  "w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gold text-primary font-medium transition-all hover:bg-gold/90",
                  (isSubmitting || !message.trim()) && "opacity-50 cursor-not-allowed"
                )}
              >
                {isSubmitting ? (
                  <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                ) : (
                  <>
                    <Send className={`w-4 h-4 ${isRTL ? 'rotate-180' : ''}`} />
                    {language === 'ar' ? 'إرسال' : 'Send'}
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-primary-foreground/60 flex items-center justify-center gap-2">
            {language === 'ar' ? 'صنع بـ' : 'Made with'}
            <Heart className="w-4 h-4 text-gold fill-gold" />
            {language === 'ar' ? 'للأمة الإسلامية' : 'for the Ummah'}
          </p>
          <p className="text-primary-foreground/40 text-sm mt-2">
            © {new Date().getFullYear()} Ahkam Al-Tajweed - أحكام التجويد
          </p>
        </div>
      </div>
    </footer>
  );
}