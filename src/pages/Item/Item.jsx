import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useBooks } from '../../context/BooksContext';
import { addToCart } from '../../redux/actions';
import PrimaryButton from '../../components/UI/PrimaryButton';
import Select from '../../components/UI/Select';
import Loader from '../../components/UI/Loader';
import './Item.css';

const Item = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { getBookById, loading } = useBooks();

  const [coverType, setCoverType] = useState('hard');
  const [language, setLanguage] = useState('ua');
  const [addedNotice, setAddedNotice] = useState(false);

  if (loading) {
    return (
      <main className="item-container">
        <Loader />
      </main>
    );
  }

  const book = getBookById(id);

  if (!book) {
    return (
      <main className="item-container">
        <div className="not-found-box">
          <h2>Книгу не знайдено</h2>
          <PrimaryButton onClick={() => navigate('/catalog')}>
            Повернутися до каталогу
          </PrimaryButton>
        </div>
      </main>
    );
  }

  const finalPrice = coverType === 'hard' ? book.price : book.price - 80;

  const handleAddToCart = () => {
    const cartItem = {
      cartItemId: `${book.id}-${coverType}-${language}`,
      id: book.id,
      title: book.title,
      author: book.author,
      image: book.image,
      coverType: coverType === 'hard' ? 'Тверда обкладинка' : 'М’яка обкладинка',
      language: language === 'ua' ? 'Українська' : 'English',
      price: finalPrice
    };

    dispatch(addToCart(cartItem));
    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 1500);
  };

  return (
    <main className="item-container">
      <div className="item-card">
        <div className="item-image-box">
          <img src={book.image} alt={book.title} />
        </div>

        <div className="item-details">
          <span className="item-badge">{book.category}</span>
          <h1 className="item-title">{book.title}</h1>
          <p className="item-author">Автор: <strong>{book.author}</strong></p>

          <p className="item-description">{book.description}</p>

          <div className="item-specs">
            <span>Кількість сторінок: <strong>{book.pages}</strong></span>
            <span>Рік видання: <strong>{book.year}</strong></span>
          </div>

          <div className="item-options">
            <Select
              label="Тип обкладинки"
              value={coverType}
              onChange={(e) => setCoverType(e.target.value)}
              options={[
                { value: 'hard', label: 'Тверда обкладинка' },
                { value: 'soft', label: 'М’яка обкладинка (-80 грн)' }
              ]}
            />
            <Select
              label="Мова видання"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              options={[
                { value: 'ua', label: 'Українська' },
                { value: 'en', label: 'English (Original)' }
              ]}
            />
          </div>

          <div className="item-bottom-bar">
            <div className="item-price">Price: <span>{finalPrice} грн</span></div>
            <div className="item-buttons">
              <PrimaryButton variant="outline" onClick={() => navigate(-1)}>
                Go back
              </PrimaryButton>
              <PrimaryButton onClick={handleAddToCart}>
                {addedNotice ? 'Додано ✓' : 'Add to cart'}
              </PrimaryButton>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Item;