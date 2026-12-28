/* @layer renderer-components @kind types */
import type { RgbaImage } from '@drizztdourden08/tessera/primitives';
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { PictureHit, PictureLayout, StudioArt } from './studio-art.type';

type ImportParams = { target: SpriteTargetRecord; layout: PictureLayout; art: StudioArt; image: RgbaImage };

type PixelParams = Pick<ImportParams, 'target' | 'art'> & {
  paletteOf: (cell: string) => string;
  hits: readonly PictureHit[];
  rgb: readonly number[];
};

type PixelEdit = { hit: PictureHit; value: number };

export type { ImportParams, PixelEdit, PixelParams };
