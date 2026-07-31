import React from 'react';
import { View, Text } from 'react-native';
import { GamificationProgress } from '../../domain/gamificationTypes';
import { GlassCard } from '../../../../components/GlassCard';

interface LevelXpCardProps {
  progress: GamificationProgress;
  isDark?: boolean;
}

export const LevelXpCard: React.FC<LevelXpCardProps> = ({ progress, isDark = true }) => {
  const xpPercent = Math.min(Math.round((progress.currentXp / progress.nextLevelXp) * 100), 100);

  return (
    <GlassCard isDark={isDark} className="p-5 mb-5 border-sky-500/40" glowColor="rgba(14, 165, 233, 0.2)">
      {/* Level Header */}
      <View className="flex-row items-center justify-between mb-2">
        <View className="flex-row items-center">
          <View className="w-12 h-12 rounded-2xl bg-sky-500/20 border border-sky-400/50 items-center justify-center mr-3">
            <Text className="text-xl font-black text-sky-300">LVL {progress.currentLevel}</Text>
          </View>
          <View>
            <Text className={`text-xl font-black ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
              {progress.userTitle}
            </Text>
            <Text className="text-xs text-sky-400 font-semibold">
              Total XP Earned: {progress.totalXpEarned.toLocaleString()} XP
            </Text>
          </View>
        </View>

        <View className="bg-amber-500/20 px-3 py-1 rounded-full border border-amber-500/40">
          <Text className="text-xs font-black text-amber-300">RANK #12</Text>
        </View>
      </View>

      {/* XP Progress Bar */}
      <View className="mt-3">
        <View className="flex-row justify-between mb-1">
          <Text className="text-[10px] font-bold text-slate-400 uppercase">XP Level Progress</Text>
          <Text className="text-[10px] font-black text-sky-400">
            {progress.currentXp} / {progress.nextLevelXp} XP ({xpPercent}%)
          </Text>
        </View>

        <View className="h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
          <View
            className="h-full bg-sky-400 rounded-full"
            style={{ width: `${xpPercent}%` }}
          />
        </View>
      </View>
    </GlassCard>
  );
};
