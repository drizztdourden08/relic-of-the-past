/* @layer bridge-wasm @kind types */
import type { ScreenId } from '@rotp/game-data';

interface DoorPlace {
  entrance: number;
  area: number;
  room: number;
  screenId?: ScreenId;
}

interface DoorMove {
  door: DoorPlace;
  leadsTo: DoorPlace;
}

interface ExitGround {
  indoors: boolean;
  index: number;
}

export type { DoorMove, DoorPlace, ExitGround };
