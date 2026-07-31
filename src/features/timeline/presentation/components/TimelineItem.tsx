import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { TimelineEvent } from '../../domain/timelineTypes';
import { GlassCard } from '../../../../components/GlassCard';

interface TimelineItemProps {
  event: TimelineEvent;
  isExpanded: boolean;
  isLast: boolean;
  onToggle: (id: string) => void;
  isDark?: boolean;
}

export const TimelineItem: React.FC<TimelineItemProps> = ({
  event,
  isExpanded,
  isLast,
  onToggle,
  isDark = true,
}) => {
  // Border color map based on statusColor
  let borderGlow = 'border-sky-500/30';
  let glowColor = 'rgba(14, 165, 233, 0.15)';
  let textColor = 'text-sky-400';
  let bgBadge = 'bg-sky-500/20 border-sky-500/40 text-sky-300';

  if (event.statusColor === 'emerald') {
    borderGlow = 'border-emerald-500/30';
    glowColor = 'rgba(16, 185, 129, 0.15)';
    textColor = 'text-emerald-400';
    bgBadge = 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300';
  } else if (event.statusColor === 'indigo') {
    borderGlow = 'border-indigo-500/30';
    glowColor = 'rgba(99, 102, 241, 0.15)';
    textColor = 'text-indigo-400';
    bgBadge = 'bg-indigo-500/20 border-indigo-500/40 text-indigo-300';
  } else if (event.statusColor === 'cyan') {
    borderGlow = 'border-cyan-500/30';
    glowColor = 'rgba(6, 182, 212, 0.15)';
    textColor = 'text-cyan-400';
    bgBadge = 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300';
  } else if (event.statusColor === 'amber') {
    borderGlow = 'border-amber-500/30';
    glowColor = 'rgba(245, 158, 11, 0.15)';
    textColor = 'text-amber-400';
    bgBadge = 'bg-amber-500/20 border-amber-500/40 text-amber-300';
  } else if (event.statusColor === 'rose') {
    borderGlow = 'border-rose-500/30';
    glowColor = 'rgba(244, 63, 94, 0.15)';
    textColor = 'text-rose-400';
    bgBadge = 'bg-rose-500/20 border-rose-500/40 text-rose-300';
  }

  return (
    <View className="flex-row relative mb-4">
      {/* Vertical Connecting Node Line */}
      <View className="items-center mr-3 w-8">
        <View className="w-8 h-8 rounded-full bg-slate-900 border border-slate-700 items-center justify-center z-10">
          <Text className="text-sm">{event.icon}</Text>
        </View>
        {!isLast ? <View className="w-[2px] flex-1 bg-slate-800 my-1" /> : null}
      </View>

      {/* Main Event Card */}
      <View className="flex-1">
        <GlassCard isDark={isDark} className={`p-4 border ${borderGlow}`} glowColor={glowColor}>
          <TouchableOpacity onPress={() => onToggle(event.id)} activeOpacity={0.85}>
            {/* Header: Timestamp & Badge */}
            <View className="flex-row items-center justify-between mb-1">
              <Text className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                ⏱️ {event.timestamp}
              </Text>
              <View className={`px-2 py-0.5 rounded-full border ${bgBadge}`}>
                <Text className={`text-[9px] font-black uppercase ${textColor}`}>
                  {event.badgeText}
                </Text>
              </View>
            </View>

            {/* Event Title & Subtitle */}
            <Text className={`text-base font-extrabold mb-0.5 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
              {event.title}
            </Text>
            <Text className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'} mb-2`}>
              {event.subtitle}
            </Text>

            {/* Accordion Indicator */}
            <View className="flex-row items-center justify-between pt-1 border-t border-slate-800/60">
              <Text className="text-[10px] font-bold text-sky-400 uppercase tracking-widest">
                {isExpanded ? '▲ Hide Telemetry Details' : '▼ Expand Telemetry Details'}
              </Text>
            </View>

            {/* Expandable Accordion Body */}
            {isExpanded ? (
              <View className="mt-3 pt-3 border-t border-slate-800">
                {/* Details Grid */}
                <View className="flex-row flex-wrap justify-between bg-slate-950/70 p-3 rounded-xl border border-slate-800 mb-3">
                  {event.details.map((detail, idx) => (
                    <View key={idx} className="w-[48%] mb-2">
                      <Text className="text-[9px] text-slate-400 uppercase font-semibold">{detail.label}</Text>
                      <Text className={`text-xs font-black ${textColor}`}>{detail.value}</Text>
                    </View>
                  ))}
                </View>

                {/* AI Note */}
                <View className="p-3 bg-sky-950/20 rounded-xl border border-sky-500/30">
                  <Text className="text-xs text-sky-300 leading-relaxed font-medium">
                    🤖 {event.aiNote}
                  </Text>
                </View>
              </View>
            ) : null}
          </TouchableOpacity>
        </GlassCard>
      </View>
    </View>
  );
};
