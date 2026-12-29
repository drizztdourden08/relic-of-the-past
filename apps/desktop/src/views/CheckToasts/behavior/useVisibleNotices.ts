/* @layer renderer-components @kind hook */
import { useMemo, useRef } from 'react';
import { useDialogStore } from '@app/stores/dialog-store';
import { useGameUIStore } from '@app/stores/game-ui-store';
import type { PlayAreaNoticeItem } from '../sub-components/PlayAreaNotice.type';

const useVisibleNotices = (items: readonly PlayAreaNoticeItem[], max: number): readonly PlayAreaNoticeItem[] => {
  const isTextBoxOpen = useDialogStore((state) => state.frame.active);
  const isItemHeldUp = useGameUIStore((state) => state.text.itemHeldUp);
  const arrivals = useRef<Map<string, number>>(new Map());

  return useMemo(() => {
    const seen = arrivals.current;
    const order = new Map(items.map(({ id }) => [id, seen.get(id) ?? seen.size]));
    for (const [id, at] of order) seen.set(id, at);
    if (isTextBoxOpen || isItemHeldUp) return [];
    return [...items].sort((a, b) => (order.get(a.id) ?? 0) - (order.get(b.id) ?? 0)).slice(0, max);
  }, [items, max, isItemHeldUp, isTextBoxOpen]);
};

export { useVisibleNotices };
