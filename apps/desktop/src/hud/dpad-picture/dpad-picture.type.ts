/* @layer renderer-lib @kind types */
import type { DpadArm } from '@rotp/input-mapping';
import type { CapPicture } from '../glyph-cap';

interface DpadPictures { rest: CapPicture | null; arms: Partial<Record<DpadArm, CapPicture>> }

export type { DpadPictures };
