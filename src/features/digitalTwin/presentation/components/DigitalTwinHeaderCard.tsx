import React from 'react';
import { View, Text } from 'react-native';
import { DigitalTwinSummary } from '../../domain/digitalTwinTypes';
import { GlassCard } from '../../../../components/GlassCard';

interface DigitalTwinHeaderCardProps {
  summary: DigitalTwinSummary;
  isDark?: boolean;
}

export const DigitalTwinHeaderCard: React.FC<DigitalTwinHeaderCardProps> = ({ summary, isDark = true }) => {
  const ageDelta = (summary.chronologicalAge - summary.fitnessAge).toFixed(1);

  return (
    <GlassCard isDark={isDark} className="p-5 mb-5 border-sky-500/40" glowColor="rgba(14, 165, 233, 0.2)">
      <View className="flex-row items-center justify-between mb-3">
        <View className="flex-row items-center">
          <Text className="text-xl mr-2">👤</Text>
          <Text className="text-xs font-black text-sky-400 uppercase tracking-widest">
            DIGITAL TWIN MODEL v4.0
          </Text>
        </View>
        <View className="bg-emerald-500/20 px-2.5 py-0.5 rounded-full border border-emerald-500/40">
          <Text className="text-[10px] font-black text-emerald-300">
            SYNC {summary.overallSyncScore}%
          </Text>
        </View>
      </View>

      <View className="flex-row items-center justify-around my-2 py-3 bg-slate-950/60 rounded-xl border border-slate-800">
        <View className="items-center">
          <Text className="text-[10px] text-slate-400 font-semibold uppercase">Fitness Age</Text>
          <Text className="text-3xl font-black text-emerald-400">{summary.fitnessAge}</Text>
          <Text className="text-[10px] text-emerald-500 font-bold">-{ageDelta} Yrs Younger</Text>
        </View>

        <View className="h-10 w-[1px] bg-slate-800" />

        <View className="items-center">
          <Text className="text-[10px] text-slate-400 font-semibold uppercase">Biological Age</Text>
          <Text className="text-3xl font-black text-cyan-400">{summary.biologicalAge}</Text>
          <Text className="text-[10px] text-cyan-500 font-bold">Cellular Biomarkers</Text>
        </View>

        <View className="h-10 w-[1px] bg-slate-800" />

        <View className="items-center">
          <Text className="text-[10px] text-slate-400 font-semibold uppercase">Actual Age</Text>
          <Text className={`text-3xl font-black ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            {summary.chronologicalAge}
          </Text>
          <Text className="text-[10px] text-slate-500 font-bold">Calendar Yrs</Text>
        </View>
      </View>

      <Text className="text-[11px] text-slate-400 mt-1 text-center font-medium">
        Digital Twin continuously synchronized with HRV, sleep, and vision bio-telemetry.
      </Text>
    </GlassCard>
  );
};
