import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { ReplayFrame } from '../../domain/motionTypes';
import { GlassCard } from '../../../../components/GlassCard';

interface MotionReplayPlayerProps {
  frames: ReplayFrame[];
  activeFrameIndex: number;
  onSelectFrame: (frameIndex: number) => void;
  isDark?: boolean;
}

export const MotionReplayPlayer: React.FC<MotionReplayPlayerProps> = ({
  frames,
  activeFrameIndex,
  onSelectFrame,
  isDark = true,
}) => {
  const currentFrame = frames.find((f) => f.frameIndex === activeFrameIndex) || frames[0];

  return (
    <GlassCard isDark={isDark} className="p-4 border-sky-500/30 mb-5" glowColor="rgba(14, 165, 233, 0.15)">
      <View className="flex-row items-center justify-between mb-3">
        <View className="flex-row items-center">
          <Text className="text-base mr-2">🎬</Text>
          <Text className="text-xs font-bold text-sky-400 uppercase tracking-wider">
            Movement Replay Scrubber
          </Text>
        </View>
        <Text className="text-xs font-black text-sky-300">
          FRAME {currentFrame.frameIndex} / {frames.length}
        </Text>
      </View>

      {/* Frame Details Banner */}
      <View className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 mb-3 flex-row items-center justify-between">
        <View>
          <Text className={`text-xs font-extrabold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            {currentFrame.label}
          </Text>
          <Text className="text-[10px] text-slate-400">Timestamp: {currentFrame.timestamp}</Text>
        </View>
        <View className="flex-row space-x-3">
          <View className="items-end">
            <Text className="text-[9px] text-slate-400 uppercase">Knee Angle</Text>
            <Text className="text-sm font-black text-emerald-400">{currentFrame.kneeAngle}°</Text>
          </View>
          <View className="items-end">
            <Text className="text-[9px] text-slate-400 uppercase">Spine Angle</Text>
            <Text className="text-sm font-black text-sky-400">{currentFrame.spineAngle}°</Text>
          </View>
        </View>
      </View>

      {/* Frame Selection Buttons */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row space-x-2">
        {frames.map((frame) => {
          const isActive = frame.frameIndex === activeFrameIndex;
          return (
            <TouchableOpacity
              key={frame.frameIndex}
              onPress={() => onSelectFrame(frame.frameIndex)}
              className={`px-3 py-2 rounded-lg border ${
                isActive ? 'bg-sky-500 border-sky-400' : 'bg-slate-900 border-slate-800'
              }`}
            >
              <Text className={`text-xs font-bold ${isActive ? 'text-white' : 'text-slate-400'}`}>
                #{frame.frameIndex}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </GlassCard>
  );
};
