import React from 'react';
import { View, Text } from 'react-native';
import { Badge } from '../../domain/gamificationTypes';
import { GlassCard } from '../../../../components/GlassCard';

interface BadgeGridProps {
  badges: Badge[];
  isDark?: boolean;
}

export const BadgeGrid: React.FC<BadgeGridProps> = ({ badges, isDark = true }) => {
  return (
    <View className="flex-row flex-wrap justify-between">
      {badges.map((badge) => (
        <GlassCard
          key={badge.id}
          isDark={isDark}
          className={`w-[48%] p-3.5 mb-3 border ${
            badge.isUnlocked ? 'border-sky-500/40 opacity-100' : 'border-slate-800/60 opacity-50'
          }`}
          glowColor={badge.isUnlocked ? 'rgba(14, 165, 233, 0.15)' : 'transparent'}
        >
          <View className="flex-row items-center justify-between mb-2">
            <Text className="text-2xl">{badge.icon}</Text>
            <View
              className={`px-2 py-0.5 rounded-full ${
                badge.isUnlocked ? 'bg-sky-500/20 border border-sky-500/40' : 'bg-slate-800'
              }`}
            >
              <Text className={`text-[9px] font-black ${badge.isUnlocked ? 'text-sky-300' : 'text-slate-500'}`}>
                {badge.isUnlocked ? 'UNLOCKED' : 'LOCKED'}
              </Text>
            </View>
          </View>

          <Text className={`text-sm font-extrabold mb-1 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            {badge.title}
          </Text>
          <Text className="text-[10px] text-slate-400 mb-2 leading-snug">
            {badge.description}
          </Text>

          <View className="pt-1.5 border-t border-slate-800/60 flex-row items-center justify-between">
            <Text className="text-[9px] font-bold text-amber-400">+{badge.xpReward} XP</Text>
            {badge.unlockedAt ? (
              <Text className="text-[9px] text-slate-500">{badge.unlockedAt}</Text>
            ) : null}
          </View>
        </GlassCard>
      ))}
    </View>
  );
};
