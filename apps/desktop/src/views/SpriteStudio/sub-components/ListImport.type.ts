/* @layer renderer-components @kind types */
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { StudioArt } from '../behavior/studio-art.type';
import type { StudioReplacement } from '../SpriteStudio.type';

type ListImportProps = {
  target: SpriteTargetRecord;
  game: StudioArt;
  replacement: StudioReplacement | undefined;
  onSave: (replacement: StudioReplacement) => void;
};

export type { ListImportProps };
