/* @layer bridge-wasm @kind types */
import type { LeafDice, LeafLand } from '../leaf-land';
import type { Stir } from '../season-movers';

type SeenBox = readonly [left: number, top: number, right: number, bottom: number];

interface LeafBody {
  x: number;
  y: number;
  z: number;
  across: number;
  down: number;
  up: number;
  mass: number;
  grip: number;
  phase: number;
  tumble: number;
}

interface BodyStore {
  count: number;
  next: number;
  places: Float32Array;
  looks: Float32Array;
  speeds: Float32Array;
  makes: Float32Array;
  resting: Uint8Array;
}

interface Push {
  x: number;
  y: number;
  up: number;
  isHit: boolean;
}

interface LeafStep {
  stir: Stir;
  seen: SeenBox;
  share: number;
  isSpring: boolean;
  kept: number;
}

interface LeafBodies {
  places: Float32Array;
  looks: Float32Array;
  count: () => number;
  moving: () => number;
  settleOn: (land: LeafLand) => void;
  step: (step: LeafStep) => void;
}

interface NewLeaf {
  x: number;
  y: number;
  z: number;
  tone: number;
  drawing: number;
}

export type { BodyStore, LeafBodies, LeafBody, LeafDice, LeafStep, NewLeaf, Push, SeenBox };
