import { useState, useEffect } from 'react';
import { digitalTwinRepository } from '../data/digitalTwinRepository';
import { DigitalTwinSummary } from '../domain/digitalTwinTypes';
import { triggerHaptic } from '../../../core/utils/haptics';

export const useDigitalTwinViewModel = () => {
  const [twinData, setTwinData] = useState<DigitalTwinSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);

  const loadTwinData = async () => {
    setIsLoading(true);
    try {
      const data = await digitalTwinRepository.getTwinSummary();
      setTwinData(data);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = async () => {
    triggerHaptic('heavy');
    setIsSyncing(true);
    try {
      const updated = await digitalTwinRepository.refreshTwinData();
      triggerHaptic('success');
      setTwinData(updated);
    } finally {
      setIsSyncing(false);
    }
  };

  useEffect(() => {
    loadTwinData();
  }, []);

  return {
    twinData,
    isLoading,
    isSyncing,
    handleRefresh,
  };
};
