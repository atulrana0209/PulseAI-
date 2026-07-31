import React from 'react';
import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { useThemeStore } from '../../../src/core/theme/useThemeStore';
import { useAnalyticsLabViewModel } from '../../../src/features/analyticsLab/presentation/useAnalyticsLabViewModel';
import { CorrelationSelector } from '../../../src/features/analyticsLab/presentation/components/CorrelationSelector';
import { ScatterPlotChart } from '../../../src/features/analyticsLab/presentation/components/ScatterPlotChart';
import { AiCorrelationExplanationCard } from '../../../src/features/analyticsLab/presentation/components/AiCorrelationExplanationCard';
import { GlassCard } from '../../../src/components/GlassCard';
import { Badge } from '../../../src/components/Badge';

export default function AnalyticsLabScreen() {
  const { isDark } = useThemeStore();
  const { correlations, activeCorrelation, activeKey, isLoading, selectCorrelation } =
    useAnalyticsLabViewModel();

  if (isLoading || !activeCorrelation) {
    return (
      <View className={`flex-1 items-center justify-center ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}>
        <ActivityIndicator size="large" color="#0ea5e9" />
        <Text className="text-xs text-sky-400 font-semibold mt-3">Computing Bio-Correlations & Regression...</Text>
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
            PULSE BIOPHYSICS ENGINE
          </Text>
          <Text className={`text-2xl font-black ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            Analytics Lab
          </Text>
        </View>

        <Badge label="CORRELATION ACTIVE" variant="online" />
      </View>

      {/* Correlation Selection Bar */}
      <CorrelationSelector
        correlations={correlations}
        activeKey={activeKey}
        onSelect={selectCorrelation}
      />

      {/* SVG Scatter Plot Chart with Linear Regression */}
      <GlassCard isDark={isDark} className="p-4 border-sky-500/30 mb-5" glowColor="rgba(14, 165, 233, 0.15)">
        <View className="flex-row items-center justify-between mb-2">
          <Text className="text-xs font-bold text-sky-400 uppercase tracking-wider">
            📊 Scatter Plot & Linear Regression
          </Text>
          <Text className="text-[10px] font-bold text-slate-400">
            {activeCorrelation.correlationStrength}
          </Text>
        </View>

        <ScatterPlotChart analysis={activeCorrelation} isDark={isDark} />
      </GlassCard>

      {/* AI Biological Relationship Explanation */}
      <AiCorrelationExplanationCard analysis={activeCorrelation} isDark={isDark} />
    </ScrollView>
  );
}
