/* @layer renderer-components @kind hook */
import { useMemo, useRef } from 'react';
import { useDialogStore } from '@app/stores/dialog-store';
import { useGameUIStore } from '@app/stores/game-ui-store';

const useVisibleNotices = (items: readonly { id: string }[], max: number): readonly string[] => {
  const isTextBoxOpen = useDialogStore((state) => state.frame.active);
  const isItemHeldUp = useGameUIStore((state) => state.text.itemHeldUp);
  const arrivals = useRef<Map<string, number>>(new Map());

  return useMemo(() => {
    const seen = arrivals.current;
    const order = new Map(items.map(({ id }) => [id, seen.get(id) ?? seen.size]));
    for (const [id, at] of order) seen.set(id, at);
    if (isTextBoxOpen || isItemHeldUp) return [];
    return [...order].sort(([, a], [, b]) => a - b).slice(0, max).map(([id]) => id);
  }, [items, max, isItemHeldUp, isTextBoxOpen]);
};

export { useVisibleNotices };
