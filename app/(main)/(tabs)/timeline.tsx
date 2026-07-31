import React from 'react';
import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { useThemeStore } from '../../../src/core/theme/useThemeStore';
import { useTimelineViewModel } from '../../../src/features/timeline/presentation/useTimelineViewModel';
import { TimelineItem } from '../../../src/features/timeline/presentation/components/TimelineItem';
import { TimelineFilterBar } from '../../../src/features/timeline/presentation/components/TimelineFilterBar';
import { Badge } from '../../../src/components/Badge';

export default function TimelineScreen() {
  const { isDark } = useThemeStore();
  const { events, activeFilter, expandedId, isLoading, toggleExpand, setFilter } = useTimelineViewModel();

  if (isLoading) {
    return (
      <View className={`flex-1 items-center justify-center ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}>
        <ActivityIndicator size="large" color="#0ea5e9" />
        <Text className="text-xs text-sky-400 font-semibold mt-3">Loading Health Timeline Feed...</Text>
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
            PULSE OS • CHRONO STREAM
          </Text>
          <Text className={`text-2xl font-black ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            Health Timeline
          </Text>
        </View>

        <Badge label="LIVE FEED" variant="online" />
      </View>

      {/* Category Filter Bar */}
      <TimelineFilterBar activeFilter={activeFilter} onSelectFilter={setFilter} />

      {/* Vertical Animated Timeline Feed */}
      {events.length === 0 ? (
        <View className="py-12 items-center justify-center">
          <Text className="text-sm text-slate-400 font-medium">No timeline events found for this filter.</Text>
        </View>
      ) : (
        <View className="pl-1">
          {events.map((event, index) => (
            <TimelineItem
              key={event.id}
              event={event}
              isExpanded={expandedId === event.id}
              isLast={index === events.length - 1}
              onToggle={toggleExpand}
              isDark={isDark}
            />
          ))}
        </View>
      )}
    </ScrollView>
  );
}
