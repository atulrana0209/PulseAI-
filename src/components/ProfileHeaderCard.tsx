import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { GlassCard } from './GlassCard';
import { triggerHaptic } from '../core/utils/haptics';

interface ProfileHeaderCardProps {
  userName: string;
  userEmail: string;
  levelTitle: string;
  levelNumber: number;
  streakDays: number;
  fitnessAge: number;
  onPressProfile?: () => void;
  isDark?: boolean;
}

export const ProfileHeaderCard: React.FC<ProfileHeaderCardProps> = ({
  userName,
  userEmail,
  levelTitle,
  levelNumber,
  streakDays,
  fitnessAge,
  onPressProfile,
  isDark = true,
}) => {
  return (
    <GlassCard isDark={isDark} className="p-4 mb-4 border-cyan-500/25" glowColor="rgba(0, 242, 254, 0.12)">
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => {
          triggerHaptic('light');
          if (onPressProfile) onPressProfile();
        }}
        className="flex-row items-center justify-between"
      >
        {/* Left Side: Avatar + User Info */}
        <View className="flex-row items-center flex-1">
          {/* Avatar Ring */}
          <View className="w-14 h-14 rounded-2xl bg-cyan-500/20 border-2 border-cyan-400 items-center justify-center mr-3 shadow-lg shadow-cyan-500/30 overflow-hidden">
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150' }}
              style={{ width: '100%', height: '100%' }}
              resizeMode="cover"
            />
          </View>

          <View className="flex-1">
            <View className="flex-row items-center">
              <Text className="text-lg font-black text-slate-100 mr-2" numberOfLines={1}>
                {userName}
              </Text>
              <View className="bg-amber-500/20 px-2 py-0.5 rounded-md border border-amber-500/40">
                <Text className="text-[9px] font-black text-amber-300">🔥 {streakDays}d Streak</Text>
              </View>
            </View>

            <Text className="text-xs text-slate-400 mb-1" numberOfLines={1}>
              {userEmail}
            </Text>

            <View className="flex-row items-center space-x-2">
              <Text className="text-[10px] font-bold text-cyan-400">
                LVL {levelNumber} • {levelTitle}
              </Text>
            </View>
          </View>
        </View>

        {/* Right Side: Bio Age Badge */}
        <View className="bg-slate-900 px-3 py-2 rounded-2xl border border-slate-800 items-center ml-2">
          <Text className="text-[9px] font-black text-slate-400 uppercase">FITNESS AGE</Text>
          <Text className="text-base font-black text-emerald-400">{fitnessAge} YRS</Text>
        </View>
      </TouchableOpacity>
    </GlassCard>
  );
};
