import { useState, useEffect } from 'react';
import { timelineRepository } from '../data/timelineRepository';
import { TimelineEvent, TimelineEventType } from '../domain/timelineTypes';
import { triggerHaptic } from '../../../core/utils/haptics';

export type FilterCategory = 'all' | 'workout' | 'meal' | 'recovery' | 'ai_insight';

export const useTimelineViewModel = () => {
  const [events, setEvents] = useState<TimelineEvent[]>([]);
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [expandedId, setExpandedId] = useState<string | null>('t_workout'); // Default workout expanded
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const state = await timelineRepository.getTimelineState();
      setEvents(state.events);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleExpand = (id: string) => {
    triggerHaptic('light');
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const setFilter = (cat: FilterCategory) => {
    triggerHaptic('light');
    setActiveFilter(cat);
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredEvents = events.filter((e) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'workout') return e.type === 'workout';
    if (activeFilter === 'meal') return e.type === 'meal';
    if (activeFilter === 'recovery') return e.type === 'recovery' || e.type === 'sleep' || e.type === 'hydration';
    if (activeFilter === 'ai_insight') return e.type === 'ai_insight';
    return true;
  });

  return {
    events: filteredEvents,
    activeFilter,
    expandedId,
    isLoading,
    toggleExpand,
    setFilter,
  };
};
