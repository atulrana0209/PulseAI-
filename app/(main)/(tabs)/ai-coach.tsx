import React, { useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useThemeStore } from '../../../src/core/theme/useThemeStore';
import { useMotionLabViewModel } from '../../../src/features/motionLab/presentation/useMotionLabViewModel';
import { useMealAnalyzerViewModel } from '../../../src/features/mealAnalyzer/presentation/useMealAnalyzerViewModel';

import { SkeletonOverlay } from '../../../src/features/motionLab/presentation/components/SkeletonOverlay';
import { JointAngleBadge } from '../../../src/features/motionLab/presentation/components/JointAngleBadge';
import { MotionReplayPlayer } from '../../../src/features/motionLab/presentation/components/MotionReplayPlayer';
import { QualityScoreCard } from '../../../src/features/motionLab/presentation/components/QualityScoreCard';

import { NutrientRadarChart } from '../../../src/features/mealAnalyzer/presentation/components/NutrientRadarChart';
import { MacroMicroGauge } from '../../../src/features/mealAnalyzer/presentation/components/MacroMicroGauge';
import { VitaminsMineralsGrid } from '../../../src/features/mealAnalyzer/presentation/components/VitaminsMineralsGrid';

import { GlassCard } from '../../../src/components/GlassCard';
import { Button } from '../../../src/components/Button';
import { Badge } from '../../../src/components/Badge';
import { triggerHaptic } from '../../../src/core/utils/haptics';

