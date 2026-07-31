export interface WeeklySummary {
  totalWorkouts: number;
  totalVolumeKg: number;
  avgSleepHours: number;
  avgRecoveryPercent: number;
}

export interface MonthlySummary {
  totalCaloriesBurned: number;
  totalHydrationLiters: number;
  activeDays: number;
  totalDays: number;
}

export interface RecoveryMetrics {
  score: number;
  hrvMs: number;
  cnsFatiguePercent: number;
  sleepDebtHours: number;
}

export interface NutritionMetrics {
  qualityScore: number;
  proteinGrams: number;
  carbsGrams: number;
  fatGrams: number;
  fiberGrams: number;
}

export interface WorkoutMetrics {
  formQualityScore: number;
  topExercise: string;
  totalStrainMins: number;
}

export interface HeartMetrics {
  restingBpm: number;
  peakBpm: number;
  cardioZoneMins: number;
}

export interface AchievementMetrics {
  currentLevel: number;
  rankTitle: string;
  totalXp: number;
  badgesUnlocked: number;
}

export interface HealthReportData {
  reportId: string;
  userName: string;
  generatedAt: string;
  overallHealthScore: number;
  weeklySummary: WeeklySummary;
  monthlySummary: MonthlySummary;
  recoveryMetrics: RecoveryMetrics;
  nutritionMetrics: NutritionMetrics;
  workoutMetrics: WorkoutMetrics;
  heartMetrics: HeartMetrics;
  achievementMetrics: AchievementMetrics;
  aiDirectives: string[];
}
