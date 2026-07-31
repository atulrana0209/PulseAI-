import React from 'react';
import { View, Text } from 'react-native';
import { GlassCard } from './GlassCard';

interface EmptyStateProps {
  icon?: string;
  title: string;
  description: string;
  isDark?: boolean;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = '🔍',
  title,
  description,
  isDark = true,
}) => {
  return (
    <GlassCard isDark={isDark} className="p-8 items-center justify-center border-slate-800 my-4">
      <Text className="text-4xl mb-3">{icon}</Text>
      <Text className={`text-base font-black text-center mb-1 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
        {title}
      </Text>
      <Text className="text-xs text-slate-400 text-center leading-relaxed">
        {description}
      </Text>
    </GlassCard>
  );
};
