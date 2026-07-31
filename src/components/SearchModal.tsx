import React, { useState } from 'react';
import { View, Text, Modal, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { triggerHaptic } from '../core/utils/haptics';

interface SearchModalProps {
  visible: boolean;
  onClose: () => void;
  onSelectAction: (actionText: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  visible,
  onClose,
  onSelectAction,
}) => {
  const [query, setQuery] = useState('');

  if (!visible) return null;

  const recentSearches = ['Squat Form Analysis', 'Protein Macro Target', 'HRV Recovery Trend', 'Sleep Debt'];

  const suggestedActions = [
    { icon: '🥗', title: 'Scan Meal & Macros', category: 'Nutrition' },
    { icon: '🏋️‍♂️', title: 'Record Motion Scan', category: 'Biomechanics' },
    { icon: '🔋', title: 'Check Recovery Capacity', category: 'Recovery' },
    { icon: '📄', title: 'Export PDF Health Report', category: 'Utilities' },
  ];

  const handleAction = (text: string) => {
    triggerHaptic('light');
    onSelectAction(text);
    onClose();
  };

  return (
    <Modal transparent animationType="fade" visible={visible} onRequestClose={onClose}>
      <View className="flex-1 bg-[#0B0B0D] px-5 pt-14 pb-6">
        {/* Search Header Bar */}
        <View className="flex-row items-center space-x-3 mb-6">
          <TouchableOpacity
            onPress={() => {
              triggerHaptic('light');
              onClose();
            }}
            className="w-10 h-10 rounded-full bg-[#16181F] border border-white/5 items-center justify-center"
          >
            <Text className="text-slate-300 font-bold text-base">✕</Text>
          </TouchableOpacity>

          <View className="flex-1 flex-row items-center bg-[#16181F] border border-white/10 px-4 py-2.5 rounded-full">
            <Text className="text-slate-400 mr-2 text-base">🔍</Text>
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search bio-metrics, workouts, meals..."
              placeholderTextColor="#64748B"
              autoFocus
              className="flex-1 text-slate-100 text-sm font-semibold"
            />
            {query.length > 0 ? (
              <TouchableOpacity onPress={() => setQuery('')}>
                <Text className="text-slate-400 font-bold text-xs">Clear</Text>
              </TouchableOpacity>
            ) : null}
          </View>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Recent Searches */}
          <Text className="text-[11px] font-bold text-emerald-400 uppercase tracking-[1.5px] mb-3">
            Recent Searches
          </Text>
          <View className="flex-row flex-wrap space-x-2 mb-6">
            {recentSearches.map((item, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => handleAction(item)}
                className="bg-[#16181F] px-3.5 py-2 rounded-full border border-white/5 mb-2"
              >
                <Text className="text-xs text-slate-300 font-medium">⏱️ {item}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Suggested Actions */}
          <Text className="text-[11px] font-bold text-purple-400 uppercase tracking-[1.5px] mb-3">
            Suggested Actions
          </Text>
          <View className="space-y-2 mb-6">
            {suggestedActions.map((action, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => handleAction(action.title)}
                className="bg-[#16181F] p-4 rounded-2xl border border-white/5 flex-row items-center justify-between"
              >
                <View className="flex-row items-center">
                  <Text className="text-2xl mr-3">{action.icon}</Text>
                  <View>
                    <Text className="text-sm font-bold text-slate-100">{action.title}</Text>
                    <Text className="text-[10px] text-slate-400">{action.category}</Text>
                  </View>
                </View>
                <Text className="text-slate-500 font-bold text-lg">›</Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
};
