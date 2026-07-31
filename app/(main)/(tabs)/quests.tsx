import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useThemeStore } from '../../../src/core/theme/useThemeStore';
import { useGamificationViewModel } from '../../../src/features/gamification/presentation/useGamificationViewModel';
import { LevelXpCard } from '../../../src/features/gamification/presentation/components/LevelXpCard';
import { MissionList } from '../../../src/features/gamification/presentation/components/MissionList';
import { BadgeGrid } from '../../../src/features/gamification/presentation/components/BadgeGrid';
import { SeasonPassRoad } from '../../../src/features/gamification/presentation/components/SeasonPassRoad';
import { AchievementModal } from '../../../src/features/gamification/presentation/components/AchievementModal';
import { Badge } from '../../../src/components/Badge';

export default function QuestsScreen() {
  const { isDark } = useThemeStore();
  const {
    activeTab,
    setTab,
    progress,
    isLoading,
    showModal,
    unlockedTitle,
    gainedXpAmount,
    handleClaimMission,
    closeModal,
  } = useGamificationViewModel();

  if (isLoading || !progress) {
    return (
      <View className={`flex-1 items-center justify-center ${isDark ? 'bg-slate-950' : 'bg-slate-50'}`}>
        <ActivityIndicator size="large" color="#0ea5e9" />
        <Text className="text-xs text-sky-400 font-semibold mt-3">Loading Gamification Progress...</Text>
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
            PULSE ARENA • REWARDS
          </Text>
          <Text className={`text-2xl font-black ${isDark ? 'text-slate-100' : 'text-slate-900'}`}>
            Quests & Achievements
          </Text>
        </View>

        <Badge label="SEASON 4 LIVE" variant="online" />
      </View>

      {/* Level & XP Hero Progress Card */}
      <LevelXpCard progress={progress} isDark={isDark} />

      {/* Category Segmented Controller */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row mb-5">
        <TouchableOpacity
          onPress={() => setTab('daily')}
          className={`px-4 py-2.5 rounded-xl border mr-2 ${
            activeTab === 'daily' ? 'bg-sky-500 border-sky-400' : 'bg-slate-900 border-slate-800'
          }`}
        >
          <Text className={`text-xs font-bold ${activeTab === 'daily' ? 'text-white' : 'text-slate-400'}`}>
            ☀️ Daily Quests
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setTab('weekly')}
          className={`px-4 py-2.5 rounded-xl border mr-2 ${
            activeTab === 'weekly' ? 'bg-sky-500 border-sky-400' : 'bg-slate-900 border-slate-800'
          }`}
        >
          <Text className={`text-xs font-bold ${activeTab === 'weekly' ? 'text-white' : 'text-slate-400'}`}>
            📅 Weekly Challenges
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setTab('monthly')}
          className={`px-4 py-2.5 rounded-xl border mr-2 ${
            activeTab === 'monthly' ? 'bg-sky-500 border-sky-400' : 'bg-slate-900 border-slate-800'
          }`}
        >
          <Text className={`text-xs font-bold ${activeTab === 'monthly' ? 'text-white' : 'text-slate-400'}`}>
            🔥 Monthly Quests
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setTab('season')}
          className={`px-4 py-2.5 rounded-xl border mr-2 ${
            activeTab === 'season' ? 'bg-sky-500 border-sky-400' : 'bg-slate-900 border-slate-800'
          }`}
        >
          <Text className={`text-xs font-bold ${activeTab === 'season' ? 'text-white' : 'text-slate-400'}`}>
            🎟️ Season Pass
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setTab('badges')}
          className={`px-4 py-2.5 rounded-xl border ${
            activeTab === 'badges' ? 'bg-sky-500 border-sky-400' : 'bg-slate-900 border-slate-800'
          }`}
        >
          <Text className={`text-xs font-bold ${activeTab === 'badges' ? 'text-white' : 'text-slate-400'}`}>
            🎖️ Badges
          </Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Render Active Quest Segment */}
      {activeTab === 'daily' && (
        <MissionList missions={progress.dailyMissions} onClaim={handleClaimMission} isDark={isDark} />
      )}
      {activeTab === 'weekly' && (
        <MissionList missions={progress.weeklyChallenges} onClaim={handleClaimMission} isDark={isDark} />
      )}
      {activeTab === 'monthly' && (
        <MissionList missions={progress.monthlyChallenges} onClaim={handleClaimMission} isDark={isDark} />
      )}
      {activeTab === 'season' && <SeasonPassRoad tiers={progress.seasonPassTiers} isDark={isDark} />}
      {activeTab === 'badges' && <BadgeGrid badges={progress.badges} isDark={isDark} />}

      {/* Animated Achievement Pop-up Modal */}
      <AchievementModal
        visible={showModal}
        title={unlockedTitle}
        xpAmount={gainedXpAmount}
        onClose={closeModal}
        isDark={isDark}
      />
    </ScrollView>
  );
}
