/* @layer bridge-wasm @kind types */
import type { LeafPatch } from '../leaf-paint';

interface PetalOffer {
  patches: readonly LeafPatch[];
  left: number;
  top: number;
  width: number;
  height: number;
  lying: number;
  time: number;
}

interface ShiningPetals {
  points: Float32Array;
  count: number;
}

export type { PetalOffer, ShiningPetals };
