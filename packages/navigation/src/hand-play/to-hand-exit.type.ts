/* @layer bridge-wasm @kind types */
import type { ReachState } from '@rotp/game-core';
import type { SimDoor } from '../simulation/types/interactable.type';
import type { OutdoorView, StandTest, WorldPoint } from './hand-play.type';

interface ExitPass {
  standTests: readonly StandTest[];
  origin: WorldPoint;
  reachable: readonly ReachState[][];
  distances: Uint16Array;
  doors: readonly SimDoor[];
  usableIds: ReadonlySet<string>;
  outdoors: OutdoorView | null;
  isEventPending: boolean;
}

export type { ExitPass };
