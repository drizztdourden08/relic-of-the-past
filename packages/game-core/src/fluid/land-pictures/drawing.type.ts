/* @layer bridge-wasm @kind type */
import type { Rect } from '../places/places.type';
import type { PictureRoom } from './picture-rooms.type';

type Drawing = {
  area: number;
  rect: Rect;
  room: PictureRoom;
  at: number;
  rest: Rect[];
  figures: number[];
  hasLight: boolean;
  hasEntries: boolean;
};

export type { Drawing };
