/* @layer renderer-components @kind hook */
import { useMemo, useRef } from 'react';
import { useDialogStore } from '@app/stores/dialog-store';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { useWorldMapStore } from '@app/stores/world-map-store';
import { useMenuOpen } from '@app/views/LayoutMenuView/behavior/useMenuOpen';

const useVisibleNotices = (items: readonly { id: string }[], max: number): readonly string[] => {
  const isTextBoxOpen = useDialogStore((state) => state.frame.active);
  const isItemHeldUp = useGameUIStore((state) => state.text.itemHeldUp);
  const isBirdAsked = useWorldMapStore((state) => state.landing !== null);
  const isMenuOpen = useMenuOpen() || isBirdAsked;
  const mustWait = isTextBoxOpen || isItemHeldUp || isMenuOpen;
  const arrivals = useRef<Map<string, number>>(new Map());

  return useMemo(() => {
    const seen = arrivals.current;
    const order = new Map(items.map(({ id }) => [id, seen.get(id) ?? seen.size]));
    for (const [id, at] of order) seen.set(id, at);
    if (mustWait) return [];
    return [...order].sort(([, a], [, b]) => a - b).slice(0, max).map(([id]) => id);
  }, [items, max, mustWait]);
};

export { useVisibleNotices };
