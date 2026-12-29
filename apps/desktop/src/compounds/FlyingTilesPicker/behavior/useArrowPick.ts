/* @layer renderer-components @kind hook */
import { useCallback, useRef } from 'react';
import type { KeyboardEvent } from 'react';
import { KEY_STEPS } from '../FlyingTilesPicker.constants';
import type { ArrowPickParams } from '../FlyingTilesPicker.type';

const useArrowPick = <T extends string>(params: ArrowPickParams<T>) => {
  const { values, value, onChange } = params;
  const gridRef = useRef<HTMLDivElement>(null);
  const onKeyDown = useCallback((event: KeyboardEvent) => {
    const step = KEY_STEPS[event.key];
    if (step === undefined) return;
    event.preventDefault();
    const index = (values.indexOf(value) + step + values.length) % values.length;
    const next = values[index];
    if (next === undefined) return;
    onChange(next);
    gridRef.current?.querySelectorAll<HTMLElement>('[role="radio"]')[index]?.focus();
  }, [values, value, onChange]);
  return { gridRef, onKeyDown };
};

export { useArrowPick };
