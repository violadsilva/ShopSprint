import { delay, http, HttpResponse } from 'msw';

import { mockUsers } from './users.mock';
import type {
  LoginCredentials,
  RegisterData,
} from '@/features/auth/types/auth.types';

export const authHandlers = [
  // Login endpoint must match the request fro loginUser()
  //the login form calls loginUser(data)
  http.post('/api/auth/login', async ({ request }) => {
    await delay(500);

    const credentials = (await request.json()) as LoginCredentials;
//checks where the stored email and password matches entered by user
    const user = mockUsers.find(
      (item) =>
        item.email === credentials.email &&
        item.password === credentials.password
    );

    if (!user) {
      return HttpResponse.json(
        { message: 'Invalid email or password.' },
        { status: 401 }
      );
    }

    const { password: _password, ...safeUser } = user;

    return HttpResponse.json({
      user: safeUser,
      token: 'mock-auth-token',
    });
  }),
//Login form executes

  // Registration
  http.post('/api/auth/register', async ({ request }) => {
    await delay(500);

    const userData = (await request.json()) as RegisterData;
//checking for exisiting account
    const existingUser = mockUsers.find(
      (user) => user.email === userData.email
    );

    if (existingUser) {
      return HttpResponse.json(
        { message: 'An account with this email already exists.' },
        { status: 409 }//conflict
      );
    }

    const newUser = {
      id: `user-${mockUsers.length + 1}`,
      name: userData.name,
      email: userData.email,
      password: userData.password,
    };

    mockUsers.push(newUser);

    const { password: _password, ...safeUser } = newUser;

    return HttpResponse.json({
      user: safeUser,
      token: 'mock-auth-token',
    });
  }),
];

// RegistrationForm should then pass this response to:
// login(response);