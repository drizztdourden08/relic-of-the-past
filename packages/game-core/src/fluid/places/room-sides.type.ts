/* @layer bridge-wasm @kind type */
import type { PictureNow, Rect, Sleeper } from './places.type';

type BesideRoom = { place: number; sleeper: Sleeper; x: number; y: number };

type ShownRoom = BesideRoom & { part: Rect; share: number };

type SideNow = { state: number; part: Rect; share: number };

type SideChoice = { has: (side: number) => boolean; isRefused: (side: number) => boolean; mayLoadAhead: boolean };

type RoomSides = {
  prepare: (picture: PictureNow, covering: number | null) => boolean;
  shown: () => readonly ShownRoom[];
  covered: () => readonly BesideRoom[];
  held: () => readonly number[];
  near: () => readonly number[];
  enter: (left: Sleeper | null, x: number, y: number) => void;
  leave: () => void;
};

export type { BesideRoom, RoomSides, ShownRoom, SideChoice, SideNow };
