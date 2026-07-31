import React from 'react';
import { View, Text, Modal, TouchableOpacity, ScrollView } from 'react-native';
import { WidgetItem } from '../../domain/widgetTypes';
import { GlassCard } from '../../../../components/GlassCard';

interface WidgetLibraryModalProps {
  visible: boolean;
  hiddenWidgets: WidgetItem[];
  onRestore: (id: string) => void;
  onResetDefault: () => void;
  onClose: () => void;
  isDark?: boolean;
}

export const WidgetLibraryModal: React.FC<WidgetLibraryModalProps> = ({
  visible,
  hiddenWidgets,
  onRestore,
  onResetDefault,
  onClose,
  isDark = true,
}) => {
  if (!visible) return null;

  return (
    <Modal transparent animationType="fade" visible={visible} onRequestClose={onClose}>
      <View className="flex-1 items-center justify-center bg-slate-950/80 px-6">
        <GlassCard isDark={isDark} className="w-full p-5 border-sky-500/40" glowColor="rgba(14, 165, 233, 0.2)">
          <View className="flex-row items-center justify-between mb-4 border-b border-slate-800 pb-3">
            <View>
              <Text className="text-xs font-bold text-sky-400 uppercase tracking-widest">
                WIDGET LIBRARY & MANAGER
              </Text>
              <Text className={`text-lg font-black ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                Restore Hidden Widgets
              </Text>
            </View>
            <TouchableOpacity onPress={onClose} className="px-2.5 py-1 bg-slate-800 rounded-lg">
              <Text className="text-xs font-bold text-slate-300">✕ CLOSE</Text>
            </TouchableOpacity>
          </View>

          <ScrollView className="max-h-64 mb-4">
            {hiddenWidgets.length === 0 ? (
              <View className="py-6 items-center justify-center">
                <Text className="text-sm text-slate-400 font-medium">All 8 widgets are active on dashboard!</Text>
              </View>
            ) : (
              hiddenWidgets.map((w) => (
                <View
                  key={w.id}
                  className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 mb-2 flex-row items-center justify-between"
                >
                  <View className="flex-row items-center">
                    <Text className="text-xl mr-3">{w.icon}</Text>
                    <Text className={`text-sm font-extrabold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                      {w.title}
                    </Text>
                  </View>

                  <TouchableOpacity
                    onPress={() => onRestore(w.id)}
                    className="bg-emerald-500 px-3 py-1.5 rounded-xl border border-emerald-400"
                  >
                    <Text className="text-slate-950 font-black text-xs uppercase">+ RESTORE</Text>
                  </TouchableOpacity>
                </View>
              ))
            )}
          </ScrollView>

          <TouchableOpacity
            onPress={onResetDefault}
            className="w-full bg-slate-900 border border-slate-800 py-3 rounded-xl items-center"
          >
            <Text className="text-slate-300 font-bold text-xs uppercase">
              RESET DASHBOARD TO DEFAULT LAYOUT
            </Text>
          </TouchableOpacity>
        </GlassCard>
      </View>
    </Modal>
  );
};
