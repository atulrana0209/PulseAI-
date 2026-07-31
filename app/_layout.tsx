import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '../src/core/api/queryClient';
import { ErrorBoundary } from '../src/core/errors/ErrorBoundary';
import { useAuthStore } from '../src/features/auth/presentation/useAuthStore';
import { useThemeStore } from '../src/core/theme/useThemeStore';
import { sqliteSyncQueue } from '../src/core/database/sqliteSyncQueue';
import { View, ActivityIndicator } from 'react-native';

export default function RootLayout() {
  const { loadSession, isLoadingSession } = useAuthStore();
  const { initTheme, isDark } = useThemeStore();

  useEffect(() => {
    initTheme();
    loadSession();
    sqliteSyncQueue.initQueueTable().catch(() => {});
  }, []);

  if (isLoadingSession) {
    return (
      <View className="flex-1 items-center justify-center bg-slate-950">
        <ActivityIndicator size="large" color="#0ea5e9" />
      </View>
    );
  }

  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <StatusBar style={isDark ? 'light' : 'dark'} />
        <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(auth)" />
          <Stack.Screen name="(main)" />
        </Stack>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
