export type InsightCategory = 'recovery' | 'nutrition' | 'workout' | 'telemetry' | 'sleep';

export interface ReasoningBreakdown {
  dataPointsAnalyzed: number;
  baselineComparison: string;
  biologicalMechanism: string;
}

export interface AiInsightItem {
  id: string;
  category: InsightCategory;
  title: string;
  icon: string;
  observationText: string;
  confidenceScore: number; // e.g. 98
  impactLevel: 'high' | 'medium' | 'low';
  reasoning: ReasoningBreakdown;
  actionableDirective: string;
  createdAt: string;
  isPinned?: boolean;
}

export interface InsightsEngineState {
  insights: AiInsightItem[];
  lastUpdated: string;
}
