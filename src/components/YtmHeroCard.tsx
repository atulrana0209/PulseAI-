import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { GlassCard } from './GlassCard';
import { triggerHaptic } from '../core/utils/haptics';

interface YtmHeroCardProps {
  score: number;
  hrvMs: number;
  rhrBpm: number;
  recommendation: string;
  onPressAction?: () => void;
  isDark?: boolean;
}

export const YtmHeroCard: React.FC<YtmHeroCardProps> = ({
  score,
  hrvMs,
  rhrBpm,
  recommendation,
  onPressAction,
  isDark = true,
}) => {
  return (
    <GlassCard
      isDark={isDark}
      className="mb-5 border-emerald-500/20"
      glowColor="rgba(16, 185, 129, 0.12)"
    >
      {/* Category Tag */}
      <View className="flex-row items-center justify-between mb-3">
        <View className="flex-row items-center">
          <View className="w-2 h-2 rounded-full bg-emerald-500 mr-2" />
          <Text className="text-[10px] font-black uppercase tracking-[2px] text-emerald-400">
            PRIME RECOVERY STATE
          </Text>
        </View>
        <View className="bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
          <Text className="text-[10px] font-bold text-emerald-300">WHOOP RATING A+</Text>
        </View>
      </View>

      {/* Main Score Display */}
      <View className="flex-row items-baseline mb-2">
        <Text className="text-6xl font-black text-slate-100 tracking-tighter">
          {score}
        </Text>
        <Text className="text-xl font-bold text-emerald-400 ml-1">%</Text>
        <Text className="text-xs text-slate-400 font-semibold ml-3">
          HRV: {hrvMs} ms • RHR: {rhrBpm} BPM
        </Text>
      </View>

      {/* Primary Directive Quote */}
      <Text className="text-sm font-medium text-slate-300 leading-relaxed mb-4">
        "{recommendation}"
      </Text>

      {/* Action Button */}
      <TouchableOpacity
        onPress={() => {
          triggerHaptic('heavy');
          if (onPressAction) onPressAction();
        }}
        className="bg-emerald-500 py-3 rounded-2xl items-center shadow-lg shadow-emerald-500/20 border border-emerald-400"
      >
        <Text className="text-[#0B0B0D] font-black text-xs uppercase tracking-wider">
          START RECOMMENDED HYPERTROPHY SESSION
        </Text>
      </TouchableOpacity>
    </GlassCard>
  );
};
