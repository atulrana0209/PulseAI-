import React from 'react';
import { ScrollView, TouchableOpacity, Text } from 'react-native';
import { InsightFilterCategory } from '../useInsightsViewModel';

interface InsightCategoryFilterProps {
  activeFilter: InsightFilterCategory;
  onSelectFilter: (cat: InsightFilterCategory) => void;
}

export const InsightCategoryFilter: React.FC<InsightCategoryFilterProps> = ({
  activeFilter,
  onSelectFilter,
}) => {
  const filters: { id: InsightFilterCategory; label: string }[] = [
    { id: 'all', label: 'All Observations' },
    { id: 'recovery', label: '🌙 Sleep & Recovery' },
    { id: 'nutrition', label: '🥗 Nutrition & Macros' },
    { id: 'telemetry', label: '🫀 Telemetry & Stress' },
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
