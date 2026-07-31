import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useThemeStore } from '../../../src/core/theme/useThemeStore';
import { useDigitalTwinViewModel } from '../../../src/features/digitalTwin/presentation/useDigitalTwinViewModel';
import { DigitalTwinHeaderCard } from '../../../src/features/digitalTwin/presentation/components/DigitalTwinHeaderCard';
import { TwinMetricTile } from '../../../src/features/digitalTwin/presentation/components/TwinMetricTile';
import { Badge } from '../../../src/components/Badge';

export default function DigitalTwinScreen() {
  const { isDark } = useThemeStore();
  const { twinData, isLoading, isSyncing, handleRefresh } = useDigitalTwinViewModel();

  if (isLoading || !twinData) {
    return (
      <View className={`flex-1 items-center justify-center ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}>
        <ActivityIndicator size="large" color="#0ea5e9" />
        <Text className="text-xs text-sky-400 font-semibold mt-3">Synthesizing Digital Twin Telemetry...</Text>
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
            PULSE OS • AVATAR ENGINE
          </Text>
          <Text className={`text-2xl font-black ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            Digital Twin Dashboard
          </Text>
        </View>

        <TouchableOpacity onPress={handleRefresh} disabled={isSyncing}>
          <Badge
            label={isSyncing ? 'RE-CALIBRATING...' : 'LIVE SYNCED'}
            variant="online"
          />
        </TouchableOpacity>
      </View>

      {/* Fitness & Biological Age Hero Header Card */}
      <DigitalTwinHeaderCard summary={twinData} isDark={isDark} />

      {/* 8 Core Bio-Metrics List */}
      <Text className={`text-base font-bold mb-3 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
        Digital Twin Bio-Metrics Matrix
      </Text>

      {twinData.metrics.map((metric) => (
        <TwinMetricTile key={metric.id} metric={metric} isDark={isDark} />
      ))}
    </ScrollView>
  );
}
