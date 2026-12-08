import React, { createContext, useState, useEffect, useContext } from 'react';
import { fetchBooks } from '../api/booksApi';

import book1Img from '../assets/clean-code.jpg';
import book2Img from '../assets/algorithms.jpg';
import book3Img from '../assets/architecture.jpg';
import book4Img from '../assets/clear.jpg';
import book5Img from '../assets/modern.jpg';
import book6Img from '../assets/intoductionalg.jpg';

const bookImagesMap = {
  1: book1Img,
  2: book2Img,
  3: book3Img,
  4: book4Img,
  5: book5Img,
  6: book6Img
};

const BooksContext = createContext();

export const BooksProvider = ({ children }) => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const attachImages = (items) => {
    return items.map((book) => ({
      ...book,
      image: bookImagesMap[book.id] || book1Img
    }));
  };

  // Завантажуємо початковий список книг для Home та Item при старті додатку
  useEffect(() => {
    const loadInitialBooks = async () => {
      try {
        setLoading(true);
        const data = await fetchBooks();
        setBooks(attachImages(data));
        setError(null);
      } catch (err) {
        setError('Не вдалося з’єднатися з сервером');
      } finally {
        setLoading(false);
      }
    };

    loadInitialBooks();
  }, []);

  const getBookById = (id) => {
    return books.find((book) => book.id === Number(id));
  };

  return (
    <BooksContext.Provider value={{ books, loading, error, getBookById, attachImages }}>
      {children}
    </BooksContext.Provider>
  );
};

export const useBooks = () => useContext(BooksContext);