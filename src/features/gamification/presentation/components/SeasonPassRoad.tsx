import React from 'react';
import { View, Text } from 'react-native';
import { SeasonRewardTier } from '../../domain/gamificationTypes';
import { GlassCard } from '../../../../components/GlassCard';

interface SeasonPassRoadProps {
  tiers: SeasonRewardTier[];
  isDark?: boolean;
}

export const SeasonPassRoad: React.FC<SeasonPassRoadProps> = ({ tiers, isDark = true }) => {
  return (
    <GlassCard isDark={isDark} className="p-4 border-indigo-500/30 mb-5" glowColor="rgba(99, 102, 241, 0.15)">
      <View className="flex-row items-center justify-between mb-4">
        <View className="flex-row items-center">
          <Text className="text-xl mr-2">🎟️</Text>
          <Text className="text-xs font-black text-indigo-400 uppercase tracking-widest">
            SEASON PASS 4 • ROAD REWARDS
          </Text>
        </View>
        <Text className="text-xs text-slate-400 font-semibold">Tier Unlocks</Text>
      </View>

      <View className="space-y-3">
        {tiers.map((tier) => (
          <View
            key={tier.tierLevel}
            className={`p-3 rounded-xl border flex-row items-center justify-between ${
              tier.isUnlocked
                ? 'bg-indigo-950/40 border-indigo-500/40'
                : 'bg-slate-950/60 border-slate-800 opacity-60'
            }`}
          >
            <View className="flex-row items-center">
              <View className="w-9 h-9 rounded-xl bg-indigo-500/20 items-center justify-center mr-3 border border-indigo-500/30">
                <Text className="text-base">{tier.rewardIcon}</Text>
              </View>

              <View>
                <Text className={`text-xs font-extrabold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                  Tier {tier.tierLevel}: {tier.rewardTitle}
                </Text>
                <Text className="text-[10px] text-slate-400">Requires {tier.requiredXp} XP</Text>
              </View>
            </View>

            <View
              className={`px-2.5 py-1 rounded-full ${
                tier.isClaimed
                  ? 'bg-slate-800'
                  : tier.isUnlocked
                  ? 'bg-emerald-500/20 border border-emerald-500/40'
                  : 'bg-slate-900'
              }`}
            >
              <Text
                className={`text-[9px] font-black uppercase ${
                  tier.isClaimed ? 'text-slate-400' : tier.isUnlocked ? 'text-emerald-400' : 'text-slate-500'
                }`}
              >
                {tier.isClaimed ? 'CLAIMED' : tier.isUnlocked ? 'UNLOCKED' : 'LOCKED'}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </GlassCard>
  );
};
