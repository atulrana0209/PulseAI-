import AsyncStorage from '@react-native-async-storage/async-storage';
import { GamificationProgress, Badge, Mission, SeasonRewardTier } from '../domain/gamificationTypes';

const GAMIFICATION_STORAGE_KEY = '@pulseai_gamification_progress';

const defaultBadges: Badge[] = [
  {
    id: 'badge_cardio_beast',
    title: 'Cardio Beast',
    description: 'Log 45+ minutes in Peak HR Zone',
    icon: '🔥',
    category: 'Telemetry',
    isUnlocked: true,
    unlockedAt: '2026-07-28',
    xpReward: 250,
  },
  {
    id: 'badge_macro_master',
    title: 'Macro Master',
    description: 'Score 90+ on AI Meal Macro Vision scan',
    icon: '🥗',
    category: 'Nutrition',
    isUnlocked: true,
    unlockedAt: '2026-07-29',
    xpReward: 300,
  },
  {
    id: 'badge_motion_lab_pro',
    title: 'Motion Master',
    description: 'Achieve 95%+ Range of Motion in Squat scan',
    icon: '🏋️‍♂️',
    category: 'Motion',
    isUnlocked: true,
    unlockedAt: '2026-07-30',
    xpReward: 350,
  },
  {
    id: 'badge_hydration_hero',
    title: 'Hydration Hero',
    description: 'Hit 3.0L daily hydration goal 5 days in a row',
    icon: '💧',
    category: 'Recovery',
    isUnlocked: false,
    xpReward: 200,
  },
  {
    id: 'badge_streak_legend',
    title: '7-Day Streak Legend',
    description: 'Maintain 7 consecutive days of active telemetry logging',
    icon: '👑',
    category: 'Streak',
    isUnlocked: true,
    unlockedAt: '2026-07-31',
    xpReward: 500,
  },
];

const defaultDailyMissions: Mission[] = [
  {
    id: 'daily_1',
    title: 'Log AI Meal Macro Vision',
    description: 'Snap or scan 1 meal with AI Vision Coach',
    xpReward: 100,
    progress: 1,
    target: 1,
    isCompleted: true,
    isClaimed: false,
    type: 'daily',
  },
  {
    id: 'daily_2',
    title: 'Hit 50 Active Strain Minutes',
    description: 'Log cardio or strength active minutes',
    xpReward: 150,
    progress: 52,
    target: 50,
    isCompleted: true,
    isClaimed: false,
    type: 'daily',
  },
  {
    id: 'daily_3',
    title: 'Log Telemetry Event',
    description: 'Submit 1 manual or SQLite queue metric event',
    xpReward: 100,
    progress: 0,
    target: 1,
    isCompleted: false,
    isClaimed: false,
    type: 'daily',
  },
];

const defaultWeeklyChallenges: Mission[] = [
  {
    id: 'weekly_1',
    title: '5 Days 8+ Hours Sleep',
    description: 'Maintain high sleep restoration score',
    xpReward: 400,
    progress: 4,
    target: 5,
    isCompleted: false,
    isClaimed: false,
    type: 'weekly',
  },
  {
    id: 'weekly_2',
    title: '3 Motion Lab Biomechanics Scans',
    description: 'Scan squat or RDL exercise form in Motion Lab',
    xpReward: 500,
    progress: 3,
    target: 3,
    isCompleted: true,
    isClaimed: false,
    type: 'weekly',
  },
];

const defaultMonthlyChallenges: Mission[] = [
  {
    id: 'monthly_1',
    title: 'Burn 15,000 Total Active Calories',
    description: 'Cumulative monthly cardio & strength active burn',
    xpReward: 1200,
    progress: 11400,
    target: 15000,
    isCompleted: false,
    isClaimed: false,
    type: 'monthly',
  },
];

