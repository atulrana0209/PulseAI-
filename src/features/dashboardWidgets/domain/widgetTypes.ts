export type WidgetType =
  | 'heart'
  | 'calories'
  | 'goals'
  | 'sleep'
  | 'recovery'
  | 'water'
  | 'weight'
  | 'workout';

export type WidgetSize = 'small' | 'medium' | 'large';

export interface WidgetItem {
  id: string;
  type: WidgetType;
  title: string;
  icon: string;
  size: WidgetSize;
  isPinned: boolean;
  isHidden: boolean;
  order: number;
}

export interface DashboardLayoutState {
  widgets: WidgetItem[];
  lastSaved: string;
}
