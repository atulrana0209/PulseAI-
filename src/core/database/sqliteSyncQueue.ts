import * as SQLite from 'expo-sqlite';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface PendingMutation {
  id: string;
  endpoint: string;
  method: 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  payload: string; // JSON stringified
  createdAt: number;
  retryCount: number;
}

const ASYNC_STORAGE_FALLBACK_KEY = '@pulseai_offline_queue_fallback';

class SQLiteSyncQueueManager {
  private dbName = 'pulseai_offline_queue.db';
  private db: SQLite.SQLiteDatabase | null = null;
  private useFallback = false;
  private isInitialized = false;

  private async getDB(): Promise<SQLite.SQLiteDatabase | null> {
    if (this.useFallback) return null;
    if (this.db) return this.db;
    try {
      this.db = await SQLite.openDatabaseAsync(this.dbName);
      return this.db;
    } catch (e) {
      console.warn('[SQLiteQueue] openDatabaseAsync failed, falling back to AsyncStorage storage.', e);
      this.useFallback = true;
      return null;
    }
  }

  async initQueueTable(): Promise<void> {
    if (this.isInitialized) return;
    try {
      const db = await this.getDB();
      if (db) {
        // Try creating table with execAsync
        await db.execAsync(
          `CREATE TABLE IF NOT EXISTS pending_mutations (id TEXT PRIMARY KEY NOT NULL, endpoint TEXT NOT NULL, method TEXT NOT NULL, payload TEXT NOT NULL, createdAt INTEGER NOT NULL, retryCount INTEGER DEFAULT 0);`
        );
        this.isInitialized = true;
        return;
      }
    } catch (error) {
      console.warn('[SQLiteQueue] Native SQLite initialization failed. Switching to resilient AsyncStorage fallback queue.');
      this.useFallback = true;
    }
    this.isInitialized = true;
  }

  async enqueueMutation(mutation: Omit<PendingMutation, 'createdAt' | 'retryCount'>): Promise<void> {
    await this.initQueueTable();
    const createdAt = Date.now();
    const fullMutation: PendingMutation = {
      ...mutation,
      createdAt,
      retryCount: 0,
    };

    if (!this.useFallback) {
      try {
        const db = await this.getDB();
        if (db) {
          await db.runAsync(
            `INSERT INTO pending_mutations (id, endpoint, method, payload, createdAt, retryCount) VALUES (?, ?, ?, ?, ?, 0);`,
            [fullMutation.id, fullMutation.endpoint, fullMutation.method, fullMutation.payload, createdAt]
          );
          return;
        }
      } catch (error) {
        console.warn('[SQLiteQueue] SQLite enqueue failed, falling back to AsyncStorage.', error);
        this.useFallback = true;
      }
    }

    // Fallback path
    try {
      const existing = await this.getFallbackQueue();
      existing.push(fullMutation);
      await AsyncStorage.setItem(ASYNC_STORAGE_FALLBACK_KEY, JSON.stringify(existing));
    } catch (e) {
      console.error('[SQLiteQueue] Fallback enqueue failed:', e);
    }
  }

  async getPendingMutations(): Promise<PendingMutation[]> {
    await this.initQueueTable();
    if (!this.useFallback) {
      try {
        const db = await this.getDB();
        if (db) {
          const rows = await db.getAllAsync<PendingMutation>(
            `SELECT * FROM pending_mutations ORDER BY createdAt ASC;`
          );
          return rows;
        }
      } catch (error) {
        console.warn('[SQLiteQueue] SQLite fetch failed, using fallback queue.', error);
        this.useFallback = true;
      }
    }

    return await this.getFallbackQueue();
  }

  async removeMutation(id: string): Promise<void> {
    if (!this.useFallback) {
      try {
        const db = await this.getDB();
        if (db) {
          await db.runAsync(`DELETE FROM pending_mutations WHERE id = ?;`, [id]);
          return;
        }
      } catch (error) {
        this.useFallback = true;
      }
    }

    try {
      const queue = await this.getFallbackQueue();
      const updated = queue.filter((m) => m.id !== id);
      await AsyncStorage.setItem(ASYNC_STORAGE_FALLBACK_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error('[SQLiteQueue] Fallback remove failed:', e);
    }
  }

  async incrementRetry(id: string): Promise<void> {
    if (!this.useFallback) {
      try {
        const db = await this.getDB();
        if (db) {
          await db.runAsync(`UPDATE pending_mutations SET retryCount = retryCount + 1 WHERE id = ?;`, [id]);
          return;
        }
      } catch (error) {
        this.useFallback = true;
      }
    }

    try {
      const queue = await this.getFallbackQueue();
      const updated = queue.map((m) => (m.id === id ? { ...m, retryCount: m.retryCount + 1 } : m));
      await AsyncStorage.setItem(ASYNC_STORAGE_FALLBACK_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error('[SQLiteQueue] Fallback retry increment failed:', e);
    }
  }

  async clearQueue(): Promise<void> {
    if (!this.useFallback) {
      try {
        const db = await this.getDB();
        if (db) {
          await db.runAsync(`DELETE FROM pending_mutations;`);
          return;
        }
      } catch (error) {
        this.useFallback = true;
      }
    }

    try {
      await AsyncStorage.removeItem(ASYNC_STORAGE_FALLBACK_KEY);
    } catch (e) {
      console.error('[SQLiteQueue] Fallback clear failed:', e);
    }
  }

  private async getFallbackQueue(): Promise<PendingMutation[]> {
    try {
      const raw = await AsyncStorage.getItem(ASYNC_STORAGE_FALLBACK_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }
}

export const sqliteSyncQueue = new SQLiteSyncQueueManager();
