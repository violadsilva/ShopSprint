import { AuthProvider } from '@/features/auth/context/AuthContext';
import { CartProvider } from '@/features/cart/context/CartContext';
import AppRouter from './app/AppRouter';

function App() {
  return (
    <CartProvider>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </CartProvider>
  );
}

export default App;