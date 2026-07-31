import AsyncStorage from '@react-native-async-storage/async-storage';
import { TimelineEvent, TimelineState } from '../domain/timelineTypes';

const TIMELINE_STORAGE_KEY = '@pulseai_health_timeline_events';

const defaultEvents: TimelineEvent[] = [
  {
    id: 't_sleep',
    type: 'sleep',
    timestamp: '06:45 AM',
    title: 'Sleep Restoration Complete',
    subtitle: '7.8 Hours • Score 89%',
    icon: '🌙',
    badgeText: 'RESTORED',
    statusColor: 'indigo',
    details: [
      { label: 'Deep Sleep', value: '110 mins' },
      { label: 'REM Sleep', value: '95 mins' },
      { label: 'Sleep Efficiency', value: '94%' },
      { label: 'Sleep Debt', value: '0.2 hrs' },
    ],
    aiNote: 'Deep sleep restoration reached optimal threshold. Parasympathetic recovery is fully primed.',
  },
  {
    id: 't_workout',
    type: 'workout',
    timestamp: '07:30 AM',
    title: 'Hypertrophy Strength Session',
    subtitle: '52 Mins • 520 kcal Burned',
    icon: '🏋️',
    badgeText: 'HIGH STRAIN',
    statusColor: 'emerald',
    details: [
      { label: 'Barbell Volume', value: '8,500 kg' },
      { label: 'Peak HR', value: '172 BPM' },
      { label: 'Form Quality', value: '94 / 100' },
      { label: 'Reps Completed', value: '12 / 12' },
    ],
    aiNote: 'Excellent kinetic symmetry recorded in Motion Lab. Heavy compound loading target met.',
  },
  {
    id: 't_meal',
    type: 'meal',
    timestamp: '09:15 AM',
    title: 'Post-Workout Salmon & Quinoa Bowl',
    subtitle: '504 kcal • 44g Protein',
    icon: '🥗',
    badgeText: 'MACRO SCAN',
    statusColor: 'sky',
    details: [
      { label: 'Protein', value: '44g' },
      { label: 'Carbs', value: '46g' },
      { label: 'Healthy Fats', value: '16g' },
      { label: 'Fiber', value: '8.5g' },
    ],
    aiNote: 'High protein density supports post-exercise muscle protein synthesis window.',
  },
  {
    id: 't_hydration',
    type: 'hydration',
    timestamp: '11:00 AM',
    title: 'Electrolyte Hydration Boost',
    subtitle: '+500 ml Intake',
    icon: '💧',
    badgeText: '+500 ML',
    statusColor: 'cyan',
    details: [
      { label: 'Total Hydration', value: '1.8 / 3.0 L' },
      { label: 'Electrolyte Balance', value: 'Optimal' },
    ],
    aiNote: 'Intake offsets workout fluid loss and prevents intracellular dehydration.',
  },
  {
    id: 't_recovery',
    type: 'recovery',
    timestamp: '01:00 PM',
    title: 'Parasympathetic Recovery Peak',
    subtitle: 'Recovery Score 94%',
    icon: '🔋',
    badgeText: 'PRIME',
    statusColor: 'emerald',
    details: [
      { label: 'HRV Index', value: '68 ms' },
      { label: 'CNS Fatigue', value: '18%' },
      { label: 'Readiness', value: '91%' },
    ],
    aiNote: 'High vagal tone detected. CNS is completely recovered from morning session.',
  },
  {
    id: 't_mood',
    type: 'mood',
    timestamp: '03:30 PM',
    title: 'Energetic & Focused Bio-State',
    subtitle: 'Cognitive Peak Window',
    icon: '🧠',
    badgeText: 'HIGH FOCUS',
    statusColor: 'amber',
    details: [
      { label: 'Mental Clarity', value: '95%' },
      { label: 'Energy State', value: 'High' },
    ],
    aiNote: 'Dopamine and norepinephrine levels indicate high focus capacity.',
  },
  {
    id: 't_stress',
    type: 'stress',
    timestamp: '05:00 PM',
    title: 'Low Autonomic Stress State',
    subtitle: '18% Stress Level',
    icon: '⚡',
    badgeText: 'LOW STRESS',
    statusColor: 'emerald',
    details: [
      { label: 'Autonomic Balance', value: 'Optimal' },
      { label: 'Cortisol Level', value: 'Low' },
    ],
    aiNote: 'Low sympathetic drive allows full physiological recovery between training sessions.',
  },
  {
    id: 't_heart',
    type: 'heart',
    timestamp: '06:30 PM',
    title: 'Cardio Zone Spike Telemetry',
    subtitle: 'Live HR Spike 142 BPM',
    icon: '❤️',
    badgeText: 'CARDIO ZONE',
    statusColor: 'rose',
    details: [
      { label: 'Steady Heart Rate', value: '142 BPM' },
      { label: 'HR Zone', value: 'Cardio Endurance' },
    ],
    aiNote: 'Aerobic zone 2 cardiovascular adaptation active.',
  },
  {
    id: 't_ai_insight',
    type: 'ai_insight',
    timestamp: '08:00 PM',
    title: 'AI Directive: Evening Recovery Protocol',
    subtitle: 'Wind-Down & Protein Timing',
    icon: '🤖',
    badgeText: 'AI DIRECTIVE',
    statusColor: 'sky',
    details: [
      { label: 'Casein Target', value: '30g' },
      { label: 'Sleep Window', value: '22:30 PM' },
    ],
    aiNote: 'Prepare 30g slow-digesting casein protein. Begin light stretching by 22:00.',
  },
];

const defaultTimelineState: TimelineState = {
  events: defaultEvents,
  lastUpdated: new Date().toISOString(),
};

export class TimelineRepository {
  async getTimelineState(): Promise<TimelineState> {
    try {
      const cached = await AsyncStorage.getItem(TIMELINE_STORAGE_KEY);
      if (cached) {
        return JSON.parse(cached);
      }
    } catch (e) {
      console.warn('[TimelineRepository] Cache read error:', e);
    }

    await this.saveTimelineState(defaultTimelineState);
    return defaultTimelineState;
  }

  async saveTimelineState(state: TimelineState): Promise<void> {
    try {
      await AsyncStorage.setItem(TIMELINE_STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('[TimelineRepository] Cache write error:', e);
    }
  }
}

export const timelineRepository = new TimelineRepository();
