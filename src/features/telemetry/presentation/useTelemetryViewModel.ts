import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { telemetryRepository } from '../data/telemetryRepository';
import { HealthMetric, AddMetricInput } from '../domain/telemetryTypes';
import { offlineSyncEngine } from '../../../sync/offlineSyncEngine';

export const useTelemetryViewModel = () => {
  const queryClient = useQueryClient();
  const [isOnline, setIsOnline] = useState(true);
  const [liveBpm, setLiveBpm] = useState(72);

  // TanStack Query for metrics list
  const metricsQuery = useQuery<HealthMetric[]>({
    queryKey: ['telemetry', 'recent'],
    queryFn: () => telemetryRepository.getRecentMetrics(),
  });

  // Simulated Live WebSocket Heartbeat Stream
  useEffect(() => {
    const interval = setInterval(() => {
      if (isOnline) {
        const delta = Math.floor(Math.random() * 7) - 3;
        setLiveBpm((prev) => Math.min(Math.max(prev + delta, 60), 175));
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [isOnline]);

  // Log Metric Mutation
  const logMetricMutation = useMutation({
    mutationFn: (input: AddMetricInput) => telemetryRepository.logMetric(input),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['telemetry', 'recent'] });
    },
  });

  const toggleNetworkStatus = () => {
    const nextStatus = !isOnline;
    setIsOnline(nextStatus);
    offlineSyncEngine.setOnlineStatus(nextStatus);
  };

  const chartData = (metricsQuery.data || []).map((m: HealthMetric, index: number) => ({
    x: index,
    y: m.heartRate,
    label: m.timestamp,
  }));

  return {
    metrics: metricsQuery.data || [],
    isLoading: metricsQuery.isLoading,
    isError: metricsQuery.isError,
    error: metricsQuery.error,
    liveBpm,
    isOnline,
    toggleNetworkStatus,
    logMetric: logMetricMutation.mutate,
    isLogging: logMetricMutation.isPending,
    chartData,
  };
};
