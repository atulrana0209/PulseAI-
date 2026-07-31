import React from 'react';
import { View, Text } from 'react-native';
import { EveningSummary } from '../../domain/copilotTypes';
import { GlassCard } from '../../../../components/GlassCard';

interface EveningSummaryViewProps {
  data: EveningSummary;
  isDark?: boolean;
}

export const EveningSummaryView: React.FC<EveningSummaryViewProps> = ({ data, isDark = true }) => {
  const caloriesPercent = Math.min(Math.round((data.caloriesBurned / data.caloriesGoal) * 100), 100);
  const activePercent = Math.min(Math.round((data.activeMinutes / data.activeGoalMinutes) * 100), 100);

  return (
    <View className="space-y-4">
      {/* Goal Completion Progress Card */}
      <GlassCard isDark={isDark} className="p-4 border-amber-500/30" glowColor="rgba(245, 158, 11, 0.15)">
        <View className="flex-row items-center justify-between mb-2">
          <Text className="text-xs font-bold text-amber-400 uppercase tracking-wider">
            Daily Goal Completion
          </Text>
          <View className="bg-amber-500/20 px-2 py-0.5 rounded-full border border-amber-500/40">
            <Text className="text-[10px] font-black text-amber-300">{data.goalCompletionPercent}% COMPLETE</Text>
          </View>
        </View>

        <View className="h-3 bg-slate-800 rounded-full overflow-hidden mb-3">
          <View
            className="h-full bg-amber-400 rounded-full"
            style={{ width: `${data.goalCompletionPercent}%` }}
          />
        </View>

        <View className="flex-row justify-between">
          <View>
            <Text className="text-[10px] text-slate-400 uppercase">Calories Burned</Text>
            <Text className={`text-lg font-extrabold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
              {data.caloriesBurned} <Text className="text-xs font-normal text-slate-400">/ {data.caloriesGoal} kcal</Text>
            </Text>
          </View>
          <View className="items-end">
            <Text className="text-[10px] text-slate-400 uppercase">Active Duration</Text>
            <Text className={`text-lg font-extrabold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
              {data.activeMinutes} <Text className="text-xs font-normal text-slate-400">/ {data.activeGoalMinutes} min</Text>
            </Text>
          </View>
        </View>
      </GlassCard>

      {/* Recovery & Activity Summary Grid */}
      <View className="flex-row space-x-3">
        <GlassCard isDark={isDark} className="flex-1 p-3">
          <Text className="text-[10px] font-bold text-sky-400 uppercase tracking-wider mb-1">
            Calorie Output
          </Text>
          <Text className="text-2xl font-black text-sky-400">{caloriesPercent}%</Text>
          <Text className="text-[10px] text-slate-400 mt-1">{data.caloriesBurned} kcal Active Burn</Text>
        </GlassCard>

        <GlassCard isDark={isDark} className="flex-1 p-3">
          <Text className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider mb-1">
            Activity Progress
          </Text>
          <Text className="text-2xl font-black text-emerald-400">{activePercent}%</Text>
          <Text className="text-[10px] text-slate-400 mt-1">{data.activeMinutes} min Strain Recorded</Text>
        </GlassCard>
      </View>

      {/* Evening AI Wind-Down Suggestions Card */}
      <GlassCard isDark={isDark} className="p-4 border-indigo-500/30" glowColor="rgba(99, 102, 241, 0.15)">
        <Text className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-3">
          🌙 Evening AI Recovery Suggestions
        </Text>

        {data.suggestions.map((suggestion, index) => (
          <View key={index} className="flex-row items-start mb-2">
            <View className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 mr-2" />
            <Text className={`text-xs flex-1 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
              {suggestion}
            </Text>
          </View>
        ))}
      </GlassCard>
    </View>
  );
};
