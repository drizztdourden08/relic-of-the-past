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

export type { GamePlace, SharedRoom, SpecialArea };
