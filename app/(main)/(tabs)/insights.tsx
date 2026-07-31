import React from 'react';
import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { useThemeStore } from '../../../src/core/theme/useThemeStore';
import { useInsightsViewModel } from '../../../src/features/aiInsights/presentation/useInsightsViewModel';
import { InsightCard } from '../../../src/features/aiInsights/presentation/components/InsightCard';
import { InsightCategoryFilter } from '../../../src/features/aiInsights/presentation/components/InsightCategoryFilter';
import { Badge } from '../../../src/components/Badge';

export default function InsightsScreen() {
  const { isDark } = useThemeStore();
  const { insights, activeFilter, expandedId, isLoading, toggleExpand, togglePin, setFilter } =
    useInsightsViewModel();

  if (isLoading) {
    return (
      <View className={`flex-1 items-center justify-center ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}>
        <ActivityIndicator size="large" color="#0ea5e9" />
        <Text className="text-xs text-sky-400 font-semibold mt-3">Synthesizing AI Bio-Observations...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      className={`flex-1 px-5 pt-14 ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}
      contentContainerStyle={{ paddingBottom: 50 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Top Header */}
      <View className="flex-row items-center justify-between mb-4">
        <View>
          <Text className={`text-[11px] font-bold uppercase tracking-widest ${isDark ? 'text-sky-400' : 'text-sky-600'}`}>
            PULSE OS • SYNAPSE ENGINE
          </Text>
          <Text className={`text-2xl font-black ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            AI Insights Engine
          </Text>
        </View>

        <Badge label="SYNTHESIS ACTIVE" variant="online" />
      </View>

      {/* Category Filter Bar */}
      <InsightCategoryFilter activeFilter={activeFilter} onSelectFilter={setFilter} />

      {/* AI Insights Card List */}
      {insights.length === 0 ? (
        <View className="py-12 items-center justify-center">
          <Text className="text-sm text-slate-400 font-medium">No insights synthesized for this category.</Text>
        </View>
      ) : (
        insights.map((insight) => (
          <InsightCard
            key={insight.id}
            insight={insight}
            isExpanded={expandedId === insight.id}
            onToggleExpand={toggleExpand}
            onTogglePin={togglePin}
            isDark={isDark}
          />
        ))
      )}
    </ScrollView>
  );
}
