import React from 'react';
import { View, Text } from 'react-native';

export interface BadgeProps {
  label: string;
  variant?: 'online' | 'offline' | 'syncing' | 'error';
}

export const Badge: React.FC<BadgeProps> = ({ label, variant = 'online' }) => {
  const getBadgeColors = () => {
    switch (variant) {
      case 'offline':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'syncing':
        return 'bg-sky-500/10 text-sky-400 border-sky-500/30';
      case 'error':
        return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
      case 'online':
      default:
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
    }
  };

  return (
    <View className={`px-2.5 py-1 rounded-full border self-start ${getBadgeColors()}`}>
      <Text className="text-xs font-semibold uppercase tracking-wider">{label}</Text>
    </View>
  );
};
