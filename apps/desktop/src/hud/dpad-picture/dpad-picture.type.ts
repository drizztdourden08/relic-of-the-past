/* @layer renderer-lib @kind types */
import type { DpadArm } from '@rotp/input-mapping';

interface ArmPicture {
  src: string;
  image: HTMLImageElement;
  box: { x: number; y: number; w: number; h: number };
}

interface DpadPictures { rest: ArmPicture | null; arms: Partial<Record<DpadArm, ArmPicture>> }

export type { ArmPicture, DpadPictures };
