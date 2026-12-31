/* @layer bridge-wasm @kind types */
import type { LightScene } from './height-scene.type';

type PieceSide = 'left' | 'right' | 'top' | 'bottom';

interface ScenePiece {
  left: number;
  top: number;
  scene: LightScene;
  lift: number;
  sides: Readonly<Record<PieceSide, Float32Array | null>>;
  mark: string;
}

export type { PieceSide, ScenePiece };
