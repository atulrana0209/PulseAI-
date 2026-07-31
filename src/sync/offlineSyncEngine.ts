import { sqliteSyncQueue, PendingMutation } from '../core/database/sqliteSyncQueue';
import { apiClient } from '../core/api/apiClient';

class OfflineSyncEngine {
  private isSyncing = false;
  private isOnline = true;

  public setOnlineStatus(online: boolean) {
    this.isOnline = online;
    if (online) {
      console.log('[SyncEngine] Connectivity restored. Triggering offline sync process...');
      this.triggerSync();
    } else {
      console.log('[SyncEngine] Device is offline. Network operations will be queued locally.');
    }
  }

  public getOnlineStatus(): boolean {
    return this.isOnline;
  }

  public async triggerSync(): Promise<{ syncedCount: number; failedCount: number }> {
    if (this.isSyncing || !this.isOnline) {
      return { syncedCount: 0, failedCount: 0 };
    }

    this.isSyncing = true;
    let syncedCount = 0;
    let failedCount = 0;

    try {
      const pendingMutations = await sqliteSyncQueue.getPendingMutations();
      if (pendingMutations.length === 0) {
        this.isSyncing = false;
        return { syncedCount: 0, failedCount: 0 };
      }

      console.log(`[SyncEngine] Processing ${pendingMutations.length} pending offline mutations...`);

      for (const item of pendingMutations) {
        try {
          await this.executeMutation(item);
          await sqliteSyncQueue.removeMutation(item.id);
          syncedCount++;
        } catch (error) {
          console.error(`[SyncEngine] Failed to sync mutation ${item.id}:`, error);
          await sqliteSyncQueue.incrementRetry(item.id);
          failedCount++;

          // If retry count exceeds threshold, remove to avoid blocking queue (Dead letter behavior)
          if (item.retryCount >= 5) {
            console.warn(`[SyncEngine] Mutation ${item.id} exceeded max retries. Moving to dead-letter.`);
            await sqliteSyncQueue.removeMutation(item.id);
          }
        }
      }
    } catch (err) {
      console.error('[SyncEngine] Error during sync execution:', err);
    } finally {
      this.isSyncing = false;
    }

    return { syncedCount, failedCount };
  }

  private async executeMutation(mutation: PendingMutation): Promise<void> {
    const payload = JSON.parse(mutation.payload);
    await apiClient.request({
      url: mutation.endpoint,
      method: mutation.method,
      data: payload,
    });
  }
}

export const offlineSyncEngine = new OfflineSyncEngine();
