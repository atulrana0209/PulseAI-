import { apiClient } from '../../../core/api/apiClient';
import { HealthMetric, AddMetricInput } from '../domain/telemetryTypes';
import { sqliteSyncQueue } from '../../../core/database/sqliteSyncQueue';
import { offlineSyncEngine } from '../../../sync/offlineSyncEngine';

export class TelemetryRepository {
  async getRecentMetrics(): Promise<HealthMetric[]> {
    try {
      const response = await apiClient.get<HealthMetric[]>('/telemetry/recent');
      return response.data;
    } catch (error) {
      // Fallback mock telemetry history for offline preview
      return [
        { id: '1', heartRate: 72, caloriesBurned: 320, activeMinutes: 45, timestamp: '10:00 AM' },
        { id: '2', heartRate: 110, caloriesBurned: 450, activeMinutes: 60, timestamp: '11:00 AM' },
        { id: '3', heartRate: 142, caloriesBurned: 610, activeMinutes: 75, timestamp: '12:00 PM' },
        { id: '4', heartRate: 128, caloriesBurned: 740, activeMinutes: 90, timestamp: '01:00 PM' },
        { id: '5', heartRate: 85, caloriesBurned: 880, activeMinutes: 110, timestamp: '02:00 PM' },
      ];
    }
  }

  async logMetric(input: AddMetricInput): Promise<{ success: boolean; queuedOffline?: boolean }> {
    const isOnline = offlineSyncEngine.getOnlineStatus();

    if (!isOnline) {
      // Queue offline mutation into SQLite
      await sqliteSyncQueue.enqueueMutation({
        id: `mut_${Date.now()}`,
        endpoint: '/telemetry/log',
        method: 'POST',
        payload: JSON.stringify(input),
      });
      return { success: true, queuedOffline: true };
    }

    try {
      await apiClient.post('/telemetry/log', input);
      return { success: true, queuedOffline: false };
    } catch (error) {
      // Network failure during request - queue offline
      await sqliteSyncQueue.enqueueMutation({
        id: `mut_${Date.now()}`,
        endpoint: '/telemetry/log',
        method: 'POST',
        payload: JSON.stringify(input),
      });
      return { success: true, queuedOffline: true };
    }
  }
}

export const telemetryRepository = new TelemetryRepository();
