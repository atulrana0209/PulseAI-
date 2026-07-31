import React from 'react';
import { View, Text } from 'react-native';
import { MotionAnalysisSession } from '../../domain/motionTypes';
import { GlassCard } from '../../../../components/GlassCard';

interface QualityScoreCardProps {
  session: MotionAnalysisSession;
  isDark?: boolean;
}

export const QualityScoreCard: React.FC<QualityScoreCardProps> = ({ session, isDark = true }) => {
  return (
    <GlassCard isDark={isDark} className="p-4 border-emerald-500/30 mb-5" glowColor="rgba(16, 185, 129, 0.15)">
      {/* Exercise Title & Score */}
      <View className="flex-row items-center justify-between mb-3">
        <View>
          <Text className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
            Detected Exercise
          </Text>
          <Text className={`text-xl font-black ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            {session.exerciseName}
          </Text>
        </View>
        <View className="items-end">
          <Text className="text-[10px] font-bold text-slate-400 uppercase">Quality Grade</Text>
          <Text className="text-3xl font-black text-emerald-400">{session.qualityScore}</Text>
        </View>
      </View>

      {/* Metrics Row: Rep Counter, ROM, Balance Score */}
      <View className="flex-row space-x-2 bg-slate-950/70 p-3 rounded-xl border border-slate-800 mb-3">
        <View className="flex-1 items-center">
          <Text className="text-[10px] text-slate-400 uppercase font-semibold">Rep Counter</Text>
          <Text className="text-lg font-black text-sky-400">
            {session.repCount} <Text className="text-xs font-normal text-slate-400">/ {session.targetReps}</Text>
          </Text>
        </View>

        <View className="flex-1 items-center border-x border-slate-800">
          <Text className="text-[10px] text-slate-400 uppercase font-semibold">ROM Depth</Text>
          <Text className="text-lg font-black text-emerald-400">
            {session.rangeOfMotionPercent}%
          </Text>
        </View>

        <View className="flex-1 items-center">
          <Text className="text-[10px] text-slate-400 uppercase font-semibold">Balance Score</Text>
          <Text className="text-lg font-black text-amber-400">
            {session.balanceScorePercent}%
          </Text>
        </View>
      </View>

      {/* AI Motion Feedback Recommendations */}
      <Text className={`text-xs font-bold mb-2 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
        Motion Lab Bio-Feedback:
      </Text>

      {session.recommendations.map((rec, i) => (
        <View key={i} className="flex-row items-start mb-1">
          <Text className="text-emerald-400 mr-2">•</Text>
          <Text className={`text-xs flex-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            {rec}
          </Text>
        </View>
      ))}
    </GlassCard>
  );
};
