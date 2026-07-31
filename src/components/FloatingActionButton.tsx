import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { triggerHaptic } from '../core/utils/haptics';

export const FloatingActionButton: React.FC = () => {
  const router = useRouter();

  const handlePress = () => {
    triggerHaptic('heavy');
    router.push('/(main)/(tabs)/voice-coach');
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.8}
      className="absolute bottom-6 right-6 z-50 flex-row items-center bg-sky-500 px-4 py-3 rounded-full shadow-2xl shadow-sky-500/50 border border-sky-400"
    >
      <Text className="text-xl mr-2">🎙️</Text>
      <Text className="text-xs font-black text-slate-950 uppercase tracking-wider">
        VOICE AI
      </Text>
    </TouchableOpacity>
  );
};
