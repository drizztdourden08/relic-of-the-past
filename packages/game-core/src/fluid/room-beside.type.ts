/* @layer bridge-wasm @kind types */
import type { Rect } from './places/places.type';
import type { SecondCore } from './second-core';

interface RoomBeside {
  room: number;
  core: SecondCore;
  shift: readonly [x: number, y: number];
  part: Rect;
  share: number;
}

export type { RoomBeside };
