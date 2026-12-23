/* @layer bridge-wasm @kind types */
import type { ReachState } from '@rotp/game-core';
import type { SimDoor } from '../simulation/types/interactable.type';
import type { WorldPoint } from './hand-play.type';

interface ExitPass {
  origin: WorldPoint;
  reachable: readonly ReachState[][];
  distances: Uint16Array;
  doors: readonly SimDoor[];
  usableIds: ReadonlySet<string>;
}

export type { ExitPass };
