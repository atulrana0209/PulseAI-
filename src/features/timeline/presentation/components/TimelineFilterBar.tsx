import React from 'react';
import { ScrollView, TouchableOpacity, Text } from 'react-native';
import { FilterCategory } from '../useTimelineViewModel';

interface TimelineFilterBarProps {
  activeFilter: FilterCategory;
  onSelectFilter: (cat: FilterCategory) => void;
}

export const TimelineFilterBar: React.FC<TimelineFilterBarProps> = ({
  activeFilter,
  onSelectFilter,
}) => {
  const filters: { id: FilterCategory; label: string }[] = [
    { id: 'all', label: 'All Telemetry' },
    { id: 'workout', label: '🏋️ Workouts' },
    { id: 'meal', label: '🥗 Meals' },
    { id: 'recovery', label: '🔋 Recovery & Sleep' },
    { id: 'ai_insight', label: '🤖 AI Directives' },
  ];

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row mb-5">
      {filters.map((f) => {
        const isActive = activeFilter === f.id;
        return (
          <TouchableOpacity
            key={f.id}
            onPress={() => onSelectFilter(f.id)}
            className={`px-4 py-2 rounded-xl border mr-2 ${
              isActive ? 'bg-sky-500 border-sky-400' : 'bg-slate-900 border-slate-800'
            }`}
          >
            <Text className={`text-xs font-bold ${isActive ? 'text-white' : 'text-slate-400'}`}>
              {f.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};
