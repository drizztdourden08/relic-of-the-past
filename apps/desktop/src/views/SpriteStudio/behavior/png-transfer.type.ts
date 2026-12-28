/* @layer renderer-components @kind types */
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { PictureLayout, StudioArt } from './studio-art.type';

type PngTransferParams = {
  target: SpriteTargetRecord;
  layout: PictureLayout;
  art: StudioArt;
  fileName: string;
  commit: (art: StudioArt) => void;
};

export type { PngTransferParams };
