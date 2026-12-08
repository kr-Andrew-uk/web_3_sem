import React from 'react';
import { useNavigate } from 'react-router-dom';
import PrimaryButton from '../UI/PrimaryButton';
import './BookCard.css';

const BookCard = ({ id, title, author, description, pages, price, image }) => {
  const navigate = useNavigate();

  const handleOpenItem = () => {
    navigate(`/item/${id}`);
  };

  return (
    <article className="book-card">
      <div className="book-thumb" onClick={handleOpenItem}>
        <img src={image} alt={title} />
      </div>
      <div className="book-info">
        <span className="book-author">{author}</span>
        <h3 className="book-title" onClick={handleOpenItem}>{title}</h3>
        <p className="book-desc">{description}</p>
        <div className="book-meta">
          <span>{pages} стор.</span>
          <span className="book-price">{price} грн</span>
        </div>
        <div className="book-actions">
          <PrimaryButton variant="outline" onClick={handleOpenItem} className="full-width-btn">
            View more
          </PrimaryButton>
        </div>
      </div>
    </article>
  );
};

export default BookCard;