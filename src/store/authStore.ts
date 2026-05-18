import { create } from 'zustand';
import api from '@/services/api';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: 'SUPER_ADMIN' | 'ADMIN' | 'MODERATOR';
  twoFactorEnabled: boolean;
}

export interface AuthState {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;

  // Actions
  checkAuth: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  verifyTwoFactor: (code: string) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoading: false,
  isAuthenticated: false,
  error: null,

  checkAuth: async () => {
    set({ isLoading: true });
    try {
      const { data } = await api.get('/admin/auth/me');
      set({ user: data.data, isAuthenticated: true, error: null });
    } catch (error) {
      set({ user: null, isAuthenticated: false });
    } finally {
      set({ isLoading: false });
    }
  },

  login: async (email: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await api.post('/admin/users/login', { email, password });

      if (data.data.twoFactorRequired) {
        set({ error: null });
        return;
      }

      set({
        user: data.data.user,
        isAuthenticated: true,
        error: null,
        isLoading: false
      });
    } catch (error: any) {
      const message = error.response?.data?.message || 'Login failed';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  verifyTwoFactor: async (code: string) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await api.post('/admin/users/verify-2fa', { code });
      set({
        user: data.data.user,
        isAuthenticated: true,
        error: null,
        isLoading: false
      });
    } catch (error: any) {
      const message = error.response?.data?.message || '2FA verification failed';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  logout: async () => {
    set({ isLoading: true });
    try {
      await api.post('/admin/users/logout');
    } finally {
      set({ user: null, isAuthenticated: false, isLoading: false, error: null });
    }
  },

  clearError: () => set({ error: null }),
}));
