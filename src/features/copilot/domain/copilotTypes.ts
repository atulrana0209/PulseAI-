export interface MorningBrief {
  recoveryScore: number; // 0 - 100
  sleepSummary: {
    durationHours: number;
    deepSleepMinutes: number;
    remSleepMinutes: number;
    score: number;
  };
  readinessScore: number;
  aiWorkoutRecommendation: {
    type: string;
    intensity: 'Low' | 'Moderate' | 'High' | 'Peak';
    recommendedDurationMin: number;
    reasoning: string;
  };
  hydrationGoal: {
    targetLiters: number;
    currentLiters: number;
  };
}

export interface EveningSummary {
  caloriesBurned: number;
  caloriesGoal: number;
  activeMinutes: number;
  activeGoalMinutes: number;
  recoveryScore: number;
  goalCompletionPercent: number;
  suggestions: string[];
}

export interface WeeklyReport {
  improvements: string[];
  declines: string[];
  trends: {
    metric: string;
    changePercent: number;
    status: 'up' | 'down' | 'stable';
  }[];
  aiCoachingAdvice: string;
}

export interface CopilotData {
  morningBrief: MorningBrief;
  eveningSummary: EveningSummary;
  weeklyReport: WeeklyReport;
  lastUpdated: string;
}
