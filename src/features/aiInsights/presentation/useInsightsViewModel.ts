import { useState, useEffect } from 'react';
import { insightRepository } from '../data/insightRepository';
import { AiInsightItem, InsightCategory } from '../domain/insightTypes';
import { triggerHaptic } from '../../../core/utils/haptics';

export type InsightFilterCategory = 'all' | 'recovery' | 'nutrition' | 'telemetry';

export const useInsightsViewModel = () => {
  const [insights, setInsights] = useState<AiInsightItem[]>([]);
  const [activeFilter, setActiveFilter] = useState<InsightFilterCategory>('all');
  const [expandedId, setExpandedId] = useState<string | null>('ins_sleep_recovery');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const state = await insightRepository.getState();
      setInsights(sortInsights(state.insights));
    } finally {
      setIsLoading(false);
    }
  };

  const sortInsights = (list: AiInsightItem[]) => {
    return [...list].sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return b.confidenceScore - a.confidenceScore;
    });
  };

  const toggleExpand = (id: string) => {
    triggerHaptic('light');
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const togglePin = async (id: string) => {
    triggerHaptic('medium');
    const newState = await insightRepository.togglePin(id);
    setInsights(sortInsights(newState.insights));
  };

  const setFilter = (cat: InsightFilterCategory) => {
    triggerHaptic('light');
    setActiveFilter(cat);
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredInsights = insights.filter((i) => {
    if (activeFilter === 'all') return true;
    return i.category === activeFilter;
  });

  return {
    insights: filteredInsights,
    activeFilter,
    expandedId,
    isLoading,
    toggleExpand,
    togglePin,
    setFilter,
  };
};
