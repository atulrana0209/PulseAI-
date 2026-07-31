import { calculateRecoveryIntelligence } from '../../src/features/recoveryEngine/domain/recoveryMath';

describe('Recovery Intelligence Calculation Engine', () => {
  it('calculates optimal recovery and heavy strength training recommendation when bio-metrics are prime', () => {
    const result = calculateRecoveryIntelligence({
      heartRateVariabilityMs: 72,
      baselineHrvMs: 65,
      restingHeartRateBpm: 54,
      baselineRhrBpm: 58,
      sleepHours: 8.2,
      targetSleepHours: 8.0,
      workoutVolumeLoad: 5000,
      consecutiveHeavyDays: 1,
      muscleSorenessScale: 2,
    });

    expect(result.recoveryScore).toBeGreaterThanOrEqual(85);
    expect(result.overallTier).toBe('green');
    expect(result.recommendation.category).toBe('Heavy Strength');
    expect(result.sleepDebtHours).toBe(0);
  });

  it('calculates elevated CNS fatigue and red tier full rest recommendation when metrics drop', () => {
    const result = calculateRecoveryIntelligence({
      heartRateVariabilityMs: 40,
      baselineHrvMs: 65,
      restingHeartRateBpm: 68,
      baselineRhrBpm: 58,
      sleepHours: 4.5,
      targetSleepHours: 8.0,
      workoutVolumeLoad: 12000,
      consecutiveHeavyDays: 5,
      muscleSorenessScale: 9,
    });

    expect(result.cnsFatiguePercent).toBeGreaterThan(60);
    expect(result.overallTier).toBe('red');
    expect(result.recommendation.category).toBe('Full Rest');
    expect(result.sleepDebtHours).toBe(3.5);
  });
});
