import React, { useState, useEffect } from 'react';
import BookCard from '../../components/BookCard/BookCard';
import Select from '../../components/UI/Select';
import PrimaryButton from '../../components/UI/PrimaryButton';
import Loader from '../../components/UI/Loader';
import { fetchBooks } from '../../api/booksApi';
import { useBooks } from '../../context/BooksContext';
import './Catalog.css';

const Catalog = () => {
  const { attachImages } = useBooks();

  const [catalogBooks, setCatalogBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedAuthor, setSelectedAuthor] = useState('all');
  const [maxPrice, setMaxPrice] = useState('');

  const categoryOptions = [
    { value: 'all', label: 'Усі категорії' },
    { value: 'Програмування', label: 'Програмування' },
    { value: 'Алгоритми', label: 'Алгоритми' },
    { value: 'Інженерія', label: 'Інженерія' }
  ];

  const authorOptions = [
    { value: 'all', label: 'Усі автори' },
    { value: 'Роберт Мартін', label: 'Роберт Мартін' },
    { value: 'Адітья Бхаргава', label: 'Адітья Бхаргава' },
    { value: 'Ендрю Таненбаум', label: 'Ендрю Таненбаум' },
    { value: 'Томас Кормен', label: 'Томас Кормен' }
  ];

  // GET-запит із URL-параметрами щоразу, коли змінюються фільтри
  useEffect(() => {
    const loadFilteredBooks = async () => {
      try {
        setLoading(true);
        const data = await fetchBooks({
          category: selectedCategory,
          author: selectedAuthor,
          maxPrice: maxPrice
        });
        setCatalogBooks(attachImages(data));
        setError(null);
      } catch (err) {
        setError('Помилка завантаження даних із сервера');
      } finally {
        setLoading(false);
      }
    };

    loadFilteredBooks();
  }, [selectedCategory, selectedAuthor, maxPrice, attachImages]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedAuthor('all');
    setMaxPrice('');
  };

  // Пошук за текстовим полем залишаємо на клієнті (згідно з умовою лаби)
  const displayedBooks = catalogBooks.filter((book) => {
    return (
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <main className="catalog-container">
      <div className="catalog-header">
        <h1>Каталог книг</h1>
        <span className="items-counter">Знайдено: {displayedBooks.length}</span>
      </div>

      <div className="filters-bar">
        <div className="filter-inputs">
          <Select
            label="Категорія"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            options={categoryOptions}
          />
          <Select
            label="Автор"
            value={selectedAuthor}
            onChange={(e) => setSelectedAuthor(e.target.value)}
            options={authorOptions}
          />
          <div className="input-group">
            <label>Макс. ціна (грн)</label>
            <input
              type="number"
              placeholder="Напр. 1000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>
          <div className="input-group search-group">
            <label>Пошук за назвою або описом</label>
            <input
              type="text"
              placeholder="Введіть назву книги..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <PrimaryButton variant="outline" onClick={handleResetFilters}>
          Скинути
        </PrimaryButton>
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <div className="empty-state">
          <p>{error}</p>
        </div>
      ) : displayedBooks.length > 0 ? (
        <div className="catalog-grid">
          {displayedBooks.map((book) => (
            <BookCard
              key={book.id}
              id={book.id}
              title={book.title}
              author={book.author}
              description={book.description}
              pages={book.pages}
              price={book.price}
              image={book.image}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>За вашим запитом книг не знайдено.</p>
        </div>
      )}
    </main>
  );
};

export default Catalog;