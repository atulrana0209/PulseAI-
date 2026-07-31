import AsyncStorage from '@react-native-async-storage/async-storage';
import { DashboardLayoutState, WidgetItem } from '../domain/widgetTypes';

const WIDGET_LAYOUT_CACHE_KEY = '@pulseai_dashboard_widgets_layout';

const defaultWidgets: WidgetItem[] = [
  { id: 'w_recovery', type: 'recovery', title: 'Recovery Score', icon: '🔋', size: 'medium', isPinned: true, isHidden: false, order: 1 },
  { id: 'w_heart', type: 'heart', title: 'Heart Rate', icon: '❤️', size: 'medium', isPinned: true, isHidden: false, order: 2 },
  { id: 'w_goals', type: 'goals', title: 'Daily Goals', icon: '🎯', size: 'large', isPinned: false, isHidden: false, order: 3 },
  { id: 'w_calories', type: 'calories', title: 'Calorie Burn', icon: '🔥', size: 'small', isPinned: false, isHidden: false, order: 4 },
  { id: 'w_sleep', type: 'sleep', title: 'Sleep Restoration', icon: '🌙', size: 'small', isPinned: false, isHidden: false, order: 5 },
  { id: 'w_water', type: 'water', title: 'Hydration Target', icon: '💧', size: 'small', isPinned: false, isHidden: false, order: 6 },
  { id: 'w_workout', type: 'workout', title: 'Workout Strain', icon: '🏋️', size: 'small', isPinned: false, isHidden: false, order: 7 },
  { id: 'w_weight', type: 'weight', title: 'Body Weight', icon: '⚖️', size: 'small', isPinned: false, isHidden: false, order: 8 },
];

const defaultLayoutState: DashboardLayoutState = {
  widgets: defaultWidgets,
  lastSaved: new Date().toISOString(),
};

export class WidgetRepository {
  async getLayout(): Promise<DashboardLayoutState> {
    try {
      const cached = await AsyncStorage.getItem(WIDGET_LAYOUT_CACHE_KEY);
      if (cached) {
        return JSON.parse(cached);
      }
    } catch (e) {
      console.warn('[WidgetRepository] Cache read error:', e);
    }

    await this.saveLayout(defaultLayoutState);
    return defaultLayoutState;
  }

  async saveLayout(state: DashboardLayoutState): Promise<void> {
    try {
      await AsyncStorage.setItem(WIDGET_LAYOUT_CACHE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('[WidgetRepository] Cache write error:', e);
    }
  }

  async resetToDefault(): Promise<DashboardLayoutState> {
    await this.saveLayout(defaultLayoutState);
    return defaultLayoutState;
  }
}

export const widgetRepository = new WidgetRepository();
