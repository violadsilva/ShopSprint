
import { createContext } from 'react';
import type { ReactNode } from 'react';

import useLocalStorage from '@/features/auth/hooks/useLocalStorage';
import type { User, AuthResponse } from '@/features/auth/types/auth.types';
//user login info
//AuthResponse response returned by login api
type AuthState = {
  user: User | null;
  token: string | null;
};

type AuthContextType = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (response: AuthResponse) => void;
  logout: () => void;
};

type AuthProviderProps = {
  children: ReactNode;
};

const initialAuthState: AuthState = {
  user: null,
  token: null,
};

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export function AuthProvider({ children }: AuthProviderProps) {
  //saving authentication information under the shopsprint-auth key
  const [authState, setAuthState] = useLocalStorage<AuthState>(
    'shopsprint-auth',
    initialAuthState//default state when user s not loged
  );

  function login(response: AuthResponse): void {
    setAuthState({
      user: response.user,
      token: response.token,
    });
  }

  function logout(): void {
    setAuthState(initialAuthState);
  }
  //determines if loggedin both are true
  const isAuthenticated = Boolean(authState.token && authState.user);

  return (
    <AuthContext.Provider
      value={{
        user: authState.user,
        token: authState.token,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
