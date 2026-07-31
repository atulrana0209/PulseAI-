import React, { useEffect } from 'react';
import { Tabs, useRouter } from 'expo-router';
import { useAuthStore } from '../../src/features/auth/presentation/useAuthStore';
import { useThemeStore } from '../../src/core/theme/useThemeStore';

export default function MainLayout() {
  const router = useRouter();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isDark = useThemeStore((s) => s.isDark);

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace('/(auth)/login');
    }
  }, [isAuthenticated]);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: isDark ? '#0B0B0D' : '#ffffff',
          borderTopColor: isDark ? '#16181F' : '#e2e8f0',
          height: 64,
          paddingBottom: 10,
          paddingTop: 10,
        },
        tabBarActiveTintColor: '#10B981', // Luxury Emerald Accent
        tabBarInactiveTintColor: isDark ? '#64748B' : '#94A3B8',
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '700',
        },
      }}
    >
      {/* 4 SIMPLIFIED CORE TABS */}
      <Tabs.Screen
        name="(tabs)/index"
        options={{ title: 'Today' }}
      />
      <Tabs.Screen
        name="(tabs)/ai-coach"
        options={{ title: 'AI Studio' }}
      />
      <Tabs.Screen
        name="(tabs)/analytics-lab"
        options={{ title: 'Analytics' }}
      />
      <Tabs.Screen
        name="(tabs)/settings"
        options={{ title: 'Settings' }}
      />

      {/* Hidden Secondary Routes */}
      <Tabs.Screen name="(tabs)/copilot" options={{ href: null }} />
      <Tabs.Screen name="(tabs)/digital-twin" options={{ href: null }} />
      <Tabs.Screen name="(tabs)/insights" options={{ href: null }} />
      <Tabs.Screen name="(tabs)/quests" options={{ href: null }} />
      <Tabs.Screen name="(tabs)/timeline" options={{ href: null }} />
      <Tabs.Screen name="(tabs)/telemetry" options={{ href: null }} />
      <Tabs.Screen name="(tabs)/voice-coach" options={{ href: null }} />
      <Tabs.Screen name="(tabs)/report" options={{ href: null }} />
    </Tabs>
  );
}
