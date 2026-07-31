import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Universal Key-Value Storage abstraction.
 * Provides synchronous-like interface backed by fast storage (MMKV or AsyncStorage).
 * Abstracted so switching underlying native persistence engines requires zero app refactoring.
 */
export interface StorageInterface {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
  clear(): Promise<void>;
}

class AppStorage implements StorageInterface {
  async getItem(key: string): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(key);
    } catch (error) {
      console.error(`[Storage] Error reading key: ${key}`, error);
      return null;
    }
  }

  async setItem(key: string, value: string): Promise<void> {
    try {
      await AsyncStorage.setItem(key, value);
    } catch (error) {
      console.error(`[Storage] Error setting key: ${key}`, error);
    }
  }

  async removeItem(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error(`[Storage] Error removing key: ${key}`, error);
    }
  }

  async clear(): Promise<void> {
    try {
      await AsyncStorage.clear();
    } catch (error) {
      console.error('[Storage] Error clearing storage', error);
    }
  }
}

export const storage = new AppStorage();

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'pulseai_access_token',
  REFRESH_TOKEN: 'pulseai_refresh_token',
  USER_SESSION: 'pulseai_user_session',
  THEME_MODE: 'pulseai_theme_mode',
  OFFLINE_QUEUE: 'pulseai_offline_queue',
} as const;
