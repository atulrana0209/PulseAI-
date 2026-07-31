import { useState, useMemo } from 'react';
import { RawBioInputs, RecoveryAnalysisResult } from '../domain/recoveryTypes';
import { calculateRecoveryIntelligence } from '../domain/recoveryMath';
import { triggerHaptic } from '../../../core/utils/haptics';

const defaultInputs: RawBioInputs = {
  heartRateVariabilityMs: 68,
  baselineHrvMs: 65,
  restingHeartRateBpm: 56,
  baselineRhrBpm: 58,
  sleepHours: 7.8,
  targetSleepHours: 8.0,
  workoutVolumeLoad: 8500,
  consecutiveHeavyDays: 2,
  muscleSorenessScale: 3,
};

export const useRecoveryEngine = (initialInputs?: Partial<RawBioInputs>) => {
  const [bioInputs, setBioInputs] = useState<RawBioInputs>({
    ...defaultInputs,
    ...initialInputs,
  });

  const analysis: RecoveryAnalysisResult = useMemo(() => {
    return calculateRecoveryIntelligence(bioInputs);
  }, [bioInputs]);

  const updateInput = <K extends keyof RawBioInputs>(field: K, value: RawBioInputs[K]) => {
    triggerHaptic('light');
    setBioInputs((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetInputs = () => {
    triggerHaptic('medium');
    setBioInputs(defaultInputs);
  };

  return {
    bioInputs,
    analysis,
    updateInput,
    resetInputs,
  };
};
