import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, TouchableOpacity } from 'react-native';

interface VoiceVisualizerProps {
  isListening: boolean;
  isSpeaking: boolean;
  onMicPress: () => void;
  isDark?: boolean;
}

export const VoiceVisualizer: React.FC<VoiceVisualizerProps> = ({
  isListening,
  isSpeaking,
  onMicPress,
  isDark = true,
}) => {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isListening || isSpeaking) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.25,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      pulseAnim.setValue(1);
    }
  }, [isListening, isSpeaking]);

  return (
    <View className="items-center justify-center my-4">
      {/* Outer Glowing Audio Pulse Circle */}
      <Animated.View
        style={{
          transform: [{ scale: pulseAnim }],
        }}
        className={`w-28 h-28 rounded-full items-center justify-center border ${
          isListening
            ? 'bg-rose-500/20 border-rose-500/50'
            : isSpeaking
            ? 'bg-sky-500/20 border-sky-500/50'
            : 'bg-slate-900 border-slate-800'
        }`}
      >
        <TouchableOpacity
          onPress={onMicPress}
          className={`w-20 h-20 rounded-full items-center justify-center shadow-2xl ${
            isListening ? 'bg-rose-500 shadow-rose-500/50' : 'bg-sky-500 shadow-sky-500/50'
          }`}
        >
          <Text className="text-3xl">{isListening ? '🎙️' : '🎤'}</Text>
        </TouchableOpacity>
      </Animated.View>

      <Text className="text-xs font-bold text-sky-400 mt-3 uppercase tracking-wider">
        {isListening ? '🔴 LISTENING FOR COMMAND...' : isSpeaking ? '🔊 AI VOICE SPEAKING...' : 'TAP MIC OR TYPE VOICE COMMAND'}
      </Text>
    </View>
  );
};
