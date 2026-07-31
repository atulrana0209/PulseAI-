import { useState, useEffect } from 'react';
import { gamificationRepository } from '../data/gamificationRepository';
import { GamificationProgress } from '../domain/gamificationTypes';
import { triggerHaptic } from '../../../core/utils/haptics';

export type QuestCategoryTab = 'daily' | 'weekly' | 'monthly' | 'season' | 'badges';

export const useGamificationViewModel = () => {
  const [activeTab, setActiveTab] = useState<QuestCategoryTab>('daily');
  const [progress, setProgress] = useState<GamificationProgress | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [unlockedTitle, setUnlockedTitle] = useState<string | null>(null);
  const [gainedXpAmount, setGainedXpAmount] = useState<number | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);

  const loadProgress = async () => {
    setIsLoading(true);
    try {
      const data = await gamificationRepository.getProgress();
      setProgress(data);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClaimMission = async (missionId: string, title: string) => {
    triggerHaptic('heavy');
    try {
      const { updated, gainedXp } = await gamificationRepository.claimMissionXp(missionId);
      triggerHaptic('success');
      setProgress(updated);
      setUnlockedTitle(title);
      setGainedXpAmount(gainedXp);
      setShowModal(true);
    } catch (e) {
      console.error('[GamificationVM] Claim error:', e);
    }
  };

  const closeModal = () => {
    triggerHaptic('light');
    setShowModal(false);
    setUnlockedTitle(null);
    setGainedXpAmount(null);
  };

  const setTab = (tab: QuestCategoryTab) => {
    triggerHaptic('light');
    setActiveTab(tab);
  };

  useEffect(() => {
    loadProgress();
  }, []);

  return {
    activeTab,
    setTab,
    progress,
    isLoading,
    showModal,
    unlockedTitle,
    gainedXpAmount,
    handleClaimMission,
    closeModal,
  };
};
