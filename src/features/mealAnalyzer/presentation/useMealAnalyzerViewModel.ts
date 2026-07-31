import { useState, useEffect } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { mealRepository } from '../data/mealRepository';
import { MealAnalysisResult } from '../domain/mealTypes';
import { triggerHaptic } from '../../../core/utils/haptics';

export const useMealAnalyzerViewModel = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [mealResult, setMealResult] = useState<MealAnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadMealData = async () => {
    setIsLoading(true);
    try {
      const data = await mealRepository.getLatestMeal();
      setMealResult(data);
    } finally {
      setIsLoading(false);
    }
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
      analyzeImage(result.assets[0].uri);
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
      analyzeImage(result.assets[0].uri);
    }
  };

  const analyzeImage = async (uri: string) => {
    triggerHaptic('heavy');
    setIsAnalyzing(true);
    setError(null);
    try {
      const res = await mealRepository.analyzeMealImage(uri);
      triggerHaptic('success');
      setMealResult(res);
    } catch (e: any) {
      triggerHaptic('error');
      setError('Meal analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  useEffect(() => {
    loadMealData();
  }, []);

  return {
    selectedImage,
    mealResult,
    isAnalyzing,
    isLoading,
    error,
    pickImage,
    captureCamera,
  };
};
