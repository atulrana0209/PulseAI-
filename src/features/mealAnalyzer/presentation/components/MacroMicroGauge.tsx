import React from 'react';
import { View, Text } from 'react-native';
import { MealAnalysisResult } from '../../domain/mealTypes';
import { GlassCard } from '../../../../components/GlassCard';

interface MacroMicroGaugeProps {
  meal: MealAnalysisResult;
  isDark?: boolean;
}

export const MacroMicroGauge: React.FC<MacroMicroGaugeProps> = ({ meal, isDark = true }) => {
  return (
    <GlassCard isDark={isDark} className="p-4 border-sky-500/30 mb-5" glowColor="rgba(14, 165, 233, 0.15)">
      {/* Overall Meal Quality & Title */}
      <View className="flex-row items-center justify-between mb-3">
        <View>
          <Text className="text-[10px] font-bold text-sky-400 uppercase tracking-wider">
            Meal Quality Grade
          </Text>
          <Text className={`text-xl font-black ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            {meal.mealTitle}
          </Text>
        </View>
        <View className="items-end bg-sky-500/20 px-3 py-1 rounded-xl border border-sky-500/40">
          <Text className="text-2xl font-black text-sky-300">{meal.mealQualityScore}</Text>
          <Text className="text-[9px] font-extrabold text-sky-400">SCORE / 100</Text>
        </View>
      </View>

      {/* 4 Score Gauges Grid: Macro, Micro, Fiber, Sugar */}
      <View className="flex-row space-x-2 mb-3">
        <View className="flex-1 bg-slate-950/70 p-2.5 rounded-xl border border-slate-800 items-center">
          <Text className="text-[10px] text-slate-400 font-semibold uppercase">Macro Score</Text>
          <Text className="text-xl font-black text-emerald-400">{meal.macroScore}</Text>
        </View>

        <View className="flex-1 bg-slate-950/70 p-2.5 rounded-xl border border-slate-800 items-center">
          <Text className="text-[10px] text-slate-400 font-semibold uppercase">Micro Score</Text>
          <Text className="text-xl font-black text-sky-400">{meal.microScore}</Text>
        </View>

        <View className="flex-1 bg-slate-950/70 p-2.5 rounded-xl border border-slate-800 items-center">
          <Text className="text-[10px] text-slate-400 font-semibold uppercase">Fiber Score</Text>
          <Text className="text-xl font-black text-indigo-400">{meal.fiberGrams}g</Text>
        </View>

        <View className="flex-1 bg-slate-950/70 p-2.5 rounded-xl border border-slate-800 items-center">
          <Text className="text-[10px] text-slate-400 font-semibold uppercase">Sugar</Text>
          <Text className="text-xl font-black text-amber-400">{meal.sugarGrams}g</Text>
        </View>
      </View>

      {/* Hydration Contribution Badge */}
      <View className="bg-cyan-500/10 p-3 rounded-xl border border-cyan-500/30 flex-row items-center justify-between">
        <View className="flex-row items-center">
          <Text className="text-base mr-2">💧</Text>
          <View>
            <Text className="text-xs font-extrabold text-cyan-300">Hydration Contribution</Text>
            <Text className="text-[10px] text-slate-400">Dietary fluid content added to daily goal</Text>
          </View>
        </View>
        <Text className="text-lg font-black text-cyan-400">+{meal.hydrationContributionMl} ml</Text>
      </View>
    </GlassCard>
  );
};
