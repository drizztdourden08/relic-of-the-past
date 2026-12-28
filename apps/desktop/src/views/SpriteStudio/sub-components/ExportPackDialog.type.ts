/* @layer renderer-components @kind types */
import type { SpriteStudioHost, StudioEntry, StudioPack } from '../SpriteStudio.type';

type ExportPackDialogProps = {
  pack: StudioPack;
  entries: readonly StudioEntry[];
  host: SpriteStudioHost;
  onClose: () => void;
};

export type { ExportPackDialogProps };
