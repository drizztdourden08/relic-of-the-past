/* @layer renderer-lib @kind logic */
import type { ViewportInfo } from '@rotp/game-core';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { LOOK_AGAIN_FRAMES, RETRY_PX, SETTLE_FRAMES, WAIT_FRAMES } from './path-guide.constants';
import type { PlaceWatch } from './path-guide.type';

const placeNow = (): string => {
  const { isIndoors, roomIndex, overworldAreaIndex } = useGameUIStore.getState().map;
  return isIndoors ? `room:${roomIndex}` : `overworld:${overworldAreaIndex}`;
};

const createPlaceWatch = (): PlaceWatch => {
  let place = '';
  let still = 0;
  let spot = { x: 0, y: 0 };
  let refused: typeof spot | null = null;
  let turn = 0;
  return {
    look: ({ isGameplay, submodule, linkX, linkY }: ViewportInfo) => {
      const next = isGameplay && submodule === 0 ? placeNow() : '';
      const hasMoved = next !== place;
      still = hasMoved || next === '' ? 0 : still + 1;
      place = next;
      spot = { x: linkX, y: linkY };
      turn = (turn + 1) % LOOK_AGAIN_FRAMES;
      return hasMoved;
    },
    wait: () => {
      still = -WAIT_FRAMES;
      return true;
    },
    refuse: () => { refused = spot; },
    hasLeftRefusal: () => {
      if (!refused || (turn > 0 && Math.hypot(spot.x - refused.x, spot.y - refused.y) < RETRY_PX)) return false;
      refused = null;
      return true;
    },
    isTurn: () => turn === 0,
    place: () => place,
    isSettled: () => still > SETTLE_FRAMES,
  };
};

export { createPlaceWatch };
