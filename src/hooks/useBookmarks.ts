import { useState, useEffect } from 'react';

export interface QuranBookmark {
  id: string;
  surahNumber: number;
  surahName: string;
  surahNameArabic: string;
  ayahNumber: number;
  ayahText: string;
  createdAt: string;
}

export interface BookBookmark {
  id: string;
  bookId: string;
  bookTitle: string;
  bookTitleArabic: string;
  page: number;
  createdAt: string;
}

export function useQuranBookmarks() {
  const [bookmarks, setBookmarks] = useState<QuranBookmark[]>(() => {
    const saved = localStorage.getItem('quranBookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('quranBookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  const addBookmark = (bookmark: Omit<QuranBookmark, 'id' | 'createdAt'>) => {
    const exists = bookmarks.some(
      b => b.surahNumber === bookmark.surahNumber && b.ayahNumber === bookmark.ayahNumber
    );
    if (!exists) {
      setBookmarks(prev => [...prev, {
        ...bookmark,
        id: `${bookmark.surahNumber}-${bookmark.ayahNumber}-${Date.now()}`,
        createdAt: new Date().toISOString(),
      }]);
      return true;
    }
    return false;
  };

  const removeBookmark = (id: string) => {
    setBookmarks(prev => prev.filter(b => b.id !== id));
  };

  const isBookmarked = (surahNumber: number, ayahNumber: number) => {
    return bookmarks.some(
      b => b.surahNumber === surahNumber && b.ayahNumber === ayahNumber
    );
  };

  return { bookmarks, addBookmark, removeBookmark, isBookmarked };
}

export function useBookBookmarks() {
  const [bookmarks, setBookmarks] = useState<BookBookmark[]>(() => {
    const saved = localStorage.getItem('bookBookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('bookBookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  const addBookmark = (bookmark: Omit<BookBookmark, 'id' | 'createdAt'>) => {
    const existingIndex = bookmarks.findIndex(b => b.bookId === bookmark.bookId);
    if (existingIndex !== -1) {
      // Update existing bookmark
      setBookmarks(prev => prev.map((b, i) => 
        i === existingIndex ? { ...b, page: bookmark.page, createdAt: new Date().toISOString() } : b
      ));
    } else {
      // Add new bookmark
      setBookmarks(prev => [...prev, {
        ...bookmark,
        id: `${bookmark.bookId}-${Date.now()}`,
        createdAt: new Date().toISOString(),
      }]);
    }
  };

  const removeBookmark = (id: string) => {
    setBookmarks(prev => prev.filter(b => b.id !== id));
  };

  const getBookmark = (bookId: string) => {
    return bookmarks.find(b => b.bookId === bookId);
  };

  return { bookmarks, addBookmark, removeBookmark, getBookmark };
}
