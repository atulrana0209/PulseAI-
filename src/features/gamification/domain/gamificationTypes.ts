export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'Telemetry' | 'Nutrition' | 'Motion' | 'Recovery' | 'Streak';
  isUnlocked: boolean;
  unlockedAt?: string;
  xpReward: number;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  progress: number;
  target: number;
  isCompleted: boolean;
  isClaimed: boolean;
  type: 'daily' | 'weekly' | 'monthly';
}

export interface SeasonRewardTier {
  tierLevel: number;
  requiredXp: number;
  rewardTitle: string;
  rewardIcon: string;
  isUnlocked: boolean;
  isClaimed: boolean;
}

export interface GamificationProgress {
  currentLevel: number;
  currentXp: number;
  nextLevelXp: number;
  totalXpEarned: number;
  userTitle: string;
  badges: Badge[];
  dailyMissions: Mission[];
  weeklyChallenges: Mission[];
  monthlyChallenges: Mission[];
  seasonPassTiers: SeasonRewardTier[];
  lastUpdated: string;
}
