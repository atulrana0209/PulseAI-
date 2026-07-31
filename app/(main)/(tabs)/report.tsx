import React from 'react';
import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { useThemeStore } from '../../../src/core/theme/useThemeStore';
import { useReportViewModel } from '../../../src/features/healthReport/presentation/useReportViewModel';
import { ReportPreviewCard } from '../../../src/features/healthReport/presentation/components/ReportPreviewCard';
import { Button } from '../../../src/components/Button';
import { Badge } from '../../../src/components/Badge';

export default function ReportScreen() {
  const { isDark } = useThemeStore();
  const { report, isExporting, isLoading, exportPdf } = useReportViewModel();

  if (isLoading || !report) {
    return (
      <View className={`flex-1 items-center justify-center ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}>
        <ActivityIndicator size="large" color="#0ea5e9" />
        <Text className="text-xs text-sky-400 font-semibold mt-3">Compiling Executive Health Report...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      className={`flex-1 px-5 pt-14 ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}
      contentContainerStyle={{ paddingBottom: 50 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Top Header */}
      <View className="flex-row items-center justify-between mb-4">
        <View>
          <Text className={`text-[11px] font-bold uppercase tracking-widest ${isDark ? 'text-sky-400' : 'text-sky-600'}`}>
            PULSE OS • EXECUTIVE REPORT
          </Text>
          <Text className={`text-2xl font-black ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            Health Report & PDF
          </Text>
        </View>

        <Badge label="CERTIFIED REPORT" variant="online" />
      </View>

      {/* Export to PDF Primary Action Button */}
      <View className="mb-5">
        <Button
          title="Export Professional Health Report PDF"
          onPress={exportPdf}
          isLoading={isExporting}
          variant="primary"
          isDark={isDark}
          size="lg"
        />
      </View>

      {/* Executive Report Preview Card */}
      <ReportPreviewCard report={report} isDark={isDark} />
    </ScrollView>
  );
}
