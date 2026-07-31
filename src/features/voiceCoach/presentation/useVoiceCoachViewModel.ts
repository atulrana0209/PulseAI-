import { useState, useEffect } from 'react';
import { voiceRepository } from '../data/voiceRepository';
import { VoiceMessage, VoiceCommandKey } from '../domain/voiceTypes';
import { triggerHaptic } from '../../../core/utils/haptics';

export const useVoiceCoachViewModel = () => {
  const [messages, setMessages] = useState<VoiceMessage[]>([]);
  const [inputText, setInputText] = useState<string>('');
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const loadMessages = async () => {
    setIsLoading(true);
    try {
      const state = await voiceRepository.getState();
      setMessages(state.messages);
    } finally {
      setIsLoading(false);
    }
  };

  const processInput = async (rawText: string) => {
    if (!rawText.trim()) return;

    triggerHaptic('medium');
    const userTimestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: VoiceMessage = {
      id: `user_${Date.now()}`,
      sender: 'user',
      text: rawText,
      timestamp: userTimestamp,
    };

    const updatedWithUser = [...messages, userMsg];
    setMessages(updatedWithUser);
    setInputText('');

    // Simulate AI voice processing delay
    setIsSpeaking(true);
    setTimeout(async () => {
      const commandKey = voiceRepository.parseCommand(rawText);
      const { responseText, actionTaken } = voiceRepository.generateAiResponse(commandKey, rawText);

      triggerHaptic('success');
      const aiTimestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const aiMsg: VoiceMessage = {
        id: `ai_${Date.now()}`,
        sender: 'ai',
        text: responseText,
        timestamp: aiTimestamp,
        actionTaken,
      };

      const finalMessages = [...updatedWithUser, aiMsg];
      setMessages(finalMessages);
      setIsSpeaking(false);

      await voiceRepository.saveState({
        messages: finalMessages,
        isListening: false,
        lastUpdated: new Date().toISOString(),
      });
    }, 1200);
  };

  const toggleMicListening = () => {
    triggerHaptic('heavy');
    if (isListening) {
      setIsListening(false);
    } else {
      setIsListening(true);
      // Simulate 3.5 seconds of live mic listening before auto-submitting voice sample
      setTimeout(() => {
        setIsListening(false);
        processInput('Start Workout');
      }, 3500);
    }
  };

  const executeCommandChip = (cmdText: string) => {
    processInput(cmdText);
  };

  useEffect(() => {
    loadMessages();
  }, []);

  return {
    messages,
    inputText,
    setInputText,
    isListening,
    isSpeaking,
    isLoading,
    processInput,
    toggleMicListening,
    executeCommandChip,
  };
};
