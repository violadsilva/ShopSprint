
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';

import { loginSchema } from '@/features/auth/schemas/auth.schema';
import { loginUser } from '@/features/auth/services/auth.services';
import type { LoginCredentials } from '@/features/auth/types/auth.types';

import useAuth from '@/features/auth/hooks/useAuth';


function LoginForm() {

  const { login } = useAuth();
  const navigate = useNavigate();
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginCredentials>({
    resolver: zodResolver(loginSchema),
  });

  //executes when submitted for passes validation
  async function onSubmit(data: LoginCredentials): Promise<void> {
    setApiError(null);

    try {
    const response = await loginUser(data);

    login(response);
    navigate('/');

login(response);

navigate('/');
    } catch (error: unknown) {
      setApiError(
        error instanceof Error
          ? error.message
          : 'Login failed. Please try again.'
      );
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        autoComplete="email"
        {...register('email')}
        aria-invalid={Boolean(errors.email)}
      />
      {errors.email && <p role="alert">{errors.email.message}</p>}

      <label htmlFor="password">Password</label>
      <input
        id="password"
        type="password"
        autoComplete="current-password"
        {...register('password')}
        aria-invalid={Boolean(errors.password)}
      />
      {errors.password && <p role="alert">{errors.password.message}</p>}

      {apiError && <p role="alert">{apiError}</p>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Signing in...' : 'Sign in'}
      </button>
    </form>
  );
}

export default LoginForm;
