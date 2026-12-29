/* @layer renderer-lib @kind logic */
import type { ViewportInfo } from '@rotp/game-core';
import { useGameUIStore } from '@app/stores/game-ui-store';
import { SETTLE_FRAMES, WAIT_FRAMES } from './path-guide.constants';
import type { PlaceWatch } from './path-guide.type';

const placeNow = (): string => {
  const { isIndoors, roomIndex, overworldAreaIndex } = useGameUIStore.getState().map;
  return isIndoors ? `room:${roomIndex}` : `overworld:${overworldAreaIndex}`;
};

const createPlaceWatch = (): PlaceWatch => {
  let place = '';
  let still = 0;
  return {
    look: ({ isGameplay, submodule }: ViewportInfo) => {
      const next = isGameplay && submodule === 0 ? placeNow() : '';
      const hasMoved = next !== place;
      still = hasMoved || next === '' ? 0 : still + 1;
      place = next;
      return hasMoved;
    },
    wait: () => {
      still = -WAIT_FRAMES;
      return true;
    },
    place: () => place,
    isSettled: () => still > SETTLE_FRAMES,
  };
};

export { createPlaceWatch };
