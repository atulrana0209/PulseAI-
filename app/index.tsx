import React from 'react';
import { Redirect } from 'expo-router';
import { useAuthStore } from '../src/features/auth/presentation/useAuthStore';

export default function Index() {
  const { isAuthenticated } = useAuthStore();

  if (isAuthenticated) {
    return <Redirect href="/(main)/(tabs)" />;
  }

  return <Redirect href="/(auth)/login" />;
}
