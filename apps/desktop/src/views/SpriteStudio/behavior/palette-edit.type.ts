/* @layer renderer-components @kind types */
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { StudioArt } from './studio-art.type';

type PaletteEditParams = {
  target: SpriteTargetRecord;
  art: StudioArt;
  game: StudioArt;
  cell: string | null;
  commit: (art: StudioArt) => void;
};

export type { PaletteEditParams };
