import { useState, useEffect } from 'react';
import { analyticsRepository } from '../data/analyticsRepository';
import { CorrelationAnalysis, CorrelationPairKey } from '../domain/analyticsTypes';
import { triggerHaptic } from '../../../core/utils/haptics';

export const useAnalyticsLabViewModel = () => {
  const [correlations, setCorrelations] = useState<CorrelationAnalysis[]>([]);
  const [activeKey, setActiveKey] = useState<CorrelationPairKey>('sleep_vs_recovery');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const state = await analyticsRepository.getState();
      setCorrelations(state.correlations);
    } finally {
      setIsLoading(false);
    }
  };

  const selectCorrelation = (key: CorrelationPairKey) => {
    triggerHaptic('light');
    setActiveKey(key);
  };

  useEffect(() => {
    loadData();
  }, []);

  const activeCorrelation =
    correlations.find((c) => c.key === activeKey) || correlations[0];

  return {
    correlations,
    activeCorrelation,
    activeKey,
    isLoading,
    selectCorrelation,
  };
};
