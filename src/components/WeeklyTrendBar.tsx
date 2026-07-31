import React from 'react';
import { View, Text } from 'react-native';

export interface DayTrend {
  day: string;
  readiness: number; // 0 - 100
  isToday?: boolean;
}

interface WeeklyTrendBarProps {
  data: DayTrend[];
  isDark?: boolean;
}

export const WeeklyTrendBar: React.FC<WeeklyTrendBarProps> = ({
  data,
  isDark = true,
}) => {
  return (
    <View className="flex-row items-end justify-between h-28 pt-4 px-1">
      {data.map((item, index) => {
        const heightPercent = `${Math.max(item.readiness, 15)}%`;
        const barColor = item.isToday
          ? 'bg-sky-400'
          : item.readiness > 80
          ? 'bg-emerald-500/80'
          : item.readiness > 60
          ? 'bg-sky-500/60'
          : 'bg-slate-700';

        return (
          <View key={index} className="items-center flex-1 mx-0.5">
            <Text className={`text-[10px] font-bold mb-1 ${item.isToday ? 'text-sky-400' : 'text-slate-400'}`}>
              {item.readiness}%
            </Text>
            <View className="w-full h-16 bg-slate-800/60 rounded-lg justify-end overflow-hidden">
              <View
                className={`w-full rounded-lg ${barColor}`}
                style={{ height: heightPercent as any }}
              />
            </View>
            <Text
              className={`text-[11px] font-semibold mt-1.5 ${
                item.isToday ? 'text-sky-400 font-extrabold' : isDark ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              {item.day}
            </Text>
          </View>
        );
      })}
    </View>
  );
};
