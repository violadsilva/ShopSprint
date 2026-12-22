import type {
  LoginCredentials,
  RegisterData,
  AuthResponse,
} from '@/features/auth/types/auth.types';

export async function loginUser(
  credentials: LoginCredentials
): Promise<AuthResponse> {
  //Http request
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    //sending user info 
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    throw new Error('Invalid email or password.');
  }
//reading the response body
  const data: unknown = await response.json();

  return data as AuthResponse;
}

export async function registerUser(
  userData: RegisterData
): Promise<AuthResponse> {
  const response = await fetch('/api/auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    throw new Error('Registration failed. Please try again.');
  }

  const data: unknown = await response.json();

  return data as AuthResponse;
}