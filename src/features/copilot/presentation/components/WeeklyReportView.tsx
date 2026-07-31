import React from 'react';
import { View, Text } from 'react-native';
import { WeeklyReport } from '../../domain/copilotTypes';
import { GlassCard } from '../../../../components/GlassCard';

interface WeeklyReportViewProps {
  data: WeeklyReport;
  isDark?: boolean;
}

export const WeeklyReportView: React.FC<WeeklyReportViewProps> = ({ data, isDark = true }) => {
  return (
    <View className="space-y-4">
      {/* AI Coaching Directive Card */}
      <GlassCard isDark={isDark} className="p-4 border-sky-500/30" glowColor="rgba(14, 165, 233, 0.15)">
        <View className="flex-row items-center justify-between mb-2">
          <Text className="text-xs font-bold text-sky-400 uppercase tracking-wider">
            🤖 Weekly AI Coaching Directive
          </Text>
          <View className="bg-sky-500/20 px-2 py-0.5 rounded-full border border-sky-500/40">
            <Text className="text-[10px] font-black text-sky-300">MACRO ADAPTATION</Text>
          </View>
        </View>

        <Text className={`text-xs font-medium leading-relaxed ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
          "{data.aiCoachingAdvice}"
        </Text>
      </GlassCard>

      {/* Weekly Improvements Card */}
      <GlassCard isDark={isDark} className="p-4 border-emerald-500/30" glowColor="rgba(16, 185, 129, 0.15)">
        <Text className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-3">
          📈 Weekly Key Improvements
        </Text>

        {data.improvements.map((item, index) => (
          <View key={index} className="flex-row items-start mb-2">
            <Text className="text-emerald-400 font-bold mr-2">✓</Text>
            <Text className={`text-xs flex-1 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
              {item}
            </Text>
          </View>
        ))}
      </GlassCard>

      {/* Declines & Focus Areas Card */}
      {data.declines.length > 0 ? (
        <GlassCard isDark={isDark} className="p-4 border-amber-500/30" glowColor="rgba(245, 158, 11, 0.15)">
          <Text className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-3">
            ⚠️ Declines & Focus Areas
          </Text>

          {data.declines.map((item, index) => (
            <View key={index} className="flex-row items-start mb-2">
              <Text className="text-amber-400 font-bold mr-2">!</Text>
              <Text className={`text-xs flex-1 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                {item}
              </Text>
            </View>
          ))}
        </GlassCard>
      ) : null}

      {/* Metric Trends Breakdown Card */}
      <GlassCard isDark={isDark} className="p-4 border-indigo-500/30">
        <Text className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-3">
          📊 Physiological Metric Trends
        </Text>

        <View className="space-y-2">
          {data.trends.map((trend, index) => {
            const isUp = trend.status === 'up';
            return (
              <View key={index} className="flex-row items-center justify-between py-1 border-b border-slate-800/60">
                <Text className={`text-xs font-semibold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
                  {trend.metric}
                </Text>
                <Text className={`text-xs font-extrabold ${isUp ? 'text-emerald-400' : 'text-sky-400'}`}>
                  {trend.changePercent > 0 ? `+${trend.changePercent}%` : `${trend.changePercent}%`}
                </Text>
              </View>
            );
          })}
        </View>
      </GlassCard>
    </View>
  );
};
