/* @layer shared-storage @kind types */
type BxelFacing = 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w' | 'nw';

type BxelFrame = { durationMs: number; pixels: Uint8Array };

type BxelPose = { name: string; facing: BxelFacing | null; frames: BxelFrame[] };

type BxelFile = {
  name: string;
  width: number;
  height: number;
  colors: string[];
  poses: BxelPose[];
};

export type { BxelFacing, BxelFile, BxelFrame, BxelPose };
