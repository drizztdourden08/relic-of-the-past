/* @layer renderer-hud @kind logic */
import { ASSIGNMENT_HOLD_MS } from '@app/input/menu-presses';
import { DROP } from './menu-pointer.constants';
import type { HeldPointer, MenuPointerInput, Spot } from './menu-pointer.type';
import { searchFor } from './search-for';
import { targetUnder } from './target-under';
import { touchEvents } from './touch-events';

const pointerDwell = (inputNow: () => MenuPointerInput, finish: (pointer: HeldPointer, spot: Spot, duration: number) => void) => {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const clear = (): void => {
    if (timer === undefined) return;
    clearTimeout(timer);
    timer = undefined;
    inputNow().setAssigningSlot(0);
  };
  const target = (pointer: HeldPointer, spot: Spot) => {
    const input = inputNow();
    return targetUnder(spot, pointer.isDragging ? DROP : searchFor(input, pointer.isMouse), input);
  };
  return {
    clear,
    track: (pointer: HeldPointer, spot: Spot): void => {
      const next = target(pointer, spot), key = JSON.stringify(next);
      if (pointer.completed || pointer.over === key) return;
      pointer.over = key;
      pointer.since = performance.now();
      clear();
      if (next?.kind !== 'slot') return;
      const destination = touchEvents.onSlot(next.slot);
      const assignment = inputNow().assignment(destination);
      if (!pointer.isDragging && !assignment) return;
      inputNow().setAssigningSlot(next.slot);
      timer = setTimeout(() => {
        clear();
        const input = inputNow();
        if (!input.open || JSON.stringify(target(pointer, spot)) !== key || assignment !== input.assignment(destination)) return;
        pointer.completed = true;
        finish(pointer, spot, ASSIGNMENT_HOLD_MS);
      }, ASSIGNMENT_HOLD_MS);
    },
  };
};

export { pointerDwell };
