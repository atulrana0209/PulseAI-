import AsyncStorage from '@react-native-async-storage/async-storage';
import { VoiceMessage, VoiceCoachState, VoiceCommandKey } from '../domain/voiceTypes';

const VOICE_COACH_STORAGE_KEY = '@pulseai_voice_coach_messages';

const initialMessages: VoiceMessage[] = [
  {
    id: 'msg_welcome',
    sender: 'ai',
    text: 'Hello Alex! I am your Pulse Voice AI Coach. Speak or type commands like "Start Workout", "Log Water", or "Show Recovery".',
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  },
];

export class VoiceRepository {
  async getState(): Promise<VoiceCoachState> {
    try {
      const cached = await AsyncStorage.getItem(VOICE_COACH_STORAGE_KEY);
      if (cached) {
        return JSON.parse(cached);
      }
    } catch (e) {
      console.warn('[VoiceRepository] Cache read error:', e);
    }

    const state: VoiceCoachState = {
      messages: initialMessages,
      isListening: false,
      lastUpdated: new Date().toISOString(),
    };
    await this.saveState(state);
    return state;
  }

  async saveState(state: VoiceCoachState): Promise<void> {
    try {
      await AsyncStorage.setItem(VOICE_COACH_STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('[VoiceRepository] Cache write error:', e);
    }
  }

  parseCommand(input: string): VoiceCommandKey | null {
    const text = input.toLowerCase().trim();
    if (text.includes('start workout') || text.includes('begin workout')) return 'start_workout';
    if (text.includes('stop workout') || text.includes('end workout') || text.includes('finish workout')) return 'stop_workout';
    if (text.includes('water') || text.includes('log water') || text.includes('drink')) return 'log_water';
    if (text.includes('log meal') || text.includes('scan meal')) return 'log_meal';
    if (text.includes('analyze food') || text.includes('nutrition') || text.includes('macros')) return 'analyze_food';
    if (text.includes('recovery') || text.includes('show recovery') || text.includes('readiness')) return 'show_recovery';
    if (text.includes('plan') || text.includes('today') || text.includes("today's plan")) return 'todays_plan';
    if (text.includes('summary') || text.includes('workout summary') || text.includes('volume')) return 'workout_summary';
    return null;
  }

  generateAiResponse(command: VoiceCommandKey | null, rawInput: string): { responseText: string; actionTaken: string } {
    switch (command) {
      case 'start_workout':
        return {
          responseText: 'Hypertrophy workout session initialized! Live strain timer & heart rate zone tracking are active. Let\'s crush it!',
          actionTaken: 'WORKOUT_STARTED',
        };
      case 'stop_workout':
        return {
          responseText: 'Workout session completed! Saved 52 minutes of high strain, 520 calories burned, and 8,500 kg volume lifted.',
          actionTaken: 'WORKOUT_STOPPED',
        };
      case 'log_water':
        return {
          responseText: 'Logged +500 ml hydration contribution! Your daily total is now 2.4 L out of 3.0 L target (80%).',
          actionTaken: 'WATER_LOGGED_+500ML',
        };
      case 'log_meal':
        return {
          responseText: 'AI Meal Scanner activated! Taking you to meal vision scanner for instant macro analysis.',
          actionTaken: 'MEAL_SCANNER_OPENED',
        };
      case 'analyze_food':
        return {
          responseText: 'Latest meal analyzed: Grilled Salmon Bowl scored 94/100 Quality Grade (44g Protein, 46g Carbs, 8.5g Fiber).',
          actionTaken: 'FOOD_ANALYZED',
        };
      case 'show_recovery':
        return {
          responseText: 'Your Recovery Score is 92% (Prime State). HRV Index is 68 ms and parasympathetic tone is fully restored.',
          actionTaken: 'RECOVERY_DISPLAYED',
        };
      case 'todays_plan':
        return {
          responseText: 'Today\'s Plan: Hypertrophy Barbell Session at 14:00 PM, 3.0L Hydration Goal, and 30g slow casein protein at 22:00 PM.',
          actionTaken: 'PLAN_DISPLAYED',
        };
      case 'workout_summary':
        return {
          responseText: 'Workout Summary: 52 mins duration, 520 kcal active burn, 94/100 form quality score, and 12/12 reps completed.',
          actionTaken: 'SUMMARY_DISPLAYED',
        };
      default:
        return {
          responseText: `I heard: "${rawInput}". I am trained for commands like "Start Workout", "Log Water", "Show Recovery", or "Today's Plan".`,
          actionTaken: 'UNKNOWN_COMMAND',
        };
    }
  }
}

export const voiceRepository = new VoiceRepository();
