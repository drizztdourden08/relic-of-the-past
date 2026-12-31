/* @layer bridge-wasm @kind types */
import type { LightScene } from './height-scene.type';

interface ScenePiece {
  left: number;
  top: number;
  scene: LightScene;
}

export type { ScenePiece };
