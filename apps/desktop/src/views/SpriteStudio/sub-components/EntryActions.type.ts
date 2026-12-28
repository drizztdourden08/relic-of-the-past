/* @layer renderer-components @kind types */
import type { StudioModel } from '../behavior/studio-model.type';
import type { StudioEntry } from '../SpriteStudio.type';

interface EntryActionsProps {
  model: StudioModel;
  entry: StudioEntry;
}

export type { EntryActionsProps };
