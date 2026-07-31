import { create } from 'zustand';
import { User } from '../domain/authTypes';
import { storage, STORAGE_KEYS } from '../../../core/database/storage';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoadingSession: boolean;
  setUser: (user: User | null) => void;
  setSession: (user: User, accessToken: string, refreshToken: string) => Promise<void>;
  clearSession: () => Promise<void>;
  loadSession: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoadingSession: true,

  setUser: (user) => set({ user, isAuthenticated: !!user }),

  setSession: async (user, accessToken, refreshToken) => {
    await storage.setItem(STORAGE_KEYS.ACCESS_TOKEN, accessToken);
    await storage.setItem(STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
    await storage.setItem(STORAGE_KEYS.USER_SESSION, JSON.stringify(user));
    set({ user, isAuthenticated: true });
  },

  clearSession: async () => {
    await storage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    await storage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
    await storage.removeItem(STORAGE_KEYS.USER_SESSION);
    set({ user: null, isAuthenticated: false });
  },

  loadSession: async () => {
    set({ isLoadingSession: true });
    try {
      const storedUserStr = await storage.getItem(STORAGE_KEYS.USER_SESSION);
      const accessToken = await storage.getItem(STORAGE_KEYS.ACCESS_TOKEN);

      if (storedUserStr && accessToken) {
        const user: User = JSON.parse(storedUserStr);
        set({ user, isAuthenticated: true });
      } else {
        set({ user: null, isAuthenticated: false });
      }
    } catch (e) {
      console.error('[AuthStore] Failed to restore session:', e);
      set({ user: null, isAuthenticated: false });
    } finally {
      set({ isLoadingSession: false });
    }
  },
}));
