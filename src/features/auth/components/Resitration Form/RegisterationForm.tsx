import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';

import { registerSchema } from '@/features/auth/schemas/auth.schema';
import { registerUser } from '@/features/auth/services/auth.services';
import type { RegisterData } from '@/features/auth/types/auth.types';

function RegisterForm() {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterData>({
    resolver: zodResolver(registerSchema),
  });

  async function onSubmit(data: RegisterData): Promise<void> {
    setApiError(null);

    try {
      await registerUser(data);

      navigate('/login');
    } catch (error: unknown) {
      setApiError(
        error instanceof Error
          ? error.message
          : 'Registration failed. Please try again.'
      );
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label htmlFor="name">Full name</label>
      <input
        id="name"
        type="text"
        autoComplete="name"
        {...register('name')}
        aria-invalid={Boolean(errors.name)}
      />
      {errors.name && <p role="alert">{errors.name.message}</p>}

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
        autoComplete="new-password"
        {...register('password')}
        aria-invalid={Boolean(errors.password)}
      />
      {errors.password && <p role="alert">{errors.password.message}</p>}

      {apiError && <p role="alert">{apiError}</p>}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Creating account...' : 'Create account'}
      </button>
    </form>
  );
}

export default RegisterForm;

