/* @layer renderer-components @kind types */
import type { StudioEntry, StudioPack } from '../SpriteStudio.type';
import type { StudioArt } from '../behavior/studio-art.type';

type TargetTileProps = {
  entry: StudioEntry;
  pack: StudioPack | undefined;
  game: StudioArt | undefined;
  selected: boolean;
  onSelect: (entryId: string) => void;
};

export type { TargetTileProps };
