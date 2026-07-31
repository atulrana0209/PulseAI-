export type VoiceCommandKey =
  | 'start_workout'
  | 'stop_workout'
  | 'log_water'
  | 'log_meal'
  | 'analyze_food'
  | 'show_recovery'
  | 'todays_plan'
  | 'workout_summary';

export interface VoiceMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  actionTaken?: string;
  isAudioPlaying?: boolean;
}

export interface VoiceCoachState {
  messages: VoiceMessage[];
  isListening: boolean;
  activeCommand?: VoiceCommandKey;
  lastUpdated: string;
}
