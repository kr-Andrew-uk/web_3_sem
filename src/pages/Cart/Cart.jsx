import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  incrementQuantity,
  decrementQuantity,
  removeFromCart,
  clearCart
} from '../../redux/actions';
import PrimaryButton from '../../components/UI/PrimaryButton';
import './Cart.css';

const Cart = () => {
  const cartItems = useSelector((state) => state.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <main className="cart-container">
        <div className="cart-empty">
          <h2>Shopping Cart</h2>
          <p>Ваш кошик наразі порожній.</p>
          <PrimaryButton onClick={() => navigate('/catalog')}>
            Back to Catalog
          </PrimaryButton>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-container">
      <div className="cart-header">
        <h1>Shopping Cart</h1>
        <PrimaryButton variant="outline" onClick={() => dispatch(clearCart())}>
          Очистити кошик
        </PrimaryButton>
      </div>

      <div className="cart-list">
        {cartItems.map((item) => (
          <div key={item.cartItemId} className="cart-item">
            <img src={item.image} alt={item.title} className="cart-item-img" />

            <div className="cart-item-info">
              <h3>{item.title}</h3>
              <p className="cart-item-author">{item.author}</p>
              <span className="cart-item-meta">
                {item.coverType} • {item.language}
              </span>
            </div>

            <div className="cart-item-controls">
              <button
                className="qty-btn"
                onClick={() => dispatch(decrementQuantity(item.cartItemId))}
              >
                −
              </button>
              <span className="qty-value">{item.quantity}</span>
              <button
                className="qty-btn"
                onClick={() => dispatch(incrementQuantity(item.cartItemId))}
              >
                +
              </button>
            </div>

            <div className="cart-item-price">
              {item.price * item.quantity} грн
            </div>

            <button
              className="remove-btn"
              onClick={() => dispatch(removeFromCart(item.cartItemId))}
              title="Видалити"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <div className="cart-footer">
        <div className="cart-total">
          Total amount: <strong>{totalAmount} грн</strong>
        </div>

        <div className="cart-actions">
          <PrimaryButton variant="outline" onClick={() => navigate('/catalog')}>
            Back to Catalog
          </PrimaryButton>
          <PrimaryButton onClick={() => alert('Оформлення замовлення буде в 11-й лабі!')}>
            Continue
          </PrimaryButton>
        </div>
      </div>
    </main>
  );
};

export default Cart;