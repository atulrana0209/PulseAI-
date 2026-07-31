import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../../src/features/auth/presentation/useAuthStore';
import { useThemeStore } from '../../../src/core/theme/useThemeStore';
import { useDashboardWidgetsViewModel } from '../../../src/features/dashboardWidgets/presentation/useDashboardWidgetsViewModel';

import { HeaderBar } from '../../../src/components/HeaderBar';
import { SearchModal } from '../../../src/components/SearchModal';
import { YtmHeroCard } from '../../../src/components/YtmHeroCard';
import { GlassCard } from '../../../src/components/GlassCard';
import { WidgetCard } from '../../../src/features/dashboardWidgets/presentation/components/WidgetCard';
import { WidgetLibraryModal } from '../../../src/features/dashboardWidgets/presentation/components/WidgetLibraryModal';
import { WeeklyTrendBar, DayTrend } from '../../../src/components/WeeklyTrendBar';
import { FloatingActionButton } from '../../../src/components/FloatingActionButton';

export default function DashboardScreen() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const isDark = useThemeStore((s) => s.isDark);
  
  const widgetVm = useDashboardWidgetsViewModel();
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchVisible, setSearchVisible] = useState(false);

  const weeklyTrendData: DayTrend[] = [
    { day: 'Mon', readiness: 75 },
    { day: 'Tue', readiness: 82 },
    { day: 'Wed', readiness: 90 },
    { day: 'Thu', readiness: 68 },
    { day: 'Fri', readiness: 85 },
    { day: 'Sat', readiness: 92, isToday: true },
    { day: 'Sun', readiness: 88 },
  ];

  const handleSearchResult = (actionText: string) => {
    if (actionText.includes('Meal') || actionText.includes('Scan')) {
      router.push('/(main)/(tabs)/ai-coach');
    } else if (actionText.includes('Report') || actionText.includes('PDF')) {
      router.push('/(main)/(tabs)/report');
    } else if (actionText.includes('Recovery') || actionText.includes('HRV')) {
      router.push('/(main)/(tabs)/analytics-lab');
    }
  };

  if (widgetVm.isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-[#0B0B0D]">
        <ActivityIndicator size="large" color="#10B981" />
        <Text className="text-xs text-emerald-400 font-semibold mt-3">Loading PulseAI Engine...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 relative bg-[#0B0B0D]">
      <ScrollView
        className="flex-1 px-5 pt-14"
        contentContainerStyle={{ paddingBottom: 90 }}
        showsVerticalScrollIndicator={false}
      >
        {/* YTM Inspired Top Header */}
        <HeaderBar
          userName={user?.fullName || 'Alex Vance'}
          activeFilter={activeFilter}
          onSelectFilter={setActiveFilter}
          onPressSearch={() => setSearchVisible(true)}
          onPressNotification={() => router.push('/(main)/(tabs)/timeline')}
          onPressProfile={() => router.push('/(main)/(tabs)/settings')}
        />

        {/* Hero Card: Primary Recovery Insight */}
        <YtmHeroCard
          score={92}
          hrvMs={68}
          rhrBpm={56}
          recommendation="Optimal bio-recovery state detected. Your central nervous system is primed for high-intensity hypertrophy training."
          onPressAction={() => router.push('/(main)/(tabs)/ai-coach')}
          isDark={isDark}
        />

        {/* Dashboard Customization Bar */}
        <View className="flex-row items-center justify-between my-3 bg-[#16181F] p-3 rounded-2xl border border-white/5">
          <TouchableOpacity onPress={widgetVm.toggleEditMode}>
            <Text className="text-xs font-black text-emerald-400 tracking-wider">
              {widgetVm.isEditMode ? '✓ DONE EDITING' : '⚙️ CUSTOMIZE WIDGETS'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => widgetVm.setShowLibraryModal(true)}
            className="bg-[#1F222E] px-3.5 py-1.5 rounded-xl border border-white/5"
          >
            <Text className="text-xs font-bold text-slate-300">
              + WIDGETS ({widgetVm.hiddenWidgets.length})
            </Text>
          </TouchableOpacity>
        </View>

        {/* Metric Cards Grid */}
        <View className="flex-row flex-wrap justify-between">
          {widgetVm.widgets.map((widget) => (
            <WidgetCard
              key={widget.id}
              widget={widget}
              isEditMode={widgetVm.isEditMode}
              onPin={widgetVm.togglePin}
              onResize={widgetVm.cycleSize}
              onMove={widgetVm.moveWidget}
              onHide={widgetVm.hideWidget}
              isDark={isDark}
            />
          ))}
        </View>

        {/* Weekly Readiness Trend */}
        <GlassCard isDark={isDark} className="mb-5 p-4 border-white/5">
          <View className="flex-row items-center justify-between mb-2">
            <Text className="text-xs font-black text-emerald-400 uppercase tracking-widest">
              7-Day Readiness Trend
            </Text>
            <Text className="text-xs font-bold text-slate-400">AVG: 83%</Text>
          </View>
          <WeeklyTrendBar data={weeklyTrendData} isDark={isDark} />
        </GlassCard>

        {/* Widget Library Modal */}
        <WidgetLibraryModal
          visible={widgetVm.showLibraryModal}
          hiddenWidgets={widgetVm.hiddenWidgets}
          onRestore={widgetVm.restoreWidget}
          onResetDefault={widgetVm.resetDefaultLayout}
          onClose={() => widgetVm.setShowLibraryModal(false)}
          isDark={isDark}
        />
      </ScrollView>

      {/* Floating Voice AI Action Button */}
      <FloatingActionButton />

      {/* YTM Search Modal */}
      <SearchModal
        visible={searchVisible}
        onClose={() => setSearchVisible(false)}
        onSelectAction={handleSearchResult}
      />
    </View>
  );
}