export default function AiCoachScreen() {
  const { isDark } = useThemeStore();
  const [labMode, setLabMode] = useState<'motion' | 'meal'>('meal');

  const motionVm = useMotionLabViewModel();
  const mealVm = useMealAnalyzerViewModel();

  const handleTabSwitch = (mode: 'motion' | 'meal') => {
    triggerHaptic('light');
    setLabMode(mode);
  };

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
            PULSE AI INTELLIGENCE
          </Text>
          <Text className={`text-2xl font-black ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            {labMode === 'motion' ? 'Motion Lab' : 'AI Meal Analyzer'}
          </Text>
        </View>

        {labMode === 'motion' ? (
          <TouchableOpacity onPress={motionVm.toggleSkeleton}>
            <Badge
              label={motionVm.showSkeleton ? 'SKELETON ON' : 'SKELETON OFF'}
              variant={motionVm.showSkeleton ? 'online' : 'offline'}
            />
          </TouchableOpacity>
        ) : (
          <Badge label="VISION RADAR" variant="online" />
        )}
      </View>

      {/* Segmented Controller Tab Bar: Motion Lab vs Meal Analyzer */}
      <View className="flex-row bg-slate-900/80 p-1.5 rounded-xl mb-5 border border-slate-800">
        <TouchableOpacity
          onPress={() => handleTabSwitch('meal')}
          className={`flex-1 py-2.5 rounded-lg items-center ${labMode === 'meal' ? 'bg-sky-500' : ''}`}
        >
          <Text className={`text-xs font-bold ${labMode === 'meal' ? 'text-white' : 'text-slate-400'}`}>
            🥗 Meal & Nutrient Vision
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => handleTabSwitch('motion')}
          className={`flex-1 py-2.5 rounded-lg items-center ${labMode === 'motion' ? 'bg-sky-500' : ''}`}
        >
          <Text className={`text-xs font-bold ${labMode === 'motion' ? 'text-white' : 'text-slate-400'}`}>
            🏋️ Motion Lab & Skeleton
          </Text>
        </TouchableOpacity>
      </View>

      {/* RENDER MEAL ANALYZER MODE */}
      {labMode === 'meal' ? (
        mealVm.isLoading || !mealVm.mealResult ? (
          <View className="py-12 items-center justify-center">
            <ActivityIndicator size="large" color="#0ea5e9" />
            <Text className="text-xs text-sky-400 font-semibold mt-3">Synthesizing Meal Macro Radar...</Text>
          </View>
        ) : (
          <>
            {/* Meal Photo Capture Card */}
            <GlassCard isDark={isDark} className="p-3 mb-5 border-sky-500/40" glowColor="rgba(14, 165, 233, 0.2)">
              <View className="relative w-full h-48 rounded-xl overflow-hidden bg-slate-950 items-center justify-center border border-slate-800 mb-3">
                {mealVm.selectedImage ? (
                  <Image
                    source={{ uri: mealVm.selectedImage }}
                    style={{ width: '100%', height: '100%' }}
                    resizeMode="cover"
                  />
                ) : (
                  <View className="items-center justify-center p-4">
                    <Text className="text-4xl mb-2">🥗</Text>
                    <Text className="text-xs text-slate-400 font-semibold text-center">
                      Snap or select meal photo for AI Macro, Micro, and Radar Chart analysis
                    </Text>
                  </View>
                )}
              </View>

              <View className="flex-row space-x-3">
                <View className="flex-1">
                  <Button
                    title="Camera"
                    onPress={mealVm.captureCamera}
                    isLoading={mealVm.isAnalyzing}
                    variant="primary"
                    isDark={isDark}
                    size="sm"
                  />
                </View>
                <View className="flex-1">
                  <Button
                    title="Gallery"
                    onPress={mealVm.pickImage}
                    isLoading={mealVm.isAnalyzing}
                    variant="secondary"
                    isDark={isDark}
                    size="sm"
                  />
                </View>
              </View>
            </GlassCard>

            {/* Macro & Micro Scores + Hydration Card */}
            <MacroMicroGauge meal={mealVm.mealResult} isDark={isDark} />

            {/* 6-Axis SVG Nutrient Radar Chart */}
            <GlassCard isDark={isDark} className="p-4 border-sky-500/30 mb-5" glowColor="rgba(14, 165, 233, 0.15)">
              <Text className="text-xs font-bold text-sky-400 uppercase tracking-wider mb-2">
                🕸️ 6-Axis Nutrient Polygon Radar Chart
              </Text>
              <NutrientRadarChart data={mealVm.mealResult.radarDistribution} isDark={isDark} />
            </GlassCard>

            {/* Vitamins & Minerals RDI Breakdown */}
            <VitaminsMineralsGrid
              vitamins={mealVm.mealResult.vitaminsEstimate}
              minerals={mealVm.mealResult.mineralsEstimate}
              isDark={isDark}
            />
          </>
        )
      ) : null}

      {/* RENDER MOTION LAB MODE */}
      {labMode === 'motion' ? (
        motionVm.isLoading || !motionVm.session ? (
          <View className="py-12 items-center justify-center">
            <ActivityIndicator size="large" color="#0ea5e9" />
            <Text className="text-xs text-sky-400 font-semibold mt-3">Initializing Motion Lab AI Engine...</Text>
          </View>
        ) : (
          <>
            {/* Frame / Camera Scanner Card with Skeleton Overlay */}
            <GlassCard isDark={isDark} className="p-3 mb-5 border-sky-500/40" glowColor="rgba(14, 165, 233, 0.2)">
              <View className="relative w-full h-64 rounded-xl overflow-hidden bg-slate-950 items-center justify-center border border-slate-800">
                {motionVm.selectedImage ? (
                  <Image
                    source={{ uri: motionVm.selectedImage }}
                    style={{ width: '100%', height: '100%' }}
                    resizeMode="cover"
                  />
                ) : (
                  <View className="items-center justify-center p-4">
                    <Text className="text-4xl mb-2">🏋️‍♂️</Text>
                    <Text className="text-xs text-slate-400 font-semibold text-center">
                      Capture exercise video or photo for live skeleton overlay & rep counting
                    </Text>
                  </View>
                )}

                {/* SVG Skeleton Overlay Layer */}
                {motionVm.showSkeleton ? (
                  <SkeletonOverlay
                    points={motionVm.session.skeletonPoints}
                    lines={motionVm.session.boneLines}
                    width={340}
                    height={256}
                  />
                ) : null}

                {/* Real-time Motion Overlay Badge */}
                <View className="absolute top-3 left-3 bg-slate-950/80 px-2.5 py-1 rounded-full border border-cyan-500/40 flex-row items-center">
                  <View className="w-2 h-2 rounded-full bg-cyan-400 mr-1.5" />
                  <Text className="text-[10px] font-black text-cyan-300">
                    {motionVm.session.exerciseName.toUpperCase()} • {motionVm.session.qualityScore}% FORM
                  </Text>
                </View>
              </View>

              {/* Camera & Gallery Buttons */}
              <View className="flex-row space-x-3 mt-3">
                <View className="flex-1">
                  <Button
                    title="Record Motion"
                    onPress={motionVm.captureCamera}
                    isLoading={motionVm.isAnalyzing}
                    variant="primary"
                    isDark={isDark}
                    size="sm"
                  />
                </View>
                <View className="flex-1">
                  <Button
                    title="Upload Video"
                    onPress={motionVm.pickImage}
                    isLoading={motionVm.isAnalyzing}
                    variant="secondary"
                    isDark={isDark}
                    size="sm"
                  />
                </View>
              </View>
            </GlassCard>

            {/* Exercise Quality & Rep Counter Breakdown */}
            <QualityScoreCard session={motionVm.session} isDark={isDark} />

            {/* Movement Replay Player */}
            <MotionReplayPlayer
              frames={motionVm.session.replayFrames}
              activeFrameIndex={motionVm.activeFrameIndex}
              onSelectFrame={motionVm.selectFrame}
              isDark={isDark}
            />

            {/* Real-time Joint Angle Detections */}
            <Text className={`text-base font-bold mb-3 ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
              Joint Angle Detections & Biomechanics
            </Text>

            {motionVm.session.jointAngles.map((joint, idx) => (
              <JointAngleBadge key={idx} joint={joint} isDark={isDark} />
            ))}
          </>
        )
      ) : null}
    </ScrollView>
  );
}
