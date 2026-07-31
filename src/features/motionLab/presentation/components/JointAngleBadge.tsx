import React from 'react';
import { View, Text } from 'react-native';
import { JointAngle } from '../../domain/motionTypes';

interface JointAngleBadgeProps {
  joint: JointAngle;
  isDark?: boolean;
}

export const JointAngleBadge: React.FC<JointAngleBadgeProps> = ({ joint, isDark = true }) => {
  const isOptimal = joint.status === 'optimal';
  const colorClass = isOptimal ? 'text-emerald-400' : 'text-amber-400';
  const bgClass = isOptimal ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-amber-500/10 border-amber-500/30';

  return (
    <View className={`p-3 rounded-xl border ${bgClass} flex-row items-center justify-between mb-2`}>
      <View>
        <Text className={`text-xs font-bold ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
          {joint.jointName}
        </Text>
        <Text className="text-[10px] text-slate-400">Target Range: {joint.targetRange}</Text>
      </View>
      <View className="items-end">
        <Text className={`text-lg font-black ${colorClass}`}>
          {joint.angleDegrees}°
        </Text>
        <Text className={`text-[9px] font-extrabold uppercase ${colorClass}`}>
          {joint.status}
        </Text>
      </View>
    </View>
  );
};
