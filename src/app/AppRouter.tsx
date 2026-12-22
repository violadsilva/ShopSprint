
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import MainLayout from '@/layouts/MainLayout/MainLayout';
import HomePage from '@/pages/Home/HomePage';

import LoginPage from '@/features/auth/pages/LoginPage/LoginPage';
import RegisterPage from '@/features/auth/pages/LoginPage/RegisterPage/RegisterPage';
import AuthLayout from '@/layouts/AuthLayout/AuthLayout';

import useAuth from '@/features/auth/hooks/useAuth';

function AppRouter() {
  const { isAuthenticated } = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        {/* Shopping layout */}
        <Route element={<MainLayout />}>
          <Route
            path="/home"
            element={
              isAuthenticated ? (
                <HomePage />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />
        </Route>

        {/* Authentication layout */}
        <Route element={<AuthLayout />}>
          <Route
            path="/"
            element={
              isAuthenticated ? (
                <Navigate to="/home" replace />
              ) : (
                <LoginPage />
              )
            }
          />

          <Route
            path="/login"
            element={
              isAuthenticated ? (
                <Navigate to="/home" replace />
              ) : (
                <LoginPage />
              )
            }
          />

          <Route
            path="/register"
            element={
              isAuthenticated ? (
                <Navigate to="/home" replace />
              ) : (
                <RegisterPage />
              )
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
