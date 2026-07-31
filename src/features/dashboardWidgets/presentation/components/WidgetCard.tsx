import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { WidgetItem } from '../../domain/widgetTypes';
import { GlassCard } from '../../../../components/GlassCard';

interface WidgetCardProps {
  widget: WidgetItem;
  isEditMode: boolean;
  onPin: (id: string) => void;
  onResize: (id: string) => void;
  onMove: (id: string, dir: 'up' | 'down') => void;
  onHide: (id: string) => void;
  isDark?: boolean;
}

export const WidgetCard: React.FC<WidgetCardProps> = ({
  widget,
  isEditMode,
  onPin,
  onResize,
  onMove,
  onHide,
  isDark = true,
}) => {
  // Determine layout span based on size
  let containerSpanClass = 'w-full mb-4'; // Large
  if (widget.size === 'small') {
    containerSpanClass = 'w-[48%] mb-4';
  } else if (widget.size === 'medium') {
    containerSpanClass = 'w-full mb-4';
  }

  return (
    <View className={containerSpanClass}>
      <GlassCard
        isDark={isDark}
        className={`p-4 border ${widget.isPinned ? 'border-sky-500/50' : 'border-slate-800'}`}
        glowColor={widget.isPinned ? 'rgba(14, 165, 233, 0.2)' : 'transparent'}
      >
        {/* Customization Toolbar when in Edit Mode */}
        {isEditMode ? (
          <View className="flex-row items-center justify-between pb-2 mb-2 border-b border-slate-800">
            <View className="flex-row space-x-2">
              <TouchableOpacity onPress={() => onPin(widget.id)} className="px-2 py-1 bg-slate-800 rounded">
                <Text className="text-[10px] font-bold text-sky-400">
                  {widget.isPinned ? '📌 PINNED' : '📌 PIN'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => onResize(widget.id)} className="px-2 py-1 bg-slate-800 rounded">
                <Text className="text-[10px] font-bold text-cyan-400">
                  📐 {widget.size.toUpperCase()}
                </Text>
              </TouchableOpacity>
            </View>

            <View className="flex-row space-x-2">
              <TouchableOpacity onPress={() => onMove(widget.id, 'up')} className="px-2 py-1 bg-slate-800 rounded">
                <Text className="text-[10px] font-bold text-slate-300">⬆️</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => onMove(widget.id, 'down')} className="px-2 py-1 bg-slate-800 rounded">
                <Text className="text-[10px] font-bold text-slate-300">⬇️</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => onHide(widget.id)} className="px-2 py-1 bg-rose-500/20 rounded border border-rose-500/30">
                <Text className="text-[10px] font-bold text-rose-400">👁️ HIDE</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : null}

        {/* Render Widget Body According to Type */}
        {renderWidgetContent(widget, isDark)}
      </GlassCard>
    </View>
  );
};

const renderWidgetContent = (widget: WidgetItem, isDark: boolean) => {
  switch (widget.type) {
    case 'recovery':
      return (
        <View>
          <View className="flex-row items-center justify-between mb-1">
            <Text className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
              {widget.icon} {widget.title}
            </Text>
            <Text className="text-[9px] font-black text-emerald-300">PRIME</Text>
          </View>
          <Text className="text-3xl font-black text-emerald-400">92%</Text>
          <Text className="text-[10px] text-slate-400 mt-1">Parasympathetic Tone Restored</Text>
        </View>
      );

    case 'heart':
      return (
        <View>
          <View className="flex-row items-center justify-between mb-1">
            <Text className="text-[10px] font-bold text-rose-400 uppercase tracking-wider">
              {widget.icon} {widget.title}
            </Text>
            <Text className="text-[9px] font-black text-rose-300">LIVE</Text>
          </View>
          <Text className="text-3xl font-black text-slate-100">
            68 <Text className="text-sm font-bold text-rose-400">BPM</Text>
          </Text>
          <Text className="text-[10px] text-slate-400 mt-1">Resting: 56 BPM • Max: 172</Text>
        </View>
      );

    case 'goals':
      return (
        <View>
          <View className="flex-row items-center justify-between mb-1">
            <Text className="text-[10px] font-bold text-sky-400 uppercase tracking-wider">
              {widget.icon} {widget.title}
            </Text>
            <Text className="text-[9px] font-black text-sky-300">86% COMPLETE</Text>
          </View>
          <Text className="text-2xl font-black text-sky-400 mb-1">640 / 800 kcal</Text>
          <View className="h-2 bg-slate-950 rounded-full overflow-hidden mb-1 border border-slate-800">
            <View className="h-full bg-sky-400 rounded-full" style={{ width: '80%' }} />
          </View>
          <Text className="text-[10px] text-slate-400">Active Mins: 52 / 60 min (86%)</Text>
        </View>
      );

    case 'calories':
      return (
        <View>
          <Text className="text-[10px] font-bold text-amber-400 uppercase tracking-wider mb-1">
            {widget.icon} {widget.title}
          </Text>
          <Text className="text-2xl font-black text-amber-400">640 kcal</Text>
          <Text className="text-[10px] text-slate-400 mt-1">Target: 800 kcal</Text>
        </View>
      );

    case 'sleep':
      return (
        <View>
          <Text className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider mb-1">
            {widget.icon} {widget.title}
          </Text>
          <Text className="text-2xl font-black text-indigo-400">7.8 hrs</Text>
          <Text className="text-[10px] text-slate-400 mt-1">Deep: 110m • REM: 95m</Text>
        </View>
      );

    case 'water':
      return (
        <View>
          <Text className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider mb-1">
            {widget.icon} {widget.title}
          </Text>
          <Text className="text-2xl font-black text-cyan-400">2.4 / 3.0 L</Text>
          <Text className="text-[10px] text-slate-400 mt-1">80% Hydrated</Text>
        </View>
      );

    case 'weight':
      return (
        <View>
          <Text className="text-[10px] font-bold text-sky-400 uppercase tracking-wider mb-1">
            {widget.icon} {widget.title}
          </Text>
          <Text className="text-2xl font-black text-slate-100">74.2 kg</Text>
          <Text className="text-[10px] text-emerald-400 mt-1">-1.4 kg this month</Text>
        </View>
      );

    case 'workout':
      return (
        <View>
          <Text className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider mb-1">
            {widget.icon} {widget.title}
          </Text>
          <Text className="text-2xl font-black text-emerald-400">52 min</Text>
          <Text className="text-[10px] text-slate-400 mt-1">Hypertrophy Session</Text>
        </View>
      );

    default:
      return null;
  }
};
