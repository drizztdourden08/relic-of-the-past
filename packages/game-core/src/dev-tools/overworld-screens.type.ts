/* @layer bridge-wasm @kind types */
import type { GameScreenId, ScreenRecord } from '@rotp/game-data';

interface SpecialArea {
  room: number;
  screens: readonly number[];
  record: number | null;
  quarter: number | null;
  entry: number;
}

interface GamePlace {
  gameId: GameScreenId;
  record: ScreenRecord | undefined;
  area: number | null;
  note: string | null;
}

interface SharedRoom {
  record: ScreenRecord;
  note: string | null;
}

interface RoomWay {
  room: number;
  entrance: number;
  outdoors: string | undefined;
}

interface FittingScreens {
  screens: readonly ScreenRecord[];
  fitting: readonly ScreenRecord[];
  isSure: boolean;
}

export type {
  FittingScreens, RoomWay, GamePlace, SharedRoom, SpecialArea };
