/* @layer shared-storage @kind types */
import type { SpriteTargetId } from '@rotp/game-data';

type BxelLinkFrame = { frameId: string; pose: string };

type BxelLinkPose = { tagId: string; animation: string | null; frames: BxelLinkFrame[] };

type BxelLinkPalette = { palette: string; firstSlot: number; count: number };

type BxelLinkFile = {
  animationId: string;
  fileName: string;
  width: number;
  height: number;
  sentHash: string;
  poses: BxelLinkPose[];
  palettes: BxelLinkPalette[];
};

type BxelLink = {
  format: 'rotp-bxel-link';
  version: 1;
  target: SpriteTargetId;
  files: BxelLinkFile[];
};

type BxelRefusalReason = 'size' | 'colors' | 'missing' | 'conflict' | 'unreadable';

type BxelRefusal = { fileName: string; pose: string | null; reason: BxelRefusalReason };

type BxelReturn = { target: SpriteTargetId; taken: string[]; unchanged: string[]; refused: BxelRefusal[] };

export type { BxelLink, BxelLinkFile, BxelLinkFrame, BxelLinkPalette, BxelLinkPose, BxelRefusal, BxelRefusalReason, BxelReturn };
