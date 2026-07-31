import AsyncStorage from '@react-native-async-storage/async-storage';
import { CorrelationAnalysis, AnalyticsLabState } from '../domain/analyticsTypes';

const ANALYTICS_LAB_CACHE_KEY = '@pulseai_analytics_lab_cache';

const defaultCorrelations: CorrelationAnalysis[] = [
  {
    id: 'c_sleep_recovery',
    key: 'sleep_vs_recovery',
    title: 'Sleep Duration vs Recovery Score',
    icon: '🌙',
    xAxisLabel: 'Sleep Duration (Hours)',
    yAxisLabel: 'Recovery Score (%)',
    rCoefficient: 0.88,
    correlationStrength: 'Strong Positive (r = +0.88)',
    dataPoints: [
      { x: 5.5, y: 62, label: 'Mon' },
      { x: 6.2, y: 70, label: 'Tue' },
      { x: 7.0, y: 78, label: 'Wed' },
      { x: 7.5, y: 84, label: 'Thu' },
      { x: 8.0, y: 92, label: 'Fri' },
      { x: 8.2, y: 94, label: 'Sat' },
      { x: 8.5, y: 96, label: 'Sun' },
    ],
    aiExplanation: 'Every additional hour of sleep above 7.0 hours yields an average +9.2% increase in parasympathetic recovery score.',
    bioMechanism: 'Extended slow-wave sleep enhances growth hormone secretion and vagal nerve tone restoration.',
    actionableTakeaway: 'Maintain an 8.0h sleep target to consistently achieve >90% Recovery Capacity.',
  },
  {
    id: 'c_calories_weight',
    key: 'calories_vs_weight',
    title: 'Daily Calories vs Body Weight',
    icon: '⚖️',
    xAxisLabel: 'Caloric Intake (kcal)',
    yAxisLabel: 'Body Weight (kg)',
    rCoefficient: 0.76,
    correlationStrength: 'Moderate Positive (r = +0.76)',
    dataPoints: [
      { x: 2100, y: 73.2, label: 'Wk 1' },
      { x: 2250, y: 73.5, label: 'Wk 2' },
      { x: 2400, y: 73.8, label: 'Wk 3' },
      { x: 2500, y: 74.0, label: 'Wk 4' },
      { x: 2600, y: 74.2, label: 'Wk 5' },
    ],
    aiExplanation: 'A daily surplus of +350 kcal aligns with a clean lean mass gain rate of 0.25 kg per week.',
    bioMechanism: 'Optimal energy availability supports muscular protein synthesis without excess adipose storage.',
    actionableTakeaway: 'Keep daily intake at 2,500 kcal for steady lean hypertrophy progression.',
  },
  {
    id: 'c_water_energy',
    key: 'water_vs_energy',
    title: 'Hydration Intake vs Energy Level',
    icon: '💧',
    xAxisLabel: 'Hydration Intake (Liters)',
    yAxisLabel: 'Cognitive Energy Score (%)',
    rCoefficient: 0.82,
    correlationStrength: 'High Positive (r = +0.82)',
    dataPoints: [
      { x: 1.2, y: 55, label: 'Day 1' },
      { x: 1.8, y: 68, label: 'Day 2' },
      { x: 2.2, y: 78, label: 'Day 3' },
      { x: 2.8, y: 88, label: 'Day 4' },
      { x: 3.0, y: 95, label: 'Day 5' },
    ],
    aiExplanation: 'Hitting 3.0L daily hydration prevents mid-day fatigue drops and elevates cognitive energy.',
    bioMechanism: 'Intracellular fluid balance maintains optimal blood plasma volume and cerebral perfusion.',
    actionableTakeaway: 'Consume 500ml water upon waking to kickstart cellular hydration.',
  },
  {
    id: 'c_workout_mood',
    key: 'workout_vs_mood',
    title: 'Workout Strain Mins vs Mood Score',
    icon: '🏋️',
    xAxisLabel: 'Active Workout Strain (Mins)',
    yAxisLabel: 'Mood & Vitality Score (%)',
    rCoefficient: 0.91,
    correlationStrength: 'Strong Positive (r = +0.91)',
    dataPoints: [
      { x: 15, y: 65, label: 'Session 1' },
      { x: 30, y: 78, label: 'Session 2' },
      { x: 45, y: 88, label: 'Session 3' },
      { x: 52, y: 95, label: 'Session 4' },
      { x: 60, y: 92, label: 'Session 5' },
    ],
    aiExplanation: '50-55 minutes of resistance training yields peak post-workout endorphin and dopamine release.',
    bioMechanism: 'Exercise-induced beta-endorphins and BDNF expression elevate mood and synaptic plasticity.',
    actionableTakeaway: 'Cap workout duration at 50-60 mins to maximize mood boost without CNS overtraining.',
  },
  {
    id: 'c_stress_hr',
    key: 'stress_vs_hr',
    title: 'Autonomic Stress vs Resting HR',
    icon: '⚡',
    xAxisLabel: 'Stress Score (%)',
    yAxisLabel: 'Resting Heart Rate (BPM)',
    rCoefficient: 0.85,
    correlationStrength: 'High Positive (r = +0.85)',
    dataPoints: [
      { x: 15, y: 56, label: 'Relaxed' },
      { x: 25, y: 60, label: 'Normal' },
      { x: 45, y: 66, label: 'Elevated' },
      { x: 65, y: 74, label: 'High' },
      { x: 80, y: 82, label: 'Severe' },
    ],
    aiExplanation: 'Higher sympathetic stress directly correlates with elevated resting heart rate and reduced HRV.',
    bioMechanism: 'Sympathetic adrenal activation elevates cortisol and systemic vasoconstriction.',
    actionableTakeaway: 'Incorporate 10 mins breathwork when stress exceeds 40% to lower resting HR.',
  },
];

const defaultState: AnalyticsLabState = {
  correlations: defaultCorrelations,
  lastUpdated: new Date().toISOString(),
};

export class AnalyticsRepository {
  async getState(): Promise<AnalyticsLabState> {
    try {
      const cached = await AsyncStorage.getItem(ANALYTICS_LAB_CACHE_KEY);
      if (cached) {
        return JSON.parse(cached);
      }
    } catch (e) {
      console.warn('[AnalyticsRepository] Cache read error:', e);
    }

    await this.saveState(defaultState);
    return defaultState;
  }

  async saveState(state: AnalyticsLabState): Promise<void> {
    try {
      await AsyncStorage.setItem(ANALYTICS_LAB_CACHE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('[AnalyticsRepository] Cache write error:', e);
    }
  }
}

export const analyticsRepository = new AnalyticsRepository();
