/* @layer renderer-components @kind types */
import type { StudioPack } from '../SpriteStudio.type';

type PackListProps = {
  packs: readonly StudioPack[];
  selectedId: string | undefined;
  onSelect: (packId: string) => void;
  onCreate: () => void;
  onMove: (packId: string, by: number) => void;
  onToggle: (packId: string, on: boolean) => void;
  onRemove: (packId: string) => void;
  onPackage: () => void;
};

export type { PackListProps };
