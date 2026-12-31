/* @layer bridge-wasm @kind types */
import type { LightScene } from '../height-scene';

interface Rect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

interface LandPiece {
  area: number;
  home: readonly [x: number, y: number];
  scene: LightScene;
}

interface JoinedLand {
  window: Rect;
  scene: LightScene;
  isInside?: boolean;
}

type LandReach = 'full' | 'near' | 'rainGround' | 'ground' | 'puddles' | 'water' | 'woods';

export type { JoinedLand, LandPiece, LandReach, Rect };
