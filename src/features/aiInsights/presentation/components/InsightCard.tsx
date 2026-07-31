import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { AiInsightItem } from '../../domain/insightTypes';
import { GlassCard } from '../../../../components/GlassCard';

interface InsightCardProps {
  insight: AiInsightItem;
  isExpanded: boolean;
  onToggleExpand: (id: string) => void;
  onTogglePin: (id: string) => void;
  isDark?: boolean;
}

export const InsightCard: React.FC<InsightCardProps> = ({
  insight,
  isExpanded,
  onToggleExpand,
  onTogglePin,
  isDark = true,
}) => {
  return (
    <GlassCard
      isDark={isDark}
      className={`p-4 mb-4 border ${insight.isPinned ? 'border-sky-500/40' : 'border-slate-800'}`}
      glowColor={insight.isPinned ? 'rgba(14, 165, 233, 0.15)' : 'transparent'}
    >
      <TouchableOpacity onPress={() => onToggleExpand(insight.id)} activeOpacity={0.85}>
        {/* Header: Title & AI Confidence Badge */}
        <View className="flex-row items-center justify-between mb-2">
          <View className="flex-row items-center">
            <Text className="text-xl mr-2">{insight.icon}</Text>
            <Text className={`text-sm font-extrabold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
              {insight.title}
            </Text>
          </View>

          <View className="flex-row items-center space-x-2">
            <TouchableOpacity onPress={() => onTogglePin(insight.id)} className="p-1">
              <Text className="text-xs">{insight.isPinned ? '📌' : '📍'}</Text>
            </TouchableOpacity>

            <View className="bg-sky-500/20 px-2.5 py-0.5 rounded-full border border-sky-500/40">
              <Text className="text-[10px] font-black text-sky-300">
                {insight.confidenceScore}% CONFIDENCE
              </Text>
            </View>
          </View>
        </View>

        {/* Observation Text */}
        <Text className={`text-base font-black mb-3 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
          "{insight.observationText}"
        </Text>

        {/* Accordion Indicator */}
        <View className="flex-row items-center justify-between pt-1 border-t border-slate-800/60">
          <Text className="text-[10px] font-bold text-sky-400 uppercase tracking-wider">
            {isExpanded ? '▲ Hide Reasoning & Directives' : '▼ Explain Reasoning & Directives'}
          </Text>
        </View>

        {/* Expandable Reasoning Accordion */}
        {isExpanded ? (
          <View className="mt-3 pt-3 border-t border-slate-800 space-y-3">
            {/* Reasoning Grid */}
            <View className="bg-slate-950/80 p-3 rounded-xl border border-slate-800">
              <Text className="text-[10px] font-bold text-indigo-400 uppercase mb-1">
                🧠 AI Reasoning Breakdown
              </Text>
              <Text className="text-[10px] text-slate-400 font-semibold mb-1">
                Data Points Analyzed: {insight.reasoning.dataPointsAnalyzed} events
              </Text>
              <Text className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                Baseline: {insight.reasoning.baselineComparison}
              </Text>
              <Text className="text-[10px] font-bold text-sky-400 uppercase mb-0.5">
                Biological Mechanism:
              </Text>
              <Text className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-700'} leading-relaxed`}>
                {insight.reasoning.biologicalMechanism}
              </Text>
            </View>

            {/* Actionable Directive */}
            <View className="bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/30">
              <Text className="text-[10px] font-black text-emerald-400 uppercase mb-0.5">
                💡 Actionable Directive
              </Text>
              <Text className="text-xs text-emerald-300 font-semibold leading-relaxed">
                {insight.actionableDirective}
              </Text>
            </View>
          </View>
        ) : null}
      </TouchableOpacity>
    </GlassCard>
  );
};
