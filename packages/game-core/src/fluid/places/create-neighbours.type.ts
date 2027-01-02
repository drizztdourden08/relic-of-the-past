/* @layer bridge-wasm @kind type */
import type { PictureNow } from './places.type';

type Neighbours = {
  exits: (place: number) => readonly number[];
  around: (picture: PictureNow, by: number) => readonly number[];
  prepare: (picture: PictureNow, covering: number | null) => boolean;
};

export type { Neighbours };
