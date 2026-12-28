/* @layer shared-storage @kind types */
import type { SpriteTargetId } from '@rotp/game-data';

type BxelLinkPicture = { frameId: string; pose: string };

type BxelLinkPalette = { palette: string; first: number; swatches: string[] };

type BxelLink = {
  target: SpriteTargetId;
  fileName: string;
  pictures: BxelLinkPicture[];
  palettes: BxelLinkPalette[];
};

type BxelRefusalReason = 'size' | 'colors' | 'missing' | 'conflict' | 'unreadable';

type BxelRefusal = { fileName: string; pose: string | null; reason: BxelRefusalReason };

type BxelReturn = { target: SpriteTargetId; taken: string[]; unchanged: string[]; refused: BxelRefusal[] };

export type { BxelLink, BxelLinkPalette, BxelLinkPicture, BxelRefusal, BxelRefusalReason, BxelReturn };
