import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

interface HeroRecoveryGaugeProps {
  score: number; // 0 - 100
  hrvMs: number;
  rhrBpm: number;
  statusText?: string;
  isDark?: boolean;
}

export const HeroRecoveryGauge: React.FC<HeroRecoveryGaugeProps> = ({
  score,
  hrvMs,
  rhrBpm,
  statusText = 'PRIME RECOVERY STATE',
  isDark = true,
}) => {
  const size = 180;
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  let strokeColor = '#10b981'; // Emerald
  let glowColor = 'rgba(16, 185, 129, 0.25)';
  if (score < 66) {
    strokeColor = '#fbbf24'; // Amber
    glowColor = 'rgba(251, 191, 36, 0.25)';
  }
  if (score < 40) {
    strokeColor = '#f43f5e'; // Rose
    glowColor = 'rgba(244, 63, 94, 0.25)';
  }

  return (
    <View className="items-center justify-center my-3 relative">
      {/* Outer Ambient Glow Ring */}
      <View
        className="w-48 h-48 rounded-full absolute items-center justify-center pointer-events-none"
        style={{ backgroundColor: glowColor, opacity: 0.6 }}
      />

      <Svg width={size} height={size}>
        {/* Background Track Circle */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={isDark ? '#1e293b' : '#e2e8f0'}
          strokeWidth={strokeWidth}
          fill="transparent"
        />

        {/* Progress Arc Circle */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={strokeColor}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="transparent"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>

      {/* Hero Central Score Typography */}
      <View className="absolute items-center justify-center">
        <Text className="text-5xl font-black text-slate-100 tracking-tight">
          {score}<Text className="text-xl font-bold text-slate-400">%</Text>
        </Text>
        <Text className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mt-0.5">
          RECOVERY
        </Text>
      </View>

      {/* Sub-Metrics Badge Bar */}
      <View className="flex-row items-center space-x-4 mt-3 bg-slate-900/90 px-4 py-1.5 rounded-full border border-slate-800">
        <View className="flex-row items-center">
          <Text className="text-[10px] text-slate-400 font-semibold uppercase mr-1">HRV</Text>
          <Text className="text-xs font-black text-sky-400">{hrvMs} ms</Text>
        </View>

        <View className="w-1 h-1 rounded-full bg-slate-700" />

        <View className="flex-row items-center">
          <Text className="text-[10px] text-slate-400 font-semibold uppercase mr-1">RHR</Text>
          <Text className="text-xs font-black text-rose-400">{rhrBpm} BPM</Text>
        </View>
      </View>
    </View>
  );
};
