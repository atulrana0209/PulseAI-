import AsyncStorage from '@react-native-async-storage/async-storage';
import { AiInsightItem, InsightsEngineState } from '../domain/insightTypes';

const INSIGHTS_STORAGE_KEY = '@pulseai_insights_engine_data';

const defaultInsights: AiInsightItem[] = [
  {
    id: 'ins_sleep_recovery',
    category: 'recovery',
    title: 'Sleep Duration & Recovery Surge',
    icon: '🌙',
    observationText: 'You recover 24% better after 8+ hours of deep sleep.',
    confidenceScore: 98,
    impactLevel: 'high',
    reasoning: {
      dataPointsAnalyzed: 142,
      baselineComparison: 'Average recovery is 67% on <7h sleep vs 91% on >8h sleep.',
      biologicalMechanism: 'Slow-wave sleep stage 3/4 extends growth hormone pulsatile release and clears metabolic waste.',
    },
    actionableDirective: 'Set bedtime target to 22:30 PM to secure an 8-hour sleep window.',
    createdAt: new Date().toISOString(),
    isPinned: true,
  },
  {
    id: 'ins_cardio_weekend',
    category: 'telemetry',
    title: 'Weekend Cardiovascular Efficiency',
    icon: '🫀',
    observationText: 'Your cardiovascular endurance and HR stability improve by 14% on weekends.',
    confidenceScore: 94,
    impactLevel: 'medium',
    reasoning: {
      dataPointsAnalyzed: 96,
      baselineComparison: 'Weekend resting HR averages 52 BPM vs 60 BPM during weekday work stress.',
      biologicalMechanism: 'Lower cortisol and reduced sympathetic drive allow enhanced stroke volume.',
    },
    actionableDirective: 'Schedule primary Zone 2 aerobic endurance runs on Saturday mornings.',
    createdAt: new Date().toISOString(),
    isPinned: true,
  },
  {
    id: 'ins_protein_deficit',
    category: 'nutrition',
    title: 'Protein Intake vs Hypertrophy Goal',
    icon: '🥗',
    observationText: 'Protein intake is currently 18% below your daily 160g target.',
    confidenceScore: 96,
    impactLevel: 'high',
    reasoning: {
      dataPointsAnalyzed: 38,
      baselineComparison: 'Average daily protein is 131g vs target 160g (2.0g/kg lean mass).',
      biologicalMechanism: 'Sub-optimal leucine saturation reduces muscle protein synthesis rate post-workout.',
    },
    actionableDirective: 'Add a 30g whey isolate or casein shake post-workout to close the gap.',
    createdAt: new Date().toISOString(),
    isPinned: false,
  },
  {
    id: 'ins_hydration_drop',
    category: 'telemetry',
    title: 'Post-Workout Hydration Depletion',
    icon: '💧',
    observationText: 'Hydration levels drop by 35% post-workout if electrolyte intake is delayed.',
    confidenceScore: 95,
    impactLevel: 'high',
    reasoning: {
      dataPointsAnalyzed: 54,
      baselineComparison: 'Intracellular water index drops from 92% to 60% within 90 mins of heavy strain.',
      biologicalMechanism: 'Sweat rate removes sodium and potassium, triggering intracellular fluid shifts.',
    },
    actionableDirective: 'Consume 500ml water with sodium/potassium electrolytes immediately post-workout.',
    createdAt: new Date().toISOString(),
    isPinned: false,
  },
  {
    id: 'ins_stress_consistency',
    category: 'telemetry',
    title: 'Sleep Consistency & Stress Spikes',
    icon: '⚡',
    observationText: 'Sympathetic stress spikes when sleep window deviates by >45 minutes.',
    confidenceScore: 92,
    impactLevel: 'medium',
    reasoning: {
      dataPointsAnalyzed: 78,
      baselineComparison: 'Irregular sleep timing increases next-day autonomic stress by +16%.',
      biologicalMechanism: 'Circadian misalignment disrupts suprachiasmatic nucleus signaling and adrenal rhythms.',
    },
    actionableDirective: 'Keep sleep and wake times consistent within a 30-minute window every day.',
    createdAt: new Date().toISOString(),
    isPinned: false,
  },
];

const defaultState: InsightsEngineState = {
  insights: defaultInsights,
  lastUpdated: new Date().toISOString(),
};

export class InsightRepository {
  async getState(): Promise<InsightsEngineState> {
    try {
      const cached = await AsyncStorage.getItem(INSIGHTS_STORAGE_KEY);
      if (cached) {
        return JSON.parse(cached);
      }
    } catch (e) {
      console.warn('[InsightRepository] Cache read error:', e);
    }

    await this.saveState(defaultState);
    return defaultState;
  }

  async saveState(state: InsightsEngineState): Promise<void> {
    try {
      await AsyncStorage.setItem(INSIGHTS_STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('[InsightRepository] Cache write error:', e);
    }
  }

  async togglePin(id: string): Promise<InsightsEngineState> {
    const current = await this.getState();
    const updated = current.insights.map((item) =>
      item.id === id ? { ...item, isPinned: !item.isPinned } : item
    );
    const newState: InsightsEngineState = {
      ...current,
      insights: updated,
      lastUpdated: new Date().toISOString(),
    };
    await this.saveState(newState);
    return newState;
  }
}

export const insightRepository = new InsightRepository();
