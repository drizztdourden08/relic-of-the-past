/* @layer bridge-wasm @kind types */
import type { RainGround } from '../rain-ground/rain-ground.type';
import type { Standing } from '../woods/woods.type';

interface Puddle {
  x: number;
  y: number;
  wide: number;
  flatness: number;
}

interface Land {
  standing: Standing;
  ground: RainGround;
}

interface PuddleInputs {
  vectors: { u_puddleRooms: readonly number[] };
  lists: { u_puddles: Float32Array };
}

export type { Land, Puddle, PuddleInputs };
