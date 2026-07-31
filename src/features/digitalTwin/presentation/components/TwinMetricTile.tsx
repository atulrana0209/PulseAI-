import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { DigitalTwinMetric } from '../../domain/digitalTwinTypes';
import { GlassCard } from '../../../../components/GlassCard';
import { triggerHaptic } from '../../../../core/utils/haptics';

interface TwinMetricTileProps {
  metric: DigitalTwinMetric;
  isDark?: boolean;
}

export const TwinMetricTile: React.FC<TwinMetricTileProps> = ({ metric, isDark = true }) => {
  const [expanded, setExpanded] = useState(false);

  const toggleExpand = () => {
    triggerHaptic('light');
    setExpanded((prev) => !prev);
  };

  // Color mapping based on statusColor
  let strokeColor = 'bg-emerald-400';
  let textColor = 'text-emerald-400';
  let borderGlow = 'border-emerald-500/30';
  let glowColor = 'rgba(16, 185, 129, 0.15)';

  if (metric.statusColor === 'sky') {
    strokeColor = 'bg-sky-400';
    textColor = 'text-sky-400';
    borderGlow = 'border-sky-500/30';
    glowColor = 'rgba(14, 165, 233, 0.15)';
  } else if (metric.statusColor === 'cyan') {
    strokeColor = 'bg-cyan-400';
    textColor = 'text-cyan-400';
    borderGlow = 'border-cyan-500/30';
    glowColor = 'rgba(6, 182, 212, 0.15)';
  } else if (metric.statusColor === 'indigo') {
    strokeColor = 'bg-indigo-400';
    textColor = 'text-indigo-400';
    borderGlow = 'border-indigo-500/30';
    glowColor = 'rgba(99, 102, 241, 0.15)';
  } else if (metric.statusColor === 'amber') {
    strokeColor = 'bg-amber-400';
    textColor = 'text-amber-400';
    borderGlow = 'border-amber-500/30';
    glowColor = 'rgba(245, 158, 11, 0.15)';
  }

  return (
    <GlassCard isDark={isDark} className={`p-4 border ${borderGlow} mb-3`} glowColor={glowColor}>
      <TouchableOpacity onPress={toggleExpand} activeOpacity={0.85}>
        {/* Header */}
        <View className="flex-row items-center justify-between mb-1">
          <Text className={`text-xs font-bold uppercase tracking-wider ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            {metric.name}
          </Text>
          <View className="bg-slate-800/80 px-2 py-0.5 rounded-full border border-slate-700">
            <Text className="text-[9px] font-black text-sky-300">
              {metric.confidenceScore}% CONFIDENCE
            </Text>
          </View>
        </View>

        {/* Value & Trend */}
        <View className="flex-row items-baseline justify-between my-1">
          <View className="flex-row items-baseline">
            <Text className={`text-3xl font-black ${textColor}`}>
              {metric.value}
            </Text>
            {metric.unit ? <Text className={`text-xs font-bold ${textColor} ml-1`}>{metric.unit}</Text> : null}
          </View>

          <Text className="text-[11px] font-semibold text-slate-400">
            {metric.trendDirection === 'up' ? '↗ ' : metric.trendDirection === 'down' ? '↘ ' : '→ '}
            {metric.trend}
          </Text>
        </View>

        {/* Animated Progress Gauge Bar */}
        <View className="h-1.5 bg-slate-800/80 rounded-full overflow-hidden mt-1.5 mb-2">
          <View
            className={`h-full rounded-full ${strokeColor}`}
            style={{ width: `${metric.animatedPercent}%` }}
          />
        </View>

        {/* AI Explanation Accordion Toggle */}
        <View className="flex-row items-center justify-between pt-1 border-t border-slate-800/60">
          <Text className="text-[10px] font-bold text-sky-400 uppercase tracking-widest">
            {expanded ? '▲ Hide AI Explanation' : '▼ View AI Explanation'}
          </Text>
        </View>

        {expanded ? (
          <View className="mt-2.5 p-2.5 bg-slate-950/60 rounded-xl border border-slate-800/80">
            <Text className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              🤖 {metric.aiExplanation}
            </Text>
          </View>
        ) : null}
      </TouchableOpacity>
    </GlassCard>
  );
};
