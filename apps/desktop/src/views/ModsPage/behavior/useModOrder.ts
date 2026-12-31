/* @layer renderer-components @kind hook */
import { useCallback, useRef } from 'react';
import type { KeyboardEvent } from 'react';
import { useT } from '@drizztdourden08/brock-react';
import { REORDER_ITEM_SELECTOR, reorderStep, useMoveFocus, useReorderDrag } from '@drizztdourden08/tessera/composites';
import { moveMod } from '@app/mods/order/move-mod';
import type { ModListProps } from '../ModsPage.type';

const useModOrder = (rows: ModListProps['rows']) => {
  const t = useT();
  const listRef = useRef<HTMLElement>(null);
  const { announce, expect, message } = useMoveFocus(listRef);

  const move = useCallback((from: number, to: number) => {
    announce(t('mods:place', { name: rows[from]?.mod.manifest.name ?? '', place: to + 1, count: rows.length }));
    void moveMod(from, to);
  }, [announce, rows, t]);

  const drag = useReorderDrag({ listRef, selector: REORDER_ITEM_SELECTOR, axis: 'vertical', onDrop: move });

  const onGripKey = useCallback((event: KeyboardEvent<HTMLElement>, index: number) => {
    const to = reorderStep(event, { axis: 'vertical', chord: 'plain', index, total: rows.length });
    const id = rows[index]?.mod.id;
    if (to === undefined || id === undefined) return;
    event.preventDefault();
    expect(id);
    move(index, to);
  }, [expect, move, rows]);

  return { listRef, drag, message, onGripKey };
};

export { useModOrder };
