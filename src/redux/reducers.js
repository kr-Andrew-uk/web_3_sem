import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  INCREMENT_QUANTITY,
  DECREMENT_QUANTITY,
  CLEAR_CART
} from './actions';

const initialState = {
  items: []
};

export const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TO_CART: {
      // Унікальний ключ = id книги + обкладинка + мова (щоб тверда і м'яка рахувалися окремо)
      const incoming = action.payload;
      const existingIndex = state.items.findIndex(
        (item) => item.cartItemId === incoming.cartItemId
      );

      if (existingIndex > -1) {
        const updatedItems = [...state.items];
        updatedItems[existingIndex] = {
          ...updatedItems[existingIndex],
          quantity: updatedItems[existingIndex].quantity + 1
        };
        return { ...state, items: updatedItems };
      }

      return {
        ...state,
        items: [...state.items, { ...incoming, quantity: 1 }]
      };
    }

    case INCREMENT_QUANTITY:
      return {
        ...state,
        items: state.items.map((item) =>
          item.cartItemId === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      };

    case DECREMENT_QUANTITY:
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.cartItemId === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter((item) => item.quantity > 0)
      };

    case REMOVE_FROM_CART:
      return {
        ...state,
        items: state.items.filter((item) => item.cartItemId !== action.payload)
      };

    case CLEAR_CART:
      return {
        ...state,
        items: []
      };

    default:
      return state;
  }
};