/* @layer renderer-components @kind types */
import type { SpriteStudioHost, StudioEntry } from '../SpriteStudio.type';

type PackageDialogProps = { entries: readonly StudioEntry[]; host: SpriteStudioHost; onClose: () => void };

export type { PackageDialogProps };
