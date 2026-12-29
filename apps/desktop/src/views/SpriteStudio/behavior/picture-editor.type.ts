/* @layer renderer-components @kind types */
import type { SpriteTargetRecord } from '@rotp/game-data';
import type { StudioReplacement } from '../SpriteStudio.type';
import type { StudioArt } from './studio-art.type';
import type { usePictureEditor } from './usePictureEditor';

type PictureEditorParams = {
  target: SpriteTargetRecord;
  game: StudioArt;
  replacement: StudioReplacement | undefined;
  onSave: (replacement: StudioReplacement) => Promise<boolean>;
};

type PictureEditor = ReturnType<typeof usePictureEditor>;

export type { PictureEditor, PictureEditorParams };
