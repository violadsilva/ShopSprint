import type { User } from '@/features/auth/types/auth.types';

export const mockUsers: (User & { password: string })[] = [
  {
    id: 'user-1',
    name: 'Test User',
    email: 'test@shopsprint.com',
    password: 'password123',
  },
];