import { createStore } from 'redux';
import { cartReducer } from './reducers';

const loadCartState = () => {
  try {
    const serializedState = localStorage.getItem('bookstore_cart');
    if (serializedState === null) {
      return undefined;
    }
    return JSON.parse(serializedState);
  } catch (err) {
    return undefined;
  }
};

// Зберігаємо поточний стан кошика в localStorage
const saveCartState = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('bookstore_cart', serializedState);
  } catch (err) {
  }
};

const persistedState = loadCartState();

const store = createStore(cartReducer, persistedState);

store.subscribe(() => {
  saveCartState(store.getState());
});

export default store;