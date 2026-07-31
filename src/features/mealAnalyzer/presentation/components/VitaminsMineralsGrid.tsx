import React from 'react';
import { View, Text } from 'react-native';
import { NutrientItem } from '../../domain/mealTypes';
import { GlassCard } from '../../../../components/GlassCard';

interface VitaminsMineralsGridProps {
  vitamins: NutrientItem[];
  minerals: NutrientItem[];
  isDark?: boolean;
}

export const VitaminsMineralsGrid: React.FC<VitaminsMineralsGridProps> = ({
  vitamins,
  minerals,
  isDark = true,
}) => {
  return (
    <GlassCard isDark={isDark} className="p-4 border-indigo-500/30 mb-5" glowColor="rgba(99, 102, 241, 0.15)">
      <Text className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-3">
        🧬 Micronutrient RDI Estimates
      </Text>

      {/* Vitamins */}
      <Text className={`text-xs font-extrabold mb-2 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
        Vitamins (% Recommended Daily Intake)
      </Text>
      <View className="flex-row flex-wrap space-x-2 mb-4">
        {vitamins.map((vit, idx) => (
          <View key={idx} className="bg-slate-950/80 px-3 py-2 rounded-xl border border-slate-800 mb-2 flex-1 min-w-[45%]">
            <View className="flex-row items-center justify-between">
              <Text className="text-xs text-slate-300 font-semibold">{vit.name}</Text>
              <Text className="text-xs font-black text-sky-400">{vit.percentRdi}%</Text>
            </View>
            <View className="h-1 bg-slate-800 rounded-full overflow-hidden mt-1.5">
              <View
                className="h-full bg-sky-400 rounded-full"
                style={{ width: `${Math.min(vit.percentRdi, 100)}%` }}
              />
            </View>
          </View>
        ))}
      </View>

      {/* Minerals */}
      <Text className={`text-xs font-extrabold mb-2 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
        Minerals (% Recommended Daily Intake)
      </Text>
      <View className="flex-row flex-wrap space-x-2">
        {minerals.map((min, idx) => (
          <View key={idx} className="bg-slate-950/80 px-3 py-2 rounded-xl border border-slate-800 mb-2 flex-1 min-w-[45%]">
            <View className="flex-row items-center justify-between">
              <Text className="text-xs text-slate-300 font-semibold">{min.name}</Text>
              <Text className="text-xs font-black text-emerald-400">{min.percentRdi}%</Text>
            </View>
            <View className="h-1 bg-slate-800 rounded-full overflow-hidden mt-1.5">
              <View
                className="h-full bg-emerald-400 rounded-full"
                style={{ width: `${Math.min(min.percentRdi, 100)}%` }}
              />
            </View>
          </View>
        ))}
      </View>
    </GlassCard>
  );
};
