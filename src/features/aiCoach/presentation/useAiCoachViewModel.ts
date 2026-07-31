import { useState } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { aiRepository } from '../data/aiRepository';
import { AiAnalysisResult } from '../domain/aiTypes';
import { triggerHaptic } from '../../../core/utils/haptics';

export const useAiCoachViewModel = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [mode, setMode] = useState<'meal' | 'posture'>('meal');
  const [prompt, setPrompt] = useState('Analyze meal macro breakdown and nutritional balance.');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AiAnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const toggleMode = (newMode: 'meal' | 'posture') => {
    triggerHaptic('light');
    setMode(newMode);
    if (newMode === 'posture') {
      setPrompt('Analyze spine alignment, knee angle, and squat posture biomechanics.');
    } else {
      setPrompt('Analyze meal macro breakdown and nutritional balance.');
    }
    setAnalysisResult(null);
  };

  const pickImage = async () => {
    triggerHaptic('light');
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      alert('Permission to access camera roll is required!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]?.uri) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const captureCamera = async () => {
    triggerHaptic('light');
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissionResult.granted) {
      alert('Permission to access camera is required!');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]?.uri) {
      setSelectedImage(result.assets[0].uri);
    }
  };

  const handleAnalyze = async () => {
    triggerHaptic('heavy');
    if (!selectedImage) {
      setError('Please select or capture an image first.');
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    try {
      const result = await aiRepository.analyzeImage({
        imageUri: selectedImage,
        prompt,
        mode,
      });
      triggerHaptic('success');
      setAnalysisResult(result);
    } catch (err: any) {
      triggerHaptic('error');
      setError(err?.message || 'Failed to complete AI vision analysis.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return {
    selectedImage,
    mode,
    toggleMode,
    prompt,
    setPrompt,
    isAnalyzing,
    analysisResult,
    error,
    pickImage,
    captureCamera,
    handleAnalyze,
  };
};
