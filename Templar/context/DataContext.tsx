import React, { createContext, useContext, useState } from 'react';
import { Book, Chapter } from '../types';
import { BOOKS as INITIAL_BOOKS, CHAPTERS as INITIAL_CHAPTERS } from '../constants';

interface DataContextType {
  books: Book[];
  chapters: Chapter[];
  addBook: (book: Book) => void;
  addChapter: (chapter: Chapter) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [books, setBooks] = useState<Book[]>(INITIAL_BOOKS);
  const [chapters, setChapters] = useState<Chapter[]>(INITIAL_CHAPTERS);

  const addBook = (book: Book) => {
    setBooks(prev => [...prev, book]);
  };

  const addChapter = (chapter: Chapter) => {
    setChapters(prev => [...prev, chapter]);
  };

  return (
    <DataContext.Provider value={{ books, chapters, addBook, addChapter }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};