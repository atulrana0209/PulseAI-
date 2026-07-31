import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useThemeStore } from '../../../src/core/theme/useThemeStore';
import { useCopilotViewModel } from '../../../src/features/copilot/presentation/useCopilotViewModel';
import { MorningBriefView } from '../../../src/features/copilot/presentation/components/MorningBriefView';
import { EveningSummaryView } from '../../../src/features/copilot/presentation/components/EveningSummaryView';
import { WeeklyReportView } from '../../../src/features/copilot/presentation/components/WeeklyReportView';
import { GlassCard } from '../../../src/components/GlassCard';
import { Badge } from '../../../src/components/Badge';

export default function CopilotScreen() {
  const { isDark } = useThemeStore();
  const { activeTab, setTab, data, isLoading, isRefreshing, handleRefresh } = useCopilotViewModel();

  if (isLoading || !data) {
    return (
      <View className={`flex-1 items-center justify-center ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}>
        <ActivityIndicator size="large" color="#0ea5e9" />
        <Text className="text-xs text-sky-400 font-semibold mt-3">Initializing AI Copilot Cache...</Text>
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
            PULSE AI ENGINE
          </Text>
          <Text className={`text-2xl font-black ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            AI Health Copilot
          </Text>
        </View>

        <TouchableOpacity onPress={handleRefresh} disabled={isRefreshing}>
          <Badge
            label={isRefreshing ? 'REFRESHING...' : 'OFFLINE SYNCED'}
            variant="online"
          />
        </TouchableOpacity>
      </View>

      {/* Copilot Segmented Controller */}
      <View className="flex-row bg-slate-900/80 p-1.5 rounded-xl mb-6 border border-slate-800">
        <TouchableOpacity
          onPress={() => setTab('morning')}
          className={`flex-1 py-2.5 rounded-lg items-center ${activeTab === 'morning' ? 'bg-sky-500' : ''}`}
        >
          <Text className={`text-xs font-bold ${activeTab === 'morning' ? 'text-white' : 'text-slate-400'}`}>
            🌅 Morning Brief
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setTab('evening')}
          className={`flex-1 py-2.5 rounded-lg items-center ${activeTab === 'evening' ? 'bg-sky-500' : ''}`}
        >
          <Text className={`text-xs font-bold ${activeTab === 'evening' ? 'text-white' : 'text-slate-400'}`}>
            🌙 Evening Summary
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setTab('weekly')}
          className={`flex-1 py-2.5 rounded-lg items-center ${activeTab === 'weekly' ? 'bg-sky-500' : ''}`}
        >
          <Text className={`text-xs font-bold ${activeTab === 'weekly' ? 'text-white' : 'text-slate-400'}`}>
            📊 Weekly Report
          </Text>
        </TouchableOpacity>
      </View>

      {/* Render Active Copilot View Segment */}
      {activeTab === 'morning' && <MorningBriefView data={data.morningBrief} isDark={isDark} />}
      {activeTab === 'evening' && <EveningSummaryView data={data.eveningSummary} isDark={isDark} />}
      {activeTab === 'weekly' && <WeeklyReportView data={data.weeklyReport} isDark={isDark} />}
    </ScrollView>
  );
}
