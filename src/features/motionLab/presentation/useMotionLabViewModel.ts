import { useState, useEffect } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { motionRepository } from '../data/motionRepository';
import { MotionAnalysisSession } from '../domain/motionTypes';
import { triggerHaptic } from '../../../core/utils/haptics';

export const useMotionLabViewModel = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [session, setSession] = useState<MotionAnalysisSession | null>(null);
  const [activeFrameIndex, setActiveFrameIndex] = useState<number>(3); // Default bottom parallel frame
  const [showSkeleton, setShowSkeleton] = useState<boolean>(true);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const data = await motionRepository.getLatestSession();
      setSession(data);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleSkeleton = () => {
    triggerHaptic('light');
    setShowSkeleton((prev) => !prev);
  };

  const selectFrame = (index: number) => {
    triggerHaptic('light');
    setActiveFrameIndex(index);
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
      analyzeMotion(result.assets[0].uri);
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
      analyzeMotion(result.assets[0].uri);
    }
  };

  const analyzeMotion = async (imageUri: string) => {
    triggerHaptic('heavy');
    setIsAnalyzing(true);
    setError(null);
    try {
      const res = await motionRepository.analyzeFrame(imageUri);
      triggerHaptic('success');
      setSession(res);
    } catch (e: any) {
      triggerHaptic('error');
      setError('Motion analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return {
    selectedImage,
    session,
    activeFrameIndex,
    showSkeleton,
    isAnalyzing,
    isLoading,
    error,
    toggleSkeleton,
    selectFrame,
    pickImage,
    captureCamera,
  };
};
