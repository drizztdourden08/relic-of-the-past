/* @layer bridge-wasm @kind type */
import type { ShownSource } from '../places/shown-source.type';
import type { PictureRoom } from './picture-rooms.type';

type LandPicture = ShownSource & { area: number; usedAt: number; room: PictureRoom };

type LandPictures = {
  of: (area: number) => LandPicture | undefined;
  want: (areas: readonly number[]) => void;
  step: (story: number) => boolean;
  rest: () => void;
  clear: () => void;
};

export type { LandPicture, LandPictures };
