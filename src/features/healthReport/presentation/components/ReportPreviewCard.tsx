import React from 'react';
import { View, Text } from 'react-native';
import { HealthReportData } from '../../domain/reportTypes';
import { GlassCard } from '../../../../components/GlassCard';

interface ReportPreviewCardProps {
  report: HealthReportData;
  isDark?: boolean;
}

export const ReportPreviewCard: React.FC<ReportPreviewCardProps> = ({ report, isDark = true }) => {
  return (
    <View className="space-y-4">
      {/* Executive Header Banner */}
      <GlassCard isDark={isDark} className="p-5 border-sky-500/40" glowColor="rgba(14, 165, 233, 0.2)">
        <View className="flex-row items-center justify-between border-b border-slate-800 pb-3 mb-3">
          <View>
            <Text className="text-[10px] font-bold text-sky-400 uppercase tracking-widest">
              OFFICIAL HEALTH REPORT
            </Text>
            <Text className={`text-xl font-black ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
              {report.userName}
            </Text>
            <Text className="text-[10px] text-slate-400">
              {report.reportId} • {report.generatedAt}
            </Text>
          </View>

          <View className="bg-sky-500/20 px-3.5 py-1.5 rounded-xl border border-sky-500/40 items-center">
            <Text className="text-2xl font-black text-sky-300">{report.overallHealthScore}</Text>
            <Text className="text-[8px] font-black text-sky-400">GRADE A+</Text>
          </View>
        </View>

        {/* Level & Achievements Row */}
        <View className="flex-row items-center justify-between bg-slate-950/70 p-3 rounded-xl border border-slate-800">
          <View>
            <Text className="text-[10px] text-slate-400 uppercase font-semibold">Current Level</Text>
            <Text className="text-sm font-black text-amber-400">
              Lvl {report.achievementMetrics.currentLevel} • {report.achievementMetrics.rankTitle}
            </Text>
          </View>
          <View className="items-end">
            <Text className="text-[10px] text-slate-400 uppercase font-semibold">Total XP & Badges</Text>
            <Text className="text-sm font-black text-sky-400">
              {report.achievementMetrics.totalXp.toLocaleString()} XP ({report.achievementMetrics.badgesUnlocked} Badges)
            </Text>
          </View>
        </View>
      </GlassCard>

      {/* 1. Weekly & Monthly Executive Summaries */}
      <GlassCard isDark={isDark} className="p-4 border-indigo-500/30" glowColor="rgba(99, 102, 241, 0.15)">
        <Text className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-3">
          1. Weekly & Monthly Executive Summaries
        </Text>

        <View className="flex-row space-x-2 mb-2">
          <View className="flex-1 bg-slate-950/80 p-3 rounded-xl border border-slate-800">
            <Text className="text-[10px] text-slate-400 uppercase font-semibold">Weekly Workouts</Text>
            <Text className="text-lg font-black text-emerald-400">{report.weeklySummary.totalWorkouts} Sessions</Text>
            <Text className="text-[9px] text-slate-400">{report.weeklySummary.totalVolumeKg.toLocaleString()} kg volume</Text>
          </View>

          <View className="flex-1 bg-slate-950/80 p-3 rounded-xl border border-slate-800">
            <Text className="text-[10px] text-slate-400 uppercase font-semibold">Weekly Recovery</Text>
            <Text className="text-lg font-black text-sky-400">{report.weeklySummary.avgRecoveryPercent}%</Text>
            <Text className="text-[9px] text-slate-400">Avg Sleep: {report.weeklySummary.avgSleepHours} hrs</Text>
          </View>
        </View>

        <View className="flex-row space-x-2">
          <View className="flex-1 bg-slate-950/80 p-3 rounded-xl border border-slate-800">
            <Text className="text-[10px] text-slate-400 uppercase font-semibold">Monthly Active Burn</Text>
            <Text className="text-lg font-black text-amber-400">{report.monthlySummary.totalCaloriesBurned.toLocaleString()} kcal</Text>
            <Text className="text-[9px] text-slate-400">{report.monthlySummary.activeDays} / {report.monthlySummary.totalDays} Active Days</Text>
          </View>

          <View className="flex-1 bg-slate-950/80 p-3 rounded-xl border border-slate-800">
            <Text className="text-[10px] text-slate-400 uppercase font-semibold">Monthly Hydration</Text>
            <Text className="text-lg font-black text-cyan-400">{report.monthlySummary.totalHydrationLiters} L</Text>
            <Text className="text-[9px] text-slate-400">2.4L Daily Target</Text>
          </View>
        </View>
      </GlassCard>

      {/* 2. Recovery & Heart Rate Breakdown */}
      <GlassCard isDark={isDark} className="p-4 border-emerald-500/30" glowColor="rgba(16, 185, 129, 0.15)">
        <Text className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-3">
          2. Recovery & Heart Rate Telemetry
        </Text>

        <View className="flex-row space-x-2">
          <View className="flex-1 bg-slate-950/80 p-3 rounded-xl border border-slate-800">
            <Text className="text-[10px] text-slate-400 uppercase font-semibold">Recovery Capacity</Text>
            <Text className="text-lg font-black text-emerald-400">{report.recoveryMetrics.score}%</Text>
            <Text className="text-[9px] text-slate-400">HRV: {report.recoveryMetrics.hrvMs} ms • CNS: {report.recoveryMetrics.cnsFatiguePercent}%</Text>
          </View>

          <View className="flex-1 bg-slate-950/80 p-3 rounded-xl border border-slate-800">
            <Text className="text-[10px] text-slate-400 uppercase font-semibold">Resting & Peak HR</Text>
            <Text className="text-lg font-black text-rose-400">{report.heartMetrics.restingBpm} BPM</Text>
            <Text className="text-[9px] text-slate-400">Peak: {report.heartMetrics.peakBpm} BPM • Cardio: {report.heartMetrics.cardioZoneMins}m</Text>
          </View>
        </View>
      </GlassCard>

      {/* 3. Nutrition & Motion Lab Form */}
      <GlassCard isDark={isDark} className="p-4 border-sky-500/30" glowColor="rgba(14, 165, 233, 0.15)">
        <Text className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-3">
          3. Nutrition & Motion Lab Form Quality
        </Text>

        <View className="flex-row space-x-2">
          <View className="flex-1 bg-slate-950/80 p-3 rounded-xl border border-slate-800">
            <Text className="text-[10px] text-slate-400 uppercase font-semibold">Meal Macro Score</Text>
            <Text className="text-lg font-black text-sky-400">{report.nutritionMetrics.qualityScore} / 100</Text>
            <Text className="text-[9px] text-slate-400">{report.nutritionMetrics.proteinGrams}g Protein • {report.nutritionMetrics.fiberGrams}g Fiber</Text>
          </View>

          <View className="flex-1 bg-slate-950/80 p-3 rounded-xl border border-slate-800">
            <Text className="text-[10px] text-slate-400 uppercase font-semibold">Motion Form Score</Text>
            <Text className="text-lg font-black text-emerald-400">{report.workoutMetrics.formQualityScore} / 100</Text>
            <Text className="text-[9px] text-slate-400">Top: {report.workoutMetrics.topExercise}</Text>
          </View>
        </View>
      </GlassCard>

      {/* 4. AI Directives */}
      <GlassCard isDark={isDark} className="p-4 border-amber-500/30" glowColor="rgba(245, 158, 11, 0.15)">
        <Text className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-2">
          4. AI Medical Directives & Recommendations
        </Text>

        {report.aiDirectives.map((directive, idx) => (
          <View key={idx} className="flex-row items-start mb-1.5">
            <Text className="text-amber-400 mr-2">•</Text>
            <Text className={`text-xs flex-1 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              {directive}
            </Text>
          </View>
        ))}
      </GlassCard>
    </View>
  );
};
