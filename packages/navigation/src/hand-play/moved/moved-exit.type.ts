/* @layer bridge-wasm @kind types */
import type { ScreenId } from '@rotp/game-data';
import type { HandExitTarget } from '../hand-play.type';

interface DoorPlace {
  entrance: number;
  area: number;
  room: number;
  screenId?: ScreenId;
}

interface DoorMove {
  door: DoorPlace;
  leadsTo: DoorPlace;
  isUnused?: boolean;
}

interface MovedWay {
  move: DoorMove;
  target: HandExitTarget;
}

interface ExitGround {
  indoors: boolean;
  index: number;
}

export type { DoorMove, DoorPlace, ExitGround, MovedWay };
