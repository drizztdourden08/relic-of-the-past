/* @layer renderer-components @kind types */
import type { StudioEntry } from '../SpriteStudio.type';

interface EntryFamilyProps {
  entry: StudioEntry;
  entries: readonly StudioEntry[];
  onSelect: (id: string) => void;
}

export type { EntryFamilyProps };
