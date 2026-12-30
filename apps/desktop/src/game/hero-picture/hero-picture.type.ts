/* @layer renderer-lib @kind types */
import type { HudHeroPiece } from '@rotp/hud';

interface HeroSpot { x: number; y: number }

interface HeroPicture {
  side: number;
  at: number;
  colors: Uint8ClampedArray<ArrayBuffer>;
  spots: Partial<Record<HudHeroPiece, HeroSpot>>;
  left: number;
}

export type { HeroPicture, HeroSpot };
