import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';

interface ProgressRingProps {
  size?: number;
  strokeWidth?: number;
  progress: number; // 0 to 1
  label: string;
  valueText: string;
  subText?: string;
  isDark?: boolean;
  gradientColors?: [string, string];
}

export const ProgressRing: React.FC<ProgressRingProps> = ({
  size = 140,
  strokeWidth = 12,
  progress,
  label,
  valueText,
  subText,
  isDark = true,
  gradientColors = ['#0ea5e9', '#38bdf8'],
}) => {
  const center = size / 2;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedProgress = Math.min(Math.max(progress, 0), 1);
  const strokeDashoffset = circumference - clampedProgress * circumference;

  return (
    <View className="items-center justify-center p-2">
      <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
        <Svg width={size} height={size}>
          <Defs>
            <LinearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor={gradientColors[0]} />
              <Stop offset="100%" stopColor={gradientColors[1]} />
            </LinearGradient>
          </Defs>
          {/* Background Circle */}
          <Circle
            cx={center}
            cy={center}
            r={radius}
            stroke={isDark ? '#334155' : '#e2e8f0'}
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Progress Circle */}
          <Circle
            cx={center}
            cy={center}
            r={radius}
            stroke="url(#ringGradient)"
            strokeWidth={strokeWidth}
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            transform={`rotate(-90 ${center} ${center})`}
          />
        </Svg>

        <View className="absolute items-center justify-center">
          <Text className={`text-xl font-black ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            {valueText}
          </Text>
          <Text className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-sky-400' : 'text-sky-600'}`}>
            {label}
          </Text>
        </View>
      </View>
      {subText ? (
        <Text className={`text-xs mt-2 font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          {subText}
        </Text>
      ) : null}
    </View>
  );
};
