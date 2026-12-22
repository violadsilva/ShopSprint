import type { CartAction, CartState } from '@/features/cart/types/cart.types';

export const initialCartState: CartState = {
  items: [],
};

export function cartReducer(
  state: CartState,
  action: CartAction,
): CartState {
  switch (action.type) {
    // Add a product to the cart
    case 'ADD_ITEM': {
      const existingItem = state.items.find(
        (item: CartState['items'][number]) => item.id === action.payload.id,
      );

      // If product already exists, increase quantity
      if (existingItem) {
        return {
          ...state,
          items: state.items.map((item: CartState['items'][number]) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        };
      }

      // If product is new, add it with quantity 1
      return {
        ...state,
        items: [
          ...state.items,
          {
            ...action.payload,
            quantity: 1,
          },
        ],
      };
    }

    // Remove a product from the cart
    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter(
          (item: CartState['items'][number]) => item.id !== action.payload,
        ),
      };

    // Update product quantity
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items
          .map((item: CartState['items'][number]) =>
            item.id === action.payload.id
              ? { ...item, quantity: action.payload.quantity }
              : item,
          )
          .filter((item: CartState['items'][number]) => item.quantity > 0),
      };

    // Clear the entire cart
    case 'CLEAR_CART':
      return {
        ...state,
        items: [],
      };

    default:
      return state;
  }
}
