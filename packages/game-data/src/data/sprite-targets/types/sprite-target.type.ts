/* @layer shared-game @kind types */
import type { CellSource } from '@rotp/asset-extraction';
import type { ScreenId } from '../../types/ids';
import type { TargetCast } from './target-cast.type';
import type { TargetPalette } from './target-palette.type';
import type { TargetAnimation, TargetPose } from './target-pose.type';

type SpriteTargetId = `target-${string}`;

type SpriteTargetKind = 'character' | 'boss' | 'item' | 'icon';

type TargetCell = { id: string; source: CellSource; palette: string };

type SpriteTargetRecord = {
  id: SpriteTargetId;
  name: string;
  kind: SpriteTargetKind;
  cast: TargetCast[];
  cells: TargetCell[];
  palettes: TargetPalette[];
  poses: TargetPose[];
  animations: TargetAnimation[];
  screens: ScreenId[];
};

export type { SpriteTargetId, SpriteTargetKind, SpriteTargetRecord, TargetCell };
