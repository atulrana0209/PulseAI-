import { RawBioInputs, RecoveryAnalysisResult, StatusTier } from './recoveryTypes';

/**
 * Pure Mathematical Calculation Engine for Recovery Intelligence.
 * Completely separated from React UI components for maximum testability and reuse.
 */
export const calculateRecoveryIntelligence = (inputs: RawBioInputs): RecoveryAnalysisResult => {
  // 1. Calculate Sleep Debt
  const sleepDebtHours = Math.max(0, Math.round((inputs.targetSleepHours - inputs.sleepHours) * 10) / 10);
  const sleepFactor = Math.min(inputs.sleepHours / inputs.targetSleepHours, 1.0);

  // 2. Calculate HRV & RHR Deviations
  const hrvRatio = inputs.baselineHrvMs > 0 ? inputs.heartRateVariabilityMs / inputs.baselineHrvMs : 1.0;
  const rhrDelta = inputs.restingHeartRateBpm - inputs.baselineRhrBpm; // Higher RHR indicates stress

  // 3. Calculate CNS Fatigue % (HRV suppression & RHR spike)
  let cnsFatigueVal = 0;
  if (hrvRatio < 0.85) cnsFatigueVal += 40;
  else if (hrvRatio < 0.95) cnsFatigueVal += 20;

  if (rhrDelta > 5) cnsFatigueVal += 35;
  else if (rhrDelta > 2) cnsFatigueVal += 15;

  cnsFatigueVal += Math.min(inputs.consecutiveHeavyDays * 8, 25);
  const cnsFatiguePercent = Math.min(Math.max(Math.round(cnsFatigueVal), 0), 100);

  // 4. Calculate Muscle Fatigue % (Volume load + Soreness scale)
  const sorenessFactor = (inputs.muscleSorenessScale / 10) * 50;
  const volumeFactor = Math.min((inputs.workoutVolumeLoad / 12000) * 50, 50);
  const muscleFatiguePercent = Math.min(Math.max(Math.round(sorenessFactor + volumeFactor), 0), 100);

  // 5. Calculate Injury Risk % (ACWR Acute-to-Chronic Workload Ratio proxy)
  let injuryRisk = (muscleFatiguePercent * 0.4) + (cnsFatiguePercent * 0.3) + (sleepDebtHours * 10);
  if (inputs.consecutiveHeavyDays >= 4) injuryRisk += 20;
  const injuryRiskPercent = Math.min(Math.max(Math.round(injuryRisk), 0), 100);

  // 6. Calculate Overtraining Risk %
  let overtrainingRisk = (cnsFatiguePercent * 0.5) + (muscleFatiguePercent * 0.3) + (inputs.consecutiveHeavyDays * 10);
  if (sleepDebtHours > 1.5) overtrainingRisk += 15;
  const overtrainingRiskPercent = Math.min(Math.max(Math.round(overtrainingRisk), 0), 100);

  // 7. Calculate Overall Recovery Score (0 - 100)
  let recoveryScore = 40 + (hrvRatio * 35) + (sleepFactor * 25) - (rhrDelta * 2) - (inputs.muscleSorenessScale * 2);
  recoveryScore = Math.min(Math.max(Math.round(recoveryScore), 0), 100);

  // 8. Calculate Readiness Score (0 - 100)
  let readinessScore = (recoveryScore * 0.6) + ((100 - cnsFatiguePercent) * 0.4);
  readinessScore = Math.min(Math.max(Math.round(readinessScore), 0), 100);

  // 9. Determine Status Tier
  let overallTier: StatusTier = 'green';
  if (recoveryScore < 60 || injuryRiskPercent > 65 || cnsFatiguePercent > 65) {
    overallTier = 'red';
  } else if (recoveryScore < 80 || injuryRiskPercent > 40 || cnsFatiguePercent > 40) {
    overallTier = 'amber';
  }

  // 10. Generate Dynamic Recommendation
  let recommendationTitle = 'Heavy Strength Training';
  let category: RecoveryAnalysisResult['recommendation']['category'] = 'Heavy Strength';
  let targetIntensityPercent = 85;
  let advice = 'CNS and muscular systems are fully restored. Excellent capacity for hypertrophy and heavy compound lifts.';

  if (overallTier === 'red') {
    recommendationTitle = 'Full Rest & Passive Recovery';
    category = 'Full Rest';
    targetIntensityPercent = 0;
    advice = 'Heavy CNS suppression and elevated injury risk detected. Prioritize sleep, hydration, and light mobility work.';
  } else if (overallTier === 'amber') {
    if (cnsFatiguePercent > 45) {
      recommendationTitle = 'Active Recovery & Mobility';
      category = 'Active Recovery';
      targetIntensityPercent = 50;
      advice = 'Central nervous system shows moderate fatigue. Recommend low-impact zone 2 cardio or technique work.';
    } else {
      recommendationTitle = 'Moderate Hypertrophy Training';
      category = 'Moderate Hypertrophy';
      targetIntensityPercent = 70;
      advice = 'Good muscle recovery but moderate fatigue. Stick to 70-75% 1RM working sets.';
    }
  }

  return {
    recoveryScore,
    muscleFatiguePercent,
    cnsFatiguePercent,
    sleepDebtHours,
    readinessScore,
    injuryRiskPercent,
    overtrainingRiskPercent,
    recommendation: {
      title: recommendationTitle,
      category,
      targetIntensityPercent,
      advice,
    },
    overallTier,
    calculatedAt: new Date().toISOString(),
  };
};
