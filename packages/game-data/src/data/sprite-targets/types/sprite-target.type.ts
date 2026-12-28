/* @layer shared-game @kind types */
import type { CellSource } from '@rotp/asset-extraction';
import type { ScreenId } from '../../types/ids';
import type { TargetCast } from './target-cast.type';
import type { TargetItem } from './target-item.type';
import type { TargetPalette } from './target-palette.type';
import type { TargetAnimation, TargetPose } from './target-pose.type';

type SpriteTargetId = `target-${string}`;

type SpriteTargetKind = 'character' | 'animal' | 'enemy' | 'boss' | 'object' | 'item' | 'icon';

type TargetCell = { id: string; source: CellSource; palette: string; also?: CellSource[] };

type SpriteTargetRecord = {
  id: SpriteTargetId;
  name: string;
  kind: SpriteTargetKind;
  partOf?: readonly SpriteTargetId[];
  cast: TargetCast[];
  cells: TargetCell[];
  palettes: TargetPalette[];
  poses: TargetPose[];
  animations: TargetAnimation[];
  screens: ScreenId[];
  item?: TargetItem;
};

export type { SpriteTargetId, SpriteTargetKind, SpriteTargetRecord, TargetCell };
