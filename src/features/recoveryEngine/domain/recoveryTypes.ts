export interface RawBioInputs {
  heartRateVariabilityMs: number; // HRV in ms (e.g. 68ms)
  baselineHrvMs: number; // Baseline HRV (e.g. 65ms)
  restingHeartRateBpm: number; // RHR in bpm (e.g. 56bpm)
  baselineRhrBpm: number; // Baseline RHR (e.g. 58bpm)
  sleepHours: number; // Sleep duration (e.g. 7.8h)
  targetSleepHours: number; // Target sleep (e.g. 8.0h)
  workoutVolumeLoad: number; // Recent volume strain (e.g. 8500 kg)
  consecutiveHeavyDays: number; // Consecutive training days (e.g. 3)
  muscleSorenessScale: number; // 1 to 10 scale
}

export type StatusTier = 'green' | 'amber' | 'red';

export interface RecoveryAnalysisResult {
  recoveryScore: number; // 0 - 100
  muscleFatiguePercent: number; // 0 - 100%
  cnsFatiguePercent: number; // 0 - 100%
  sleepDebtHours: number; // Hours of sleep debt
  readinessScore: number; // 0 - 100%
  injuryRiskPercent: number; // 0 - 100%
  overtrainingRiskPercent: number; // 0 - 100%
  recommendation: {
    title: string;
    category: 'Heavy Strength' | 'Moderate Hypertrophy' | 'Active Recovery' | 'Full Rest';
    targetIntensityPercent: number;
    advice: string;
  };
  overallTier: StatusTier;
  calculatedAt: string;
}
