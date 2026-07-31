import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Mission } from '../../domain/gamificationTypes';
import { GlassCard } from '../../../../components/GlassCard';

interface MissionListProps {
  missions: Mission[];
  onClaim: (missionId: string, title: string) => void;
  isDark?: boolean;
}

export const MissionList: React.FC<MissionListProps> = ({ missions, onClaim, isDark = true }) => {
  return (
    <View className="space-y-3">
      {missions.map((mission) => {
        const percent = Math.min(Math.round((mission.progress / mission.target) * 100), 100);
        const canClaim = mission.isCompleted && !mission.isClaimed;

        return (
          <GlassCard
            key={mission.id}
            isDark={isDark}
            className={`p-4 border ${
              mission.isClaimed
                ? 'border-slate-800/60 opacity-60'
                : canClaim
                ? 'border-amber-500/50'
                : 'border-slate-800'
            }`}
            glowColor={canClaim ? 'rgba(245, 158, 11, 0.2)' : 'transparent'}
          >
            <View className="flex-row items-center justify-between mb-1">
              <Text className={`text-sm font-extrabold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                {mission.title}
              </Text>
              <View className="bg-amber-500/20 px-2.5 py-0.5 rounded-full border border-amber-500/40">
                <Text className="text-[10px] font-black text-amber-300">+{mission.xpReward} XP</Text>
              </View>
            </View>

            <Text className="text-xs text-slate-400 mb-3">{mission.description}</Text>

            {/* Progress Bar & Claim Action */}
            <View className="flex-row items-center justify-between">
              <View className="flex-1 mr-4">
                <View className="flex-row justify-between mb-1">
                  <Text className="text-[9px] text-slate-400 font-bold uppercase">Progress</Text>
                  <Text className="text-[10px] font-black text-sky-400">
                    {mission.progress} / {mission.target} ({percent}%)
                  </Text>
                </View>
                <View className="h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                  <View
                    className="h-full bg-sky-400 rounded-full"
                    style={{ width: `${percent}%` }}
                  />
                </View>
              </View>

              {canClaim ? (
                <TouchableOpacity
                  onPress={() => onClaim(mission.id, mission.title)}
                  className="bg-amber-500 px-4 py-2 rounded-xl shadow-lg shadow-amber-500/30"
                >
                  <Text className="text-slate-950 font-black text-xs uppercase">Claim XP</Text>
                </TouchableOpacity>
              ) : mission.isClaimed ? (
                <View className="bg-slate-800 px-3 py-1.5 rounded-xl border border-slate-700">
                  <Text className="text-slate-400 font-bold text-xs uppercase">Claimed</Text>
                </View>
              ) : (
                <View className="bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
                  <Text className="text-slate-500 font-bold text-xs uppercase">In Progress</Text>
                </View>
              )}
            </View>
          </GlassCard>
        );
      })}
    </View>
  );
};