const defaultSeasonPassTiers: SeasonRewardTier[] = [
  { tierLevel: 1, requiredXp: 500, rewardTitle: 'Neon Pulse Avatar Frame', rewardIcon: '🖼️', isUnlocked: true, isClaimed: true },
  { tierLevel: 2, requiredXp: 1000, rewardTitle: '+50% XP Telemetry Booster', rewardIcon: '⚡', isUnlocked: true, isClaimed: true },
  { tierLevel: 3, requiredXp: 1800, rewardTitle: 'Cyberpunk Theme Palette', rewardIcon: '🎨', isUnlocked: true, isClaimed: false },
  { tierLevel: 4, requiredXp: 2500, rewardTitle: 'Pro Biomechanics Motion Pass', rewardIcon: '🎟️', isUnlocked: false, isClaimed: false },
  { tierLevel: 5, requiredXp: 3500, rewardTitle: 'Apex Bio-Hacker Trophy', rewardIcon: '🏆', isUnlocked: false, isClaimed: false },
];

const defaultGamificationState: GamificationProgress = {
  currentLevel: 14,
  currentXp: 2450,
  nextLevelXp: 3000,
  totalXpEarned: 14450,
  userTitle: 'Bio-Hacker Apex',
  badges: defaultBadges,
  dailyMissions: defaultDailyMissions,
  weeklyChallenges: defaultWeeklyChallenges,
  monthlyChallenges: defaultMonthlyChallenges,
  seasonPassTiers: defaultSeasonPassTiers,
  lastUpdated: new Date().toISOString(),
};

export class GamificationRepository {
  async getProgress(): Promise<GamificationProgress> {
    try {
      const cached = await AsyncStorage.getItem(GAMIFICATION_STORAGE_KEY);
      if (cached) {
        return JSON.parse(cached);
      }
    } catch (e) {
      console.warn('[GamificationRepository] Cache read error:', e);
    }

    await this.saveProgress(defaultGamificationState);
    return defaultGamificationState;
  }

  async saveProgress(progress: GamificationProgress): Promise<void> {
    try {
      await AsyncStorage.setItem(GAMIFICATION_STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.error('[GamificationRepository] Cache write error:', e);
    }
  }

  async claimMissionXp(missionId: string): Promise<{ updated: GamificationProgress; gainedXp: number }> {
    const current = await this.getProgress();
    let gainedXp = 0;

    const updateMissionList = (list: Mission[]) =>
      list.map((m) => {
        if (m.id === missionId && m.isCompleted && !m.isClaimed) {
          gainedXp = m.xpReward;
          return { ...m, isClaimed: true };
        }
        return m;
      });

    const updatedDaily = updateMissionList(current.dailyMissions);
    const updatedWeekly = updateMissionList(current.weeklyChallenges);
    const updatedMonthly = updateMissionList(current.monthlyChallenges);

    let newXp = current.currentXp + gainedXp;
    let newLevel = current.currentLevel;
    let nextXp = current.nextLevelXp;
    let newTitle = current.userTitle;

    // Handle level up logic
    if (newXp >= nextXp) {
      newLevel += 1;
      newXp = newXp - nextXp;
      nextXp = Math.round(nextXp * 1.2);
      if (newLevel >= 15) newTitle = 'Cybernetic Bio-Master';
      if (newLevel >= 20) newTitle = 'Pulse AI Titan';
    }

    // Update Season Pass unlocks
    const updatedSeasonTiers = current.seasonPassTiers.map((tier) => ({
      ...tier,
      isUnlocked: current.totalXpEarned + gainedXp >= tier.requiredXp,
    }));

    const result: GamificationProgress = {
      ...current,
      currentLevel: newLevel,
      currentXp: newXp,
      nextLevelXp: nextXp,
      totalXpEarned: current.totalXpEarned + gainedXp,
      userTitle: newTitle,
      dailyMissions: updatedDaily,
      weeklyChallenges: updatedWeekly,
      monthlyChallenges: updatedMonthly,
      seasonPassTiers: updatedSeasonTiers,
      lastUpdated: new Date().toISOString(),
    };

    await this.saveProgress(result);
    return { updated: result, gainedXp };
  }
}

export const gamificationRepository = new GamificationRepository();
