/* @layer renderer-components @kind hook */
import { useCallback, useRef } from 'react';
import type { KeyboardEvent } from 'react';
import { KEY_STEPS } from '../FlyingTilesPicker.constants';
import type { CardArrowsParams } from '../FlyingTilesPicker.type';

const useCardArrows = <T extends string>(params: CardArrowsParams<T>) => {
  const { values, several, onPick } = params;
  const gridRef = useRef<HTMLDivElement>(null);
  const onKeyDown = useCallback((event: KeyboardEvent) => {
    const step = KEY_STEPS[event.key];
    const cards = [...(gridRef.current?.querySelectorAll<HTMLElement>('[data-card]') ?? [])];
    const from = cards.findIndex((card) => card === document.activeElement);
    if (step === undefined || from < 0) return;
    event.preventDefault();
    const index = (from + step + cards.length) % cards.length;
    cards[index]?.focus();
    const next = values[index];
    if (!several && next !== undefined) onPick(next);
  }, [values, several, onPick]);
  return { gridRef, onKeyDown };
};

export { useCardArrows };
