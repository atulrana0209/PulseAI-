import React from 'react';
import { View, Text } from 'react-native';
import { MorningBrief } from '../../domain/copilotTypes';
import { GlassCard } from '../../../../components/GlassCard';

interface MorningBriefViewProps {
  data: MorningBrief;
  isDark?: boolean;
}

export const MorningBriefView: React.FC<MorningBriefViewProps> = ({ data, isDark = true }) => {
  const hydrationPercent = Math.min(
    Math.round((data.hydrationGoal.currentLiters / data.hydrationGoal.targetLiters) * 100),
    100
  );

  return (
    <View className="space-y-4">
      {/* Recovery & Readiness Highlight */}
      <View className="flex-row space-x-3">
        <GlassCard
          isDark={isDark}
          className="flex-1 border-emerald-500/30"
          glowColor="rgba(16, 185, 129, 0.15)"
        >
          <Text className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider mb-1">
            Recovery Score
          </Text>
          <View className="flex-row items-baseline mb-1">
            <Text className="text-4xl font-black text-emerald-400">{data.recoveryScore}</Text>
            <Text className="text-xs font-bold text-emerald-500 ml-1">%</Text>
          </View>
          <Text className="text-[10px] text-slate-400 font-medium">Optimal Parasympathetic State</Text>
        </GlassCard>

        <GlassCard
          isDark={isDark}
          className="flex-1 border-sky-500/30"
          glowColor="rgba(14, 165, 233, 0.15)"
        >
          <Text className="text-[10px] font-bold text-sky-400 uppercase tracking-wider mb-1">
            Readiness Score
          </Text>
          <View className="flex-row items-baseline mb-1">
            <Text className="text-4xl font-black text-sky-400">{data.readinessScore}</Text>
            <Text className="text-xs font-bold text-sky-500 ml-1">%</Text>
          </View>
          <Text className="text-[10px] text-slate-400 font-medium">Peak Output Ready</Text>
        </GlassCard>
      </View>

      {/* Sleep Breakdown Card */}
      <GlassCard isDark={isDark} className="p-4 border-indigo-500/30" glowColor="rgba(99, 102, 241, 0.15)">
        <View className="flex-row items-center justify-between mb-2">
          <Text className="text-xs font-bold text-indigo-400 uppercase tracking-wider">
            Sleep Restoration Summary
          </Text>
          <View className="bg-indigo-500/20 px-2 py-0.5 rounded-full border border-indigo-500/40">
            <Text className="text-[10px] font-black text-indigo-300">SCORE {data.sleepSummary.score}%</Text>
          </View>
        </View>

        <View className="flex-row items-baseline mb-3">
          <Text className={`text-3xl font-black ${isDark ? 'text-slate-100' : 'text-slate-900'} mr-2`}>
            {data.sleepSummary.durationHours}
          </Text>
          <Text className="text-sm font-bold text-slate-400">Hours Total Sleep</Text>
        </View>

        <View className="flex-row space-x-2 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
          <View className="flex-1 items-center">
            <Text className="text-[10px] text-slate-400 uppercase">Deep Sleep</Text>
            <Text className="text-sm font-extrabold text-indigo-400">
              {data.sleepSummary.deepSleepMinutes}m
            </Text>
          </View>
          <View className="flex-1 items-center border-l border-slate-800">
            <Text className="text-[10px] text-slate-400 uppercase">REM Sleep</Text>
            <Text className="text-sm font-extrabold text-sky-400">
              {data.sleepSummary.remSleepMinutes}m
            </Text>
          </View>
        </View>
      </GlassCard>

      {/* AI Workout Recommendation Card */}
      <GlassCard isDark={isDark} className="p-4 border-sky-500/30" glowColor="rgba(14, 165, 233, 0.15)">
        <View className="flex-row items-center justify-between mb-2">
          <Text className="text-xs font-bold text-sky-400 uppercase tracking-wider">
            🤖 AI Workout Recommendation
          </Text>
          <View className="bg-sky-500/20 px-2 py-0.5 rounded-full border border-sky-500/40">
            <Text className="text-[10px] font-black text-sky-300">
              INTENSITY: {data.aiWorkoutRecommendation.intensity.toUpperCase()}
            </Text>
          </View>
        </View>

        <Text className={`text-base font-extrabold mb-1 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
          {data.aiWorkoutRecommendation.type}
        </Text>
        <Text className="text-xs text-sky-400 font-semibold mb-2">
          Recommended Duration: {data.aiWorkoutRecommendation.recommendedDurationMin} mins
        </Text>

        <Text className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
          {data.aiWorkoutRecommendation.reasoning}
        </Text>
      </GlassCard>

      {/* Hydration Goal Card */}
      <GlassCard isDark={isDark} className="p-4 border-cyan-500/30" glowColor="rgba(6, 182, 212, 0.15)">
        <View className="flex-row items-center justify-between mb-2">
          <Text className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
            Hydration Target
          </Text>
          <Text className="text-xs font-bold text-cyan-300">{hydrationPercent}%</Text>
        </View>

        <View className="flex-row items-baseline mb-2">
          <Text className={`text-2xl font-black ${isDark ? 'text-slate-100' : 'text-slate-900'} mr-1`}>
            {data.hydrationGoal.currentLiters}
          </Text>
          <Text className="text-xs font-bold text-slate-400">/ {data.hydrationGoal.targetLiters} Liters</Text>
        </View>

        <View className="h-2 bg-slate-800 rounded-full overflow-hidden">
          <View
            className="h-full bg-cyan-400 rounded-full"
            style={{ width: `${hydrationPercent}%` }}
          />
        </View>
      </GlassCard>
    </View>
  );
};
