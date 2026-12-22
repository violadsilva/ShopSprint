import { createContext, useContext, useEffect, useReducer } from 'react';
import type { ReactNode } from 'react';

import useLocalStorage from '@/features/auth/hooks/useLocalStorage';
import type { CartItem, CartState } from '@/features/cart/types/cart.types';
import { cartReducer } from '@/features/cart/pages/CartPage/cart.reducer';
import type { Product } from '@/features/products/types/product.types';
import {
  calculateCartCount,
  calculateUniqueItemCount,
  calculateCartTotal,
} from '@/features/cart/cart.utils';

interface CartContextValue {
  items: CartItem[];
  cartCount: number;
  uniqueItemCount: number;
  cartTotal: number;
  addItem: (product: Product) => void;
  removeItem: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
}

export const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [savedItems, setSavedItems] = useLocalStorage<CartItem[]>(
    'shopsprint-cart',
    [],
  );

  const [state, dispatch] = useReducer(
    cartReducer,
    savedItems,
    (items: CartItem[]): CartState => ({ items }),
  );

  useEffect(() => {
    setSavedItems(state.items);
  }, [state.items, setSavedItems]);

  const addItem = (product: Product): void => {
    dispatch({ type: 'ADD_ITEM', payload: product });
  };

  const removeItem = (id: number): void => {
    dispatch({ type: 'REMOVE_ITEM', payload: id });
  };

  const updateQuantity = (id: number, quantity: number): void => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
  };

  const clearCart = (): void => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const cartCount = calculateCartCount(state.items);
  const uniqueItemCount = calculateUniqueItemCount(state.items);
  const cartTotal = calculateCartTotal(state.items);

  const value: CartContextValue = {
    items: state.items,
    cartCount,
    uniqueItemCount,
    cartTotal,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }

  return context;
}
