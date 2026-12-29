/* @layer renderer-components @kind types */
import type { StudioEntry } from '../SpriteStudio.type';

interface SameTilesProps {
  entry: StudioEntry;
  entries: readonly StudioEntry[];
}

export type { SameTilesProps };
