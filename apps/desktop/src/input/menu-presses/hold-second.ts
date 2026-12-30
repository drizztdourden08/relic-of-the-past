/* @layer renderer-lib @kind logic */
import { HOLD_MS } from './menu-presses.constants';
import { isMap } from './is-map';
import type { HoldWatch, MenuTap, MenuTapListener } from './menu-presses.type';

const createHoldWatch = (onTap: MenuTapListener): HoldWatch => {
  let waits: MenuTap | null = null;
  let since = 0;

  return {
    tap: ({ presses, slot }, nowMs, holds) => {
      const tap = { presses, slot };
      if (!holds || !isMap(tap)) return onTap(tap);
      waits = tap;
      since = nowMs;
    },
    step: (isDown, nowMs) => {
      if (!waits) return;
      const isLong = nowMs - since >= HOLD_MS;
      if (isDown && !isLong) return;
      onTap(isLong ? { presses: ['stick-right'], slot: null } : waits);
      waits = null;
    },
    drop: () => {
      waits = null;
    },
  };
};

export { createHoldWatch };
