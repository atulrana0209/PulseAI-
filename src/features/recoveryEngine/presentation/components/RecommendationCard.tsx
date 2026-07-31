import React from 'react';
import { View, Text } from 'react-native';
import { RecoveryAnalysisResult } from '../../domain/recoveryTypes';
import { GlassCard } from '../../../../components/GlassCard';

interface RecommendationCardProps {
  recommendation: RecoveryAnalysisResult['recommendation'];
  recoveryScore: number;
  isDark?: boolean;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({
  recommendation,
  recoveryScore,
  isDark = true,
}) => {
  return (
    <GlassCard isDark={isDark} className="p-5 border-sky-500/40" glowColor="rgba(14, 165, 233, 0.2)">
      <View className="flex-row items-center justify-between mb-2">
        <Text className="text-xs font-bold text-sky-400 uppercase tracking-widest">
          🤖 AI Training Recommendation
        </Text>
        <View className="bg-sky-500/20 px-2.5 py-0.5 rounded-full border border-sky-500/40">
          <Text className="text-[10px] font-black text-sky-300">SCORE {recoveryScore}</Text>
        </View>
      </View>

      <Text className={`text-xl font-black mb-1 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
        {recommendation.title}
      </Text>

      <View className="flex-row items-center mb-3">
        <Text className="text-xs text-sky-400 font-bold mr-3">
          Category: {recommendation.category}
        </Text>
        <Text className="text-xs text-emerald-400 font-bold">
          Target Intensity: {recommendation.targetIntensityPercent}% 1RM
        </Text>
      </View>

      <Text className={`text-xs leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
        {recommendation.advice}
      </Text>
    </GlassCard>
  );
};
