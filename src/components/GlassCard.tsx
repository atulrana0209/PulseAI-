import React from 'react';
import { View, ViewProps, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { triggerHaptic } from '../core/utils/haptics';

interface GlassCardProps extends ViewProps {
  children: React.ReactNode;
  className?: string;
  isDark?: boolean;
  onPress?: () => void;
  glowColor?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  isDark = true,
  onPress,
  glowColor = 'rgba(16, 185, 129, 0.08)',
  ...props
}) => {
  const content = (
    <View
      className={`rounded-[22px] overflow-hidden border ${
        isDark
          ? 'bg-[#16181F]/90 border-white/5 shadow-2xl shadow-black/80'
          : 'bg-white/95 border-slate-200/80 shadow-lg shadow-slate-200/50'
      } ${className}`}
      {...props}
    >
      <LinearGradient
        colors={[
          glowColor,
          isDark ? 'rgba(11, 11, 13, 0.85)' : 'rgba(255, 255, 255, 0.95)',
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ padding: 18 }}
      >
        {children}
      </LinearGradient>
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => {
          triggerHaptic('light');
          onPress();
        }}
      >
        {content}
      </TouchableOpacity>
    );
  }

  return content;
};
