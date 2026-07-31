import React from 'react';
import { View, Text, Modal, TouchableOpacity } from 'react-native';
import { GlassCard } from '../../../../components/GlassCard';

interface AchievementModalProps {
  visible: boolean;
  title: string | null;
  xpAmount: number | null;
  onClose: () => void;
  isDark?: boolean;
}

export const AchievementModal: React.FC<AchievementModalProps> = ({
  visible,
  title,
  xpAmount,
  onClose,
  isDark = true,
}) => {
  if (!visible) return null;

  return (
    <Modal transparent animationType="fade" visible={visible} onRequestClose={onClose}>
      <View className="flex-1 items-center justify-center bg-slate-950/80 px-6">
        <GlassCard
          isDark={isDark}
          className="w-full p-6 border-amber-500/50 items-center shadow-2xl shadow-amber-500/40"
          glowColor="rgba(245, 158, 11, 0.25)"
        >
          <Text className="text-5xl mb-3">🎉</Text>
          <Text className="text-xs font-black text-amber-400 uppercase tracking-widest mb-1">
            QUEST COMPLETED & UNLOCKED!
          </Text>

          <Text className={`text-xl font-black text-center mb-3 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            {title || 'Achievement Unlocked'}
          </Text>

          {xpAmount ? (
            <View className="bg-amber-500/20 px-4 py-2 rounded-full border border-amber-500/40 mb-5">
              <Text className="text-base font-black text-amber-300">+{xpAmount} XP REWARD</Text>
            </View>
          ) : null}

          <TouchableOpacity
            onPress={onClose}
            className="w-full bg-amber-500 py-3.5 rounded-xl items-center shadow-lg shadow-amber-500/30"
          >
            <Text className="text-slate-950 font-black text-xs uppercase tracking-wider">
              CLAIM & CONTINUE
            </Text>
          </TouchableOpacity>
        </GlassCard>
      </View>
    </Modal>
  );
};
