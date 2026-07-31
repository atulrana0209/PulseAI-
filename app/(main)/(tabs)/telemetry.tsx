import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useThemeStore } from '../../../src/core/theme/useThemeStore';
import { useTelemetryViewModel } from '../../../src/features/telemetry/presentation/useTelemetryViewModel';
import { useRecoveryEngine } from '../../../src/features/recoveryEngine/presentation/useRecoveryEngine';
import { HealthMetric } from '../../../src/features/telemetry/domain/telemetryTypes';
import { LineChart } from '../../../src/components/LineChart';
import { Card } from '../../../src/components/Card';
import { Button } from '../../../src/components/Button';
import { Input } from '../../../src/components/Input';
import { Badge } from '../../../src/components/Badge';
import { GaugeCard } from '../../../src/features/recoveryEngine/presentation/components/GaugeCard';
import { RecommendationCard } from '../../../src/features/recoveryEngine/presentation/components/RecommendationCard';
import { triggerHaptic } from '../../../src/core/utils/haptics';

export default function TelemetryScreen() {
  const { isDark } = useThemeStore();
  const {
    metrics,
    chartData,
    isOnline,
    logMetric,
    isLogging,
    toggleNetworkStatus,
  } = useTelemetryViewModel();

  const { analysis } = useRecoveryEngine();

  const [inputHeartRate, setInputHeartRate] = useState('142');
  const [inputCalories, setInputCalories] = useState('450');
  const [inputDuration, setInputDuration] = useState('50');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleToggleNetwork = () => {
    triggerHaptic('medium');
    toggleNetworkStatus();
  };

  const handleManualLog = () => {
    triggerHaptic('heavy');
    const hr = parseInt(inputHeartRate) || 120;
    const cal = parseInt(inputCalories) || 300;
    const dur = parseInt(inputDuration) || 30;

    logMetric(
      { heartRate: hr, caloriesBurned: cal, activeMinutes: dur },
      {
        onSuccess: (res) => {
          triggerHaptic('success');
          if (res.queuedOffline) {
            setStatusMessage('Offline Mode: Event stored in SQLite queue. Auto-sync active.');
          } else {
            setStatusMessage('Telemetry logged successfully to server.');
          }
        },
      }
    );
  };

  return (
    <ScrollView
      className={`flex-1 px-5 pt-14 ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}
      contentContainerStyle={{ paddingBottom: 50 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View className="flex-row items-center justify-between mb-6">
        <View>
          <Text className={`text-2xl font-extrabold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            Recovery & Telemetry
          </Text>
          <Text className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Enterprise Recovery Intelligence Engine & Stream Analytics
          </Text>
        </View>
        <TouchableOpacity onPress={handleToggleNetwork}>
          <Badge
            label={isOnline ? 'Online' : 'Offline Queue'}
            variant={isOnline ? 'online' : 'offline'}
          />
        </TouchableOpacity>
      </View>

      {/* AI Recommendation Engine Card */}
      <View className="mb-5">
        <RecommendationCard
          recommendation={analysis.recommendation}
          recoveryScore={analysis.recoveryScore}
          isDark={isDark}
        />
      </View>

      {/* Recovery Intelligence Engine Gauges */}
      <Text className={`text-base font-bold mb-3 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
        Recovery Intelligence Metrics
      </Text>

      {/* Top 2 Primary Gauges: Recovery & Readiness */}
      <View className="flex-row space-x-3 mb-3">
        <View className="flex-1">
          <GaugeCard
            label="Recovery Score"
            value={analysis.recoveryScore}
            unit="pts"
            tier={analysis.overallTier}
            subText="Parasympathetic tone optimal"
            isDark={isDark}
          />
        </View>

        <View className="flex-1">
          <GaugeCard
            label="Readiness Score"
            value={analysis.readinessScore}
            unit="%"
            tier={analysis.readinessScore > 80 ? 'green' : 'amber'}
            subText="High workload capacity"
            isDark={isDark}
          />
        </View>
      </View>

      {/* Fatigue Grid: Muscle Fatigue & CNS Fatigue */}
      <View className="flex-row space-x-3 mb-3">
        <View className="flex-1">
          <GaugeCard
            label="Muscle Fatigue"
            value={analysis.muscleFatiguePercent}
            unit="%"
            tier={analysis.muscleFatiguePercent > 60 ? 'red' : analysis.muscleFatiguePercent > 35 ? 'amber' : 'green'}
            subText="Localized muscle strain"
            isDark={isDark}
            invertColors
          />
        </View>

        <View className="flex-1">
          <GaugeCard
            label="CNS Fatigue"
            value={analysis.cnsFatiguePercent}
            unit="%"
            tier={analysis.cnsFatiguePercent > 60 ? 'red' : analysis.cnsFatiguePercent > 35 ? 'amber' : 'green'}
            subText="Autonomic nervous system"
            isDark={isDark}
            invertColors
          />
        </View>
      </View>

      {/* Risk Grid: Injury Risk & Overtraining Risk */}
      <View className="flex-row space-x-3 mb-5">
        <View className="flex-1">
          <GaugeCard
            label="Injury Risk"
            value={analysis.injuryRiskPercent}
            unit="%"
            tier={analysis.injuryRiskPercent > 50 ? 'red' : analysis.injuryRiskPercent > 30 ? 'amber' : 'green'}
            subText="ACWR Workload ratio"
            isDark={isDark}
            invertColors
          />
        </View>

        <View className="flex-1">
          <GaugeCard
            label="Overtraining Risk"
            value={analysis.overtrainingRiskPercent}
            unit="%"
            tier={analysis.overtrainingRiskPercent > 50 ? 'red' : analysis.overtrainingRiskPercent > 30 ? 'amber' : 'green'}
            subText="Cumulative strain load"
            isDark={isDark}
            invertColors
          />
        </View>
      </View>

      {/* Live BPM Trend Curve */}
      <Card isDark={isDark} className="p-4 mb-6">
        <Text className={`text-sm font-bold mb-3 ${isDark ? 'text-slate-200' : 'text-slate-800'}`}>
          Live Heart Rate Stream Curve
        </Text>
        <LineChart data={chartData} height={180} isDark={isDark} strokeColor="#0ea5e9" />
      </Card>

      {/* Manual Telemetry Logger Form */}
      <Card isDark={isDark} className="p-5 mb-6">
        <Text className={`text-base font-bold mb-4 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
          Log Manual Telemetry Event
        </Text>

        {statusMessage ? (
          <View className="mb-4 p-3 rounded-lg bg-sky-500/10 border border-sky-500/30">
            <Text className="text-xs text-sky-400 font-medium">{statusMessage}</Text>
          </View>
        ) : null}

        <View className="flex-row space-x-3">
          <View className="flex-1">
            <Input
              label="Heart Rate"
              value={inputHeartRate}
              onChangeText={setInputHeartRate}
              keyboardType="numeric"
              isDark={isDark}
            />
          </View>
          <View className="flex-1">
            <Input
              label="Calories"
              value={inputCalories}
              onChangeText={setInputCalories}
              keyboardType="numeric"
              isDark={isDark}
            />
          </View>
        </View>

        <Input
          label="Active Duration (Minutes)"
          value={inputDuration}
          onChangeText={setInputDuration}
          keyboardType="numeric"
          isDark={isDark}
        />

        <Button
          title={isOnline ? 'Submit Telemetry' : 'Queue Telemetry (Offline)'}
          onPress={handleManualLog}
          isLoading={isLogging}
          variant={isOnline ? 'primary' : 'secondary'}
          isDark={isDark}
        />
      </Card>

      {/* Metric History Stream */}
      <Text className={`text-lg font-bold mb-3 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
        Logged Metric History
      </Text>

      {metrics.map((m: HealthMetric) => (
        <Card key={m.id} isDark={isDark} className="p-4 mb-3 flex-row items-center justify-between">
          <View>
            <Text className={`text-base font-bold ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
              {m.heartRate} BPM
            </Text>
            <Text className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {m.caloriesBurned} kcal • {m.activeMinutes} min
            </Text>
          </View>
          <Text className="text-xs text-sky-400 font-medium">{m.timestamp}</Text>
        </Card>
      ))}
    </ScrollView>
  );
}
