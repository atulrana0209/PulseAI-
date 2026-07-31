export type CorrelationPairKey =
  | 'sleep_vs_recovery'
  | 'calories_vs_weight'
  | 'water_vs_energy'
  | 'workout_vs_mood'
  | 'stress_vs_hr';

export interface DataPoint {
  x: number;
  y: number;
  label?: string;
}

export interface CorrelationAnalysis {
  id: string;
  key: CorrelationPairKey;
  title: string;
  icon: string;
  xAxisLabel: string;
  yAxisLabel: string;
  rCoefficient: number; // e.g. 0.88
  correlationStrength: string; // e.g. "Strong Positive (r = +0.88)"
  dataPoints: DataPoint[];
  aiExplanation: string;
  bioMechanism: string;
  actionableTakeaway: string;
}

export interface AnalyticsLabState {
  correlations: CorrelationAnalysis[];
  lastUpdated: string;
}
