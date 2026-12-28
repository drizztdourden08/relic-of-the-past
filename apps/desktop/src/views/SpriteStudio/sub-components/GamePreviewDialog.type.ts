/* @layer renderer-components @kind types */
import type { SpriteStudioHost, StudioEntry, StudioPack } from '../SpriteStudio.type';

interface GamePreviewDialogProps {
  pack: StudioPack;
  entry: StudioEntry;
  startPreview: SpriteStudioHost['startPreview'];
  onClose: () => void;
}

export type { GamePreviewDialogProps };
