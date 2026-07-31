import React from 'react';
import { View, Text } from 'react-native';
import { StatusTier } from '../../domain/recoveryTypes';
import { GlassCard } from '../../../../components/GlassCard';

interface GaugeCardProps {
  label: string;
  value: number; // 0 - 100 or numeric
  unit?: string;
  tier: StatusTier;
  subText?: string;
  isDark?: boolean;
  invertColors?: boolean; // If true, lower is better (e.g. fatigue or risk)
}

export const GaugeCard: React.FC<GaugeCardProps> = ({
  label,
  value,
  unit = '%',
  tier,
  subText,
  isDark = true,
  invertColors = false,
}) => {
  // Determine color scheme based on tier and inverted flag
  let colorClass = 'text-emerald-400';
  let bgClass = 'bg-emerald-400';
  let borderClass = 'border-emerald-500/30';
  let glowColor = 'rgba(16, 185, 129, 0.15)';

  if (tier === 'amber') {
    colorClass = 'text-amber-400';
    bgClass = 'bg-amber-400';
    borderClass = 'border-amber-500/30';
    glowColor = 'rgba(245, 158, 11, 0.15)';
  } else if (tier === 'red') {
    colorClass = 'text-rose-400';
    bgClass = 'bg-rose-400';
    borderClass = 'border-rose-500/30';
    glowColor = 'rgba(244, 63, 94, 0.15)';
  }

  const clampedPercent = Math.min(Math.max(value, 0), 100);

  return (
    <GlassCard isDark={isDark} className={`p-4 border ${borderClass}`} glowColor={glowColor}>
      <View className="flex-row items-center justify-between mb-1">
        <Text className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
          {label}
        </Text>
        <View className={`px-2 py-0.5 rounded-full ${bgClass}/20 border ${borderClass}`}>
          <Text className={`text-[9px] font-black uppercase ${colorClass}`}>
            {tier.toUpperCase()}
          </Text>
        </View>
      </View>

      <View className="flex-row items-baseline my-1">
        <Text className={`text-3xl font-black ${colorClass}`}>
          {value}
        </Text>
        {unit ? <Text className={`text-xs font-bold ${colorClass} ml-1`}>{unit}</Text> : null}
      </View>

      {/* Animated Gauge Bar */}
      <View className="h-1.5 bg-slate-800 rounded-full overflow-hidden mt-1.5 mb-1">
        <View
          className={`h-full rounded-full ${bgClass}`}
          style={{ width: `${clampedPercent}%` }}
        />
      </View>

      {subText ? (
        <Text className="text-[10px] text-slate-400 font-medium">
          {subText}
        </Text>
      ) : null}
    </GlassCard>
  );
};
