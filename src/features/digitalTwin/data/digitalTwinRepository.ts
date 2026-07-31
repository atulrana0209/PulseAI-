import AsyncStorage from '@react-native-async-storage/async-storage';
import { DigitalTwinSummary } from '../domain/digitalTwinTypes';

const DIGITAL_TWIN_CACHE_KEY = '@pulseai_digital_twin_cache';

const defaultTwinData: DigitalTwinSummary = {
  fitnessAge: 22.4,
  biologicalAge: 23.1,
  chronologicalAge: 28.0,
  overallSyncScore: 94,
  lastSynced: new Date().toISOString(),
  metrics: [
    {
      id: 'fit_age',
      name: 'Fitness Age',
      value: 22.4,
      unit: 'yrs',
      animatedPercent: 88,
      trend: '-5.6 yrs younger than actual age',
      trendDirection: 'up',
      confidenceScore: 98,
      aiExplanation: 'High VO2 max reserve and strong cardiovascular power place your physical capacity 5.6 years younger than your chronological age.',
      statusColor: 'emerald',
    },
    {
      id: 'bio_age',
      name: 'Biological Age',
      value: 23.1,
      unit: 'yrs',
      animatedPercent: 86,
      trend: '-4.9 yrs lower cellular aging',
      trendDirection: 'up',
      confidenceScore: 96,
      aiExplanation: 'HRV parasympathetic dominance and low systemic inflammation indicate optimal cellular regeneration.',
      statusColor: 'cyan',
    },
    {
      id: 'rec_cap',
      name: 'Recovery Capacity',
      value: 94,
      unit: '%',
      animatedPercent: 94,
      trend: '+4.2% increase this week',
      trendDirection: 'up',
      confidenceScore: 99,
      aiExplanation: 'Rapid parasympathetic rebound after intense physical strain. High readiness for overload.',
      statusColor: 'emerald',
    },
    {
      id: 'met_score',
      name: 'Metabolic Score',
      value: 88,
      unit: '/ 100',
      animatedPercent: 88,
      trend: '+3.1% improved fat oxidation',
      trendDirection: 'up',
      confidenceScore: 94,
      aiExplanation: 'Efficient glucose clearance and high mitochondrial density during Zone 2 aerobic workouts.',
      statusColor: 'sky',
    },
    {
      id: 'cardio_score',
      name: 'Cardio Score',
      value: 92,
      unit: '/ 100',
      animatedPercent: 92,
      trend: '+2.5% VO2 Max elevation',
      trendDirection: 'up',
      confidenceScore: 97,
      aiExplanation: 'Strong stroke volume and low resting heart rate (56 BPM) indicate high cardiac output capacity.',
      statusColor: 'indigo',
    },
    {
      id: 'mobility_score',
      name: 'Mobility Score',
      value: 85,
      unit: '/ 100',
      animatedPercent: 85,
      trend: 'Stable thoracic extension',
      trendDirection: 'stable',
      confidenceScore: 92,
      aiExplanation: 'Good thoracic and hip range of motion with minimal joint stiffness recorded during vision scans.',
      statusColor: 'cyan',
    },
    {
      id: 'stress_score',
      name: 'Stress Score',
      value: 18,
      unit: '/ 100',
      animatedPercent: 18,
      trend: '-6.4% lower autonomic stress',
      trendDirection: 'down',
      confidenceScore: 95,
      aiExplanation: 'Low sympathetic nervous system activation. Excellent autonomic balance and stress resilience.',
      statusColor: 'emerald',
    },
    {
      id: 'balance_score',
      name: 'Body Balance Score',
      value: 91,
      unit: '/ 100',
      animatedPercent: 91,
      trend: '98% shoulder symmetry',
      trendDirection: 'up',
      confidenceScore: 96,
      aiExplanation: 'Symmetrical kinetic chain distribution and balanced bilateral muscle engagement.',
      statusColor: 'sky',
    },
  ],
};

export class DigitalTwinRepository {
  async getTwinSummary(): Promise<DigitalTwinSummary> {
    try {
      const cached = await AsyncStorage.getItem(DIGITAL_TWIN_CACHE_KEY);
      if (cached) {
        return JSON.parse(cached);
      }
    } catch (e) {
      console.warn('[DigitalTwinRepository] Cache read error:', e);
    }

    await this.saveTwinSummary(defaultTwinData);
    return defaultTwinData;
  }

  async saveTwinSummary(data: DigitalTwinSummary): Promise<void> {
    try {
      await AsyncStorage.setItem(DIGITAL_TWIN_CACHE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error('[DigitalTwinRepository] Cache write error:', e);
    }
  }

  async refreshTwinData(): Promise<DigitalTwinSummary> {
    const updated: DigitalTwinSummary = {
      ...defaultTwinData,
      lastSynced: new Date().toISOString(),
    };
    await this.saveTwinSummary(updated);
    return updated;
  }
}

export const digitalTwinRepository = new DigitalTwinRepository();
