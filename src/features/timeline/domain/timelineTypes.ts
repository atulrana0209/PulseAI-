export type TimelineEventType =
  | 'workout'
  | 'meal'
  | 'hydration'
  | 'recovery'
  | 'sleep'
  | 'mood'
  | 'stress'
  | 'heart'
  | 'ai_insight';

export interface TimelineDetailItem {
  label: string;
  value: string;
}

export interface TimelineEvent {
  id: string;
  type: TimelineEventType;
  timestamp: string; // e.g. "07:30 AM"
  title: string;
  subtitle: string;
  icon: string;
  badgeText: string;
  statusColor: 'emerald' | 'sky' | 'indigo' | 'cyan' | 'amber' | 'rose';
  details: TimelineDetailItem[];
  aiNote: string;
  isExpanded?: boolean;
}

export interface TimelineState {
  events: TimelineEvent[];
  lastUpdated: string;
}
