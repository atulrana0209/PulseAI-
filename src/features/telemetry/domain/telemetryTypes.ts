export interface HealthMetric {
  id: string;
  heartRate: number; // BPM
  caloriesBurned: number; // kcal
  activeMinutes: number;
  timestamp: string;
}

export interface MetricChartPoint {
  x: number;
  y: number;
  label: string;
}

export interface AddMetricInput {
  heartRate: number;
  caloriesBurned: number;
  activeMinutes: number;
}
