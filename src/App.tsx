import { AuthProvider } from '@/features/auth/context/AuthContext';
import { CartProvider } from '@/features/cart/context/CartContext';
import AppRouter from './app/AppRouter';
import { ThemeProvider } from '@/features/theme/context/ThemeContext';
function App() {
  return (
    <ThemeProvider>
    <CartProvider>
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </CartProvider>
    </ThemeProvider>
  );
}

export default App;