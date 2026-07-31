import React from 'react';
import { View, Text } from 'react-native';
import { CorrelationAnalysis } from '../../domain/analyticsTypes';
import { GlassCard } from '../../../../components/GlassCard';

interface AiCorrelationExplanationCardProps {
  analysis: CorrelationAnalysis;
  isDark?: boolean;
}

export const AiCorrelationExplanationCard: React.FC<AiCorrelationExplanationCardProps> = ({
  analysis,
  isDark = true,
}) => {
  return (
    <GlassCard isDark={isDark} className="p-4 border-emerald-500/30 mb-5" glowColor="rgba(16, 185, 129, 0.15)">
      {/* Title & Pearson r Coefficient Badge */}
      <View className="flex-row items-center justify-between mb-3">
        <View className="flex-row items-center">
          <Text className="text-xl mr-2">{analysis.icon}</Text>
          <Text className="text-xs font-black text-emerald-400 uppercase tracking-wider">
            AI BIO-CORRELATION ENGINE
          </Text>
        </View>
        <View className="bg-emerald-500/20 px-3 py-1 rounded-full border border-emerald-500/40">
          <Text className="text-xs font-black text-emerald-300">r = +{analysis.rCoefficient}</Text>
        </View>
      </View>

      <Text className={`text-lg font-black mb-2 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
        {analysis.title}
      </Text>

      {/* Primary AI Relationship Explanation */}
      <View className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 mb-3">
        <Text className="text-xs font-bold text-sky-400 mb-1">📊 AI Statistical Observation:</Text>
        <Text className={`text-xs ${isDark ? 'text-slate-200' : 'text-slate-800'} leading-relaxed`}>
          {analysis.aiExplanation}
        </Text>
      </View>

      {/* Biological Mechanism */}
      <View className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 mb-3">
        <Text className="text-xs font-bold text-indigo-400 mb-1">🧬 Physiological Mechanism:</Text>
        <Text className={`text-xs ${isDark ? 'text-slate-300' : 'text-slate-700'} leading-relaxed`}>
          {analysis.bioMechanism}
        </Text>
      </View>

      {/* Actionable Takeaway */}
      <View className="bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/30">
        <Text className="text-xs font-bold text-emerald-300 mb-1">💡 Actionable Directive:</Text>
        <Text className="text-xs text-emerald-400 font-semibold leading-relaxed">
          {analysis.actionableTakeaway}
        </Text>
      </View>
    </GlassCard>
  );
};
