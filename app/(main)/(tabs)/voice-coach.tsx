import React from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useThemeStore } from '../../../src/core/theme/useThemeStore';
import { useVoiceCoachViewModel } from '../../../src/features/voiceCoach/presentation/useVoiceCoachViewModel';
import { VoiceVisualizer } from '../../../src/features/voiceCoach/presentation/components/VoiceVisualizer';
import { CommandQuickChips } from '../../../src/features/voiceCoach/presentation/components/CommandQuickChips';
import { VoiceChatList } from '../../../src/features/voiceCoach/presentation/components/VoiceChatList';
import { Badge } from '../../../src/components/Badge';

export default function VoiceCoachScreen() {
  const { isDark } = useThemeStore();
  const {
    messages,
    inputText,
    setInputText,
    isListening,
    isSpeaking,
    isLoading,
    processInput,
    toggleMicListening,
    executeCommandChip,
  } = useVoiceCoachViewModel();

  if (isLoading) {
    return (
      <View className={`flex-1 items-center justify-center ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}>
        <ActivityIndicator size="large" color="#0ea5e9" />
        <Text className="text-xs text-sky-400 font-semibold mt-3">Connecting to Voice AI Engine...</Text>
      </View>
    );
  }

  return (
    <View className={`flex-1 px-5 pt-14 ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}>
      {/* Top Header */}
      <View className="flex-row items-center justify-between mb-2">
        <View>
          <Text className={`text-[11px] font-bold uppercase tracking-widest ${isDark ? 'text-sky-400' : 'text-sky-600'}`}>
            PULSE VOICE INTELLIGENCE
          </Text>
          <Text className={`text-2xl font-black ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            Voice AI Coach
          </Text>
        </View>

        <Badge label="SPEECH ENGINE ACTIVE" variant="online" />
      </View>

      {/* Animated Microphone Waveform Visualizer */}
      <VoiceVisualizer
        isListening={isListening}
        isSpeaking={isSpeaking}
        onMicPress={toggleMicListening}
        isDark={isDark}
      />

      {/* Quick Command Chips */}
      <CommandQuickChips onSelectCommand={executeCommandChip} />

      {/* Voice & Text Chat Transcript */}
      <ScrollView
        className="flex-1 my-2"
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      >
        <VoiceChatList messages={messages} isDark={isDark} />
      </ScrollView>

      {/* Text Fallback Input Bar */}
      <View className="flex-row items-center bg-slate-900 border border-slate-800 p-2 rounded-2xl mb-6">
        <TextInput
          value={inputText}
          onChangeText={setInputText}
          placeholder='Type command (e.g. "Start Workout", "Log Water")...'
          placeholderTextColor="#64748b"
          className={`flex-1 px-3 py-2 text-xs font-semibold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}
          onSubmitEditing={() => processInput(inputText)}
        />

        <TouchableOpacity
          onPress={() => processInput(inputText)}
          className="bg-sky-500 px-4 py-2.5 rounded-xl ml-2 shadow-lg shadow-sky-500/30"
        >
          <Text className="text-slate-950 font-black text-xs uppercase">SEND</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
