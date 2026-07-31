import AsyncStorage from '@react-native-async-storage/async-storage';
import { CopilotData } from '../domain/copilotTypes';

const COPILOT_STORAGE_KEY = '@pulseai_copilot_local_cache';

const defaultCopilotData: CopilotData = {
  morningBrief: {
    recoveryScore: 94,
    sleepSummary: {
      durationHours: 7.8,
      deepSleepMinutes: 110,
      remSleepMinutes: 95,
      score: 89,
    },
    readinessScore: 91,
    aiWorkoutRecommendation: {
      type: 'Hypertrophy & High-Intensity Cardio',
      intensity: 'High',
      recommendedDurationMin: 55,
      reasoning: 'CNS is fully restored. Parasympathetic tone indicates optimal muscle strain tolerance.',
    },
    hydrationGoal: {
      targetLiters: 3.2,
      currentLiters: 2.4,
    },
  },
  eveningSummary: {
    caloriesBurned: 680,
    caloriesGoal: 800,
    activeMinutes: 55,
    activeGoalMinutes: 60,
    recoveryScore: 94,
    goalCompletionPercent: 88,
    suggestions: [
      'Consume 30g slow-digesting casein protein before sleep.',
      'Begin 15-minute wind-down mobility routine by 22:00.',
      'Hydrate with 400ml electrolytes to offset training fluid loss.',
    ],
  },
  weeklyReport: {
    improvements: [
      'Average Resting HR decreased by 3 BPM (59 → 56 BPM)',
      'Deep Sleep duration increased by +22% vs previous week',
      'VO2 Max estimated trend improved by +1.4%',
    ],
    declines: [
      'Hydration target missed on 2 out of 7 days',
    ],
    trends: [
      { metric: 'Cardio Readiness', changePercent: 8.5, status: 'up' },
      { metric: 'Sleep Efficiency', changePercent: 5.2, status: 'up' },
      { metric: 'Avg Stress Level', changePercent: -4.1, status: 'down' },
    ],
    aiCoachingAdvice:
      'Your physiological adaptation is accelerating. Consider increasing compound training resistance by 2.5% next week while maintaining your current 22:30 sleep schedule.',
  },
  lastUpdated: new Date().toISOString(),
};

export class CopilotRepository {
  async getCopilotData(): Promise<CopilotData> {
    try {
      const cached = await AsyncStorage.getItem(COPILOT_STORAGE_KEY);
      if (cached) {
        return JSON.parse(cached);
      }
    } catch (e) {
      console.warn('[CopilotRepository] Failed to read AsyncStorage cache:', e);
    }

    // Save default mock data to cache for persistent offline use
    await this.saveCopilotData(defaultCopilotData);
    return defaultCopilotData;
  }

  async saveCopilotData(data: CopilotData): Promise<void> {
    try {
      await AsyncStorage.setItem(COPILOT_STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error('[CopilotRepository] Failed to cache data:', e);
    }
  }

  async refreshData(): Promise<CopilotData> {
    const updated: CopilotData = {
      ...defaultCopilotData,
      lastUpdated: new Date().toISOString(),
    };
    await this.saveCopilotData(updated);
    return updated;
  }
}

export const copilotRepository = new CopilotRepository();
