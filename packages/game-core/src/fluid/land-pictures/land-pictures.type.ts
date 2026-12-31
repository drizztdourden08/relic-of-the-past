/* @layer bridge-wasm @kind type */
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import type { ShownSource } from '../places/shown-source.type';
import type { PictureRoom } from './picture-rooms.type';

type LandPicture = ShownSource & { area: number; usedAt: number; room: PictureRoom; tiles: AreaTiles | null };

type LandPictures = {
  of: (area: number) => LandPicture | undefined;
  want: (areas: readonly number[], alsoWhenRoom?: readonly number[]) => void;
  step: (story: number) => boolean;
  rest: () => void;
  clear: () => void;
};

export type { LandPicture, LandPictures };
