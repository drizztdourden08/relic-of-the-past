/* @layer renderer-components @kind types */
import type { BuildingArt, StudioEntry, StudioPack } from '../SpriteStudio.type';
import type { StudioArt } from '../behavior/studio-art.type';

type TargetTileProps = {
  entry: StudioEntry;
  pack: StudioPack | undefined;
  game: StudioArt | undefined;
  building: BuildingArt | undefined;
  selected: boolean;
  onSelect: (entryId: string) => void;
};

export type { TargetTileProps };
