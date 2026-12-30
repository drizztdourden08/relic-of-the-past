/* @layer bridge-wasm @kind types */
import type { LightKind } from '../../shadow-casting-types';
import type { GroundBase, LightScene } from '../height-scene';

type PictureKind = 'wall' | 'standing' | 'floor';
type GroundKind = PictureKind | 'black';

interface ShownTiles {
  words: Uint16Array;
  pictures: string[];
  kinds: GroundKind[];
  isLower: Uint8Array;
}

interface FloorBorder {
  part: number;
  length: number;
}

interface RoomWork {
  room: number;
  shown: ShownTiles;
  kinds: readonly LightKind[];
}

interface RoomLevels {
  isStanding: Uint8Array;
  tiles: (number | null)[];
  isRoof: Uint8Array;
}

interface RoomScene {
  scene: LightScene;
  base: GroundBase;
}

type RoomStep = () => RoomStep | RoomScene;

export type { FloorBorder, GroundKind, PictureKind, RoomLevels, RoomStep, RoomWork, ShownTiles };
