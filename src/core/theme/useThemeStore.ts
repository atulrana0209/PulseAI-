import { create } from 'zustand';
import { storage, STORAGE_KEYS } from '../database/storage';

export type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeState {
  theme: ThemeMode;
  isDark: boolean;
  setTheme: (mode: ThemeMode) => Promise<void>;
  initTheme: () => Promise<void>;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  theme: 'dark',
  isDark: true,
  setTheme: async (mode: ThemeMode) => {
    const isDark = mode === 'dark';
    set({ theme: mode, isDark });
    await storage.setItem(STORAGE_KEYS.THEME_MODE, mode);
  },
  initTheme: async () => {
    const savedTheme = (await storage.getItem(STORAGE_KEYS.THEME_MODE)) as ThemeMode | null;
    const mode = savedTheme || 'dark';
    set({ theme: mode, isDark: mode === 'dark' });
  },
}));
