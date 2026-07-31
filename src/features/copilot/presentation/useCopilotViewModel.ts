import { useState, useEffect } from 'react';
import { copilotRepository } from '../data/copilotRepository';
import { CopilotData } from '../domain/copilotTypes';
import { triggerHaptic } from '../../../core/utils/haptics';

export type CopilotTab = 'morning' | 'evening' | 'weekly';

export const useCopilotViewModel = () => {
  const [activeTab, setActiveTab] = useState<CopilotTab>('morning');
  const [data, setData] = useState<CopilotData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const result = await copilotRepository.getCopilotData();
      setData(result);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = async () => {
    triggerHaptic('heavy');
    setIsRefreshing(true);
    try {
      const updated = await copilotRepository.refreshData();
      triggerHaptic('success');
      setData(updated);
    } finally {
      setIsRefreshing(false);
    }
  };

  const setTab = (tab: CopilotTab) => {
    triggerHaptic('light');
    setActiveTab(tab);
  };

  useEffect(() => {
    loadData();
  }, []);

  return {
    activeTab,
    setTab,
    data,
    isLoading,
    isRefreshing,
    handleRefresh,
  };
};
