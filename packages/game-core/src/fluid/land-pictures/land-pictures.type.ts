/* @layer bridge-wasm @kind type */
import type { ShownSource } from '../places/shown-source.type';

type LandPicture = ShownSource & { area: number; usedAt: number };

type LandPictures = {
  of: (area: number) => LandPicture | undefined;
  want: (areas: readonly number[]) => void;
  step: (story: number) => boolean;
  clear: () => void;
};

export type { LandPicture, LandPictures };
