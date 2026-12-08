import React, { useState } from 'react';
import Hero from '../../components/Hero/Hero';
import BookCard from '../../components/BookCard/BookCard';
import PrimaryButton from '../../components/UI/PrimaryButton';
import Loader from '../../components/UI/Loader';
import { useBooks } from '../../context/BooksContext';
import './Home.css';

const Home = () => {
  const { books, loading } = useBooks();
  const [showMoreInfo, setShowMoreInfo] = useState(false);

  const topBooks = books.slice(0, 3);

  return (
    <main className="home-container">
      <Hero />
      <section className="featured-section">
        {loading ? (
          <Loader />
        ) : (
          <div className="cards-grid">
            {topBooks.map((book) => (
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
        )}

        {showMoreInfo && (
          <div className="extra-home-block">
            <h3>Чому обирають BookShelf?</h3>
            <p>
              У нашому каталозі зібрані перевірені видання з розробки програмного забезпечення, 
              алгоритмів, комп’ютерної архітектури та системного аналізу. Кожна книга має 
              актуальний переклад, детальний опис та швидку доставку по Україні.
            </p>
          </div>
        )}

        <div className="action-row">
          <PrimaryButton onClick={() => setShowMoreInfo((prev) => !prev)}>
            {showMoreInfo ? 'Show less' : 'View more'}
          </PrimaryButton>
        </div>
      </section>
    </main>
  );
};

export default Home;