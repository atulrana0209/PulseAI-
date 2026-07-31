export type StatusColor = 'emerald' | 'sky' | 'indigo' | 'cyan' | 'amber';

export interface DigitalTwinMetric {
  id: string;
  name: string;
  value: number | string;
  unit?: string;
  animatedPercent: number; // 0 - 100
  trend: string;
  trendDirection: 'up' | 'down' | 'stable';
  confidenceScore: number; // e.g. 98%
  aiExplanation: string;
  statusColor: StatusColor;
}

export interface DigitalTwinSummary {
  fitnessAge: number;
  biologicalAge: number;
  chronologicalAge: number;
  overallSyncScore: number;
  metrics: DigitalTwinMetric[];
  lastSynced: string;
}
