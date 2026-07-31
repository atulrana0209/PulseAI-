import { useState, useEffect } from 'react';
import { widgetRepository } from '../data/widgetRepository';
import { WidgetItem, WidgetSize } from '../domain/widgetTypes';
import { triggerHaptic } from '../../../core/utils/haptics';

export const useDashboardWidgetsViewModel = () => {
  const [widgets, setWidgets] = useState<WidgetItem[]>([]);
  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [showLibraryModal, setShowLibraryModal] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const loadLayout = async () => {
    setIsLoading(true);
    try {
      const state = await widgetRepository.getLayout();
      setWidgets(sortWidgets(state.widgets));
    } finally {
      setIsLoading(false);
    }
  };

  const sortWidgets = (list: WidgetItem[]): WidgetItem[] => {
    return [...list].sort((a, b) => {
      // Pinned first, then by order
      if (a.isPinned && !b.isPinned) return -1;
      if (!a.isPinned && b.isPinned) return 1;
      return a.order - b.order;
    });
  };

  const updateAndSave = async (newList: WidgetItem[]) => {
    const sorted = sortWidgets(newList);
    setWidgets(sorted);
    await widgetRepository.saveLayout({
      widgets: sorted,
      lastSaved: new Date().toISOString(),
    });
  };

  const toggleEditMode = () => {
    triggerHaptic('medium');
    setIsEditMode((prev) => !prev);
  };

  const togglePin = (id: string) => {
    triggerHaptic('medium');
    const updated = widgets.map((w) => (w.id === id ? { ...w, isPinned: !w.isPinned } : w));
    updateAndSave(updated);
  };

  const cycleSize = (id: string) => {
    triggerHaptic('light');
    const nextSizeMap: Record<WidgetSize, WidgetSize> = {
      small: 'medium',
      medium: 'large',
      large: 'small',
    };

    const updated = widgets.map((w) =>
      w.id === id ? { ...w, size: nextSizeMap[w.size] } : w
    );
    updateAndSave(updated);
  };

  const moveWidget = (id: string, direction: 'up' | 'down') => {
    triggerHaptic('light');
    const index = widgets.findIndex((w) => w.id === id);
    if (index === -1) return;

    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= widgets.length) return;

    const newList = [...widgets];
    const tempOrder = newList[index].order;
    newList[index].order = newList[targetIndex].order;
    newList[targetIndex].order = tempOrder;

    updateAndSave(newList);
  };

  const hideWidget = (id: string) => {
    triggerHaptic('warning');
    const updated = widgets.map((w) => (w.id === id ? { ...w, isHidden: true } : w));
    updateAndSave(updated);
  };

  const restoreWidget = (id: string) => {
    triggerHaptic('success');
    const updated = widgets.map((w) => (w.id === id ? { ...w, isHidden: false } : w));
    updateAndSave(updated);
  };

  const resetDefaultLayout = async () => {
    triggerHaptic('heavy');
    const state = await widgetRepository.resetToDefault();
    setWidgets(sortWidgets(state.widgets));
    setShowLibraryModal(false);
  };

  useEffect(() => {
    loadLayout();
  }, []);

  const visibleWidgets = widgets.filter((w) => !w.isHidden);
  const hiddenWidgets = widgets.filter((w) => w.isHidden);

  return {
    widgets: visibleWidgets,
    hiddenWidgets,
    isEditMode,
    showLibraryModal,
    isLoading,
    toggleEditMode,
    togglePin,
    cycleSize,
    moveWidget,
    hideWidget,
    restoreWidget,
    resetDefaultLayout,
    setShowLibraryModal,
  };
};
