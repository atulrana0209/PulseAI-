import React from 'react';
import { ScrollView, TouchableOpacity, Text } from 'react-native';

interface CommandQuickChipsProps {
  onSelectCommand: (cmdText: string) => void;
}

export const CommandQuickChips: React.FC<CommandQuickChipsProps> = ({ onSelectCommand }) => {
  const chips = [
    { label: '🏋️ Start Workout', cmd: 'Start Workout' },
    { label: '🛑 Stop Workout', cmd: 'Stop Workout' },
    { label: '💧 Log Water', cmd: 'Log Water' },
    { label: '🥗 Log Meal', cmd: 'Log Meal' },
    { label: '📊 Analyze Food', cmd: 'Analyze Food' },
    { label: '🔋 Show Recovery', cmd: 'Show Recovery' },
    { label: '📅 Today\'s Plan', cmd: 'Today\'s Plan' },
    { label: '🏆 Workout Summary', cmd: 'Workout Summary' },
  ];

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row my-2">
      {chips.map((chip, idx) => (
        <TouchableOpacity
          key={idx}
          onPress={() => onSelectCommand(chip.cmd)}
          className="bg-slate-900 border border-slate-800 px-3 py-2 rounded-xl mr-2"
        >
          <Text className="text-xs font-bold text-sky-400">{chip.label}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};
