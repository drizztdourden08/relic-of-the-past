/* @layer bridge-wasm @kind type */
import type { LandPicture } from './land-pictures.type';

type PictureStore = {
  has: (area: number) => boolean;
  tilesOf: (area: number) => LandPicture['tiles'];
  use: (area: number) => LandPicture | undefined;
  keep: (picture: Omit<LandPicture, 'usedAt'>, wanted: readonly number[]) => void;
  clear: () => void;
};

export type { PictureStore };
