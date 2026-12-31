/* @layer bridge-wasm @kind type */
import type { AddedLamp, RoomLight } from '@rotp/game-data';

interface RoomFireSources {
  room: number;
  lights: readonly RoomLight[];
  added: readonly AddedLamp[];
}

export type { RoomFireSources };
