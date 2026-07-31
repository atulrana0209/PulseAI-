import React from 'react';
import { ScrollView, TouchableOpacity, Text } from 'react-native';
import { CorrelationAnalysis, CorrelationPairKey } from '../../domain/analyticsTypes';

interface CorrelationSelectorProps {
  correlations: CorrelationAnalysis[];
  activeKey: CorrelationPairKey;
  onSelect: (key: CorrelationPairKey) => void;
}

export const CorrelationSelector: React.FC<CorrelationSelectorProps> = ({
  correlations,
  activeKey,
  onSelect,
}) => {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row mb-4">
      {correlations.map((item) => {
        const isActive = item.key === activeKey;
        return (
          <TouchableOpacity
            key={item.id}
            onPress={() => onSelect(item.key)}
            className={`px-4 py-2.5 rounded-xl border mr-2 ${
              isActive ? 'bg-sky-500 border-sky-400' : 'bg-slate-900 border-slate-800'
            }`}
          >
            <Text className={`text-xs font-bold ${isActive ? 'text-white' : 'text-slate-400'}`}>
              {item.icon} {item.title}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};
