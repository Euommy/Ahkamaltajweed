import React, { useState } from 'react';
import { Search, Bookmark, BookmarkCheck, BookOpen, Trophy, ChevronRight, CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { books, Book } from '@/data/booksData';
import { getDailyQuiz, QuizQuestion } from '@/data/quizData';
import { useBookBookmarks } from '@/hooks/useBookmarks';
import { useQuizScore, QuizAttempt } from '@/hooks/useQuizScore';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

type Difficulty = 'easy' | 'medium' | 'difficult';
type Tab = 'books' | 'quiz';

export default function Books() {
  const { t, language, isRTL } = useLanguage();
  const { bookmarks, addBookmark, removeBookmark, getBookmark } = useBookBookmarks();
  const { recordAttempt, getTodayScore, hasCompletedToday } = useQuizScore();
  const { toast } = useToast();

  const [activeTab, setActiveTab] = useState<Tab>('books');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Quiz state
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | null>(null);
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState<{ question: QuizQuestion; userAnswer: number; correct: boolean }[]>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const filteredBooks = books.filter(book => {
    const query = searchQuery.toLowerCase();
    return (
      book.title.toLowerCase().includes(query) ||
      book.titleArabic.includes(searchQuery) ||
      book.author.toLowerCase().includes(query) ||
      book.category.toLowerCase().includes(query)
    );
  });

  const handleBookmark = (book: Book) => {
    const existingBookmark = getBookmark(book.id);
    if (existingBookmark) {
      removeBookmark(existingBookmark.id);
      toast({
        title: language === 'ar' ? 'تم الحذف' : 'Removed',
        description: language === 'ar' ? 'تم حذف الكتاب من المحفوظات' : 'Book removed from bookmarks',
      });
    } else {
      addBookmark({
        bookId: book.id,
        bookTitle: book.title,
        bookTitleArabic: book.titleArabic,
        page: currentPage,
      });
      toast({
        title: language === 'ar' ? 'تم الحفظ' : 'Saved',
        description: language === 'ar' ? 'تم حفظ مكان القراءة' : 'Reading position saved',
      });
    }
  };

  const startQuiz = (difficulty: Difficulty) => {
    if (hasCompletedToday(difficulty)) {
      toast({
        title: language === 'ar' ? 'تم الانتهاء' : 'Already Completed',
        description: language === 'ar' 
          ? 'لقد أكملت هذا الاختبار اليوم. عد غداً!' 
          : "You've completed this quiz today. Come back tomorrow!",
      });
      return;
    }
    setSelectedDifficulty(difficulty);
    setQuizQuestions(getDailyQuiz(difficulty));
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setAnswers([]);
    setQuizCompleted(false);
  };

  const submitAnswer = () => {
    if (selectedAnswer === null) return;
    
    const currentQuestion = quizQuestions[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    
    const newAnswers = [...answers, {
      question: currentQuestion,
      userAnswer: selectedAnswer,
      correct: isCorrect,
    }];
    setAnswers(newAnswers);
    setShowResult(true);

    // Move to next question after delay
    setTimeout(() => {
      if (currentQuestionIndex < quizQuestions.length - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        // Quiz completed
        setQuizCompleted(true);
        const attempt: QuizAttempt = {
          date: new Date().toISOString(),
          difficulty: selectedDifficulty!,
          score: newAnswers.filter(a => a.correct).length,
          totalQuestions: quizQuestions.length,
          correctAnswers: newAnswers.filter(a => a.correct).map((_, i) => i),
          wrongAnswers: newAnswers.filter(a => !a.correct).map(a => ({
            question: language === 'ar' ? a.question.questionAr : a.question.questionEn,
            userAnswer: language === 'ar' 
              ? a.question.options[a.userAnswer].ar 
              : a.question.options[a.userAnswer].en,
            correctAnswer: language === 'ar'
              ? a.question.options[a.question.correctAnswer].ar
              : a.question.options[a.question.correctAnswer].en,
          })),
        };
        recordAttempt(attempt);
      }
    }, 1500);
  };

  const resetQuiz = () => {
    setSelectedDifficulty(null);
    setQuizQuestions([]);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setAnswers([]);
    setQuizCompleted(false);
  };

  const todayScore = getTodayScore();

  const difficultyConfig: Record<Difficulty, { label: string; color: string; bgColor: string }> = {
    easy: { 
      label: t('books.quiz.easy'), 
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-100 dark:bg-green-900/30',
    },
    medium: { 
      label: t('books.quiz.medium'), 
      color: 'text-amber-600 dark:text-amber-400',
      bgColor: 'bg-amber-100 dark:bg-amber-900/30',
    },
    difficult: { 
      label: t('books.quiz.difficult'), 
      color: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-100 dark:bg-red-900/30',
    },
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="section-heading">{t('books.title')}</h1>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-8">
          <button
            onClick={() => setActiveTab('books')}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all",
              activeTab === 'books'
                ? "bg-primary text-primary-foreground"
                : "bg-card border border-border hover:bg-muted"
            )}
          >
            <BookOpen className="w-5 h-5" />
            {language === 'ar' ? 'الكتب' : 'Books'}
          </button>
          <button
            onClick={() => setActiveTab('quiz')}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all",
              activeTab === 'quiz'
                ? "bg-primary text-primary-foreground"
                : "bg-card border border-border hover:bg-muted"
            )}
          >
            <Trophy className="w-5 h-5" />
            {t('books.quiz.title')}
          </button>
        </div>

        {/* Books Tab */}
        {activeTab === 'books' && (
          <>
            {/* Search */}
            <div className="relative max-w-xl mx-auto mb-8">
              <Search className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground ${isRTL ? 'right-4' : 'left-4'}`} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('books.search')}
                className={cn(
                  "w-full py-3 px-12 rounded-xl bg-card border border-border focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all",
                  isRTL ? "text-right" : "text-left"
                )}
              />
            </div>

            {/* Bookmarked Books */}
            {bookmarks.length > 0 && (
              <div className="mb-8">
                <h2 className="font-display text-xl font-semibold mb-4">
                  {language === 'ar' ? 'متابعة القراءة' : 'Continue Reading'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {bookmarks.slice(0, 3).map(bookmark => {
                    const book = books.find(b => b.id === bookmark.bookId);
                    if (!book) return null;
                    return (
                      <button
                        key={bookmark.id}
                        onClick={() => {
                          setSelectedBook(book);
                          setCurrentPage(bookmark.page);
                        }}
                        className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:bg-muted transition-colors text-left"
                      >
                        <div className={`w-12 h-16 rounded-lg bg-gradient-to-br ${book.coverColor} flex items-center justify-center shrink-0`}>
                          <BookOpen className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-foreground truncate">
                            {language === 'ar' ? book.titleArabic : book.title}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {language === 'ar' ? 'صفحة' : 'Page'} {bookmark.page}
                          </p>
                        </div>
                        <ChevronRight className={`w-5 h-5 text-muted-foreground ${isRTL ? 'rotate-180' : ''}`} />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Books Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBooks.map((book, index) => {
                const isBookmarked = !!getBookmark(book.id);
                return (
                  <div
                    key={book.id}
                    className={`card-islamic group animate-fade-up delay-${Math.min((index + 1) * 100, 500)}`}
                  >
                    {/* Book Cover */}
                    <div className={`h-32 -mx-6 -mt-6 mb-4 rounded-t-xl bg-gradient-to-br ${book.coverColor} flex items-center justify-center relative overflow-hidden`}>
                      <BookOpen className="w-12 h-12 text-primary-foreground/80" />
                      <div className="absolute inset-0 islamic-pattern opacity-20" />
                    </div>

                    {/* Category Badge */}
                    <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-3">
                      {language === 'ar' ? book.categoryArabic : book.category}
                    </div>

                    {/* Title */}
                    <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                      {language === 'ar' ? book.titleArabic : book.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {language === 'ar' ? book.authorArabic : book.author}
                    </p>

                    {/* Description */}
                    <p className="text-muted-foreground text-sm line-clamp-2 mb-4">
                      {language === 'ar' ? book.descriptionArabic : book.description}
                    </p>

                    {/* Actions */}
                    <div className="flex gap-2 mt-auto">
                      <button
                        onClick={() => {
                          setSelectedBook(book);
                          const bookmark = getBookmark(book.id);
                          setCurrentPage(bookmark?.page || 1);
                        }}
                        className="flex-1 btn-islamic py-2 text-sm"
                      >
                        {language === 'ar' ? 'اقرأ' : 'Read'}
                      </button>
                      <button
                        onClick={() => handleBookmark(book)}
                        className={cn(
                          "p-2 rounded-lg transition-colors",
                          isBookmarked ? "bg-gold text-primary" : "bg-muted hover:bg-muted/80"
                        )}
                      >
                        {isBookmarked ? (
                          <BookmarkCheck className="w-5 h-5" />
                        ) : (
                          <Bookmark className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {/* Quiz Tab */}
        {activeTab === 'quiz' && (
          <div className="max-w-2xl mx-auto">
            {!selectedDifficulty ? (
              // Difficulty Selection
              <div className="space-y-6">
                <div className="card-islamic text-center">
                  <Trophy className="w-16 h-16 text-gold mx-auto mb-4" />
                  <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                    {t('books.quiz.title')}
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    {language === 'ar'
                      ? 'اختر مستوى الصعوبة لبدء الاختبار اليومي'
                      : 'Select a difficulty level to start the daily quiz'}
                  </p>

                  <div className="grid gap-4">
                    {(['easy', 'medium', 'difficult'] as Difficulty[]).map(difficulty => {
                      const config = difficultyConfig[difficulty];
                      const completed = hasCompletedToday(difficulty);
                      const score = todayScore?.[difficulty];

                      return (
                        <button
                          key={difficulty}
                          onClick={() => startQuiz(difficulty)}
                          disabled={completed}
                          className={cn(
                            "flex items-center justify-between p-4 rounded-xl transition-all",
                            completed ? "opacity-60 cursor-not-allowed" : "hover:scale-[1.02]",
                            config.bgColor
                          )}
                        >
                          <div className="flex items-center gap-4">
                            <div className={cn("font-semibold text-lg", config.color)}>
                              {config.label}
                            </div>
                            {completed && score && (
                              <span className="text-sm text-muted-foreground">
                                {score.score}/{score.totalQuestions} ✓
                              </span>
                            )}
                          </div>
                          {completed ? (
                            <CheckCircle className={cn("w-6 h-6", config.color)} />
                          ) : (
                            <ChevronRight className={`w-6 h-6 ${config.color} ${isRTL ? 'rotate-180' : ''}`} />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Today's Results */}
                {todayScore && (
                  <div className="card-islamic">
                    <h3 className="font-display text-lg font-semibold mb-4">
                      {language === 'ar' ? 'نتائج اليوم' : "Today's Results"}
                    </h3>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      {(['easy', 'medium', 'difficult'] as Difficulty[]).map(difficulty => {
                        const score = todayScore[difficulty];
                        const config = difficultyConfig[difficulty];
                        return (
                          <div key={difficulty}>
                            <p className={cn("font-semibold", config.color)}>{config.label}</p>
                            <p className="text-2xl font-bold text-foreground">
                              {score ? `${score.score}/${score.totalQuestions}` : '-'}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ) : quizCompleted ? (
              // Quiz Results
              <div className="card-islamic text-center animate-scale-in">
                <Trophy className="w-20 h-20 text-gold mx-auto mb-4" />
                <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                  {language === 'ar' ? 'انتهى الاختبار!' : 'Quiz Complete!'}
                </h2>
                <p className="text-4xl font-bold text-primary mb-4">
                  {answers.filter(a => a.correct).length}/{quizQuestions.length}
                </p>
                <p className="text-muted-foreground mb-6">
                  {language === 'ar'
                    ? `أجبت بشكل صحيح على ${answers.filter(a => a.correct).length} من ${quizQuestions.length} أسئلة`
                    : `You answered ${answers.filter(a => a.correct).length} out of ${quizQuestions.length} questions correctly`}
                </p>

                {/* Wrong Answers Review */}
                {answers.filter(a => !a.correct).length > 0 && (
                  <div className="text-left mb-6">
                    <h3 className="font-semibold text-foreground mb-3">
                      {language === 'ar' ? 'مراجعة الإجابات الخاطئة:' : 'Review Wrong Answers:'}
                    </h3>
                    <div className="space-y-3">
                      {answers.filter(a => !a.correct).map((answer, i) => (
                        <div key={i} className="p-3 rounded-lg bg-destructive/10">
                          <p className="font-medium text-foreground mb-1">
                            {language === 'ar' ? answer.question.questionAr : answer.question.questionEn}
                          </p>
                          <p className="text-sm text-destructive">
                            {language === 'ar' ? 'إجابتك:' : 'Your answer:'} {language === 'ar' 
                              ? answer.question.options[answer.userAnswer].ar 
                              : answer.question.options[answer.userAnswer].en}
                          </p>
                          <p className="text-sm text-green-600 dark:text-green-400">
                            {language === 'ar' ? 'الإجابة الصحيحة:' : 'Correct answer:'} {language === 'ar'
                              ? answer.question.options[answer.question.correctAnswer].ar
                              : answer.question.options[answer.question.correctAnswer].en}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <button onClick={resetQuiz} className="btn-islamic inline-flex items-center gap-2">
                  <RotateCcw className="w-5 h-5" />
                  {language === 'ar' ? 'محاولة أخرى' : 'Try Another Level'}
                </button>
              </div>
            ) : (
              // Quiz Question
              <div className="card-islamic animate-fade-up">
                {/* Progress */}
                <div className="flex items-center justify-between mb-6">
                  <span className={cn("px-3 py-1 rounded-full text-sm font-medium", difficultyConfig[selectedDifficulty].bgColor, difficultyConfig[selectedDifficulty].color)}>
                    {difficultyConfig[selectedDifficulty].label}
                  </span>
                  <span className="text-muted-foreground">
                    {currentQuestionIndex + 1}/{quizQuestions.length}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="h-2 bg-muted rounded-full mb-6 overflow-hidden">
                  <div 
                    className="h-full gradient-gold transition-all duration-300"
                    style={{ width: `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%` }}
                  />
                </div>

                {/* Question */}
                <h3 className="font-display text-xl font-semibold text-foreground mb-6">
                  {language === 'ar' 
                    ? quizQuestions[currentQuestionIndex].questionAr 
                    : quizQuestions[currentQuestionIndex].questionEn}
                </h3>

                {/* Options */}
                <div className="space-y-3 mb-6">
                  {quizQuestions[currentQuestionIndex].options.map((option, index) => {
                    const isSelected = selectedAnswer === index;
                    const isCorrect = index === quizQuestions[currentQuestionIndex].correctAnswer;
                    const showCorrectWrong = showResult && isSelected;

                    return (
                      <button
                        key={index}
                        onClick={() => !showResult && setSelectedAnswer(index)}
                        disabled={showResult}
                        className={cn(
                          "w-full p-4 rounded-xl text-left transition-all flex items-center gap-3",
                          showResult && isCorrect && "bg-green-100 dark:bg-green-900/30 border-green-500",
                          showResult && isSelected && !isCorrect && "bg-red-100 dark:bg-red-900/30 border-red-500",
                          !showResult && isSelected && "bg-primary text-primary-foreground",
                          !showResult && !isSelected && "bg-muted hover:bg-muted/80",
                          "border-2",
                          isSelected && !showResult ? "border-primary" : "border-transparent"
                        )}
                      >
                        <span className={cn(
                          "w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-semibold",
                          isSelected && !showResult ? "bg-primary-foreground/20 text-primary-foreground" : "bg-background"
                        )}>
                          {String.fromCharCode(65 + index)}
                        </span>
                        <span className="flex-1">
                          {language === 'ar' ? option.ar : option.en}
                        </span>
                        {showResult && isCorrect && <CheckCircle className="w-5 h-5 text-green-600" />}
                        {showResult && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-red-600" />}
                      </button>
                    );
                  })}
                </div>

                {/* Submit Button */}
                {!showResult && (
                  <button
                    onClick={submitAnswer}
                    disabled={selectedAnswer === null}
                    className={cn(
                      "w-full btn-islamic py-3",
                      selectedAnswer === null && "opacity-50 cursor-not-allowed"
                    )}
                  >
                    {language === 'ar' ? 'تأكيد الإجابة' : 'Submit Answer'}
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Book Reader Modal */}
      {selectedBook && (
        <div className="fixed inset-0 z-50 bg-background/95 flex flex-col">
          <div className="border-b border-border p-4">
            <div className="container mx-auto flex items-center justify-between">
              <button
                onClick={() => setSelectedBook(null)}
                className="text-primary font-medium"
              >
                {language === 'ar' ? 'إغلاق' : 'Close'}
              </button>
              <h2 className="font-display font-semibold text-foreground">
                {language === 'ar' ? selectedBook.titleArabic : selectedBook.title}
              </h2>
              <button
                onClick={() => handleBookmark(selectedBook)}
                className="p-2"
              >
                {getBookmark(selectedBook.id) ? (
                  <BookmarkCheck className="w-5 h-5 text-gold" />
                ) : (
                  <Bookmark className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-8">
            <div className="max-w-2xl mx-auto">
              <p className="text-muted-foreground text-center mb-8">
                {language === 'ar'
                  ? 'محتوى الكتاب سيكون متاحاً قريباً. هذا نموذج تجريبي.'
                  : 'Book content coming soon. This is a demo preview.'}
              </p>
              <div className="prose prose-lg mx-auto">
                <p className="text-foreground leading-relaxed">
                  {language === 'ar' ? selectedBook.descriptionArabic : selectedBook.description}
                </p>
              </div>
            </div>
          </div>
          <div className="border-t border-border p-4">
            <div className="container mx-auto flex items-center justify-center gap-4">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg hover:bg-muted disabled:opacity-50"
              >
                <ChevronRight className={`w-6 h-6 ${isRTL ? '' : 'rotate-180'}`} />
              </button>
              <span className="text-foreground font-medium">
                {language === 'ar' ? 'صفحة' : 'Page'} {currentPage} / {selectedBook.pages}
              </span>
              <button
                onClick={() => setCurrentPage(Math.min(selectedBook.pages, currentPage + 1))}
                disabled={currentPage === selectedBook.pages}
                className="p-2 rounded-lg hover:bg-muted disabled:opacity-50"
              >
                <ChevronRight className={`w-6 h-6 ${isRTL ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
