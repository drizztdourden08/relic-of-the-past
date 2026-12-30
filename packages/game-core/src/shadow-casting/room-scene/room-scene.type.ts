/* @layer bridge-wasm @kind types */
import type { GroundBase, LightScene } from '../height-scene';

interface ShownTiles {
  words: Uint16Array;
  natures: Uint8Array;
  isLower: Uint8Array;
}

interface FlameKind {
  height: number;
  radius: number;
  strength: number;
}

interface RoomLevels {
  tiles: (number | null)[];
  isRoof: Uint8Array;
}

interface RoomScene {
  scene: LightScene;
  base: GroundBase;
}

type RoomStep = () => RoomStep | RoomScene;

export type { FlameKind, RoomLevels, RoomStep, ShownTiles };
