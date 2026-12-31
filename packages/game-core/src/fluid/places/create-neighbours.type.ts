/* @layer bridge-wasm @kind type */
import type { PictureNow } from './places.type';

type Neighbours = {
  around: (picture: PictureNow, by: number) => readonly number[];
  prepare: (picture: PictureNow, covering: number | null) => boolean;
  roomBefore: (place: number | null) => void;
};

export type { Neighbours };
