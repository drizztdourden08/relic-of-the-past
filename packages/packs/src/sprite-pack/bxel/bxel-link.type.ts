/* @layer shared-storage @kind types */
import type { AnimationStep } from '@rotp/game-data';

type BxelPose = { id: string; width: number; height: number; pixels: Uint8Array };

type BxelAnimation = { id: string; steps: AnimationStep[] };

type BxelPalette = { id: string; colors: string[] };

type BxelSprite = {
  target: string;
  poses: BxelPose[];
  animations: BxelAnimation[];
  palettes: BxelPalette[];
};

type BxelRefusalReason = 'size' | 'colors' | 'missing';

type BxelRefusal = { pose: string; reason: BxelRefusalReason };

type BxelReturn = { taken: string[]; refused: BxelRefusal[] };

export type { BxelAnimation, BxelPalette, BxelPose, BxelRefusal, BxelRefusalReason, BxelReturn, BxelSprite };
