import React, { useState, useMemo, useRef } from 'react';
import { Search, Bookmark, BookmarkCheck, BookOpen, ChevronLeft, Play, Pause, Volume2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { surahs, Surah, Ayah } from '@/data/quranData';
import { useQuranBookmarks } from '@/hooks/useBookmarks';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

// List of available reciters
const reciters = [
  { id: 'ar.alafasy', name: 'Mishary Rashid Alafasy', nameAr: 'مشاري راشد العفاسي' },
  { id: 'ar.abdulbasit', name: 'Abdul Basit Abdul Samad', nameAr: 'عبد الباسط عبد الصمد' },
  { id: 'ar.abdurrahmaansudais', name: 'Abdur-Rahman as-Sudais', nameAr: 'عبدالرحمن السديس' },
  { id: 'ar.maaborkhaldi', name: 'Maher Al Muaiqly', nameAr: 'ماهر المعيقلي' },
  { id: 'ar.husary', name: 'Mahmoud Khalil Al-Husary', nameAr: 'محمود خليل الحصري' },
];

export default function Quran() {
  const { t, language, isRTL } = useLanguage();
  const { bookmarks, addBookmark, removeBookmark, isBookmarked } = useQuranBookmarks();
  const { toast } = useToast();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSurah, setSelectedSurah] = useState<Surah | null>(null);
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [selectedReciter, setSelectedReciter] = useState(reciters[0].id);
  const [playingAyah, setPlayingAyah] = useState<number | null>(null);
  const [isPlayingSurah, setIsPlayingSurah] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const filteredSurahs = useMemo(() => {
    if (!searchQuery.trim()) return surahs;
    return surahs.filter(surah => {
      const query = searchQuery.toLowerCase();
      return (
        surah.name.toLowerCase().includes(query) ||
        surah.nameArabic.includes(searchQuery) ||
        surah.englishName.toLowerCase().includes(query) ||
        surah.ayahs.some(ayah => ayah.text.includes(searchQuery))
      );
    });
  }, [searchQuery]);

  const handleBookmarkAyah = (surah: Surah, ayah: Ayah) => {
    if (isBookmarked(surah.number, ayah.number)) {
      const bookmark = bookmarks.find(
        b => b.surahNumber === surah.number && b.ayahNumber === ayah.number
      );
      if (bookmark) {
        removeBookmark(bookmark.id);
        toast({
          title: language === 'ar' ? 'تم الحذف' : 'Removed',
          description: language === 'ar' ? 'تم حذف الآية من المحفوظات' : 'Ayah removed from bookmarks',
        });
      }
    } else {
      addBookmark({
        surahNumber: surah.number,
        surahName: surah.name,
        surahNameArabic: surah.nameArabic,
        ayahNumber: ayah.number,
        ayahText: ayah.text,
      });
      toast({
        title: language === 'ar' ? 'تم الحفظ' : 'Saved',
        description: language === 'ar' ? 'تم حفظ الآية' : 'Ayah bookmarked',
      });
    }
  };

  const goToBookmark = (surahNumber: number, ayahNumber: number) => {
    const surah = surahs.find(s => s.number === surahNumber);
    if (surah) {
      setSelectedSurah(surah);
      setShowBookmarks(false);
      setTimeout(() => {
        const element = document.getElementById(`ayah-${ayahNumber}`);
        element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  };

  // Play single ayah audio
  const playAyahAudio = (surahNumber: number, ayahNumber: number) => {
    if (audioRef.current) {
      audioRef.current.pause();
    }

    // Format: https://cdn.islamic.network/quran/audio/128/ar.alafasy/1.mp3
    // The ayah number is global (1-6236), not per surah
    // For simplicity, we'll calculate a rough global ayah number
    let globalAyahNumber = 0;
    for (const s of surahs) {
      if (s.number < surahNumber) {
        globalAyahNumber += s.ayahCount;
      } else {
        globalAyahNumber += ayahNumber;
        break;
      }
    }

    const audioUrl = `https://cdn.islamic.network/quran/audio/128/${selectedReciter}/${globalAyahNumber}.mp3`;
    
    audioRef.current = new Audio(audioUrl);
    audioRef.current.play().then(() => {
      setPlayingAyah(ayahNumber);
    }).catch(() => {
      toast({
        title: language === 'ar' ? 'خطأ' : 'Error',
        description: language === 'ar' ? 'تعذر تشغيل الصوت' : 'Could not play audio',
        variant: 'destructive',
      });
    });

    audioRef.current.onended = () => {
      setPlayingAyah(null);
    };
  };

  // Play full surah audio
  const playFullSurah = () => {
    if (!selectedSurah) return;

    if (isPlayingSurah && audioRef.current) {
      audioRef.current.pause();
      setIsPlayingSurah(false);
      setPlayingAyah(null);
      return;
    }

    // Start playing from first ayah
    let currentAyahIndex = 0;

    const playNextAyah = () => {
      if (currentAyahIndex >= selectedSurah.ayahs.length) {
        setIsPlayingSurah(false);
        setPlayingAyah(null);
        return;
      }

      const ayah = selectedSurah.ayahs[currentAyahIndex];
      let globalAyahNumber = 0;
      for (const s of surahs) {
        if (s.number < selectedSurah.number) {
          globalAyahNumber += s.ayahCount;
        } else {
          globalAyahNumber += ayah.number;
          break;
        }
      }

      const audioUrl = `https://cdn.islamic.network/quran/audio/128/${selectedReciter}/${globalAyahNumber}.mp3`;
      
      if (audioRef.current) {
        audioRef.current.pause();
      }
      
      audioRef.current = new Audio(audioUrl);
      audioRef.current.play().then(() => {
        setPlayingAyah(ayah.number);
        // Scroll to current ayah
        const element = document.getElementById(`ayah-${ayah.number}`);
        element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }).catch(() => {
        // Skip to next on error
        currentAyahIndex++;
        playNextAyah();
      });

      audioRef.current.onended = () => {
        currentAyahIndex++;
        playNextAyah();
      };
    };

    setIsPlayingSurah(true);
    playNextAyah();
  };

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setPlayingAyah(null);
    setIsPlayingSurah(false);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="section-heading">{t('quran.title')}</h1>
          <p className="text-muted-foreground font-arabic text-2xl">القرآن الكريم</p>
        </div>

        {/* Search, Reciter Selection, and Bookmarks Toggle */}
        <div className="flex flex-col gap-4 mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground ${isRTL ? 'right-4' : 'left-4'}`} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('quran.search')}
                className={cn(
                  "w-full py-3 px-12 rounded-xl bg-card border border-border focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all font-arabic text-lg",
                  isRTL ? "text-right" : "text-left"
                )}
                dir="rtl"
              />
            </div>
            <button
              onClick={() => setShowBookmarks(!showBookmarks)}
              className={cn(
                "flex items-center justify-center gap-2 px-6 py-3 rounded-xl transition-all font-medium",
                showBookmarks ? "bg-primary text-primary-foreground" : "bg-card border border-border hover:bg-muted"
              )}
            >
              <Bookmark className="w-5 h-5" />
              {t('quran.bookmarks')} ({bookmarks.length})
            </button>
          </div>

          {/* Reciter Selection */}
          <div className="flex flex-wrap items-center gap-3">
            <Volume2 className="w-5 h-5 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              {language === 'ar' ? 'القارئ:' : 'Reciter:'}
            </span>
            <select
              value={selectedReciter}
              onChange={(e) => setSelectedReciter(e.target.value)}
              className="flex-1 sm:flex-none py-2 px-4 rounded-xl bg-card border border-border focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
            >
              {reciters.map(reciter => (
                <option key={reciter.id} value={reciter.id}>
                  {language === 'ar' ? reciter.nameAr : reciter.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Bookmarks Panel */}
        {showBookmarks && (
          <div className="mb-8 animate-fade-up">
            <div className="card-islamic">
              <h3 className="font-display text-xl font-semibold mb-4">{t('quran.bookmarks')}</h3>
              {bookmarks.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  {language === 'ar' ? 'لا توجد آيات محفوظة' : 'No bookmarked ayahs yet'}
                </p>
              ) : (
                <div className="grid gap-3 max-h-60 overflow-y-auto">
                  {bookmarks.map((bookmark) => (
                    <button
                      key={bookmark.id}
                      onClick={() => goToBookmark(bookmark.surahNumber, bookmark.ayahNumber)}
                      className="flex items-center gap-4 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors text-left"
                    >
                      <div className="w-10 h-10 rounded-lg gradient-emerald flex items-center justify-center shrink-0">
                        <span className="text-primary-foreground font-semibold">{bookmark.surahNumber}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground">
                          {bookmark.surahNameArabic} - {bookmark.surahName}
                        </p>
                        <p className="text-sm text-muted-foreground truncate font-arabic">
                          {language === 'ar' ? 'آية' : 'Ayah'} {bookmark.ayahNumber}: {bookmark.ayahText}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Surah List */}
          <div className={cn("lg:col-span-1", selectedSurah ? "hidden lg:block" : "")}>
            <div className="card-islamic">
              <h2 className="font-display text-xl font-semibold mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                {language === 'ar' ? 'السور' : 'Surahs'}
              </h2>
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {filteredSurahs.map((surah) => (
                  <button
                    key={surah.number}
                    onClick={() => { setSelectedSurah(surah); stopAudio(); }}
                    className={cn(
                      "w-full flex items-center gap-4 p-3 rounded-lg transition-all",
                      selectedSurah?.number === surah.number
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-muted"
                    )}
                  >
                    <div className={cn(
                      "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
                      selectedSurah?.number === surah.number
                        ? "bg-primary-foreground/20"
                        : "gradient-gold"
                    )}>
                      <span className={cn(
                        "font-semibold",
                        selectedSurah?.number === surah.number ? "text-primary-foreground" : "text-primary"
                      )}>
                        {surah.number}
                      </span>
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-semibold">{surah.nameArabic}</p>
                      <p className={cn(
                        "text-sm",
                        selectedSurah?.number === surah.number ? "text-primary-foreground/80" : "text-muted-foreground"
                      )}>
                        {surah.name} • {surah.ayahCount} {language === 'ar' ? 'آيات' : 'Ayahs'}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Surah Content */}
          <div className="lg:col-span-2">
            {selectedSurah ? (
              <div className="card-islamic animate-fade-up">
                {/* Back button for mobile */}
                <button
                  onClick={() => { setSelectedSurah(null); stopAudio(); }}
                  className="lg:hidden flex items-center gap-2 text-primary mb-4 font-medium"
                >
                  <ChevronLeft className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
                  {language === 'ar' ? 'العودة للسور' : 'Back to Surahs'}
                </button>

                {/* Surah Header */}
                <div className="text-center mb-8 pb-6 border-b border-border">
                  <h2 className="font-arabic text-4xl font-bold text-foreground mb-2">
                    {selectedSurah.nameArabic}
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    {selectedSurah.name} - {selectedSurah.englishName}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {selectedSurah.revelationType} • {selectedSurah.ayahCount} {language === 'ar' ? 'آيات' : 'Ayahs'}
                  </p>

                  {/* Play Full Surah Button */}
                  <div className="mt-4">
                    <button
                      onClick={playFullSurah}
                      className={cn(
                        "inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all",
                        isPlayingSurah 
                          ? "bg-destructive text-destructive-foreground" 
                          : "bg-primary text-primary-foreground hover:bg-primary/90"
                      )}
                    >
                      {isPlayingSurah ? (
                        <>
                          <Pause className="w-5 h-5" />
                          {language === 'ar' ? 'إيقاف' : 'Stop'}
                        </>
                      ) : (
                        <>
                          <Play className="w-5 h-5" />
                          {language === 'ar' ? 'تشغيل السورة كاملة' : 'Play Full Surah'}
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Bismillah for non-Fatihah surahs */}
                {selectedSurah.number !== 1 && selectedSurah.number !== 9 && (
                  <p className="font-arabic text-2xl text-center text-foreground mb-8">
                    بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                  </p>
                )}

                {/* Ayahs */}
                <div className="space-y-6">
                  {selectedSurah.ayahs.map((ayah) => (
                    <div
                      key={ayah.number}
                      id={`ayah-${ayah.number}`}
                      className={cn(
                        "group p-4 rounded-xl transition-colors",
                        playingAyah === ayah.number ? "bg-primary/10" : "hover:bg-muted/50"
                      )}
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex flex-col items-center gap-2 shrink-0">
                          <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center">
                            <span className="text-primary font-semibold">{ayah.number}</span>
                          </div>
                          {/* Play Ayah Button */}
                          <button
                            onClick={() => playAyahAudio(selectedSurah.number, ayah.number)}
                            className={cn(
                              "p-2 rounded-lg transition-colors",
                              playingAyah === ayah.number 
                                ? "bg-primary text-primary-foreground" 
                                : "hover:bg-muted"
                            )}
                            title={language === 'ar' ? 'تشغيل الآية' : 'Play Ayah'}
                          >
                            {playingAyah === ayah.number ? (
                              <Pause className="w-4 h-4" />
                            ) : (
                              <Play className="w-4 h-4 text-muted-foreground group-hover:text-primary" />
                            )}
                          </button>
                          <button
                            onClick={() => handleBookmarkAyah(selectedSurah, ayah)}
                            className="p-2 rounded-lg hover:bg-muted transition-colors opacity-0 group-hover:opacity-100"
                          >
                            {isBookmarked(selectedSurah.number, ayah.number) ? (
                              <BookmarkCheck className="w-5 h-5 text-gold" />
                            ) : (
                              <Bookmark className="w-5 h-5 text-muted-foreground" />
                            )}
                          </button>
                        </div>
                        <div className="flex-1">
                          <p className="font-arabic text-2xl leading-loose text-foreground arabic-text mb-4">
                            {ayah.text}
                          </p>
                          <p className="text-muted-foreground italic">
                            {ayah.translation}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="card-islamic text-center py-16">
                <BookOpen className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {language === 'ar' ? 'اختر سورة للقراءة' : 'Select a Surah to Read'}
                </h3>
                <p className="text-muted-foreground">
                  {language === 'ar'
                    ? 'اختر سورة من القائمة لبدء القراءة'
                    : 'Choose a surah from the list to start reading'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}