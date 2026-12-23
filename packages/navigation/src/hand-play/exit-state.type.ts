/* @layer bridge-wasm @kind types */
import type { ScreenCrossing } from '@rotp/game-core';
import type { SimDoor } from '../simulation/types/interactable.type';

interface ExitStateQuery {
  crossing: ScreenCrossing;
  door: SimDoor | undefined;
  usable: boolean;
  hasStand: boolean;
}

export type { ExitStateQuery };
