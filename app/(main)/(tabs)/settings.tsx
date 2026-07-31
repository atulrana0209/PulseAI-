import React, { useState } from 'react';
import { View, Text, ScrollView, Switch, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../../src/features/auth/presentation/useAuthStore';
import { useThemeStore } from '../../../src/core/theme/useThemeStore';
import { offlineSyncEngine } from '../../../src/sync/offlineSyncEngine';
import { sqliteSyncQueue } from '../../../src/core/database/sqliteSyncQueue';
import { Card } from '../../../src/components/Card';
import { GlassCard } from '../../../src/components/GlassCard';
import { Button } from '../../../src/components/Button';
import { Badge } from '../../../src/components/Badge';
import { triggerHaptic } from '../../../src/core/utils/haptics';

export default function SettingsScreen() {
  const router = useRouter();
  const { user, clearSession } = useAuthStore();
  const { isDark, setTheme } = useThemeStore();
  const [hapticsEnabled, setHapticsEnabled] = useState(true);
  const [syncStatus, setSyncStatus] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);

  const toggleTheme = () => {
    triggerHaptic('medium');
    setTheme(isDark ? 'light' : 'dark');
  };

  const toggleHaptics = (val: boolean) => {
    if (val) triggerHaptic('medium');
    setHapticsEnabled(val);
  };

  const handleManualSync = async () => {
    triggerHaptic('heavy');
    setIsSyncing(true);
    setSyncStatus(null);
    try {
      const res = await offlineSyncEngine.triggerSync();
      triggerHaptic('success');
      setSyncStatus(`Sync Finished: ${res.syncedCount} items uploaded, ${res.failedCount} failed.`);
    } catch (e: any) {
      triggerHaptic('error');
      setSyncStatus('Sync error occurred.');
    } finally {
      setIsSyncing(false);
    }
  };

  const handleClearQueue = async () => {
    triggerHaptic('warning');
    await sqliteSyncQueue.clearQueue();
    setSyncStatus('SQLite offline queue cleared.');
  };

  return (
    <ScrollView
      className={`flex-1 px-5 pt-14 ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}
      contentContainerStyle={{ paddingBottom: 50 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View className="mb-5">
        <Text className={`text-[11px] font-bold uppercase tracking-widest ${isDark ? 'text-sky-400' : 'text-sky-600'}`}>
          PULSE OS • ACCOUNT & UTILITIES
        </Text>
        <Text className={`text-2xl font-black ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
          Settings & Profile
        </Text>
      </View>

      {/* User Profile Summary */}
      <GlassCard isDark={isDark} className="p-4 mb-4 border-sky-500/40" glowColor="rgba(14, 165, 233, 0.2)">
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-[10px] font-bold text-sky-400 uppercase tracking-widest">
              ACTIVE BIO-SESSION
            </Text>
            <Text className={`text-xl font-black ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
              {user?.fullName || 'Alex Vance'}
            </Text>
            <Text className="text-xs text-slate-400">
              {user?.email || 'alex@example.com'}
            </Text>
          </View>

          <View className="bg-amber-500/20 px-3 py-1.5 rounded-xl border border-amber-500/40 items-center">
            <Text className="text-xs font-black text-amber-300">LVL 14</Text>
            <Text className="text-[8px] font-black text-amber-400">APEX RANK</Text>
          </View>
        </View>
      </GlassCard>

      {/* Quick Access Utility Hub: Quests, PDF Health Report */}
      <Text className={`text-xs font-bold uppercase tracking-wider mb-2 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
        Executive Utilities
      </Text>

      <View className="flex-row space-x-2 mb-5">
        <TouchableOpacity
          onPress={() => {
            triggerHaptic('light');
            router.push('/(main)/(tabs)/report');
          }}
          className="flex-1 bg-slate-900 p-3.5 rounded-xl border border-slate-800"
        >
          <Text className="text-xl mb-1">📄</Text>
          <Text className={`text-xs font-black ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            PDF Health Report
          </Text>
          <Text className="text-[10px] text-slate-400">Export PDF summary</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            triggerHaptic('light');
            router.push('/(main)/(tabs)/quests');
          }}
          className="flex-1 bg-slate-900 p-3.5 rounded-xl border border-slate-800"
        >
          <Text className="text-xl mb-1">🎮</Text>
          <Text className={`text-xs font-black ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            Quests & Badges
          </Text>
          <Text className="text-[10px] text-slate-400">View rank & missions</Text>
        </TouchableOpacity>
      </View>

      {/* Theme & Haptics Settings */}
      <Card isDark={isDark} className="p-4 mb-5 space-y-3">
        <View className="flex-row items-center justify-between pb-3 border-b border-slate-800">
          <View>
            <Text className={`text-sm font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
              Dark Mode Palette
            </Text>
            <Text className="text-[10px] text-slate-400">
              OLED high-contrast dark theme
            </Text>
          </View>
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: '#cbd5e1', true: '#0ea5e9' }}
            thumbColor={isDark ? '#f8fafc' : '#ffffff'}
          />
        </View>

        <View className="flex-row items-center justify-between pt-1">
          <View>
            <Text className={`text-sm font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
              Haptic Physical Feedback
            </Text>
            <Text className="text-[10px] text-slate-400">
              Tactile vibration response on press
            </Text>
          </View>
          <Switch
            value={hapticsEnabled}
            onValueChange={toggleHaptics}
            trackColor={{ false: '#cbd5e1', true: '#0ea5e9' }}
            thumbColor={hapticsEnabled ? '#f8fafc' : '#ffffff'}
          />
        </View>
      </Card>

      {/* Offline Sync Engine Manager */}
      <Card isDark={isDark} className="p-4 mb-6">
        <View className="flex-row items-center justify-between mb-2">
          <Text className={`text-sm font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            SQLite Sync Engine
          </Text>
          <Badge label="Engine Active" variant="syncing" />
        </View>
        <Text className="text-[10px] text-slate-400 mb-3">
          Manage pending offline telemetry queue & manual sync.
        </Text>

        {syncStatus ? (
          <View className="mb-3 p-2.5 rounded-lg bg-sky-500/10 border border-sky-500/30">
            <Text className="text-xs text-sky-400 font-medium">{syncStatus}</Text>
          </View>
        ) : null}

        <View className="space-y-2">
          <Button
            title="Force Replay Sync Queue"
            onPress={handleManualSync}
            isLoading={isSyncing}
            variant="secondary"
            isDark={isDark}
            size="sm"
          />
          <Button
            title="Clear Offline Queue"
            onPress={handleClearQueue}
            variant="danger"
            isDark={isDark}
            size="sm"
          />
        </View>
      </Card>

      {/* Sign Out Button */}
      <Button
        title="Sign Out Session"
        onPress={() => {
          triggerHaptic('heavy');
          clearSession();
        }}
        variant="danger"
        isDark={isDark}
      />
    </ScrollView>
  );
}
