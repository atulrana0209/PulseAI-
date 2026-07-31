import React from 'react';
import { View, Text } from 'react-native';
import { VoiceMessage } from '../../domain/voiceTypes';
import { GlassCard } from '../../../../components/GlassCard';

interface VoiceChatListProps {
  messages: VoiceMessage[];
  isDark?: boolean;
}

export const VoiceChatList: React.FC<VoiceChatListProps> = ({ messages, isDark = true }) => {
  return (
    <View className="space-y-3">
      {messages.map((msg) => {
        const isUser = msg.sender === 'user';
        return (
          <View
            key={msg.id}
            className={`flex-row ${isUser ? 'justify-end' : 'justify-start'} mb-2`}
          >
            <View className={`max-w-[85%]`}>
              <GlassCard
                isDark={isDark}
                className={`p-3.5 ${
                  isUser
                    ? 'bg-sky-600/30 border-sky-400/40 rounded-tr-none'
                    : 'bg-slate-900/80 border-slate-800 rounded-tl-none'
                }`}
                glowColor={isUser ? 'rgba(14, 165, 233, 0.2)' : 'transparent'}
              >
                <View className="flex-row items-center justify-between mb-1">
                  <Text className="text-[10px] font-bold text-sky-400 uppercase">
                    {isUser ? '👤 ALEX VANCE' : '🤖 PULSE VOICE AI'}
                  </Text>
                  <Text className="text-[9px] text-slate-400">{msg.timestamp}</Text>
                </View>

                <Text className={`text-xs font-semibold leading-relaxed ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
                  {msg.text}
                </Text>

                {msg.actionTaken ? (
                  <View className="mt-2 pt-1.5 border-t border-slate-800 flex-row items-center">
                    <View className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5" />
                    <Text className="text-[9px] font-black text-emerald-400 uppercase">
                      ACTION EXECUTED: {msg.actionTaken}
                    </Text>
                  </View>
                ) : null}
              </GlassCard>
            </View>
          </View>
        );
      })}
    </View>
  );
};
