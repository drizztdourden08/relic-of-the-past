/* @layer bridge-wasm @kind type */
import type { PictureNow, Rect, Sleeper } from './places.type';

type BesideRoom = { sleeper: Sleeper; x: number; y: number };

type SideNow = { state: number; part: Rect };

type RoomSides = {
  prepare: (picture: PictureNow, covering: number | null) => boolean;
  shown: () => readonly (BesideRoom & { part: Rect })[];
  held: () => readonly number[];
  enter: (left: Sleeper | null, x: number, y: number) => void;
  leave: () => void;
};

export type { BesideRoom, RoomSides, SideNow };
